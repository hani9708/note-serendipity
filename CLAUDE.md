# note-serendipity

국자의 노션 노트 DB에서 매주 노트 2~3쌍을 골라 "마주 놓는" 위젯. GitHub Pages로 공개되고, 노션 서랍 페이지 맨 위에 embed로 들어간다.

## 파일
- `index.html` — 위젯 화면. `current.json`만 읽는다. 디자인을 바꿀 일이 없으면 손대지 않는다.
- `current.json` — 이번 주 조합. 매주 통째로 새로 쓴다.
- `history.json` — 지난 조합 장부. **노트 ID만** 적는다 (제목·내용 금지 — 공개 저장소).

## 주간 작업 (일요일)
1. 노트 DB `collection://2c6c8494-3526-81f4-a3ea-000bccbb12c2`에서 후보를 읽는다.
   - 대상: `분류 = 생각`(스택·구조 노트) 전부 + `스크랩` 중 지식·아이디어 성격인 것(글·가이드·아티클). 계약서·주소·쇼핑·뷰티·생활 기록·시험 점수 같은 생활 자료는 제외.
   - 영역 이름은 `영역 · 자원` relation(`collection://2c6c8494-3526-8114-a4aa-000b65832dd3`)의 `이름`. 비어 있으면 `""` — 영역을 지어내지 않는다.
2. 3쌍을 고른다.
   - `near` 1쌍: 스크랩 → 그 스크랩이 근거가 될 만한 기존 생각 노트. 근거 후보가 없으면 생각 노트끼리 가까운 짝.
   - `far` 2쌍: 주제·영역이 먼 노트끼리. 겉보기엔 상관없지만 하나의 질문으로 이어지는 짝.
   - 제외: 이미 `연결된 노트`로 이어진 짝, 한 다리 건너 연결된 짝(`확장 연결된 노트`), `history.json`에 있는 짝(순서 무관).
   - 우선: 오래 손대지 않은 노트(`최종 편집 일시`가 오래된 것).
   - 노트 본문을 실제로 읽고 고른다. 제목만 보고 고르지 않는다.
3. 짝마다 **질문 한 줄**을 쓴다. 답이 아니라 질문이다 — 연결 이유는 국자가 쓴다. 두 노트를 모두 건드리는 질문, 한 문장, 물음표로 끝.
4. `current.json`을 새로 쓴다. `week` = 다가오는 주의 월요일(일요일 실행이면 다음 날, YYYY-MM-DD, 부다페스트 기준). 노트 `id`는 하이픈 없는 32자리.
5. `history.json` 맨 끝에 `{week, pairs: [[idA, idB], ...]}`를 추가한다.
6. 커밋 메시지 `week YYYY-MM-DD` 로 main에 push.

## 하지 않는 것
- 노션에 쓰지 않는다 (노트 relation·본문·속성 모두). 이 작업은 읽기 전용.
- 노트 본문 문장을 `current.json`에 옮기지 않는다. 제목과 질문만.

---

# desk/ — Studio 위젯 (이번 주 초점 · 오늘의 문장)

노션 Studio 페이지 맨 위에 embed로 들어간다. **내용은 암호화해서만 올린다** (공개 저장소).

## 데이터는 구글 시트에 (2026-11-21부터)
예약 작업은 이 저장소에 push할 수 없어서, 매일 바뀌는 데이터는 구글 시트 「Studio 위젯 데이터 (암호문)」
(`14nzh-m3sWdijZwLWue-q_-zlWyt0pb-7h7kl4jebLqc`, 링크가 있는 사람 보기)에 둔다.
- `desk!A1` — 암호문 JSON 한 칸 (`{"v":1,"iv":…,"ct":…}`). 위젯이 gviz CSV로 읽는다.
- `history!A:B` — 날짜(텍스트)·표현 수집함 행 ID. 문장 금지.
- 저장소의 `desk/data.json`·`desk/history.json`은 11-20까지의 예전 사본. 위젯은 시트를 못 읽을 때만 `data.json`을 쓴다.

## 파일
- `desk/index.html` — 위젯 화면. 시트 `desk!A1`(안 되면 `desk/data.json`)을 읽고, 주소의 `#` 뒤 열쇠로 브라우저에서 푼다.
- `desk/seal.py` — 평문 JSON → `data.json` 암호문. 열쇠는 환경 변수 `STUDIO_DESK_KEY`로만 받는다. 만든 `data.json`을 한 줄로 시트에 넣는다 (커밋하지 않음).

