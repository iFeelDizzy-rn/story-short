"""All checks on the finished film: size, length, loudness, black / frozen / jumping frames, voice in the right place.
usage: python scripts/check.py     contact sheets of every frame land in out/qa/"""
import json, os, subprocess, sys
import numpy as np
from scipy import signal
os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
F = json.load(open("src/film.json", encoding="utf-8")); vid = f"out/{F['slug']}.mp4"; os.makedirs("out/qa", exist_ok=True)
meta = {"shots": [{"id": s["id"], "a": s["a"], "b": s["b"]} for s in F["shots"] if not s.get("overlay")], "xfade": [[s["ra"], s["ra"] + s["fade"] + 1] for s in F["shots"] if s["fade"]], "planned": [[c - 2, c + 2] for c in F["cuts"]] + [[s["a"], s["a"] + 5] for s in F["shots"] if s["flash"]]}
json.dump(meta, open("out/qa/meta.json", "w")); qa = subprocess.Popen([sys.executable, "scripts/short_qa.py", vid, "out/qa", "out/qa/meta.json"], stdout=subprocess.PIPE, text=True)
g = lambda p: np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", p, "-map", "0:a", "-ac", "1", "-ar", "16000", "-f", "f32le", "-"], capture_output=True).stdout, np.float32)
a, v = g(vid), g("voice/voice.wav"); n = min(len(a), len(v)); L = min(7 * 16000, n); off = []
for s in np.linspace(0, n - L, 5).astype(int):
    x, y = a[s:s + L], v[s:s + L]; c = signal.correlate(x, y); k = int(c.argmax()); off.append(((k - (L - 1)) / 16, c[k] / np.sqrt((x ** 2).sum() * (y ** 2).sum())))
text = qa.communicate()[0]; print(text); bad = []
print("VOICE offset ms (match):", ", ".join(f"{o:.1f} ({m:.2f})" for o, m in off))
if any(abs(o) > 20 or m < .7 for o, m in off): bad.append("voice is out of place or buried")
if f"{F['total']} frames" not in text: bad.append("wrong length")
if "1440x2560" not in text: bad.append("wrong size")
if "black []; unplanned white []; frozen spans >=12f []" not in text: bad.append("black, white or frozen frames")
I = float(text.split("I:")[1].split("LUFS")[0]) if "I:" in text else 0; peak = float(text.split("Peak:")[1].split("dBFS")[0]) if "Peak:" in text else 0
if abs(I + 14) > 1: bad.append(f"loudness {I} LUFS")
if peak > -0.8: bad.append(f"peak {peak} dBFS")
print("RESULT:", "PASS (look at every frame number listed under POPS)" if not bad else "FAIL: " + "; ".join(bad)); sys.exit(bool(bad))
