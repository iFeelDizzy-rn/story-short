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
day(A(1), B(1)); march(A(1) + 2, q("1:came"), -18); hit(pop(420, 2), q("1:eightyone") - 2, -13); wind(A(2), B(2), -25); bell(q("2:tiny") - 2, -18)
march(A(3) + 2, B(3), -16, 12); hit(S.whoa(R), q("4:war") - 2, -16); hit(S.oof(R), q("5:crying") - 2, -18); day(A(5), B(5)); clap(q("6:waving") - 4, .7, -19)
wind(A(6), B(10), -21); steps(A(6) + 2, B(6), 9, -18); hit(slide(.12, 620, 380), q("8:nobody") + 2, -14); hit(slide(.12, 620, 380), q("8:nobody") + 10, -15); hit(S.clink(R, 1900, .4), q("9:freeze") - 2, -12)
coins(q("10:drink") - 2, 4, -14); laugh(q("10:drink"), B(9), 4, -17); hit(thud(95), q("11:trouble") - 2, -13); hit(S.oof(R), q("11:trouble") + 4, -17)
motor(A(11), B(12), -22, 40, 46); pops(q("14:counts") - 2, 4, 5, -17); pops(q("14:counts#2") - 2, 4, 5, -17); hit(pop(640, 2), q("15:extra") - 2, -12); laugh(q("17:liked"), B(12), 3, -18)
steps(A(13), q("18:austrian"), 8, -20); hit(S.whoa(R), q("19:whos") + 2, -17); swish(q("19:friend") - 3); hit(thud(110), q("20:war") - 2, -13)
march(A(15), B(15), -16, 12); clap(A(15) + 2, 1.6, -15); paper(q("22:bill") - 2, -13); hit(slide(.6, 700, 180), q("22:bill") + 2, -18); door(q("22:sent") - 2); hit(slide(.12, 620, 380), q("23:again") + 1, -14)
finish()
