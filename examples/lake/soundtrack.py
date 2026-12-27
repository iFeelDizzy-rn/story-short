# Sound for "Who Pulled the Plug?": our own score and synthesized effects, mixed under the voice.
# usage: python soundtrack.py   -> mix.wav + stems (48 kHz, stereo). Every time below is a film frame (30 fps).
import json, os
import numpy as np
from scipy import signal
from scipy.ndimage import minimum_filter1d, uniform_filter1d
from dsp import *
import instruments as I
import sfx_gen as S

HERE = os.path.dirname(os.path.abspath(__file__)); FPS = 30.0; TOTAL = 1891; N = ns(TOTAL / FPS)
mus, fx, bed = np.zeros((2, N)), np.zeros((2, N)), np.zeros((2, N)); R = rng(1980); F = lambda f: f / FPS; m2f = I.m2f

def pk(x): return x / (np.abs(x).max() + 1e-9)
def hit(x, f, db, p=0.0, pre=0.0):
    x = pk(np.asarray(x, float)); place(fx, pan(x, p) if x.ndim == 1 else x, F(f) - pre, dbg(db))
def loop(x, a, b, db, fin=0.25, fout=0.35):
    x = st(x) / (np.std(x) + 1e-9) * 0.12; n = min(x.shape[1], ns(F(b - a))); place(bed, fades(x[:, :n], fin, fout), F(a), dbg(db))
def note(x, f, db, p=0.0): place(mus, pan(x, p) if x.ndim == 1 else x, F(f), dbg(db))

# ================================================================ score: C minor / E flat march, 120 bpm (15 frames a beat)
CH = {"Cm": (36, [60, 63, 67]), "Fm": (41, [60, 65, 68]), "G": (43, [59, 62, 67]), "Ab": (44, [60, 63, 68]), "Eb": (39, [58, 63, 67]), "Bb": (46, [58, 62, 65]), "C": (36, [60, 64, 67]), "F": (41, [60, 65, 69])}
def oompah(f0, chords, beat=15.0, db=-16, band="pluck", snare=0.0, tr=0):
    for i, c in enumerate(chords):                       # one chord = two beats
        root, tri = CH[c]; t = f0 + i * 2 * beat
        for k in range(2):
            b, o = t + k * beat, t + (k + 0.5) * beat; low = root + tr + (7 if k else 0)
            if band == "brass":
                note(I.brass(m2f(low), beat / 45, 0.75, R, "tuba"), b, db - 1, -0.15); [note(I.brass(m2f(q + tr), beat / 75, 0.55, R, "horn"), o, db - 9, 0.3) for q in tri]
            else:
                note(I.pluck(m2f(low + 12), 0.8, R, 0.7, 0.35), b, db, -0.2); [note(I.pluck(m2f(q + tr), 0.5, R, 0.45, 0.5), o, db - 6, 0.25) for q in tri]
            if snare:
                note(I.snare(0.55, R), o, db - 13 + snare, 0.1)
                if k: [note(I.snare(0.3, R, buzz=True), o + q * beat / 4, db - 17 + snare, 0.1) for q in (1, 1.5)]
def tune(f0, seq, beat=15.0, db=-17, inst="glock", tr=0, p=0.1):
    t = f0
    for m, d in seq:
        if m is not None:
            f = m2f(m + tr); L = d * beat / 30
            x = {"glock": lambda: I.glock(f * 2, 0.6, R, 1.2), "box": lambda: I.musicbox(f * 2, 0.6, R), "fife": lambda: I.fife(f * 2, L * 0.85, 0.6, R), "horn": lambda: I.brass(f, L * 0.88, 0.8, R, "horn"), "stab": lambda: I.brass(f, L * 0.8, 0.9, R, "stab"), "vibes": lambda: I.vibes(f, 0.6, R), "pluck": lambda: I.pluck(f, 0.8, R)}[inst]()
            note(x, t, db, p)
        t += d * beat
