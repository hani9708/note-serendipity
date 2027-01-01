"""「다음 책」 새 책 후보를 도서관 정보나루에서 넓게 모은다 (읽기만, 후보일 뿐 추천은 아님).

좋아한 책의 ISBN에서 시작해 두 단계로 넓힌다: 같이 빌린 책·마니아 추천·다독자 추천 → 그중 자주 겹친 책의 같은 목록.
열쇠는 환경 변수 DATA4LIBRARY_KEY로만 받고 출력하지 않는다.

사용: python3 next/find.py <ISBN13> [<ISBN13> …] [--wide 25] [--skip 제목목록.txt]
  --wide  두 번째 단계로 넓힐 책 수    --skip  이미 담았거나 지나간 책 제목(한 줄에 하나)
출력: 겹친 수 · 처음 책과 바로 이어진 수 · 제목 · 저자 · ISBN (많이 겹친 순)
"""
import argparse, collections, json, os, re, urllib.parse, urllib.request
from concurrent.futures import ThreadPoolExecutor


def call(op, **q):
    url = f"https://data4library.kr/api/{op}?" + urllib.parse.urlencode(dict(q, format="json", authKey=os.environ["DATA4LIBRARY_KEY"]))
    for _ in range(2):
        try:
            return json.load(urllib.request.urlopen(url, timeout=60)).get("response", {})
        except Exception as e:
            err = type(e).__name__  # 주소에 열쇠가 들어 있으니 오류 글은 찍지 않는다
    return {"error": err}


def key(name):
    return re.split(r"[:(=/;]", name)[0].replace(" ", "").strip()


def near(isbn):
    """한 책과 이어진 책들. 세 목록 가운데 여러 곳에 나와도 한 번만 센다."""
    use, out = call("usageAnalysisList", isbn13=isbn), {}
    rows = [x["book"] for k in ("coLoanBooks", "maniaRecBooks", "readerRecBooks") for x in use.get(k, [])]
    for kind in ("mania", "reader"):
        rows += [x["book"] for x in call("recommandList", isbn13=isbn, type=kind).get("docs", [])[:60]]
    for b in rows:
        out.setdefault(key(b["bookname"]), b)
    return out


def main():
    a = argparse.ArgumentParser()
    a.add_argument("isbn", nargs="+")
    a.add_argument("--wide", type=int, default=25)
    a.add_argument("--skip")
    a = a.parse_args()
    skip = {key(t) for t in open(a.skip, encoding="utf-8")} if a.skip else set()
    book, first, total = {}, collections.Counter(), collections.Counter()
    with ThreadPoolExecutor(5) as pool:
        one = list(pool.map(near, a.isbn))
        for isbn, r in zip(a.isbn, one):
            print(f"# {isbn}: {len(r)}권" + ("" if r else " (정보나루에 기록이 없음. 다른 판 ISBN으로 다시)"))
            first.update(r.keys())
            book.update(r)
        wide = [k for k, _ in first.most_common(a.wide)]
        for r in pool.map(lambda k: near(book[k]["isbn13"]), wide):
            total.update(r.keys())
            for k, b in r.items():
                book.setdefault(k, b)
    total.update(first)
    print(f"# 모두 {len(book)}권")
    rows = [k for k in total if k not in skip]
    for k in sorted(rows, key=lambda k: (-first[k], -total[k]))[:120]:
        print(total[k], first[k], book[k]["bookname"][:40], book[k]["authors"][:24], book[k]["isbn13"], sep=" | ")


if __name__ == "__main__":
    main()
