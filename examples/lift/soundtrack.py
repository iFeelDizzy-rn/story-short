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
day(A(1), B(1)); hit(S.creak(.8, R), A(1) + 8, -16); crowd(q("1:crowd") - 2, 3, -17); snap(q("1:cut") - 1, -13); hit(S.creak(.6, R), q("2:ride") - 2, -15); swish(q("2:nobody") - 2); hit(thud(85), q("3:boxes") - 2, -13)
hit(S.creak(.5, R), A(3), -14); snap(q("4:snaps") - 1, -10); hit(thud(50), q("4:snaps") + 7, -9); wind(A(4), B(4), -22); hit(thud(95), q("5:stop") - 2, -12)
paper(q("6:fix") - 2, -14); hit(S.oof(R), q("7:nobodys") - 1, -16); [hammer(k, -14) for k in range(q("8:builds") - 2, B(6) - 6, 11)]; talk(A(6), B(9), -26); hit(S.chain_groan(1.6, R), q("9:rides") - 2, -16); laugh(q("9:laughing") - 4, B(7), 7, -14)
hit(S.clink(R, 1300, .5), q("10:axe") - 2, -11); crowd(q("10:axe") + 2, 3, -16); hit(S.whoa(R), q("11:hes") - 1, -17); hit(S.whoosh(.35, R), q("12:does") - 5, -12); snap(q("12:snaps") - 1, -7); crowd(q("12:screams") - 2, 8, -10)
hit(slide(.3, 500, 200), q("13:drops") - 2, -13); hit(S.clink(R, 420, .6), q("14:stops") - 1, -8); hit(thud(60), q("14:stops") - 1, -9)
hit(rustle(.3), q("15:umbrella") - 2, -15); [hit(rustle(.12), k, -19) for k in range(q("16"), q("17:stopping") - 4, 14)]; hit(S.whoosh(.3, R), q("17:stopping") - 1, -11); hit(pop(260, .6), q("17:stopping"), -11)
hit(S.creak(.7, R), q("18:spring") - 3, -14); snap(q("19:cut") - 1, -11); hit(S.clink(R, 420, .6), q("19:bites") - 1, -9); bell(q("21:brake") - 1, -16); swish(q("22:hat") - 2, -15); [paper(q("22:orders") - 4 + 5 * k, -15) for k in range(4)]; clap(q("22:pouring") - 4, 1.4, -15)
day(A(15), B(15)); [hit(thud(90 + 10 * k), q("23:start") - 6 + 6 * k, -13) for k in range(6)]; [hammer(q("24:havent") - 2 + 7 * k, -15) for k in range(3)]
finish()
