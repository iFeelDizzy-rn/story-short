"""The sound desk: helpers, music moods and effects, plus the final mix. score.py imports * from here, adds sounds, calls finish().
All times are film frames; levels are dB. Music: mood(name, a, b). Effects: hit(sound, frame, dB, pan) and loop(noise, a, b, dB)."""
import json, os, re
import numpy as np
from scipy import signal
from scipy.ndimage import minimum_filter1d, uniform_filter1d
from dsp import *
import instruments as I
import sfx_gen as S
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE); FILM = json.load(open(os.path.join(ROOT, "src", "film.json"), encoding="utf-8"))
FPS, TOTAL = 30.0, FILM["total"]; N = ns(TOTAL / FPS); mus, fx, bed = np.zeros((2, N)), np.zeros((2, N)), np.zeros((2, N)); R = rng(1980); F = lambda f: f / FPS; m2f = I.m2f
SHOTS = {s["id"]: s for s in FILM["shots"]}; _c = lambda s: re.sub(r"[^a-z0-9]", "", s.lower())
def cue(p):
    """frame of a word, same syntax as plan.json: cue("7:alarm"), cue("3"), cue("3:the#2")"""
    m = re.fullmatch(r"(\d+)(?::([^#]+))?(?:#(\d+))?", p); return [w for w in FILM["words"] if w[0] == int(m[1]) and (not m[2] or _c(w[1]) == _c(m[2]))][int(m[3] or 1) - 1][2]
def pk(x): return x / (np.abs(x).max() + 1e-9)
def _in(buf, x, t, g):   # sounds may start before 0 or end after the film
    i = ns(max(t, 0)) if t >= 0 else 0; x = x[:, max(0, ns(-t)) if t < 0 else 0:][:, :max(0, buf.shape[1] - i)]
    if x.shape[1]: buf[:, i:i + x.shape[1]] += x * g
