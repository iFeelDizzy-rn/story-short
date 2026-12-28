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
day(A(1), B(1)); [hit(knock(900), q("1:bullet") - 6 + 3 * k, -17) for k in range(6)]; hit(S.whoa(R), q("1:everywhere") + 2, -17); motor(A(2), B(2), -14, 52, 58); [boom(k, -13) for k in range(q("2:shot") - 6, B(2), 13)]
[hit(S.clink(R, 500, .4), q("4:put") - 2 + 6 * k, -13) for k in range(4)]; motor(q("4:plane") - 4, B(3), -17, 40, 26); hit(thud(50), q("4:fly") - 1, -9); [hit(S.clink(R, 600, .3), q("5:few") - 4 + 5 * k, -15) for k in range(3)]
[hit(thud(140 + 10 * (k % 3)), q("6:mark") - 4 + 4 * k, -17) for k in range(10)]; bell(q("7:pattern") - 1, -17); pops(q("8:wings") - 2, 3, 5, -16); swish(q("9:engines") - 2); bell(q("9:none") - 1, -15)
hit(S.clink(R, 500, .4), q("10:armor") - 2, -13); hit(thud(110), q("11:no") - 1, -13); hit(S.clink(R, 500, .4), q("11:armor") - 2, -14); crowd(q("12:nobodys"), 2, -17); hit(pop(300, .6), q("12:yes") - 1, -13)
[hit(S.oof(R), k, -20) for k in (q("14:arms"), q("14:legs"))]; talk(A(9), B(9), -27); hit(lp(slide(1.0, 90, 70), 500), q("15:train") - 6, -14); hit(ding(660, 1.0), q("15:train") - 4, -20); swish(q("16:no") - 2); wind(A(10), B(10), -22)
motor(A(11), B(11), -20, 52, 44); clap(q("18:home") - 3, .8, -18); bell(q("19:know") - 1, -17); wind(A(12), B(12), -19); hit(S.whoosh(1.0, R), q("20:arent") - 6, -14); paper(q("21:picture") - 2, -15); hit(slide(.5, 500, 240), q("21:matter") - 2, -16); bell(q("22:nothing") - 1, -13)
finish()
