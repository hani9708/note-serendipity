"""「다음 책」 위젯 데이터를 암호화·복호화한다. 결과 next.enc만 저장소에 올린다.

열쇠는 환경 변수 NEXT_BOOK_KEY(32바이트, base64url)로만 받는다. 평문·열쇠는 저장소에 올리지 않는다.
gzip으로 줄인 뒤 AES-GCM으로 잠근다.

사용:
  python3 seal.py seal plain.json > next.enc   # 평문 → 암호문
  python3 seal.py open next.enc                # 암호문 → 평문 (검사 포함)
  python3 seal.py new-key                       # 새 열쇠 (처음 한 번만)
"""
import base64, gzip, json, os, re, sys
from cryptography.hazmat.primitives.ciphers.aead import AESGCM


def b64(b):
    return base64.urlsafe_b64encode(b).decode().rstrip("=")


def unb64(s):
    return base64.urlsafe_b64decode(s + "=" * (-len(s) % 4))


def fits(t, b):
    # 제목이 길면 두 줄이 되므로 글을 더 짧게: 노션 임베드 높이가 정해져 있어 넘치면 잘린다
    why, but = (36, 28) if len(t) > 13 else (48, 36)
    return 0 < len(b["why"]) <= why and len(b.get("but") or "") <= but


