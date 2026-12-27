"""Listens to voice.wav with Whisper and compares it with the script: wrong or missing words, timing, long pauses.
run with the voice environment:  & "$HOME/.story-short/voice/Scripts/python.exe" voice/check_voice.py"""
import difflib, json, os, re
os.environ.setdefault("HF_HOME", os.path.join(os.path.expanduser("~"), ".story-short", "voice", "hf")); os.environ.setdefault("HF_HUB_OFFLINE", "1")
import numpy as np, soundfile as sf
from num2words import num2words
from scipy.signal import resample_poly
from faster_whisper import WhisperModel
HERE = os.path.dirname(os.path.abspath(__file__))
def norm(s):
    ws = re.findall(r"[a-z0-9']+", s.lower().replace("’", "'").replace(",", "").replace("-", " "))
    return " ".join(num2words(int(w)).replace("-", " ").replace(",", "") if w.isdigit() else w for w in ws).split()
W = json.load(open(os.path.join(HERE, "words.json"), encoding="utf-8")); script = norm(" ".join(w["word"] for w in W))
x, sr = sf.read(os.path.join(HERE, "voice.wav"), dtype="float32"); x = resample_poly(x, 2, 3).astype(np.float32)   # 24 -> 16 kHz
segs, _ = WhisperModel("small.en", device="cpu", compute_type="int8", cpu_threads=8).transcribe(x, word_timestamps=True, beam_size=5)
heard = [(n, w.start) for s in segs for w in s.words for n in norm(w.word)]; hw = [h[0] for h in heard]
sm = difflib.SequenceMatcher(None, script, hw, autojunk=False)
print(f"{sum(b.size for b in sm.get_matching_blocks())}/{len(script)} words heard as written; script -> heard:", [(" ".join(script[a:b]), " ".join(hw[c:d])) for op, a, b, c, d in sm.get_opcodes() if op != "equal"])
ks = [(n, w["start"]) for w in W for n in norm(w["word"])]; d = sorted(abs(ks[b.a + i][1] - heard[b.b + i][1]) for b in sm.get_matching_blocks() for i in range(b.size))
print(f"word starts agree: median {d[len(d) // 2] * 1000:.0f} ms, 95% within {d[int(len(d) * .95)] * 1000:.0f} ms; pauses over 0.4 s:", [(a["word"], b["word"], round(b["start"] - a["end"], 2)) for a, b in zip(W, W[1:]) if b["start"] - a["end"] > 0.4])
