"""Joins the rendered shots (crossfades, white flashes) and adds audio/mix.wav. usage: python scripts/assemble.py"""
import json, os, subprocess, sys
import numpy as np
os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
F = json.load(open("src/film.json", encoding="utf-8")); W, H = 1440, 2560; FB, TOTAL = W * H * 3, F["total"]
DIR = "out/shots"; out = f"out/{F['slug']}.mp4"; FLASH = {s["a"] + i: k for s in F["shots"] if s["flash"] for i, k in enumerate((1.0, .75, .45, .2))}
for s in F["shots"]:   # a shot rendered before the timing changed has the wrong number of frames
    n = int(subprocess.run(["ffprobe", "-v", "error", "-select_streams", "v", "-show_entries", "stream=nb_frames", "-of", "csv=p=0", f"{DIR}/{s['id']}.mp4"], capture_output=True, text=True).stdout.strip() or 0)
    if n != s["rb"] - s["ra"] + 1: raise SystemExit(f"shot {s['id']} has {n} frames, the plan needs {s['rb'] - s['ra'] + 1}: render it again")
rd = {}
def frame(k):
    if k not in rd: rd[k] = subprocess.Popen(["ffmpeg", "-v", "error", "-i", f"{DIR}/{k}.mp4", "-vf", "scale=in_color_matrix=bt709:in_range=tv:out_range=pc,format=rgb24", "-f", "rawvideo", "-pix_fmt", "rgb24", "-"], stdout=subprocess.PIPE, bufsize=FB)
    b = rd[k].stdout.read(FB)
    if len(b) != FB: raise SystemExit(f"shot {k} ran out of frames")
    return np.frombuffer(b, np.uint8).reshape(H, W, 3)
enc = subprocess.Popen(["ffmpeg", "-v", "error", "-y", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{W}x{H}", "-r", "30", "-i", "-", "-i", "audio/mix.wav", "-map", "0:v", "-map", "1:a",
    "-vf", "scale=in_range=pc:out_range=tv:out_color_matrix=bt709,format=yuv420p", "-c:v", "libx264", "-preset", "medium", "-crf", "16", "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709", "-color_range", "tv",
    "-c:a", "aac", "-b:a", "256k", "-movflags", "+faststart", "-frames:v", str(TOTAL), out], stdin=subprocess.PIPE)
for f in range(TOTAL):
    im = None
    for s in F["shots"]:
        if s["ra"] <= f <= s["rb"]:
            x = frame(s["id"]); t = 1 if im is None or not s["fade"] else min(1.0, (f - s["ra"] + 1) / (s["fade"] + 1)); im = x if t >= 1 else (im * (1 - t) + x * t + .5).astype(np.uint8)
    if f in FLASH: im = (im * (1 - FLASH[f]) + 255 * FLASH[f] + .5).astype(np.uint8)
    enc.stdin.write(im.tobytes())
enc.stdin.close(); c = enc.wait(); print("exit", c, out); sys.exit(c)
