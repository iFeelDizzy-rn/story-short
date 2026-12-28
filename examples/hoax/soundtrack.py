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
wind(A(1), B(2), -24); knocks(q("1:knocks") - 3, 3, 5, -10); door(q("1:ladys") - 15); hit(pop(420, 2), q("3:another") - 2, -13); hit(pop(480, 2), q("3:another#2") - 2, -13)
hit(S.rattle(1.2, R), q("4:coal") - 4, -14); hit(S.rattle(1.0, R), q("4:show") - 4, -15); hit(thud(75), q("5:cakes") - 2, -12); hit(gurgle(.3), q("5:cakes") + 1, -18); wind(q("6"), B(3), -22)
talk(A(4), B(4), -22); pops(q("7:butchers") - 4, 4, 3, -15); pops(q("7:fishermen") - 4, 4, 3, -15); boom(q("7:piano") + 5, -6); [hit(ding(f, 1.4), q("7:piano") + 5, -14) for f in (196, 233, 277, 330)]
hit(ding(262, 1.8), A(5) + 4, -16); door(q("8:coffin") - 2, -13); hit(S.whoa(R), q("8:dead") - 2, -13); paper(q("9:says") - 2, -14); laugh(q("10:laughing") - 4, B(6), 12, -11)
hit(pop(420), q("11:pointed") - 2, -15); swish(q("11:random") - 2); laugh(q("12:address") - 2, B(7), 2, -18); hit(ding(2093, .8), q("12:bet") - 2, -13)
night(A(8), B(9)); knocks(q("14:house") - 14, 2, 5, -13); door(q("14:house") - 3); laugh(q("14:joke"), B(8), 2, -17); [hit(thud(130 + 8 * (k % 4)), k, -16) for k in range(q("15:thousand") - 4, q("15:come"), 4)]; hit(S.whoa(R), q("15:day"), -16)
scratch(A(10) + 20, 6, -18, 4); [paper(k, -15) for k in range(q("16:letters") - 2, q("16:them"), 5)]; talk(A(11), B(13), -21); steps(A(11), q("18:bank"), 7, -18); [hit(S.boot(R), q("18:duke") - 6 + 6 * k, -14) for k in range(3)]
bell(q("19:mayor") - 1, -14); hit(slide(.3, 800, 300), q("19:mayor") + 2, -17); hit(gurgle(.2), q("19:shows") + 6, -11); hit(thud(110), q("19:shows") + 6, -13); crowd(q("20:stuck") - 2, 6, -14); [hit(slide(.35, 2300, 2500), q("20:police") - 2 + 14 * k, -21) for k in range(3)]; hit(thud(85), q("20:block") - 2, -13)
night(A(14), q("22")); hit(ding(262, 1.4), A(14) + 8, -18); hit(lp(slide(.3, 900, 500), 2000), q("22:made") - 2, -20); hit(ding(2093, 1.2), q("22:one") - 1, -10); laugh(q("22:coin"), B(14), 4, -16)
finish()
