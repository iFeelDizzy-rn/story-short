"""This film's sound. usage: python audio/score.py -> audio/mix.wav + stems
Music comes from each shot's "mood" in plan.json. Effects below: one line per thing the viewer sees happen."""
from fxkit import *
score_from_plan()
q = cue
sea = lambda a, b, db=-22: loop(S.water_bed(4, R), a, b, db)
fire = lambda a, b, db=-25: loop(S.rattle(3, R, 9), a, b, db)
night = lambda a, b, db=-25: loop(S.crickets(4, R), a, b, db)
talk = lambda a, b, db=-26: loop(S.babble(4, R, 160, 1.0), a, b, db)
hammer = lambda f, db=-14: hit(S.hammer_hit(R), f, db)
clap = lambda f, d=.8, db=-17: hit(S.applause(d, R), f, db)
pops = lambda f, n=5, gap=3, db=-16: [hit(pop(380 + 40 * k, 1.8), f + gap * k, db) for k in range(n)]
knocks = lambda f, n=3, gap=5, db=-13: [hit(knock(300, .07), f + gap * k, db) for k in range(n)]
siren = lambda a, b, db=-22: [hit(lp(np.concatenate([slide(.42, 520, 780), slide(.42, 780, 520)]), 2600), k, db) for k in range(int(a), int(b), 26)]
beep = lambda f, n=1, gap=5, fr=1320, db=-19: [hit(slide(.09, fr, fr), f + gap * k, db) for k in range(n)]
door = lambda f, db=-17: hit(S.creak(.5, R), f, db)
paper = lambda f, db=-16: hit(rustle(.3), f, db)
boom = lambda f, db=-10: hit(thud(55), f, db)
bell = lambda f, db=-16, fr=1175: hit(ding(fr, 1.2), f, db)
snap = lambda f, db=-10: (hit(S.wood_crack(R), f, db), hit(S.whoosh(.3, R), f, db - 5))
moo = lambda f, db=-15: hit(lp(np.concatenate([slide(.25, 150, 190), slide(.6, 190, 130)]), 900), f, db)
roar = lambda f, db=-15: hit(lp(engine(.8, 90, 55), 900), f, db)
oink = lambda f, db=-17: [hit(lp(slide(.1, 260, 180), 1400), f + 5 * k, db) for k in range(2)]
buzz = lambda a, b, db=-24: loop(lp(signal.sawtooth(phase(np.full(ns(1.0), 60.0))), 900), a, b, db)
fire(A(1), B(1), -17); wind(A(1), B(1), -22); steps(A(1), q("1:stopped"), 6, -15); hit(sizzle(.5), q("1:lit") - 1, -12); wind(A(2), B(2), -21); hit(S.whoosh(.9, R), q("2:wind") - 3, -13)
fire(A(3), B(7), -17); wind(A(3), B(3), -21); steps(A(3), B(3), 5, -17); hit(S.whoosh(1.0, R), q("3:climbing") - 4, -14); boom(q("4:stops") - 2, -13)
hit(sizzle(.5), q("5:match") - 2, -12); hit(S.whoosh(.6, R), q("5:fire") - 3, -14); hit(S.whoa(R), q("7:up") - 2, -17); hit(S.whoa(R), q("8:hell") - 2, -17); steps(q("9:run") - 6, B(7), 4, -14)
fire(A(8), q("11:already"), -26); [hit(S.clink(R, 1900, .12), k, -15) for k in range(q("12:lighter") - 2, q("13:nothing"), 13)]; hit(S.breeze(.5, R), q("11:already") - 3, -16)
fire(A(9), B(9), -20); hit(S.whoosh(.8, R), q("14:cant") - 3, -17); boom(q("16:hole") - 2, -13); fire(A(10), B(10), -16); steps(A(10), q("17:face") - 4, 9, -15); hit(thud(85), q("17:face"), -14)
fire(A(11), B(12), -10); wind(A(11), B(12), -13); hit(S.whoosh(1.2, R), A(11), -9); boom(q("18:hits") - 2, -9); hit(S.whoosh(1.2, R), q("19:around") - 5, -12)
wind(A(13), B(15), -23); hit(rustle(.4), q("20:stands") - 3, -18)
finish()