## 규칙
- 평문 JSON·열쇠는 절대 커밋하지 않는다. 평문은 작업 폴더 밖 임시 파일에만.
- 평문 모양: `{updated, focus:{range, text, report, report_label}, sentences:[{date, label, id, text, bone, tags, book, author, cover}]}` — `sentences[0]`이 오늘, 최근 3개까지. `author`·`cover`는 책 문장일 때만 (cover = 교보 표지 주소 `https://contents.kyobobook.co.kr/sih/fit-in/700x0/pdt/<ISBN13>.jpg`). 없으면 위젯이 글자만 보여 준다.
- 크랙 작품 이름은 넣지 않는다 (`book`은 책 문장일 때만).
- 화면(`index.html`)을 고칠 때만 커밋한다. 매일 데이터는 커밋하지 않는다.

---

# workroom/ — 작업실 (Studio 바이블 보기 전용 화면, 2026-12-16)

노션 Studio 「바이블」 DB 4개(작품 · 인물 · 장면 · 관계 변화)를 한 화면으로 보는 위젯. 맥 = Studio 임베드, 아이폰 = 사파리 단독 화면.
**내용은 암호화해서만 올린다** (공개 저장소). 열쇠는 책장·문장 위젯과 같은 `SHELF_KEY`, 주소 `#k=` 뒤에만.

- `workroom/index.html` — 화면. `workroom.enc`를 읽어 브라우저에서 푼다 (HMAC 키스트림, 책장과 같은 방식). 작품 이름·인물 이름을 파일에 직접 적지 않는다.
- `workroom/workroom.enc` — 맥 `~/Projects/lounge-sync/workroom_data.py`가 매시간(`sync.py --shelf`) 노션에서 다시 만들어 GitHub contents API로 올린다. 같은 내용이면 건너뜀.
- 노션 작품 페이지용 기능별 위젯 = 같은 index.html에 `?view=rel|scenes|people&w=작품번호` (작품마다 w만 다름). 위젯끼리 BroadcastChannel('workroom')로 장면·인물 선택을 맞춘다. `?view` 없으면 아이폰용 한 장짜리.
- 화면을 고칠 땐 맥 `lounge-sync/workroom/index.html`도 같이 고친다 (매시간 작업이 그 파일을 올리므로, 저장소만 고치면 되돌아간다).

---

# next/ — 다음 책 (Library, 2026-12-24)

「읽고 싶은 책」과 아직 안 담은 **새 책**을 같은 기준으로 견줘, 네 방향(사랑 이야기 · 다른 세계로 · 더 묵직하게 · 소설 말고)으로 나눠 추천 순서대로 쌓은 표지 더미. 표지를 누르면 다음 순위, 제목을 누르면 노션 책 페이지(새 책은 교보문고, 국자 12-24).
**내용은 암호화해서만 올린다** (공개 저장소).

- `next/index.html` — 화면. `next.enc`를 주소 `#` 뒤 `n=`(이 위젯만의 열쇠)로 풀고, `k=`(책장 열쇠)가 있으면 `shelf/books.enc`로 이미 펼친 책을 바로 뺀다.
- `next/next.enc` — 매일 예약 작업이 책 DB를 읽고, 바뀐 게 있을 때만 main에 새로 올린다. 다른 파일은 건드리지 않는다.
- `next/seal.py` — 평문 ↔ 암호문. 열쇠는 환경 변수 `NEXT_BOOK_KEY`로만 받는다. 평문·열쇠는 커밋하지 않는다 (작업 폴더 밖 임시 파일에만).
- 맨 왼쪽 「다음 한 권」 = 평문의 `pick: {from:{id, t, d}, books:[{id, why, but}]}`. `from`은 가장 최근에 다 읽은 책(`d` = 완독한 날), `books`는 그 책의 별점·평을 보고 고른 1~3권(더미에도 있는 책, `why` 48자·`but` 36자까지). 덮은 책은 화면에 안 나오므로 `why`에 그 제목을 『』로 넣는다. 위젯은 아직 안 펼친 첫 책만 보여 주고 더미에서는 뺀다.
- 평문: `{updated, seen, pick, groups:[{name, books:[{id, t, a, p, isbn, cover, why, but}]}]}` — `books`는 추천 순서, `why`는 48자·`but`은 36자까지, 제목이 13자를 넘으면 36자·28자까지(넘으면 임베드에서 잘린다), `cover`는 ISBN이 없는 책만(노션 책 페이지 `표지`의 https 주소), `seen`은 지난번에 본 책 상태(바뀐 게 있는지 비교용).
- 새 책 = 책 DB에 없는 책. `id`와 `isbn`에 똑같이 종이책 ISBN 13자리, `since`에 처음 넣은 날. 화면에는 저자 앞에 「새 책」이 붙는다. 국자가 책 DB에 담으면 노션 책 id로 바꾸고, 안 담고 지나간 새 책의 ISBN은 `passed`에 적어 다시 넣지 않는다.