A = [(67, 1), (72, .5), (74, .5), (75, 1), (74, .5), (72, .5), (68, 1), (72, .5), (75, .5), (74, 1), (71, 1), (67, 1), (72, .5), (74, .5), (75, 1), (77, .5), (79, .5), (77, .5), (75, .5), (74, .5), (71, .5), (72, 2)]
MAJ = [(67, 1), (70, 1), (75, 1.5), (74, .5), (72, 1), (68, 1), (70, 2), (67, .5), (68, .5), (70, 1), (72, 1), (74, 1), (75, 3)]
low = lambda m, a, b, db, **k: note(I.pad([m2f(q) for q in m], F(b - a), 0.6, R, **k), a, db)
# 1 cold open: rumble under the drain, a stab on "pizza"
low([36, 43, 48, 51], 0, 100, -21, att=0.4, rel=0.5, warm=500); [note(I.timpani(m2f(36), 0.6, R), f, -19) for f in (0, 30, 60, 90)]; [note(I.pluck(m2f(m), 0.8, R), f, -14) for m, f in ((67, 66), (63, 73), (60, 80))]
note(I.brass(m2f(48), 0.35, 0.9, R, "stab"), 101, -20); note(I.brass(m2f(55), 0.35, 0.9, R, "stab"), 101, -22); note(I.cymbal(0.5, R, 1.5), 117, -22)
# 2 calm lake march, runs down as the drill jams
oompah(120, ["Eb", "Ab", "Bb", "Eb", "Cm", "Bb"], db=-17); tune(120, MAJ[:11] + [(75, 1)], db=-21)
[note(I.pluck(m2f(m), 0.7, R), 301 + i * 5, -19 - i * 2) for i, m in enumerate((55, 54, 52, 50))]
low([36, 37, 43], 346, 392, -20, att=0.7, rel=0.3, warm=420)
# 4 the race: twice as busy, stops dead at 504
oompah(390, ["Cm", "G", "Cm", "G", "Cm", "Fm", "G", "Cm", "G"][:9], beat=6.0, db=-18, band="brass", snare=3); tune(390, [(72, .5), (74, .5), (75, .5), (74, .5)] * 2 + [(77, .5), (79, .5), (80, .5), (79, .5), (75, 1), (74, 1)], beat=6.0, db=-22, inst="fife")
tune(498, [(43, 1)], db=-18, inst="pluck"); note(I.pluck(m2f(75), 0.9, R, 0.8, 0.8), 559, -15, 0.3); note(I.pluck(m2f(63), 0.7, R, 0.8), 505, -22)
# 6 down in the mine
low([48, 55, 60, 63], 600, 708, -24, att=0.8, rel=0.6, warm=600); [note(I.vibes(m2f(m), 0.5, R), 632 + i * 15, -22) for i, m in enumerate((55, 63, 60, 67, 63))]
t0, w = I.whistle([(F(642) + a, d, m, 0.8) for a, d, m in ((0, .24, 79), (.25, .24, 84), (.5, .48, 87), (1.0, .24, 86), (1.25, .24, 84), (1.5, .5, 82))], R); place(mus, pan(w, 0.2), t0, dbg(-25))
# 7-8 the flood
for i, f in enumerate(range(746, 896, 5)): k = (f - 746) / 150; note(I.pluck(m2f([36, 36, 39, 36, 41, 39][i % 6] + (0 if f < 814 else 12)), 0.8, R, 0.4, 0.7), f, -21 + 5 * k, -0.2)
low([36, 42, 48], 746, 814, -23, att=1.5, rel=0.1, warm=500); note(I.brass(m2f(48), 0.5, 1, R, "stab"), 814, -18); note(I.brass(m2f(54), 0.5, 1, R, "stab"), 814, -20)
[note(I.brass(m2f(m), 0.22, 0.8, R, "horn"), f, -23, 0.2) for m, f in ((60, 830), (63, 840), (60, 850), (67, 860), (68, 870), (72, 880))]
# 9 tea time: a music-box waltz
for i, (c, m) in enumerate(((("Eb"), 75), ("Ab", 72), ("Bb", 74), ("Eb", 70))): f = 898 + i * 30; note(I.musicbox(m2f(CH[c][0] + 24), 0.6, R), f, -17); [note(I.musicbox(m2f(q + 12), 0.5, R), f + 10 * (j + 1), -21) for j, q in enumerate(CH[c][1][1:])]; note(I.musicbox(m2f(m + 12), 0.7, R), f, -18); note(I.musicbox(m2f(m + 7), 0.6, R), f + 20, -19)
# 10 bigger, bigger: the same bar climbs with every step
for a, b, tr in ((1023, 1052, 0), (1052, 1073, 3), (1073, 1125, 6)):
    for i, f in enumerate(np.arange(a, b, 5.0)): note(I.pluck(m2f([48, 55, 60, 55][i % 4] + tr), 0.8, R, 0.4, 0.7), f, -19 + tr / 2)
    note(I.brass(m2f(43 + tr), 0.4, 0.8, R, "tuba"), a, -19)
