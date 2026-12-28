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
sea(A(1), B(5)); hit(S.flag_flutter(1.6, R), A(1) + 6, -18); hit(S.creak(1.0, R), q("1:rusty") - 2, -17); bell(q("1:country") - 1, -15); hit(slide(.3, 900, 600), A(2) + 8, -22); hit(slide(.3, 950, 620), A(2) + 36, -23); wind(A(2), B(2), -24)
steps(q("4:climbs") - 4, q("4:makes"), 8, -16); hit(S.flag_flutter(.8, R), q("4:flag") - 2, -13); bell(q("4:prince") - 1, -15); bell(q("4:princess") - 1, -15, 1480); laugh(q("5:laughs") - 3, B(4), 8, -13)
motor(A(5), q("6:warning"), -22, 40, 46); hit(thud(60), q("6:warning") - 1, -8); hit(S.splash_big(R), q("6:shot") - 1, -13)
[hit(knock(260), q("7:court") - 4 + 7 * k, -11) for k in range(2)]; talk(A(6), q("8")); hit(S.whoa(R), q("9:country") + 1, -16); sea(A(7), B(7), -25); hit(slide(.12, 620, 380), q("10:do"), -16)
hit(S.whoosh(.7, R), q("11:blanket") - 3, -14); bell(q("11:castle") - 1, -16); laugh(q("11:castle"), B(8), 2, -20); knocks(q("13:knocks") - 2, 2, 6, -12); bell(q("13:kind") - 1, -16)
sea(A(10), B(11), -24); knocks(q("14:knock") - 3, 3, 5, -11); motor(q("15:hired") - 14, B(11), -13, 50, 60); steps(q("15:men") - 2, B(11), 7, -17); hit(S.clink(R, 600, .4), q("16:lock") - 2, -12); boom(q("16:up"), -14); hit(S.whoa(R), q("17:invaded") - 2, -17)
hit(S.wood_crack(R), q("18:breaks") - 2, -11); steps(q("18:takes") - 2, q("18:throws"), 6, -16); hit(S.clink(R, 600, .4), q("18:jail") - 2, -11); coins(q("19:jail") - 2, 3, -16); paper(q("20:passport") - 2, -14)
sea(A(15), B(16), -24); wind(A(15), B(15), -22); hit(S.creak(.7, R), q("21:rusty") - 4, -15); hit(thud(95), q("21:platform"), -15); laugh(q("22:happier"), q("22:because"), 3, -17); knocks(q("22:knocked") - 6, 3, 5, -10)
finish()
