"""Contact sheets. usage: python scripts/sheet.py stills <dir> <out.png> [cols]     (stills made by peek.mjs)
                              python scripts/sheet.py motion <out.png> <every n frames> [shot id ...]     (rendered shots)"""
import glob, json, os, subprocess, sys
import numpy as np
from PIL import Image, ImageDraw
def grid(ims, w, h, cols, out):
    S = Image.new("RGB", (w * cols, h * -(-len(ims) // cols))); d = ImageDraw.Draw(S)
    for i, (t, m) in enumerate(ims): x, y = i % cols * w, i // cols * h; S.paste(m, (x, y)); d.rectangle([x, y, x + 7 * len(t) + 4, y + 13], fill="black"); d.text((x + 2, y + 1), t, fill="yellow")
    S.save(out); print(out, S.size, len(ims), "pictures")
if sys.argv[1] == "stills":
    ims = [(os.path.basename(f)[1:-4], Image.open(f).convert("RGB")) for f in sorted(glob.glob(os.path.join(sys.argv[2], "p*.png")))]; grid(ims, *ims[0][1].size, int(sys.argv[4]) if len(sys.argv) > 4 else min(5, len(ims)), sys.argv[3])
else:
    F = json.load(open("src/film.json", encoding="utf-8")); out, step, ids = sys.argv[2], int(sys.argv[3]), sys.argv[4:]; w, h, T = 180, 320, []
    for s in F["shots"]:
        if ids and s["id"] not in ids: continue
        raw = subprocess.run(["ffmpeg", "-v", "error", "-i", f"out/shots/{s['id']}.mp4", "-vf", f"scale={w}:{h}:flags=area", "-f", "rawvideo", "-pix_fmt", "rgb24", "-"], capture_output=True).stdout
        fr = np.frombuffer(raw, np.uint8).reshape(-1, h, w, 3); T += [(f"{s['ra'] + i}", Image.fromarray(fr[i])) for i in range(0, len(fr), step)]
    grid(T, w, h, 12, out)
