"""This film's sound. usage: python audio/score.py -> audio/mix.wav + stems
Music comes from each shot's "mood" in plan.json. Effects below: one line per thing the viewer sees happen."""
from studio import *
score_from_plan()
A = lambda i: SHOTS[str(i)]["a"]; B = lambda i: SHOTS[str(i)]["b"]
def ding(f=1760, d=0.9): return modal(d, [(f, 1, .3), (f * 2.76, .5, .14), (f * 5.4, .25, .06)], R)
def rustle(d=0.25): n = ns(d); return bp(R.standard_normal(n), 1500, 7000, 1) * np.abs(np.interp(np.arange(n), np.linspace(0, n, 14), R.uniform(0.1, 1, 14))) * np.linspace(1, 0.1, n)
def thud(f=80): return lp(knock(f, .12), 700)
def crowd(f, n=5, db=-15): [hit(S.whoa(R), f + i * 2, db - 1.5 * (i % 3), float(R.uniform(-.7, .7))) for i in range(n)]
def under(a, b, db=-22): loop(lp(S.water_bed((b - a) / 30 + .3, R, .6), 420), a, b, db); loop(S.bubbles((b - a) / 30 + .3, R, 9, 160, 620, (.02, .06)), a, b, db - 3)
c3, c10, c16, c18 = cue("3:and"), cue("10:with"), cue("16:Hes"), cue("18:looks")
# open air
for a, b in ((A(1), B(1)), (A(2), B(2)), (c3, B(3)), (A(16), B(16)), (A(17), B(17)), (A(18), B(18))): loop(S.breeze(4, R), a, b, -27); loop(S.bird_chirps(4, R), a, b, -28)
for i in (4, 5, 6, 7, 8): loop(S.breeze(5, R), A(i), B(i), -28)
# 1 heavy boots; 2 the drop; 3 crack and lean
for k in range(5): hit(thud(95), A(1) + 26 * k, -11); hit(S.clink(R, 1500, .15), A(1) + 26 * k + 2, -23)
bell_ = bell(2.2); hit(bell_, A(1) + 40, -24, -.3)
hit(rumble(.7), cue("2:giant"), -13); hit(rumble(1.2), cue("2:sinking"), -8); hit(knock(60, .16), cue("2:sinking") + 5, -8)
hit(S.wood_crack(R), cue("3:walls") - 3, -9); hit(S.wood_crack(R)[: ns(.6)], cue("3:cracking"), -12); hit(rumble(1.0), cue("3:walls"), -15)
hit(S.creak(1.4, R, 60, 130, S.TIMBER), cue("3:slowly") - 6, -11); hit(rumble(1.6), cue("3:slowly"), -13)
# 4 digging, then water; 5 pump
F4 = cue("4:fills")
for k in range(A(4) + 6, F4 - 16, 15): hit(lpn(.16, 500, 3000).mean(0), k, -16); hit(thud(140), k + 8, -20)
hit(S.bubbles(1.6, R, 26, 180, 900), F4 - 14, -14); hit(gurgle(1.3), F4 - 6, -12); hit(pop(330, 1.8), cue("4:water") + 4, -13)
P, W, RB = cue("5:pump"), cue("5:water"), cue("5:right")
for i, k in enumerate(range(P - 6, RB - 6, 5)): hit(knock(150 if i % 2 else 110, .05), k, -14, -.2)
loop(S.water_bed(2, R, 1), P - 4, RB - 4, -20); hit(horn(.7), RB - 6, -17, -.2); hit(gurgle(1.0), RB - 4, -11); hit(pop(260, .5), RB + 9, -15, -.2)
# 6 idea; 7 silence, then one cap-under stare
hit(ding(2093, 1.0), cue("6:Get") - 2, -14); hit(rustle(.2), A(6) + 6, -23); hit(lp(S.breeze(1.2, R, 1.6), 1500), A(7) + 28, -19); hit(knock(420, .03), A(7) + 18, -24); hit(pop(300, 1.4), cue("7:Sir") - 3, -20)
# 8 pops up, jumps in, gone
C, H, D = cue("8:climbs"), cue("8:hole"), cue("8:disappears")
hit(pop(260, 2.2), A(8), -13); hit(S.clink(R, 1300, .2), A(8) + 5, -20); hit(S.whoosh(.35, R), C - 2, -17); hit(S.splash_big(R), H - 4, -10); hit(S.bubbles(1.2, R, 18, 160, 700), D - 4, -14)
# 9 muffled, dark, blinks
under(A(9), B(9), -20)
for k in range(cue("9:muddy") + 34, B(9), 34): hit(pop(700, .8, .06), k, -21)
# 10 groping; the long pull back out of the ground
under(A(10), c10, -20); [hit(thud(120), A(10) + k, -20) for k in (14, 36, 58)]; hit(S.whoosh(1.7, R, .7, 120, 900, .8, .5, 0), c10 + 6, -14); low([36, 43, 48], c10 + 6, B(10), -19)
# 11 bag after bag, faster; same times as the picture
under(A(11), B(11), -21); T = [0, 26, 48, 66, 80, 91, 100, 107, 113, 119, 125, 131]
for i in range(len(T) - 1): hit(thud(88 + 3 * i), A(11) + T[i] + int(.92 * (T[i + 1] - T[i])), -9)
# 12 shake the bag; 13 boat, bailing, plug
under(A(12), B(12), -24); [hit(rustle(.12), cue("12:bags") - 6 + k * 5, -16) for k in range(4)]
loop(S.water_bed(3, R, .8), A(13), B(13), -20); PL = cue("13:plug"); loop(S.bubbles(2, R, 24, 300, 1300), A(13), PL + 2, -20); [hit(S.splash_big(R)[: ns(.25)], k, -20, .3) for k in range(A(13) + 5, PL - 4, 12)]
hit(pop(520, .45, .14), PL, -7); hit(ding(1760), PL + 5, -18)
# 14 three plugs; 15 water leaves, lamps, bricks
under(A(14), cue("14:plug"), -22)
for i, w in enumerate(("14:concrete", "14:every", "14:plug")): hit(thud(80), cue(w), -8); hit(ding((1047, 1319, 1568)[i], 1.0), cue(w) + 1, -17)
P5, W5, B5 = cue("15:pump"), cue("15:out"), cue("15:bricklayers")
under(A(15), P5, -23); d5 = (W5 + 20 - P5) / 30; loop(S.water_bed(d5 + .3, R, 1), P5 - 4, W5 + 20, -15); hit(gurgle(1.1), W5 - 4, -11); hit(pop(420, 1.8), cue("15:sealed") - 2, -18); [hit(S.clink(R, 2400, .1), W5 + 6 + 5 * k, -22, -.5 + k) for k in range(2)]
[hit(S.stroll_step(R), k, -17) for k in range(B5 - 12, B5 + 36, 9)]; [hit(S.clink(R, 1900, .12), k, -21, .3 if i % 2 else -.3) for i, k in enumerate(range(B5 + 12, B(15) - 3, 7))]
# 16 pile, upright, hero; 17 cloth; 18 fall, silence, wrong face
[hit(thud(110 + 3 * k), A(16) + 2 + int(k * 3.4), -18) for k in range(9)]; ST = cue("16:stops"); hit(S.creak(.6, R, 130, 60, S.TIMBER), ST - 13, -13); hit(rumble(.9), ST - 1, -8); hit(knock(65, .15), ST, -6)
hit(S.applause(2.2, R), c16, -15); crowd(c16 + 2, 6, -14)
loop(S.applause(2.2, R, 6), A(17) + 4, B(17), -25)
hit(rustle(.7), c18, -13); hit(S.whoosh(.6, R), c18 + 1, -14); hit(slide(.5, 700, 260), cue("18:face") + 1, -17); hit(horn(.9), cue("18:wrong") + 10, -14); hit(knock(300, .04), cue("18:guy") + 6, -16)
finish()
