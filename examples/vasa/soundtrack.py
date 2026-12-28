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
sea(A(1), B(1)); [hit(ding(f, 1.0), A(1) + 4 + 6 * k, -17) for k, f in enumerate((523, 659, 784))]; hit(S.creak(1.6, R), q("1:sank") - 4, -11); hit(S.bubbles(1.5, R, 16), q("1:day"), -16); hit(thud(110), q("2:king") - 2, -14); pops(q("2:ship") - 2, 2, 4, -16)
sea(A(3), B(3)); [hit(thud(80), q("3:two") - 2 + 6 * k, -12) for k in range(4)]; [hit(S.clink(R, 1500 + 150 * k, .3), q("4:" + w) - 1, -14) for k, w in enumerate(("hundreds", "of", "carved", "statues"))]; [paper(k, -14) for k in range(q("5:letters") - 2, q("6:ready"), 8)]; hit(S.oof(R), q("6"), -16)
sea(A(5), B(6), -24); steps(q("8:run") - 2, B(5), 3, -14); [hit(S.creak(1.0, R), k, -12) for k in range(A(6), q("10:yells") - 6, 24)]; [steps(k, k + 14, 3, -16) for k in range(A(6) + 4, q("10:yells") - 8, 24)]; hit(S.whoa(R), q("10:stop") - 2, -11)
[hit(S.creak(.5, R), k, -19) for k in range(A(7) + 6, B(7), 40)]; [hit(slide(.12, 620, 380), q("11:looks") + 9 * k, -15) for k in range(2)]; hit(S.oof(R), q("12:king") - 2, -16); sea(A(8), B(8)); hit(pop(300, .6), q("13:wrong") - 1, -15)
hit(rustle(.3), q("14:backpack") - 2, -14); [hit(thud(120), q("15:heavy") - 2 + 5 * k, -14) for k in range(3)]; hit(pop(420, 2), q("16:push") - 1, -12); [hit(thud(95 + 10 * k), q("16:floor") - 2 + 3 * k, -12) for k in range(5)]
hit(S.creak(.7, R), q("17:weight") - 2, -14); hit(S.breeze(.8, R), q("18:push") - 3, -11); hit(S.creak(1.0, R), q("18:push") + 1, -13); sea(A(11), B(13), -21); clap(q("19:sails"), 1.8, -14); crowd(q("19:citys") - 2, 5, -14)
hit(S.breeze(.9, R), q("20:puff") - 3, -10); hit(S.creak(1.6, R), q("20:leans") - 2, -9); loop(S.water_bed(4, R), q("20:water") - 2, B(12), -12); wind(A(13), B(13), -23); hit(ding(392, 2.2), q("21:mile") - 1, -18)
talk(A(14), q("22:whos"), -23); [hit(knock(260), q("22:trial") - 2 + 7 * k, -11) for k in range(2)]; swish(q("22:blame") - 2); hit(pop(300, .6), q("23:god") - 1, -14); hit(S.creak(1.0, R), q("24:museum") - 4, -18); bell(q("25:steady") - 1, -14, 784)
finish()