[note(I.snare(v, R, buzz=True), t * FPS, -24) for t, v in I.snare_roll(F(1086), F(1124), 0.15, 0.9, R)]
# 11 full band
note(I.cymbal(0.8, R), 1125, -18); oompah(1125, ["Cm", "G", "Cm", "Fm", "Cm", "G"][:6], db=-17, band="brass", snare=3); tune(1125, A[:14], db=-19, inst="horn"); tune(1125, A[:14], db=-25, inst="fife", tr=0, p=-0.3)
note(I.timpani(m2f(36), 1, R), 1286, -13)
# 12 the canal: strings of plucks slow down, then race backwards into the fall
tune(1304, [(79, 1), (75, 1), (72, 1.6)], beat=11, db=-20, inst="pluck"); [note(I.pluck(m2f(m), 0.8, R), f, -19) for m, f in zip([60, 62, 63, 65, 67, 68, 70, 72, 74, 75, 77, 79, 80, 82], np.linspace(1358, 1402, 14))]
[note(I.snare(v, R, buzz=True), t * FPS, -24) for t, v in I.snare_roll(F(1372), F(1424), 0.15, 0.9, R)]
note(I.cymbal(0.9, R), 1426, -17); oompah(1426, ["C", "F"], db=-17, band="brass", snare=2); tune(1426, [(67, 1), (72, 1), (76, 1), (79, 1.1)], db=-18, inst="horn"); tune(1426, [(67, 1), (72, 1), (76, 1), (79, 1.1)], db=-24, inst="fife")
# 13-14 relief, then a golden, lazy version of the tune
low([51, 58, 63, 67], 1487, 1562, -21, att=0.9, rel=1.0, warm=900); [note(I.vibes(m2f(m), 0.5, R), f, -20) for m, f in ((70, 1539), (75, 1545), (79, 1551))]
oompah(1562, ["Eb", "Ab", "Bb", "Eb"], db=-20); tune(1562, MAJ[:9], db=-19, inst="box")
note(I.triangle(0.5, R), 1671, -24); [note(I.musicbox(m2f(q), 0.7, R), 1671, -19) for q in (75, 79, 82, 87)]
# 15 the deep
low([39, 46, 51, 54], 1686, 1752, -22, att=0.7, rel=0.6, warm=500); [note(I.vibes(m2f(m), 0.5, R), f, -20) for m, f in zip((75, 72, 68, 63, 60, 56, 51, 48), range(1711, 1751, 5))]
# 16 sneaky feet, and one last plug pulled
[note(I.pluck(m2f(m), 0.7, R), 1754 + i * 7.5, -19) for i, m in enumerate((48, 55, 51, 55, 47, 55, 50, 55))]; note(I.brass(m2f(47), 0.3, 0.6, R, "tuba", fall=-3), 1816, -21)
low([36, 43, 48, 51], 1832, 1891, -23, att=0.8, rel=0.15, warm=500); note(I.timpani(m2f(36), 0.7, R), 1858, -18)

