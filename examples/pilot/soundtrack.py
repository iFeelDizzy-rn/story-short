"""This film's sound. usage: python audio/score.py -> audio/mix.wav + stems
Music comes from each shot's "mood" in plan.json. Effects below: one line per thing the viewer sees happen."""
from studio import *
score_from_plan()
A = lambda i: SHOTS[str(i)]["a"]; B = lambda i: SHOTS[str(i)]["b"]
def ding(f=1760, d=0.9): return modal(d, [(f, 1, .3), (f * 2.76, .5, .14), (f * 5.4, .25, .06)], R)
def rustle(d=0.25): n = ns(d); return bp(R.standard_normal(n), 1500, 7000, 1) * np.abs(np.interp(np.arange(n), np.linspace(0, n, 14), R.uniform(0.1, 1, 14))) * np.linspace(1, 0.1, n)
def thud(f=80): return lp(knock(f, .12), 700)
def crowd(f, n=5, db=-15): [hit(S.whoa(R), f + i * 2, db - 1.5 * (i % 3), float(R.uniform(-.7, .7))) for i in range(n)]
def engine(d, f0=62, f1=62):   # small old piston engine, slightly uneven
    t = tt(d); fr = np.interp(t, [0, d], [f0, f1]) * (1 + .03 * np.sin(TAU * 5.3 * t)); return lp(signal.sawtooth(phase(fr)) * (.65 + .35 * np.sin(phase(fr / 4))) + .25 * R.standard_normal(len(t)), 900)
def fly(a, b, db, f0=62, f1=62): loop(engine((b - a) / 30 + .3, f0, f1), a, b, db, .12, .2)
def baa(d=.7):   # sheep: buzzy voice with a fast wobble
    t = tt(d); f = np.interp(t, [0, .1, d], [300, 340, 270]) * (1 + .05 * np.sin(TAU * 8 * t)); x = signal.sawtooth(phase(f)); return (bp(x, 500, 1100, 1) + .6 * bp(x, 1400, 2500, 1)) * (.6 + .4 * np.sin(TAU * 8 * t)) * np.interp(t, [0, .05, .75 * d, d], [0, 1, .8, 0])
