"""Narration with a Kokoro stock voice (Apache-2.0), one script line at a time, plus the start and end of every word.
run with the voice environment:  & "$HOME/.story-short/voice/Scripts/python.exe" voice/make_voice.py [voice ...]
The first voice (default am_fenrir) becomes voice.wav + words.json. Speed is solved so the take lands near 3.74 words/s."""
import json, os, re, sys, warnings
os.environ.setdefault("HF_HOME", os.path.join(os.path.expanduser("~"), ".story-short", "voice", "hf")); os.environ.setdefault("HF_HUB_OFFLINE", "1")
warnings.filterwarnings("ignore")
import numpy as np, soundfile as sf
from kokoro import KPipeline

HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE)
SR, GAP, WPS, LEAD = 24000, 0.14, 3.74, 0.03
lines = [l.strip() for l in open(os.path.join(ROOT, "script.txt"), encoding="utf-8-sig") if l.strip()]
has = lambda w: re.search(r"\w", w); clean = lambda w: re.sub(r"[^a-z0-9]", "", w.lower())
count = sum(1 for l in lines for w in l.split() if has(w)); pipe = KPipeline(lang_code="a", repo_id="hexgrad/Kokoro-82M")

def align(line, toks, dur):
    """one entry per script word: the voice splits some words ("sixty-five") into several tokens"""
    out, i = [], 0
    for w in (w for w in line.split() if has(w)):
        acc, a = "", i
        while i < len(toks) and len(acc) < len(clean(w)): acc += clean(toks[i][0]); i += 1
        if acc != clean(w) or i == a: break
        out.append([w, toks[a][1], toks[i - 1][2]])
    else: return out
    print("  word times estimated for this line, check its cues:", line); ws = [w for w in line.split() if has(w)]; n = sum(len(w) + 1 for w in ws); t, out = 0, []
    for w in ws: out.append([w, t * dur / n, (t + len(w)) * dur / n]); t += len(w) + 1
    return out

def say(line, voice, speed):
    audio, words, off = [], [], 0.0
    for r in pipe(line, voice=voice, speed=speed):
        a = r.audio.numpy()
        for t in r.tokens or []:
            if t.start_ts is not None and has(t.text): words.append([t.text, off + t.start_ts, off + (t.end_ts or t.start_ts)])
        audio.append(a); off += len(a) / SR
    a = np.concatenate(audio); loud = np.where(np.abs(a) > 0.01 * np.abs(a).max())[0]
    i0, i1 = max(0, loud[0] - int(0.01 * SR)), min(len(a), loud[-1] + int(0.04 * SR)); cut = a[i0:i1].copy(); n = int(0.005 * SR)
    cut[:n] *= np.linspace(0, 1, n); cut[-n:] *= np.linspace(1, 0, n); end = len(cut) / SR
    return cut, align(line, [[w, min(max(s - i0 / SR, 0), end), min(max(e - i0 / SR, 0), end)] for w, s, e in words], end)

def take(voice, speed):
    out, words, t = [np.zeros(int(LEAD * SR))], [], LEAD
    for k, l in enumerate(lines):
        a, ws = say(l, voice, speed); words += [{"line": k + 1, "word": w, "start": round(t + s, 3), "end": round(t + e, 3)} for w, s, e in ws]
        out += [a, np.zeros(int(GAP * SR))]; t += len(a) / SR + GAP
    return np.concatenate(out[:-1]), words

for k, v in enumerate(sys.argv[1:] or ["am_fenrir"]):
    speed = 1.2; a, w = take(v, speed); speed = round(min(1.4, max(0.9, speed * (len(a) / SR) / (count / WPS))), 3); a, w = take(v, speed)
    a = a / np.abs(a).max() * 0.89
    for name in ([("voice", "words")] if k == 0 else []) + ([(f"take_{v}",) * 2] if len(sys.argv) > 2 else []):
        sf.write(os.path.join(HERE, name[0] + ".wav"), a, SR, subtype="PCM_16"); json.dump(w, open(os.path.join(HERE, name[1] + ".json"), "w", encoding="utf-8"), indent=0)
    print(f"{v}: speed {speed}, {len(a) / SR:.1f} s, {count} words, {count / (len(a) / SR):.2f} words/s", flush=True)
