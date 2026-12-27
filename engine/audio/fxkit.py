"""Shared sound helpers for story shorts: from fxkit import *"""
from studio import *
A = lambda i: SHOTS[str(i)]["a"]; B = lambda i: SHOTS[str(i)]["b"]
def ding(f=1760, d=0.9): return modal(d, [(f, 1, .3), (f * 2.76, .5, .14), (f * 5.4, .25, .06)], R)
def rustle(d=0.25): n = ns(d); return bp(R.standard_normal(n), 1500, 7000, 1) * np.abs(np.interp(np.arange(n), np.linspace(0, n, 14), R.uniform(0.1, 1, 14))) * np.linspace(1, 0.1, n)
def thud(f=80): return lp(knock(f, .12), 700)
def crowd(f, n=5, db=-15): [hit(S.whoa(R), f + i * 2, db - 1.5 * (i % 3), float(R.uniform(-.7, .7))) for i in range(n)]
def laugh(a, b, n=4, db=-19):   # short "ha" voices, spread out
    for i in range(n): [hit(S.oof(R)[: ns(.16)], k, db - (i % 3), (i / max(1, n - 1) - .5) * 1.2) for k in range(int(a) + i * 2, int(b), 7 + i % 3)]
def engine(d, f0=62, f1=62): t = tt(d); fr = np.interp(t, [0, d], [f0, f1]) * (1 + .03 * np.sin(TAU * 5.3 * t)); return lp(signal.sawtooth(phase(fr)) * (.65 + .35 * np.sin(phase(fr / 4))) + .25 * R.standard_normal(len(t)), 900)
def motor(a, b, db, f0=46, f1=46): loop(engine((b - a) / 30 + .3, f0, f1), a, b, db, .12, .2)
def coins(f, n=5, db=-18, gap=3, p=0.0): [hit(S.clink(R, float(R.uniform(2300, 3300)), .16), f + k * gap, db - (k % 3), p) for k in range(n)]
def steps(a, b, gap=8, db=-24, p=0.0): [hit(S.stroll_step(R), k, db, p) for k in range(int(a), int(b), gap)]
def march(a, b, db=-17, gap=14): [hit(S.boot(R), k + j, db - 2 * j, (j - 1) * .3) for k in range(int(a), int(b), gap) for j in range(3)]
def squeak(d=.16, f=2300): t = tt(d); return np.sin(phase(np.interp(t, [0, d * .4, d], [f, f * 1.35, f * .9]) * (1 + .02 * np.sin(TAU * 38 * t)))) * np.hanning(len(t))
def squeaks(a, b, n, db=-25): [hit(squeak(float(R.uniform(.08, .17)), float(R.uniform(1900, 3100))), a + (b - a) * k / n, db - float(R.uniform(0, 3)), float(R.uniform(-.7, .7))) for k in range(n)]
def bark(): t = tt(.17); f = np.interp(t, [0, .04, .17], [330, 520, 240]); return lp(signal.sawtooth(phase(f)) + .5 * R.standard_normal(len(t)), 1900) * np.interp(t, [0, .015, .09, .17], [0, 1, .6, 0])
def sizzle(d): return hp(R.standard_normal(ns(d)), 4500) * (.5 + .5 * smooth_noise(ns(d), R, 9))
def wind(a, b, db=-22): loop(S.breeze((b - a) / 30 + .4, R), a, b, db)
def day(a, b, db=-28): wind(a, b, db + 1); loop(S.bird_chirps((b - a) / 30 + .4, R), a, b, db)
def swish(f, db=-18, d=.25): hit(S.whoosh(d, R), f, db)
def scratch(f, n=5, db=-20, gap=4): [hit(rustle(.09), f + k * gap, db) for k in range(n)]
