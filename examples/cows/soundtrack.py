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
day(A(1), B(2)); scratch(A(1) + 4, 5, -17, 7); hit(rustle(.4), q("1:lions") - 4, -16); hit(slide(.5, 420, 200), q("1:lions") + 3, -16); moo(q("2:cows") - 2); [hit(S.clink(R, 900, .4), k, -19) for k in range(A(2) + 6, B(2), 17)]
night(A(3), B(4)); roar(q("3:lions") - 3, -13); fire(q("4") , q("5")); steps(q("4:farmers") - 2, B(3), 8, -18); [hit(thud(130), q("5:many") - 10 + 5 * k, -16) for k in range(5)]
day(A(5), B(8)); scratch(q("7:sneaks") - 2, 8, -18, 7); swish(q("8:turns") - 3, -13); hit(pop(520, 2), q("8:looks") - 1, -13); hit(slide(.6, 420, 180), q("9:gives") - 2, -16); steps(q("9:walks") - 2, B(6), 9, -20)
steps(A(7), q("10:farmers"), 8, -19); moo(q("11:cow") + 1, -17); hit(S.whoa(R), q("12:face") - 2, -18); swish(q("13:other") - 3, -14); hit(pop(300, .6), q("13:end") - 1, -13)
[hit(S.stroll_step(R), k, -18) for k in range(A(9) + 30, q("16:hands"), 13)]; swish(q("16:hands") - 2); hit(pop(520, 2), q("16:see") - 1, -13); hit(slide(.5, 500, 240), q("17:over") - 1, -16)
roar(q("18:lions") - 2, -16); hit(slide(.7, 440, 180), q("19:ruined") - 3, -14); day(A(11), B(13)); moo(q("20:cows"), -16); scratch(q("21:x") - 4, 3, -14, 5); pops(q("22:eyes") - 3, 2, 4, -14)
[hit(knock(1100), q("23:fifteen") - 14 + 2 * k, -15) for k in range(12)]; [hit(knock(1100), q("24:four") - 6 + 4 * k, -14) for k in range(4)]; bell(q("25:zero") - 1, -11); moo(q("26:cows"), -16); roar(q("26:lion") - 2, -20); moo(B(13) - 26, -15)
finish()
