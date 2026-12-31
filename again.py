#!/usr/bin/env python3
"""지나간 짝 다시 꺼내기 (2026-12-31, 국자 결정) — `python3 again.py <week>`

history.json에서 그 주(월요일, YYYY-MM-DD)에 다시 나올 때가 된 짝을 차례대로 보여 준다.
  한 번 나온 짝   → 4주 쉬고 (마지막 주에서 35일 뒤부터) 한 번 더
  두 번 나온 짝   → 8주 뒤 (56일 뒤부터) 마지막으로 한 번 더
  세 번 나온 짝   → 다시 안 나옴 (노트 서랍장 「지나간 짝」 목록에만 남음)
차례: 적게 나온 짝 먼저, 그다음 오래전에 나온 짝 먼저.
이었는지·「아니에요」인지는 여기서 모른다. 위에서부터 노션에서 확인하고, 걸리지 않는 첫 짝 하나만 쓴다.
"""
import json
import subprocess
import sys
from datetime import date
from pathlib import Path

ROOT = Path(__file__).resolve().parent
REST = {1: 35, 2: 56}  # 나온 횟수 → 마지막으로 나온 주에서 며칠 뒤부터


def due(history, week):
    """[(나온 횟수, 마지막 주, [a, b])] — 이번 주에 다시 나와도 되는 짝, 꺼낼 차례대로."""
    seen = {}
    for w in history:
        if w["week"] >= week:
            continue
        for pair in w["pairs"]:
            s = seen.setdefault(tuple(sorted(pair)), {"n": 0, "last": "", "pair": pair})
            s["n"] += 1
            s["last"] = max(s["last"], w["week"])
    out = [(s["n"], s["last"], s["pair"]) for s in seen.values()
           if s["n"] in REST and (date.fromisoformat(week) - date.fromisoformat(s["last"])).days >= REST[s["n"]]]
    return sorted(out, key=lambda x: x[:2])


def git(*args):
    r = subprocess.run(["git", "-C", str(ROOT), *args], capture_output=True, text=True)
    return r.stdout.strip() if r.returncode == 0 else ""


def past_entries():
    """current.json의 git 기록 → {짝: 그때의 kind·a·b·question}. 얕은 복제면 먼저 기록을 다 받는다."""
    if git("rev-parse", "--is-shallow-repository") == "true":
        git("fetch", "-q", "--unshallow", "origin")
    out = {}
    for c in git("log", "--format=%H", "--", "current.json").split():
        try:
            pairs = json.loads(git("show", f"{c}:current.json"))["pairs"]
        except (ValueError, KeyError):
            continue
        for p in pairs:
            out.setdefault(tuple(sorted((p["a"]["id"], p["b"]["id"]))), p)
    return out


if __name__ == "__main__":
    if len(sys.argv) != 2:
        sys.exit(__doc__)
    week = date.fromisoformat(sys.argv[1]).isoformat()
    rows = due(json.loads((ROOT / "history.json").read_text(encoding="utf-8")), week)
    old = past_entries() if rows else {}
    for n, last, pair in rows:
        entry = old.get(tuple(sorted(pair))) or {"a": {"id": pair[0]}, "b": {"id": pair[1]}, "question": None}
        print(json.dumps({"나온_횟수": n, "마지막_주": last, **entry}, ensure_ascii=False))
    print(f"— 다시 나올 때가 된 짝 {len(rows)}개. 위에서부터 확인하고 하나만.", file=sys.stderr)
