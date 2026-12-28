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
hit(S.clink(R, 1400, .2), A(1) + 4, -17); hit(S.wood_crack(R), q("1:carrots") + 2, -20); hit(S.whoosh(.6, R), q("1:lie") - 3, -16); siren(A(2), B(2), -26); motor(A(2), B(2), -18, 52, 56); [boom(k, -14) for k in range(q("2:hitting"), B(2), 26)]
wind(A(3), B(3), -22); motor(A(3), B(3), -23, 60, 62); hit(S.whoosh(.5, R), q("3:cant") - 2, -17); motor(A(4), B(4), -19, 60, 74); [hit(thud(80), q("4:shooting") - 2 + 4 * k, -14) for k in range(4)]; boom(q("5:one") - 2, -10); boom(q("5:another") - 2, -11)
talk(A(5), B(6), -23); pops(q("6:ask") - 4, 3, 5, -17); hit(pop(420, 2), q("8:carrots") - 2, -13); hit(S.whoa(R), q("8:carrots#2"), -17); scratch(q("9:eats") - 2, 5, -18, 5)
motor(A(7), B(7), -23, 60, 62); beep(q("11:box") - 2, 3, 12); beep(q("12:radar") - 2, 4, 9, 1500, -16); beep(q("12:find"), 5, 11, 1500, -21)
hit(S.clink(R, 700, .3), q("13:jar") - 2, -14); scratch(q("14:crumbs") - 2, 4, -17, 4); hit(slide(.2, 500, 300), q("15:anything") + 1, -17); hit(rustle(.15), q("16:cracker") - 2, -13); swish(q("16:stop") - 2)
beep(A(10) + 4, 3, 14, 1500, -22); hit(pop(330, .7), q("18:boring") - 1, -14); night(A(11), B(11)); steps(A(11), q("20:blackouts"), 8, -20); hit(S.oof(R), q("20:blackouts") + 2, -16); hit(thud(100), q("20:cake") - 2, -14); hit(thud(110), q("21:jam") - 2, -14); hit(gurgle(.4), q("21:juice") - 2, -14)
clap(A(13) + 2, 1.4, -15); crowd(q("22:ends"), 4, -16); hit(rustle(.4), q("22:secret") - 2, -14); hit(S.clink(R, 1400, .2), q("23:table") - 2, -17); motor(q("24") - 6, B(14), -26, 60, 58); hit(S.wood_crack(R), q("24:eyes") + 3, -16)
finish()
