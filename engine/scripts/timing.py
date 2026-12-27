"""plan.json + voice/words.json -> src/film.json: every shot's frames and every word's frame. Run it after any change to either.
usage: python scripts/timing.py [plan.json words.json out.json]
Positions are written "line", "line:word" or "line:word#2" (second time in that line), plus an optional "+n" or "-n" frames.
A cut leads its word by 1-2 frames; a cue lands 0-1 frame before its word."""
import json, math, os, re, sys
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); FPS, TAIL = 30, 18
P, WJ, OUT = sys.argv[1:4] if len(sys.argv) > 3 else (os.path.join(ROOT, "plan.json"), os.path.join(ROOT, "voice", "words.json"), os.path.join(ROOT, "src", "film.json"))
plan = json.load(open(P, encoding="utf-8-sig")); words = json.load(open(WJ, encoding="utf-8")); clean = lambda s: re.sub(r"[^a-z0-9]", "", s.lower())
W = [[w["line"], w["word"], math.floor(w["start"] * FPS + 1e-6)] for w in words]; TOTAL = math.ceil(words[-1]["end"] * FPS) + TAIL
def pos(p):
    m = re.fullmatch(r"(\d+)(?::([^#+]+?))?(?:#(\d+))?([+-]\d+)?", str(p).strip()); assert m, f"cannot read position {p!r}"
    hit = [w for w in W if w[0] == int(m[1]) and (not m[2] or clean(w[1]) == clean(m[2]))]; n = int(m[3] or 1)
    if len(hit) < n: raise SystemExit(f"{p!r}: not in line {m[1]}: " + " ".join(w[1] for w in W if w[0] == int(m[1])))
    return hit[n - 1][2] + int(m[4] or 0)
main = [s for s in plan["shots"] if not s.get("overlay")]; starts = [0] + [max(0, pos(s["at"]) - 1) for s in main[1:]] + [TOTAL]; out = []
for i, s in enumerate(main):
    a, b, fade = starts[i], starts[i + 1], s.get("fade", 0) if i else 0; nxt = main[i + 1].get("fade", 0) if i + 1 < len(main) else 0
    if b - a < 12: raise SystemExit(f"shot {s['id']} is only {b - a} frames long ({a}-{b}): shots must be in story order")
    out.append({"id": str(s["id"]), "a": a, "b": b, "ra": a - fade // 2, "rb": b - 1 + nxt // 2, "fade": fade, "mood": s.get("mood", ""), "flash": bool(s.get("flash"))})
for s in (s for s in plan["shots"] if s.get("overlay")):   # a second picture that melts in over the end of a shot
    k = next(i for i, m in enumerate(main) if str(m["id"]) == str(s["over"])); a = pos(s["at"]) - 1; end = starts[k + 1]; nxt = main[k + 1].get("fade", 0) if k + 1 < len(main) else 0
    out.append({"id": str(s["id"]), "a": a, "b": end, "ra": a, "rb": end - 1 + nxt // 2, "fade": s.get("fade", 22), "mood": "", "flash": False, "overlay": True})
out.sort(key=lambda s: s["ra"]); film = {"fps": FPS, "total": TOTAL, "slug": plan.get("slug", "film"), "quiet": [str(q) for q in plan.get("quiet", [])], "shots": out, "cuts": [pos(c) for c in plan.get("cuts", [])], "words": W}
json.dump(film, open(OUT, "w", encoding="utf-8"), separators=(",", ":"))
for s in out: print(f"shot {s['id']:>3}: {s['a']:4}-{s['b']:4}  {(s['b'] - s['a']) / FPS:4.1f} s" + (f"  fades in over {s['fade']}" if s["fade"] else "") + ("  flash" if s["flash"] else ""))
print(f"total {TOTAL} frames, {TOTAL / FPS:.1f} s; {len(W)} words")
