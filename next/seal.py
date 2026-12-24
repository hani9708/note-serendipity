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


def check(d):
    seen = set()
    for g in d["groups"]:
        assert g["name"] and g["books"], "빈 더미"
        for b in g["books"]:
            assert re.fullmatch(r"[0-9a-f]{32}", b["id"]), f"id: {b['t']}"
            assert b["id"] not in seen, f"두 번 들어간 책: {b['t']}"
            seen.add(b["id"])
            assert b["t"] and b["why"], f"제목·이유: {b['id']}"
            assert re.match(r"https://", b.get("cover") or "https://"), f"표지 주소: {b['t']}"
            assert len(b["why"]) <= 48 and len(b.get("but") or "") <= 36, f"글이 길어 화면에서 잘림: {b['t']}"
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
