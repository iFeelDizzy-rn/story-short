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
day(A(1), B(1)); hit(S.creak(1.4, R), A(1) + 6, -13); hit(rustle(.3), q("1:dug") - 2, -13); wind(A(2), B(2), -21); hit(S.creak(1.2, R), q("2:leaning") - 3, -14); hit(S.creak(1.0, R), q("3:more") - 8, -14); hit(ding(523, 1.6), q("2:hundred") - 2, -18)
hit(S.clink(R, 600, .5), q("4:lock") - 2, -10); steps(q("4:send"), B(3), 6, -17); [hit(S.clink(R, float(R.uniform(350, 480)), .3), k, -13) for k in range(q("5:stack") - 2, q("5:side"), 6)]; hit(slide(.5, 460, 220), q("6:ugly") - 1, -16)
wind(A(5), B(6), -20); hit(S.clink(R, 2000, .8), q("7:freeze") - 2, -13); hit(sizzle(.8), q("7:freeze"), -17); hit(S.creak(1.6, R), q("8:starts") - 4, -10); crowd(q("8:wrong") - 2, 3, -14); boom(q("8:wrong") - 1, -12)
night(A(7), B(7)); hit(pop(420, 2), q("9:dirt") - 1, -15); hit(S.whoa(R), q("10:from") - 2, -16); hit(thud(110), q("11:under"), -14)
[hit(knock(420, .06), k, -15) for k in range(A(8) + 4, q("14:napkin"), 13)]; hit(rustle(.3), q("14:napkin") - 2, -14); scratch(q("15:shave") - 2, 7, -13, 6); swish(q("16:lift") - 2); hit(slide(.7, 420, 200), q("17:lower") - 2, -14)
motor(A(10), q("18:bucket") - 4, -17, 70, 78); [hit(thud(140), k, -14) for k in range(q("18:two") - 2, q("19:years"), 9)]; [hit(knock(900), k, -16) for k in range(A(11), B(11), 15)]; hit(S.creak(1.0, R), q("20:end") - 8, -12); [hit(S.oof(R), q("20:end") + 3, -18)]
hit(S.creak(1.8, R), A(12) + 2, -10); clap(q("21:inches") - 2, 1.2, -13); hit(thud(85), q("22:stop") - 1, -11); day(A(13), B(13), -23); talk(A(13), B(13), -24); hit(S.clink(R, 2500, .1), q("23:picture") - 1, -12); laugh(q("23:straight"), B(13), 5, -15)
finish()