# ================================================================ effects
def lpn(d, lo, hi, sl=0.8): return np.stack([bp(colored(ns(d), R, sl), lo, hi, 1) for _ in range(2)])
def pop(f0=420, up=2.2, d=0.12): t = tt(d); return fades(np.sin(phase(f0 * (1 + (up - 1) * (t / d) ** 0.7))) * np.exp(-t / (d * 0.35)), 0.001, 0.02)
def knock(f, tau=0.05): t = tt(0.4); return modal(0.4, [(f, 1, tau), (f * 2.4, .5, tau / 2), (f * 4.1, .25, tau / 4)], R) + lp(R.standard_normal(len(t)), 900) * np.exp(-t / 0.01) * .8
def bell(d): n = ns(d); y = np.zeros(n); [S._place_mono(y, modal(0.35, [(1450, 1, .12), (2310, .7, .08), (3720, .4, .05), (5300, .2, .03)], R), k / 13) for k in range(int(d * 13))]; return y
def rumble(d, lo=40, hi=220): return lpn(d, lo, hi, 1.4)
loop(lpn(3.9, 90, 1400, 1.0), 0, 117, -9, 0.1, 0.15); loop(S.water_bed(3.9, R, 0.7), 0, 117, -14, 0.1, 0.15)
hit(S.whoosh(0.4, R), 63, -17); hit(knock(180), 66, -16); hit(S.whoosh(0.45, R, 0.15), 97, -19); hit(knock(260, 0.03), 101, -19)
hit(S.whoosh(0.7, R, 0.25), 111, -13)
loop(S.water_bed(5.0, R, 0.5), 117, 268, -20); loop(S.bird_chirps(5.0, R, 0.6), 117, 268, -25); [hit(S.hammer_hit(R, 0.6), f, -24, 0.2) for f in (187, 202, 217)]
hit(S.splash_big(R)[: ns(0.5)], 231, -24); hit(knock(330, 0.06), 239, -11); hit(knock(300, 0.05), 243, -20)
n = ns(1.2); t = np.arange(n) / SR; rate = np.interp(t, [0, 0.85, 1.1], [1, 1, 0.12]); mot = signal.sawtooth(phase(58 * rate)) + .5 * signal.sawtooth(phase(116.7 * rate)); hit(fades(lp(mot, 700) * np.interp(t, [0, .9, 1.13], [1, 1, .2]), .1, .05), 268, -17)
hit(S.creak(0.3, R, 300, 90, S.CHAIN), 296, -17); hit(knock(95, .12) + pk(S.clink(R, 900, 0.4)) * .5, 301, -8); hit(S.bubbles(0.45, R, 14), 317, -22, 0.2); hit(pop(520, 2.6, .1), 332, -6, .1)
hit(S.chain_groan(1.3, R, .3, 1.0, 14, 30), 352, -11); hit(S.creak(1.0, R, 60, 130, S.TIMBER), 358, -15); hit(S.creak(.55, R, 500, 800, S.SMALLMETAL), 366, -25, -.3)
loop(S.water_bed(3.9, R, 1.0), 390, 504, -14); [hit(S.splash_big(R)[: ns(.35)], f, -21, p) for f, p in zip(range(392, 500, 7), [-.5, .5] * 9)]; hit(S.chain_groan(1.8, R, .3, 1, 18, 30), 428, -16); hit(S.splash_big(R), 452, -12); hit(rumble(1.8), 440, -14); hit(S.bubbles(1.2, R, 22, 160, 700, (.02, .06)), 474, -16); hit(pop(260, 2.2, .2), 499, -13)
loop(S.breeze(2.8, R), 504, 588, -17); loop(S.water_bed(2.8, R, .3), 504, 588, -25); hit(knock(210, .04), 508, -20)
hit(S.whoosh(1.5, R, .7, 120, 700, .8, .5, 0), 584, -15); loop(lp(S.water_bed(1.4, R, 1), 500), 586, 622, -17); loop(rumble(4.0, 50, 260), 612, 712, -24)
[hit(S.clink(R, f0, .16) + pk(knock(500, .02))[: ns(.16)] * .5, f, -23, p) for f, f0, p in ((625, 2400, -.4), (640, 2900, .3), (647, 2400, -.4), (662, 2700, .3), (669, 2400, -.4), (684, 2900, .3), (691, 2300, -.4))]
[hit(S.clink(R, 4200, .08), f, -25, .4) for f in (711, 722, 733)]; loop(S.bubbles(2.4, R, 30), 738, 806, -21); x = rumble(4.2, 45, 420) * np.linspace(.12, 1, ns(4.2)) ** 1.5; loop(x, 746, 872, -8, .5, 1.0); loop(S.water_bed(3.3, R, 1.2) * np.linspace(.2, 1, ns(3.3)), 760, 860, -13)
hit(knock(140, .07), 814, -7, -.3); hit(bell(2.7), 815, -17, -.2)
for f in range(818, 862, 4): hit(S.stroll_step(R), f + R.uniform(-1, 1), -23, R.uniform(-.5, .5))
hit(knock(120, .1) + pk(S.clink(R, 1100, .4)), 866, -11); hit(S.chain_groan(.9, R, .5, .9, 30, 46), 870, -18); hit(fades(lp(signal.sawtooth(phase(np.linspace(70, 130, ns(.9)))), 600), .1, .2), 870, -21)
hit(pop(900, 1.5, .09), 903, -10); hit(S.splash_big(R)[ns(.02): ns(.3)], 903, -23); hit(knock(1500, .05), 916, -21); fz = hp(R.standard_normal(ns(3.4)), 4500) * (.5 + .5 * smooth_noise(ns(3.4), R, 9)); loop(fz, 908, 1006, -29); loop(S.bubbles(3.4, R, 26, 900, 3200, (.004, .012)), 908, 1006, -27)
for a, b, lo, hi, db in ((1017, 1056, 500, 3000, -16), (1050, 1077, 350, 3600, -12), (1072, 1128, 120, 4200, -8)): loop(lpn(F(b - a), lo, hi, .7), a, b, db, .1, .15)
hit(S.wood_crack(R)[: ns(.6)], 1052, -13); hit(S.wood_crack(R), 1073, -9); hit(rumble(.9), 1094, -9); hit(S.wood_crack(R), 1099, -13)
x = lpn(6.0, 60, 1600, 1.0); m = 1 + .3 * np.sin(TAU * .9 * np.arange(ns(6.0)) / SR); loop(x * m, 1125, 1304, -9, .2, .15); loop(S.water_bed(6, R, .9), 1125, 1304, -16, .2, .15)
[hit(knock(f0, .08), f, -19, p) for f, f0, p in ((1206, 130, -.4), (1219, 150, .3), (1229, 120, -.1))]
th = tt(1.0); horn = lp(sum(signal.sawtooth(phase(np.interp(th, [0, .7, 1], [f, f, f * .72]))) for f in (196, 247)), 1500) * np.interp(th, [0, .05, .72, .95, 1], [0, 1, 1, .15, 0]); hit(horn, 1236, -17, -.3); hit(S.bubbles(.5, R, 30, 200, 700, (.02, .05)), 1262, -20, -.3)
hit(S.timber_tear(R, .8), 1262, -14); hit(S.splash_big(R), 1286, -7); hit(rumble(1.0), 1286, -8)
loop(S.water_bed(3.6, R, .4), 1302, 1412, -20); hit(S.whoosh(1.1, R, .85, 250, 2600, .8, .2)[:], 1348, -13); loop(lpn(2.2, 150, 2600, .8) * np.linspace(.1, 1, ns(2.2)) ** 1.6, 1356, 1418, -10); loop(lpn(3.2, 60, 3800, .8), 1408, 1492, -6, .35, .3); hit(rumble(1.4), 1440, -9)
loop(S.bird_chirps(2.6, R, .7), 1487, 1560, -24); loop(S.breeze(2.6, R), 1487, 1560, -23)
for i in range(6): d = .55; n = ns(d); tb = np.arange(n) / SR; a = S.vox(np.interp(tb, [0, .1, d], [150, 165, 105]) * (1 + .12 * (i - 2.5)), S.vowel_track(n, [(0, "e"), (.18, "u"), (d, "u")]), np.interp(tb, [0, .05, .2, d], [0, 1, .7, 0]), R, 1 + .03 * i, 1.2, .9); hit(a + bp(R.standard_normal(n), 900, 3500, 1) * np.interp(tb, [0, .05, d], [0, .8, 0]), 1534 + i * .8, -20, (i - 2.5) / 3)
loop(S.water_bed(4.4, R, .35), 1553, 1684, -22); loop(S.crickets(4.4, R), 1553, 1684, -33)
for i, f in enumerate((1629, 1634, 1638, 1642, 1646, 1650, 1654, 1658, 1663)): hit(pop(230 * 2 ** ([0, 2, 4, 5, 7, 9, 11, 12, 16][i] / 12), 2.3, .17), f, -10, [-.4, .4, -.5, .1, .5, -.5, 0, .5, .2][i]); hit(S.splash_big(R)[: ns(.45)], f, -23)
tq = tt(.22); hit(np.sin(phase(np.interp(tq, [0, .07, .22], [1100, 1900, 1300]) * (1 + .03 * np.sin(TAU * 38 * tq)))) * np.interp(tq, [0, .02, .16, .22], [0, 1, .7, 0]), 1667, -17, .2)
uw = lp(S.water_bed(2.5, R, .8), 420); loop(uw, 1680, 1756, -13); loop(S.bubbles(2.5, R, 9, 250, 900, (.02, .05)), 1682, 1756, -21); hit(pop(700, .6, .12), 1691, -17); tb = tt(.4); hit(np.sin(phase(np.interp(tb, [0, .4], [300, 150]) * (1 + .1 * np.sin(TAU * 24 * tb)))) * np.interp(tb, [0, .03, .4], [0, 1, 0]), 1698, -15)
tf = tt(1.4); hit(np.sin(phase(np.interp(tf, [0, 1.4], [720, 95]))) * np.interp(tf, [0, .15, 1.2, 1.4], [0, 1, .8, 0]), 1711, -21)
loop(S.crickets(2.6, R), 1751, 1828, -33); loop(S.water_bed(2.6, R, .3), 1751, 1828, -25); hit(S.whoosh(.25, R, .1), 1792, -23, .3); hit(S.clink(R, 1500, .3), 1799, -20, .4); [hit(S.whoosh(.16, R, .05, 1200, 5000), f, -23) for f in (1816, 1820, 1824, 1829, 1834, 1839, 1845)]
loop(lpn(2.2, 90, 1400, 1.0), 1826, 1891, -13, .1, .05); g = S.bubbles(1.35, R, np.linspace(10, 30, ns(1.35)), 130, 420, (.03, .09), rise=(3, 7)) * (.6 + .4 * np.sin(TAU * 7 * tt(1.35))); hit(g, 1848, -9)
kick_ = lp(R.standard_normal(ns(.35)), 500) * np.exp(-tt(.35) / .09); hit(kick_, 1286, -12)

