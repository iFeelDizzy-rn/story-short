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
day(A(1), B(1)); hit(S.oof(R), q("1:lost") - 2, -16); bell(q("1:emperor") - 1, -13); clap(q("1:emperor") + 2, 1.0, -18); coins(q("2:rich") - 4, 9, -14); hit(rustle(.7), q("3:rice") - 6, -13); laugh(q("3:rice") - 2, B(3), 2, -19)
sea(A(3), B(4)); hit(S.creak(.8, R), q("4:shipload") - 2, -18); [hit(S.creak(.6, R), q("4:more") - 4 + 9 * k, -16) for k in range(3)]; hit(slide(.8, 500, 160), q("4:rice") - 3, -15); wind(A(5), B(5), -22); hit(S.oof(R), q("5:broke") - 1, -16)
steps(A(6), q("6:newspaper"), 7, -17); paper(q("6:letter") - 2, -13); bell(q("7:emperor") - 1, -15); hit(S.whoa(R), q("7:emperor") + 5, -17); laugh(q("8:funny") - 3, q("8:prints"), 5, -15); [hit(thud(120), q("8:prints") - 2 + 6 * k, -14) for k in range(3)]
scratch(q("9:orders") - 4, 5, -17, 4); hit(thud(85), q("9:fires") - 2, -12); [hit(lp(slide(.8, 90, 60), 300), k, -14) for k in range(q("9:doesnt") - 10, B(8), 28)]; scratch(A(9), 4, -18, 4); hit(rustle(.2), q("11:army"), -15); hit(slide(.12, 620, 380), q("11:notice") + 1, -14)
day(A(10), B(11)); clap(q("12:notices") - 2, .9, -17); hit(pop(520, 2), q("13:badge") - 1, -14); hit(thud(110), q("13:arrest") - 2, -14); swish(q("15:hands") - 2, -14); laugh(q("15:better") - 2, B(11), 3, -17)
[hit(thud(130), q("16:prints") - 4 + 5 * k, -15) for k in range(3)]; hit(S.clink(R, 1500, .2), q("16:take") - 2, -14); hit(S.clink(R, 600, .4), q("17:arrests") - 2, -11); boom(q("17:crazy"), -14); crowd(q("18:furious") - 4, 7, -12); paper(q("19:newspaper") - 3, -14); [hit(knock(1100), q("19:" + w) - 1, -16) for w in ("killed", "robbed", "stolen")]; laugh(q("20:kings") - 2, B(15), 2, -19)
door(q("21:let") - 2, -13); steps(A(17), q("22:salutes"), 8, -17); [hit(thud(140), q("22:salutes") - 2 + 5 * k, -15) for k in range(3)]; wind(A(18), B(18), -25); hit(ding(392, 2.2), A(18) + 6, -17); hit(ding(392, 2.2), q("23:goodbye") - 2, -17)
finish()
