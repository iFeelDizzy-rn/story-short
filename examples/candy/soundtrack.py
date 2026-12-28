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
buzz(A(1), q("1:microwave") - 20, -25); hit(gurgle(.5), q("1:melted") - 2, -15); bell(q("1:microwave") - 1, -14, 1568); night(A(2), B(2)); motor(A(2), B(2), -23, 60, 66); beep(q("2:radar") - 2, 3, 9)
buzz(A(3), B(3), -22); hit(gurgle(.6), q("5:soup") - 2, -13); hit(S.oof(R), q("5:soup") + 5, -17); steps(q("6:go") - 2, B(5), 6, -18)
[hit(thud(110 + 6 * k), q("8:everything") - 10 + 5 * k, -16) for k in range(4)]; hit(pop(520, 2), q("9:whyd") - 2, -13)
buzz(A(7), B(7), -24); [hit(pop(500 + 30 * (k % 5), 1.6), q("11:goes") - 4 + 2 * k, -14 - k % 3) for k in range(24)]; laugh(q("11:lab"), B(7), 3, -18)
buzz(A(8), B(8), -23); steps(q("13:friend") - 2, q("13:closer"), 7, -20); hit(S.whoosh(.2, R), q("13:look") - 3, -14); hit(gurgle(.4), q("13:look") + 1, -11); hit(S.whoa(R), q("13:look") + 4, -16); hit(pop(420), q("14:egg") - 2, -17)
wind(A(10), B(10), -21); scratch(q("15:rubbing") - 2, 8, -15, 6); scratch(q("16"), 6, -18, 6); bell(q("17:warm") - 1, -18); buzz(A(11), B(11), -25); [hit(S.rattle(.12, R), k, -18) for k in range(q("18:shake") - 2, B(11) - 6, 9)]
hammer(q("20:builds") - 2); hammer(q("20:oven") - 2); hit(thud(60), q("21:fridge") - 2, -11); hit(lp(slide(.5, 500, 260), 1800), q("22:horse") - 2, -15); coins(q("23:three") - 2, 8, -15)
pops(q("24:smaller") - 2, 3, 7, -16); bell(q("24:every"), -15, 1568); [hit(pop(500 + 25 * (k % 5), 1.6), A(15) + 4 + 4 * k, -19) for k in range(8)]; bell(q("25:why") - 1, -14, 1568)
finish()