# ================================================================ mix: voice on top, music and effects ducked while it speaks
v, sr = read_wav(os.path.join(HERE, "..", "voice", "voice.wav")); v = signal.resample_poly(v[0], SR, sr); v = np.pad(v, (0, max(0, N - len(v))))[:N]; v = st(v)
words = json.load(open(os.path.join(HERE, "..", "voice", "words.json"), encoding="utf-8")); talk = np.zeros(N)
for w in words: talk[max(0, ns(w["start"] - .08)): ns(w["end"] + .12)] = 1
talk = np.clip(uniform_filter1d(talk, ns(.18)), 0, 1); wet = make_ir(.9, 7)
mus += .13 * convolve_st(mus, wet)
v *= dbg(-15.0 - integrated(v)); vi = integrated(v)
mus *= dbg(vi - 11.0 - integrated(mus)); fxs = fx * dbg(4.5) + bed * dbg(-1.0); fxs *= dbg(vi - 9.0 - integrated(fxs))
# even out the shots, so a quiet passage still reads on a phone; shot 5 stays nearly silent on purpose
SH = json.load(open(os.path.join(HERE, "shots.json")))["shots"]
def ride(x, under, up, down):
    g = np.zeros(N)
    for s in SH:
        a, b = ns(F(s["a"])), min(N, ns(F(s["b"]))); g[a:b] = 0 if s["id"] == 5 else np.clip(vi - under - integrated(x[:, a:b]), down, up)
    return x * dbg(uniform_filter1d(g, ns(.35), mode="nearest"))