def check(d):
    seen, isbns, title = set(), set(), {}
    for g in d["groups"]:
        assert g["name"] and g["books"], "빈 더미"
        for b in g["books"]:
            # 노션 책 id 32자리, 아직 안 담은 새 책은 ISBN 13자리
            assert re.fullmatch(r"[0-9a-f]{32}|97[89]\d{10}", b["id"]), f"id: {b['t']}"
            if len(b["id"]) == 13:
                assert b["isbn"] == b["id"] and re.fullmatch(r"\d{4}-\d\d-\d\d", b["since"]), f"새 책의 isbn·since: {b['t']}"
                assert b["id"] not in d.get("passed", []), f"이미 지나간 새 책: {b['t']}"
            assert b["id"] not in seen, f"두 번 들어간 책: {b['t']}"
            seen.add(b["id"])
            assert not b.get("isbn") or b["isbn"] not in isbns, f"같은 ISBN이 두 번: {b['t']}"
            isbns.add(b.get("isbn"))
            assert b["t"] and b["why"], f"제목·이유: {b['id']}"
            assert re.match(r"https://", b.get("cover") or "https://"), f"표지 주소: {b['t']}"
            assert fits(b["t"], b), f"글이 길어 화면에서 잘림: {b['t']}"
            title[b["id"]] = b["t"]
    pick = d.get("pick")
    if pick:
        assert re.fullmatch(r"[0-9a-f]{32}", pick["from"]["id"]) and pick["from"]["t"], "방금 덮은 책"
        assert re.fullmatch(r"\d{4}-\d\d-\d\d", pick["from"]["d"]), "다 읽은 날"
        assert 1 <= len(pick["books"]) <= 3, "짚어 줄 책은 1~3권"
        for b in pick["books"]:
            assert b["id"] in seen, f"더미에 없는 책을 짚음: {b['id']}"
            assert fits(title[b["id"]], b), f"짚은 이유가 길거나 비었음: {b['id']}"
            assert "『" in b["why"], "짚은 이유에는 방금 덮은 책 제목을 『』로 넣는다"
    # 국자 기록에서 본 취향 (화면에는 안 나옴). 근거 없는 줄은 넣지 않는다
    for x in d.get("taste", []):
        assert 0 < len(x["t"]) <= 80 and (x.get("said") or x["for"]), f"취향 줄의 글·근거: {x}"
        assert all(re.fullmatch(r"[0-9a-f]{32}", i) for i in x["for"] + x.get("against", [])), f"취향 근거 id: {x['t']}"
    assert len(d.get("taste", [])) <= 10, "취향 줄은 열까지"
    # 독자 평을 몇 개나 읽고 골랐는지 (화면에는 안 나옴). 덜 읽은 책은 짚거나 새로 넣지 못한다
    read = d.get("read", {})
    for i, x in read.items():
        assert re.fullmatch(r"[0-9a-f]{32}|97[89]\d{10}", i) and x["n"] >= x.get("low", 0) >= 0 and x["from"], f"읽은 평 기록: {i}"
    for i in [b["id"] for b in (pick or {}).get("books", [])] + [
            b["id"] for g in d["groups"] for b in g["books"] if b.get("since", "") >= "2027-01-02"]:
        x = read.get(i, {"n": 0, "from": []})
        assert x.get("all") or (x["n"] >= 30 and len(x["from"]) >= 2), f"독자 평을 덜 읽음 (서른 개, 두 곳 이상): {title[i]}"
    # 읽기 전 예상과 읽은 뒤 견준 것, 국자가 어느 쪽 독자인지 (화면에는 안 나옴)
    hexid, day, side = r"[0-9a-f]{32}", r"\d{4}-\d\d-\d\d", d.get("side", {})
    for i, x in d.get("bets", {}).items():
        assert re.fullmatch(hexid, i) and re.fullmatch(day, x["d"]) and 1 <= x["star"] <= 5, f"예상: {i}"
        assert 0 < len(x["like"]) <= 60 and 0 < len(x["risk"]) <= 60, f"예상의 글: {i}"
        g = x.get("got")
        assert not g or (g["d"] >= x["d"] and 1 <= g["star"] <= 5 and g["hit"] + g["miss"]), f"예상과 견준 것: {i}"
    for i, x in side.get("books", {}).items():
        assert re.fullmatch(hexid, i) and x["n"] > 0 and 0 < len(x["near"]) <= 60 and len(x["far"]) <= 60, f"어느 쪽 독자: {i}"
    # 책 취향 분석 위젯(taste/?view=reading)의 「별점의 이유」 칸. 길면 임베드에서 잘린다
    R = d.get("reasons")
    if R:
        assert 1 <= len(R["like"]) <= 3 and 1 <= len(R["cut"]) <= 3 and len(R.get("guess", [])) <= 3, "이유는 쪽마다 세 줄까지"
        unread = set(d["seen"]["reading"]) | set(d["seen"]["want"])
        for x in R["like"] + R["cut"]:
            q = x["q"]
            assert 0 < len(x["t"]) <= 18 and len(x.get("h", "")) <= 24 and x["for"], f"이유의 글·근거: {x['t']}"
            assert q["k"] in "sfbrm" and 0 < len(q["s"]) <= 48 and q["b"] in x["for"] and q.get("m", "") in q["s"], f"이유의 문장: {x['t']}"
        for x in R.get("guess", []):
            assert 0 < len(x["t"]) <= 30 and x["for"], f"짐작의 글·근거: {x['t']}"
        ids = [i for x in R["like"] + R["cut"] + R.get("guess", []) for i in x["for"] + x.get("against", [])]
        assert all(re.fullmatch(hexid, i) and i not in unread for i in ids), "이유의 근거는 다 읽은 책 id만"
        assert R["n"] >= len(set(ids)), "이유를 본 소설 수"
    for x in side.get("share", []) + side.get("skip", []):
        assert x["t"] and x["for"] and all(i in side["books"] for i in x["for"]), f"같이 하는 불만의 근거: {x['t']}"
    return d


def main():
    cmd = sys.argv[1]
    if cmd == "new-key":
        return print(b64(AESGCM.generate_key(bit_length=256)))
    key = AESGCM(unb64(os.environ["NEXT_BOOK_KEY"]))
    text = open(sys.argv[2], encoding="utf-8").read()
    if cmd == "seal":
        raw = json.dumps(check(json.loads(text)), ensure_ascii=False, separators=(",", ":")).encode()
        iv = os.urandom(12)
        ct = key.encrypt(iv, gzip.compress(raw, 9), None)
        print(json.dumps({"v": 1, "iv": b64(iv), "ct": b64(ct)}, separators=(",", ":")))
    elif cmd == "open":
        d = json.loads(text)
        raw = gzip.decompress(key.decrypt(unb64(d["iv"]), unb64(d["ct"]), None))
        print(json.dumps(check(json.loads(raw)), ensure_ascii=False, indent=1))


if __name__ == "__main__":
    main()
