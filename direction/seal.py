"""「방향」 위젯의 예전에 적은 말을 잠근다. 결과 direction.enc만 저장소에 올린다.
열쇠는 환경 변수 PLAN_KEY(계획 위젯 열쇠)로만 받는다. 평문·열쇠는 저장소에 올리지 않는다.
사용: python3 seal.py plain.json > direction.enc
평문: {vals:[[핵심가치, 해]], moments:[[칸 번호, YYYY-MM-DD, 보이는 날짜, 말, 담을 수 있으면 1]], old:[[칸 번호, 말, 해]],
      months:[[열쇠, 칸 번호, YYYY-MM-DD, 보이는 날짜, 말, 덧글, 표지 주소, 적은 곳]], study:{YYYY-MM:[시간, 날 수]}, upto:여기까지의 달은 이 자료로(뒤는 중계 lookPast),
      sum:{from, to, hours, goals, works, trips}, shelf:[첫 화면 표지 열쇠], said:[[칸 번호, 말, 보이는 날짜, 적은 곳, YYYY-MM-DD]]}
"""
import base64, gzip, hashlib, hmac, json, os, sys
from cryptography.hazmat.primitives.ciphers.aead import AESGCM
b64 = lambda b: base64.urlsafe_b64encode(b).decode().rstrip("=")
d = json.load(open(sys.argv[1]))
assert set(d) == {"vals", "moments", "old", "months", "study", "upto", "sum", "shelf", "said"}
key, iv = hmac.new(os.environ["PLAN_KEY"].encode(), b"dir-data", hashlib.sha256).digest(), os.urandom(12)
print(json.dumps({"v": 1, "iv": b64(iv), "ct": b64(AESGCM(key).encrypt(iv, gzip.compress(json.dumps(d, ensure_ascii=False).encode()), None))}))
