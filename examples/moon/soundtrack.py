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
wind(A(1), B(1), -19); loop(lp(R.standard_normal(ns(3)), 260), A(1), B(1), -13); [(hit(S.wood_crack(R), q(w) - 1, -6), hit(lp(R.standard_normal(ns(1.4)) * np.linspace(1, 0, ns(1.4)) ** 2, 500), q(w), -7)) for w in ("1:lightning", "1:twice")]
loop(lp(R.standard_normal(ns(3)), 200), A(2), B(3), -19); siren(A(3), B(3), -18); beep(q("3:every") - 2, 8, 4, 1500, -17); hit(slide(1.0, 300, 90), q("3:dying") - 3, -15); hit(sizzle(1.0), A(4), -17); loop(lp(R.standard_normal(ns(3)), 260), q("5"), B(4), -14)
talk(A(5), B(5), -22); [hit(knock(1000), k, -17) for k in range(q("6:boss"), B(5), 15)]; boom(q("7:blow") - 2, -10); hit(S.whoosh(1.0, R), q("7:free") - 3, -13); hit(slide(.7, 600, 200), q("7:moon") - 2, -16)
talk(A(7), B(8), -25); swish(q("8:guy") - 3); hit(pop(420, 2), q("9:twentysix") - 1, -16); beep(A(8) + 6, 4, 9, 900, -21); bell(q("10:before") - 1, -14); [hit(knock(900), k, -21) for k in range(A(9), B(9), 15)]; hit(S.clink(R, 1500, .2), q("11:nobody"), -19); scratch(q("12:stayed"), 5, -18, 5); bell(q("12:why") - 1, -16)
hit(thud(120), q("13:try") - 2, -14); hit(pop(300, .6), q("14:what") - 2, -13); hit(pop(340, .6), q("15:what") - 2, -13); siren(A(11), B(11), -24); hit(sizzle(.4), A(11) + 1, -17); hit(pop(380, .6), q("16:whats") - 2, -13)
hit(sizzle(1.8), q("17:tv") - 3, -15); boom(q("17:storm") - 2, -13); hit(thud(110), q("18:broken") - 2, -13); loop(lp(R.standard_normal(ns(3)), 200), A(13), B(13), -20); bell(q("19:perfectly") - 1, -16); beep(q("20:box") - 2, 3, 8, 700, -16); hit(S.clink(R, 900, .3), q("21:plugs") - 1, -12); beep(q("21:backup") - 1, 2, 4, 1500, -15)
siren(A(14), q("22:click") - 24, -26); hit(S.clink(R, 1200, .18), q("22:click") - 1, -5); beep(A(15) + 1, 6, 4, 1568, -15); clap(q("23:every") - 2, 1.4, -12); crowd(q("23:comes") - 2, 5, -14)
[hit(lp(thud(70), 300), k, -13) for k in range(A(16) + 4, B(16), 19)]; bell(q("24:moon") - 1, -14, 784); hit(S.clink(R, 1500, .2), q("25:stayed") - 2, -16)
finish()