c2, c3a, c3b, c5, c6, c8 = cue("2:but"), cue("3:doors"), cue("3:and"), cue("5:vanishes"), cue("6:floor"), cue("8:and"); c10, c14a, c14b, c15, c16, c17 = cue("10:And"), cue("14:you"), cue("14:but#2"), cue("15:and"), cue("16:day"), cue("17:and")
for a, b in ((A(1), B(1)), (A(9), B(9)), (A(11), B(11))): loop(S.breeze(5, R), a, b, -27); loop(S.bird_chirps(5, R), a, b, -28)
loop(S.breeze(4, R), A(10), B(10), -26); loop(S.breeze(5, R), A(4), c5, -28)
# 1 landing, two bounces, the sheep
L = cue("1:lands"); fly(A(1), B(1), -19, 92, 58); hit(thud(85), L, -8); hit(S.creak(.3, R, 300, 90, S.CHAIN), L + 1, -16); hit(thud(100), L + 13, -13); hit(baa(), cue("1:California") + 6, -17, .4)
# 2 begging; stamp x3
for w in ("2:government", "2:look", "2:no"): hit(S.whoosh(.2, R), cue(w) - 7, -20); hit(knock(95, .1), cue(w), -9); hit(rustle(.12), cue(w) + 1, -19)
# 3 hubcap falls and rolls; door rattles; drips
BK = cue("3:bucks"); hit(S.creak(.4, R, 300, 90, S.CHAIN), BK - 6, -19); hit(ding(1240, .8), BK + 9, -10); [hit(S.clink(R, 1600, .1), BK + 14 + k * 4, -21 - k) for k in range(5)]
[hit(knock(210, .03), c3a + k * 5, -17) for k in range(5)]; hit(S.creak(.5, R, 500, 800, S.SMALLMETAL), cue("3:wire") - 3, -17); [hit(pop(620, 1.9, .09), k, -12) for k in range(c3b + 12, B(3), 13)]
# 4 smile, wave
hit(ding(2093, .8), cue("4:Fine") - 2, -20); hit(ding(1568, 1.0), cue("4:Perfect") - 1, -15); hit(S.whoosh(.25, R), cue("4:And") - 3, -21)
# 5 take-off; cloud; the wrong way
fly(A(5), c5, -16, 58, 84); fly(c5, cue("5:clouds") + 4, -20, 84, 80); fly(cue("5:clouds") + 4, cue("5:goes") - 3, -30, 74, 74); fly(cue("5:goes") - 3, B(5), -18, 80, 92)
hit(lpn(.5, 400, 3000).mean(0) * np.hanning(ns(.5)), cue("5:clouds") - 4, -17); hit(pop(330, 2.2), c5 + 5, -13); hit(S.whoosh(.5, R), cue("5:goes") - 4, -15); hit(horn(.7), cue("5:exact"), -19)
# 6 engine hum, fuel slosh
fly(A(6), c8, -27, 60, 60); hit(slide(.35, 520, 260), cue("6:looks"), -19); [hit(S.splash_big(R)[: ns(.25)], k, -19) for k in range(c6, B(6), 17)]
# 7 sparks, firework
fz = hp(R.standard_normal(ns(1.7)), 4500) * (.5 + .5 * smooth_noise(ns(1.7), R, 9)); loop(fz, A(7), B(7), -25); F = cue("7:firework"); hit(slide(.3, 400, 1500), F - 11, -18); hit(thud(70), F - 1, -8); [hit(ding(float(R.uniform(2400, 4200)), .25), F + 2 + k * 2, -23, float(R.uniform(-.6, .6))) for k in range(7)]
# 8 screwdriver, stab, drain
hit(S.clink(R, 2100, .25), cue("8:screwdriver") - 4, -13); hit(S.whoosh(.2, R), cue("8:stabs") - 6, -17); hit(S.wood_crack(R)[: ns(.6)], cue("8:stabs"), -9); hit(thud(110), cue("8:stabs"), -10); hit(gurgle(1.0), cue("8:stabs") + 8, -17)
fly(c8, B(8), -23, 66, 66); loop(lpn(3.5, 500, 4500), c8, B(8), -22); hit(S.bubbles(1.0, R, 18, 200, 900), c8, -19)
# 9 rolls in, engine coughs out, hops down
fly(A(9), cue("9:lands") + 14, -18, 66, 40); hit(thud(75), cue("9:lands") + 14, -15); hit(S.creak(.35, R, 500, 800, S.SMALLMETAL), cue("9:climbs") - 9, -16); hit(thud(120), cue("9:climbs") + 9, -13)
# 10 one bird, then the compass
hit(S.bird_chirps(1.2, R), cue("10:Ireland") + 10, -24, .4); [hit(S.clink(R, 2600, .08), k, -18) for k in range(c10 + 2, c10 + 26, 8)]
# 11 sheep has the last word
hit(baa(.6), cue("11:bad") - 14, -21, .1)
# 12-14 kitchen
[hit(pop(500, .8, .07), cue("12:no") + k * 9, -19, -.2) for k in range(3)]; hit(rustle(.15), cue("13:wanted") - 8, -20); hit(pop(420, 2), cue("13:wanted") - 6, -14); hit(thud(85), cue("13:trouble"), -10)
hit(pop(900, .5, .08), cue("14:broccoli") - 13, -19); hit(pop(360, 2.6), cue("14:broccoli") - 1, -8); hit(ding(1760, .7), cue("14:broccoli") + 1, -18); [hit(pop(300, 1.3, .06), c14a + 3 + k * 12, -22, -.2) for k in range(3)]; hit(pop(420, 2), c14b, -15); crowd(cue("14:laugh") - 1, 2, -17)
# 15 telegram, typewriter, pencil crosses
hit(rustle(2.0), A(15) + 4, -19); [hit(S.clink(R, 2900, .04), k, -26) for k in range(A(15) + 4, c15 - 6, 4)]; loop(S.water_bed(3, R, .7), c15, c16, -24); FT = cue("15:flying") - 4; [hit(rustle(.1), FT + int(k * (B(15) - 3 - FT) / 13), -17) for k in range(13)]
# 16 last cross, ship's horn
hit(rustle(.12), cue("16:out") - 5, -15); hit(ding(1568, 1.0), cue("16:out") + 3, -13); loop(S.water_bed(3, R, .9), c16, B(16), -23); hit(lp(horn(1.3), 500), c16 + 6, -18)
# 17 parade, newspaper, last ding
crowd(A(17) + 4, 8, -15); loop(S.applause(5, R), A(17), c17, -20); loop(S.applause(4, R), c17, B(17), -27); hit(S.whoosh(.45, R), c17 + 6, -14); hit(rustle(.3), cue("17:headline") - 2, -14); hit(slide(.4, 300, 760), cue("17:backwards"), -17); hit(ding(1760, 1.3), cue("17:backwards") + 14, -13)
finish()
