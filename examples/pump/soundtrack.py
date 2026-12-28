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
night(A(1), B(1)); hit(squeak(.4, 700), A(1) + 6, -17); hit(S.clink(R, 500, .5), q("1:taking") - 1, -11); hit(S.whoa(R), q("1:handle") + 2, -19); wind(A(2), B(4), -23); hit(ding(392, 2.0), q("2:dying") - 2, -17); hit(ding(392, 2.0), q("3:ten") - 2, -18)
[hit(S.oof(R), q("4:smell") + 3 * k, -18) for k in range(3)]; boom(q("5:believe") - 2, -15); knocks(q("6:knocks") - 2, 3, 6, -10); door(q("6:every") - 2); scratch(q("6:draws"), 7, -15, 4)
[hit(rustle(.08), k, -15) for k in range(q("7:every"), q("8:spot") - 4, 6)]; bell(q("8:pump") - 1, -13); talk(A(7), B(7), -22); laugh(A(7) + 4, B(7), 6, -17); hit(S.clink(R, 1700, .3), q("9:full") - 2, -14); hit(pop(330, .7), q("10:why") - 1, -15)
talk(A(9), B(9), -24); laugh(q("11:laugh") - 2, q("12"), 7, -13); hit(S.clink(R, 1700, .3), q("12:beer") - 2, -11); [hit(gurgle(.3), k, -19) for k in (q("13:sick") - 2, q("14:ate") - 2)]; bell(q("13:table") - 1, -15)
steps(A(11), q("16:map") - 4, 8, -17); paper(q("16:map") - 2, -13); hit(thud(110), q("17:water") - 2, -14); talk(q("18"), B(11), -23)
hit(squeak(.4, 700), A(12) + 2, -16); hit(S.clink(R, 500, .5), q("20:handle") - 1, -10); day(A(13), B(13), -23); bell(q("21:stops") - 1, -16)
wind(A(14), B(14), -22); hit(S.clink(R, 500, .5), q("22:put") - 1, -11); [hit(squeak(.4, 650 + 60 * (k % 2)), q("22:right") + 13 * k, -14) for k in range(3)]
finish()
