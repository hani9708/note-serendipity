"""「방향」 위젯의 사진과 예전에 적은 말을 잠근다. 결과 direction.enc만 저장소에 올린다.
열쇠는 환경 변수 PLAN_KEY(계획 위젯 열쇠)로만 받는다. 평문·열쇠는 저장소에 올리지 않는다.
사용: python3 seal.py plain.json > direction.enc
평문: {photo:{칸: data URL}, said:{칸: {w:[[말, 출처]], k:[[말, 출처]]}}, mid:[[말, 출처]]}
"""
import base64, gzip, hashlib, hmac, json, os, sys
from cryptography.hazmat.primitives.ciphers.aead import AESGCM
b64 = lambda b: base64.urlsafe_b64encode(b).decode().rstrip("=")
d = json.load(open(sys.argv[1]))
assert set(d) == {"photo", "said", "mid"}
key, iv = hmac.new(os.environ["PLAN_KEY"].encode(), b"dir-data", hashlib.sha256).digest(), os.urandom(12)
print(json.dumps({"v": 1, "iv": b64(iv), "ct": b64(AESGCM(key).encrypt(iv, gzip.compress(json.dumps(d, ensure_ascii=False).encode()), None))}))
