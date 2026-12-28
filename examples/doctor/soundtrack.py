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
loop(S.bubbles(3, R, 14), A(1), B(1), -22); hit(gurgle(.7), q("1:drank") - 2, -12); hit(S.oof(R), q("1:bacteria") + 4, -17); [hit(gurgle(.3), k, -20) for k in range(A(2) + 10, B(2), 34)]; hit(S.oof(R), q("2:ulcers") - 2, -18)
hit(sizzle(.3), q("3:stress") - 2, -14); hit(pop(420, 2), q("3:spicy") - 2, -14); hit(S.clink(R, 1100, .3), q("4:soup") - 3, -15); hit(slide(.5, 460, 260), q("4:life"), -17)
hit(S.clink(R, 1700, .2), A(5) + 10, -18); pops(q("5:bug") - 2, 4, 4, -17); bell(q("6:infection") - 1, -16); paper(q("7:sends") - 2, -13); hit(rustle(.4), q("8:worst") - 2, -12); hit(thud(80), q("8:papers") + 2, -11)
hit(gurgle(.6), q("9:stomach") - 2, -14); hit(sizzle(.7), q("10:acid") - 2, -14); day(A(8), B(8)); oink(q("11:piglets") - 2, -13); oink(q("12:piglets") - 2, -14); oink(q("12:fine"), -15)
knocks(q("14:door") - 2, 2, 5, -14); [hit(S.rattle(.2, R), q("15:fit") - 4 + 8 * k, -17) for k in range(2)]; talk(q("16"), q("17"), -23); hit(S.clink(R, 900, .3), q("17:put") - 2, -12); hit(S.creak(.7, R), q("17:in") - 1, -14); bell(B(10) - 12, -16)
hit(gurgle(.4), q("19:stomach") - 1, -14); hit(gurgle(1.0), q("20:drinks") - 3, -10); hit(S.oof(R), q("20:it") + 2, -15); hit(S.oof(R), q("21:throwing") - 2, -16); hit(S.whoa(R), q("21:wife") + 2, -17); laugh(q("22:happier") - 2, B(13), 4, -15)
beep(A(14) + 6, 3, 12); pops(q("23:there") - 2, 5, 3, -14); hit(S.rattle(.4, R), q("25:pills") - 3, -14); crowd(q("25:pills"), 4, -17); clap(q("26:nobel") - 4, 2.4, -13); bell(q("26:prize") - 1, -14); hit(S.clink(R, 2200, .3), q("27:better") - 2, -13); hit(gurgle(.5), q("27:drink") - 1, -14)
finish()
