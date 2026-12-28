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
S0 = lambda f, db=-13: hit(knock(420, .05), f, db)
talk(A(1), B(1), -27); S0(q("1:beat") + 6); hit(S.whoa(R), q("1:chess") - 2, -15); loop(S.rattle(2, R), A(2), q("2:palace"), -17); hit(S.creak(.7, R), A(2) + 6, -17); crowd(q("2:palace"), 3, -18)
[door(k, -14) for k in (q("4:doors") - 3, q("4:one#2") - 1)]; [hit(knock(1300), k, -19) for k in range(q("4:one"), B(4), 6)]; bell(q("5:gears") - 1, -17); [hit(S.rattle(.16, R), k, -14) for k in range(q("6:winds") - 2, q("6:plays") - 3, 8)]; S0(q("6:plays") - 1); S0(q("6:good") - 1)
S0(q("7:beats") - 1); hit(S.oof(R), q("7:generals") - 2, -14); hit(S.clink(R, 2300, .3), q("7:generals") + 4, -15); S0(q("7:beats#2") - 1); hit(S.oof(R), q("7:geniuses") - 2, -15); day(A(7), B(7)); loop(S.rattle(3, R), A(7), B(7), -21); bell(q("8:world") - 1, -17)
S0(q("9:cheats") + 6, -11); hit(slide(.3, 500, 700), q("9:cheats") + 9, -18); S0(q("10:puts") - 1); S0(q("10:cheats") + 5, -11); swish(q("11:away") - 3); hit(pop(300, .6), q("11:away"), -14); S0(q("12:third") + 6, -11); [hit(S.rattle(.12, R), k, -18) for k in range(q("12:third"), B(9), 8)]
hit(S.whoosh(.5, R), q("13:knocks") - 5, -10); hit(S.wood_crack(R), q("13:knocks") - 1, -10); [hit(knock(float(R.uniform(350, 900)), .05), q("13:everything") + 3 * k, -13) for k in range(12)]; clap(q("13:board") + 2, .9, -17); laugh(q("13:board"), B(10), 3, -17)
hit(S.clink(R, 700, .5), q("14:magnets") - 2, -14); hit(slide(.8, 500, 760), q("14:ghost") - 2, -17); [hit(slide(.08, 700, 1000), q("15:monkey") - 4 + 5 * k, -16) for k in range(3)]; hit(sizzle(.8), q("16:candle") - 2, -18); hit(thud(75), q("16:big") - 2, -13); hit(S.creak(.6, R), q("17:work") - 3, -13)
laugh(A(14) + 6, A(14) + 40, 3, -17); door(q("19:open") - 2, -13); swish(q("19:slides") - 4, -13); door(q("20:open") - 2, -13); swish(q("20:slides") - 3, -13); laugh(q("20:slides") + 4, B(14), 3, -17)
door(A(15) + 1, -11); bell(q("21:chess") - 1, -13); [hit(squeak(.3, 900 + 80 * (k % 2)), k, -17) for k in range(q("22:seat") - 2, B(15), 13)]; talk(A(16), B(16), -31); fire(A(16), B(16), -27); hit(lp(sizzle(.5), 5000), q("23:sweating") - 2, -19); [hit(rustle(.12), q("23:sneezes") + 5 * k, -16) for k in range(3)]
finish()