def hit(x, f, db, p=0.0): x = pk(np.asarray(x, float)); _in(fx, pan(x, p) if x.ndim == 1 else x, F(f), dbg(db))
def loop(x, a, b, db, fin=0.25, fout=0.35):
    x = st(x) / (np.std(x) + 1e-9) * 0.12; n = ns(F(b - a)); x = np.tile(x, (1, -(-n // x.shape[1])))[:, :n]; _in(bed, fades(x, fin, fout), F(a), dbg(db))
def note(x, f, db, p=0.0): _in(mus, pan(x, p) if x.ndim == 1 else x, F(f), dbg(db))

# ---------------- music ----------------
CH = {"Cm": (36, [60, 63, 67]), "Fm": (41, [60, 65, 68]), "G": (43, [59, 62, 67]), "Ab": (44, [60, 63, 68]), "Eb": (39, [58, 63, 67]), "Bb": (46, [58, 62, 65]), "C": (36, [60, 64, 67]), "F": (41, [60, 65, 69])}
def oompah(f0, chords, beat=15.0, db=-16, band="pluck", snare=0.0, tr=0):
    for i, c in enumerate(chords):                       # one chord = two beats
        root, tri = CH[c]; t = f0 + i * 2 * beat
        for k in range(2):
            b, o = t + k * beat, t + (k + 0.5) * beat; low_ = root + tr + (7 if k else 0)
            if band == "brass":
                note(I.brass(m2f(low_), beat / 45, 0.75, R, "tuba"), b, db - 1, -0.15); [note(I.brass(m2f(q + tr), beat / 75, 0.55, R, "horn"), o, db - 9, 0.3) for q in tri]
            else:
                note(I.pluck(m2f(low_ + 12), 0.8, R, 0.7, 0.35), b, db, -0.2); [note(I.pluck(m2f(q + tr), 0.5, R, 0.45, 0.5), o, db - 6, 0.25) for q in tri]
            if snare:
                note(I.snare(0.55, R), o, db - 13 + snare, 0.1)
                if k: [note(I.snare(0.3, R, buzz=True), o + q * beat / 4, db - 17 + snare, 0.1) for q in (1, 1.5)]
def tune(f0, seq, beat=15.0, db=-17, inst="glock", tr=0, p=0.1, end=1e9):
    t = f0
    for m, d in seq:
        if m is not None and t < end - 3:
            f = m2f(m + tr); L_ = d * beat / 30
            note({"glock": lambda: I.glock(f * 2, 0.6, R, 1.2), "box": lambda: I.musicbox(f * 2, 0.6, R), "fife": lambda: I.fife(f * 2, L_ * 0.85, 0.6, R), "horn": lambda: I.brass(f, L_ * 0.88, 0.8, R, "horn"), "stab": lambda: I.brass(f, L_ * 0.8, 0.9, R, "stab"), "vibes": lambda: I.vibes(f, 0.6, R), "pluck": lambda: I.pluck(f, 0.8, R)}[inst](), t, db, p)
        t += d * beat
def low(m, a, b, db, **k): note(I.pad([m2f(q) for q in m], F(b - a), 0.6, R, **k), a, db)
MIN = [(67, 1), (72, .5), (74, .5), (75, 1), (74, .5), (72, .5), (68, 1), (72, .5), (75, .5), (74, 1), (71, 1), (67, 1), (72, .5), (74, .5), (75, 1), (77, .5), (79, .5), (77, .5), (75, .5), (74, .5), (71, .5), (72, 2)]
MAJ = [(67, 1), (70, 1), (75, 1.5), (74, .5), (72, 1), (68, 1), (70, 2), (67, .5), (68, .5), (70, 1), (72, 1), (74, 1), (75, 3)]
def _fill(prog, a, b, beat): return [prog[i % len(prog)] for i in range(max(1, round((b - a) / (2 * beat))))]
def mood(name, a, b):
    """music for frames a..b: opening calm chase stop mystery tension waltz climb full relief lazy deep sneaky silence"""
    n = b - a
    if name == "opening": low([36, 43, 48, 51], a, b - 8, -21, att=.4, rel=.5, warm=500); [note(I.timpani(m2f(36), .6, R), f, -19) for f in np.arange(a, b - 20, 30)]; [note(I.pluck(m2f(m), .8, R), a + n * .55 + i * 7, -14) for i, m in enumerate((67, 63, 60))]
    elif name == "calm": oompah(a + 3, _fill(["Eb", "Ab", "Bb", "Eb", "Cm", "Bb"], a + 3, b, 15), db=-17); tune(a + 3, MAJ * 2, db=-21, end=b)
    elif name == "chase": oompah(a, _fill(["Cm", "G", "Cm", "G", "Cm", "Fm", "G", "Cm"], a, b, 6), beat=6, db=-18, band="brass", snare=3); tune(a, [(72, .5), (74, .5), (75, .5), (74, .5), (72, .5), (74, .5), (75, .5), (74, .5), (77, .5), (79, .5), (80, .5), (79, .5), (75, 1), (74, 1)] * 4, beat=6, db=-22, inst="fife", end=b)
    elif name == "stop": note(I.pluck(m2f(63), .7, R, .8), a + 1, -20); note(I.pluck(m2f(75), .9, R, .8, .8), a + n * .7, -15, .3)
    elif name == "mystery": low([48, 55, 60, 63], a + 4, b, -24, att=.8, rel=.6, warm=600); [note(I.vibes(m2f([55, 63, 60, 67, 63, 58][i % 6]), .5, R), f, -22) for i, f in enumerate(np.arange(a + 24, b - 10, 15))]
    elif name == "tension":
        for i, f in enumerate(np.arange(a, b, 5)): k = (f - a) / n; note(I.pluck(m2f([36, 36, 39, 36, 41, 39][i % 6] + (12 if k > .5 else 0)), .8, R, .4, .7), f, -21 + 5 * k, -.2)
        low([36, 42, 48], a, b, -23, att=min(1.5, F(n) / 3), rel=.1, warm=500)
    elif name == "waltz":
        for i, f in enumerate(np.arange(a + 1, b - 12, 30)):
            c, m = [("Eb", 75), ("Ab", 72), ("Bb", 74), ("Eb", 70)][i % 4]; note(I.musicbox(m2f(CH[c][0] + 24), .6, R), f, -17); [note(I.musicbox(m2f(q + 12), .5, R), f + 10 * (j + 1), -21) for j, q in enumerate(CH[c][1][1:])]; note(I.musicbox(m2f(m + 12), .7, R), f, -18)
    elif name == "climb":
        for i, f in enumerate(np.arange(a, b, 5)): note(I.pluck(m2f([48, 55, 60, 55][i % 4] + 3 * int(3 * (f - a) / n)), .8, R, .4, .7), f, -19 + 1.5 * int(3 * (f - a) / n))
        [note(I.brass(m2f(43 + 3 * q), .4, .8, R, "tuba"), a + q * n / 3, -19) for q in range(3)]; [note(I.snare(v, R, buzz=True), t * FPS, -24) for t, v in I.snare_roll(F(b - min(38, n / 2)), F(b - 1), .15, .9, R)]
    elif name == "full": note(I.cymbal(.8, R), a, -18); oompah(a, _fill(["Cm", "G", "Cm", "Fm", "Cm", "G"], a, b, 15), db=-17, band="brass", snare=3); tune(a, MIN, db=-19, inst="horn", end=b); tune(a, MIN, db=-25, inst="fife", p=-.3, end=b)
    elif name == "relief": low([51, 58, 63, 67], a, b + 8, -21, att=.9, rel=1.0, warm=900); [note(I.vibes(m2f(m), .5, R), b - 18 + i * 6, -20) for i, m in enumerate((70, 75, 79))]
    elif name == "lazy": oompah(a + 4, _fill(["Eb", "Ab", "Bb", "Eb"], a + 4, b, 15), db=-20); tune(a + 4, MAJ * 2, db=-19, inst="box", end=b)
    elif name == "deep": low([39, 46, 51, 54], a, b, -22, att=.7, rel=.6, warm=500); [note(I.vibes(m2f(m), .5, R), a + n * .4 + i * 6, -20) for i, m in enumerate((75, 72, 68, 63, 60, 56, 51, 48)) if a + n * .4 + i * 6 < b]
    elif name == "sneaky": [note(I.pluck(m2f([48, 55, 51, 55, 47, 55, 50, 55][i % 8]), .7, R), f, -19) for i, f in enumerate(np.arange(a + 3, b - 5, 7.5))]
    elif name not in ("silence", ""): raise SystemExit(f"unknown mood {name!r}")
def score_from_plan():
    """each shot's "mood" in plan.json; neighbours with the same mood become one piece"""
    G = []
    for s in sorted((s for s in FILM["shots"] if not s.get("overlay")), key=lambda s: s["a"]):
        if G and G[-1][0] == s["mood"]: G[-1][2] = s["b"]
        else: G.append([s["mood"], s["a"], s["b"]])
    for g in G: mood(*g)

# ---------------- effects (more in sfx_gen.py: S.whoosh, S.splash_big, S.water_bed, S.creak, S.bird_chirps, S.applause ...) ----------------
def lpn(d, lo, hi, sl=0.8): return np.stack([bp(colored(ns(d), R, sl), lo, hi, 1) for _ in range(2)])
def pop(f0=420, up=2.2, d=0.12): t = tt(d); return fades(np.sin(phase(f0 * (1 + (up - 1) * (t / d) ** 0.7))) * np.exp(-t / (d * 0.35)), 0.001, 0.02)
def knock(f=180, tau=0.05): t = tt(0.4); return modal(0.4, [(f, 1, tau), (f * 2.4, .5, tau / 2), (f * 4.1, .25, tau / 4)], R) + lp(R.standard_normal(len(t)), 900) * np.exp(-t / 0.01) * .8
def bell(d=2.0):
    y = np.zeros(ns(d)); [S._place_mono(y, modal(0.35, [(1450, 1, .12), (2310, .7, .08), (3720, .4, .05), (5300, .2, .03)], R), k / 13) for k in range(int(d * 13))]; return y
def rumble(d=2.0, lo=40, hi=220): return lpn(d, lo, hi, 1.4)
def horn(d=1.0): t = tt(d); return lp(sum(signal.sawtooth(phase(np.interp(t, [0, .7 * d, d], [f, f, f * .72]))) for f in (196, 247)), 1500) * np.interp(t, [0, .05, .72 * d, .95 * d, d], [0, 1, 1, .15, 0])
def gurgle(d=1.35): return S.bubbles(d, R, np.linspace(10, 30, ns(d)), 130, 420, (.03, .09), rise=(3, 7)) * (.6 + .4 * np.sin(TAU * 7 * tt(d)))
def slide(d=1.0, hi=720, lo=95): t = tt(d); return np.sin(phase(np.interp(t, [0, d], [hi, lo]))) * np.interp(t, [0, .1 * d, .85 * d, d], [0, 1, .8, 0])
TAU = 2 * np.pi

# ---------------- mix: voice on top, music and effects ducked while it speaks, every shot evened out ----------------
def finish():
    global mus
    v, sr = read_wav(os.path.join(ROOT, "voice", "voice.wav")); v = signal.resample_poly(v[0], SR, sr); v = st(np.pad(v, (0, max(0, N - len(v))))[:N])
    talk = np.zeros(N)
    for w in json.load(open(os.path.join(ROOT, "voice", "words.json"), encoding="utf-8")): talk[max(0, ns(w["start"] - .08)): ns(w["end"] + .12)] = 1
    talk = np.clip(uniform_filter1d(talk, ns(.18)), 0, 1); m = mus + .13 * convolve_st(mus, make_ir(.9, 7)); v = v * dbg(-15.0 - integrated(v)); vi = integrated(v); loud = lambda x: np.abs(x).max() > 1e-6
    if loud(m): m = m * dbg(vi - 11.0 - integrated(m))
    s_ = fx * dbg(4.5) + bed * dbg(-1.0)
    if loud(s_): s_ = s_ * dbg(vi - 9.0 - integrated(s_))
    main = [s for s in FILM["shots"] if not s.get("overlay")]
    def ride(x, under, up, down):
        g = np.zeros(N)
        for s in main:
            a, b = ns(F(s["a"])), min(N, ns(F(s["b"]))); q = integrated(x[:, a:b]) if loud(x[:, a:b]) else -99; g[a:b] = 0 if s["id"] in FILM["quiet"] or not q > -60 else np.clip(vi - under - q, down, up)
        return x * dbg(uniform_filter1d(g, ns(.35), mode="nearest"))
    m, s_ = ride(m, 10.5, 7, -2) * dbg(-3.0 * talk), ride(s_, 9.5, 5, -1) * dbg(-2.5 * talk); end = np.ones(N); end[-ns(.05):] = np.linspace(1, 0, ns(.05)); mix = (v + m + s_) * end
    def limit(x, ceil=-1.4):
        c = dbg(ceil); up = np.abs(signal.resample_poly(x, 4, 1, axis=1)).max(0).reshape(-1, 4).max(1)[: x.shape[1]]; g = np.minimum(1, c / np.maximum(up, 1e-9)); w = ns(.004); return x * uniform_filter1d(minimum_filter1d(g, 2 * w + 1), w)
    G = 0.0
    for _ in range(5): y = limit(mix * dbg(G)); G += -14.0 - integrated(y)
    y = limit(mix * dbg(G)); write_wav(os.path.join(HERE, "mix.wav"), y)
    for k, x in (("voice", v), ("music", m), ("sfx", s_)): write_wav(os.path.join(HERE, f"stem_{k}.wav"), x * dbg(G))
    print(f"length {y.shape[1] / SR:.3f} s  mix {integrated(y):.1f} LUFS  true peak {true_peak(y):.1f} dBTP\nshot   voice  music   sfx  (LUFS; music and sfx should sit 9-14 under the voice)")
    for s in main: a, b = ns(F(s["a"])), ns(F(s["b"])); print(f"{s['id']:>4} " + " ".join(f"{integrated(x[:, a:b] * dbg(G)):6.1f}" if loud(x[:, a:b]) else "  none" for x in (v, m, s_)))
