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
wind(A(1), B(1), -18); hit(S.wood_crack(R), q("1:candy") - 2, -9); hit(S.creak(.5, R), q("1:candy") - 6, -13); hit(S.whoa(R), q("1:candy") + 4, -16); wind(A(2), B(3), -14); hit(ding(196, 2.0), q("3:surrounded") - 2, -14)
hit(S.clink(R, 1100, .7), q("4:solid") - 2, -10); [hit(pop(700, 1.5), k, -15) for k in range(q("5"), q("6") - 3, 11)]; hit(S.clink(R, 420, .7), q("6:empty") - 2, -11); wind(A(4), B(6), -24)
hit(sizzle(.8), A(4) + 2, -16); beep(q("7:radio") - 2, 3, 6, 900, -17); hit(sizzle(.5), q("8:listening"), -18); hit(pop(420, 2), q("9:tootsie") - 2, -12); hit(sizzle(.6), A(6) + 1, -17); beep(q("11:many"), 2, 6, 900, -18)
[hit(ding(1400, .15), A(7) + 4 + 3 * k, -18) for k in range(6)]; paper(q("12:sheet") - 3, -14); hit(S.whoa(R), q("13:they"), -17); hit(S.whoa(R), q("13:how"), -17); hit(thud(110), q("13:all") - 2, -12)
wind(A(8), B(9), -18); hit(S.wood_crack(R), q("14:opened") - 2, -10); hit(slide(.6, 440, 180), q("14:not"), -16); hit(rustle(.3), q("16:puts") - 3, -14); [hit(lp(rustle(.1), 1800), k, -13) for k in range(q("16:mouth"), q("17:best"), 10)]; bell(q("17:best") - 1, -15)
hit(rustle(.25), q("18:gum") - 2, -14); hit(sizzle(.7), q("19:warm") - 2, -17); hit(gurgle(.3), q("19:soft") - 2, -16); wind(q("20"), B(10), -16); hit(S.wood_crack(R), q("20:rock") - 1, -12); wind(A(11), B(13), -20); bell(q("21:thaw") - 1, -17)
[hit(pop(700, 1.5), k, -13) for k in range(A(12) + 3, q("22:shove") - 4, 9)]; hit(gurgle(.3), q("22:shove") - 1, -12); hit(S.wood_crack(R), q("22:freezes") - 1, -13); motor(A(13), B(13), -13, 34, 52); steps(A(13), B(13), 7, -16)
talk(A(14), B(14), -23); laugh(A(14) + 4, q("24:bowl") - 6, 6, -14); hit(S.clink(R, 1300, .4), q("24:bowl") - 1, -12); [hit(rustle(.15), k, -14) for k in (q("25:already"), q("25:what"), q("25:in"))]; laugh(q("25:was"), B(14), 5, -14)
finish()