mus = ride(mus, 10.5, 7, -2); fxs = ride(fxs, 9.5, 5, -1)
mus *= dbg(-3.0 * talk); fxs *= dbg(-2.5 * talk)
end = np.ones(N); end[-ns(.05):] = np.linspace(1, 0, ns(.05)); mix = (v + mus + fxs) * end
def limit(x, ceil=-1.4):
    c = dbg(ceil); up = np.abs(signal.resample_poly(x, 4, 1, axis=1)).max(0).reshape(-1, 4).max(1)[: x.shape[1]]; g = np.minimum(1, c / np.maximum(up, 1e-9)); w = ns(.004); return x * uniform_filter1d(minimum_filter1d(g, 2 * w + 1), w)
G = 0.0
for _ in range(4): y = limit(mix * dbg(G)); G += -14.0 - integrated(y)
y = limit(mix * dbg(G)); write_wav(os.path.join(HERE, "mix.wav"), y)
for k, x in (("voice", v), ("music", mus), ("sfx", fxs)): write_wav(os.path.join(HERE, f"stem_{k}.wav"), x * dbg(G))
print(f"length {y.shape[1] / SR:.3f}s  mix {integrated(y):.1f} LUFS  true peak {true_peak(y):.1f} dBTP  LRA {lra(y):.1f}")
print("shot   voice  music   sfx  (LUFS)")
for s in json.load(open(os.path.join(HERE, "shots.json")))["shots"]:
    a, b = ns(F(s["a"])), ns(F(s["b"])); print(f"{s['id']:>4} " + " ".join(f"{integrated(x[:, a:b] * dbg(G)):6.1f}" for x in (v, mus, fxs)))
