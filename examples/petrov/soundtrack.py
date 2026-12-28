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
siren(A(1), A(2), -21); buzz(A(2), B(2)); beep(A(2) + 8, 3, 14); steps(A(2) + 4, A(2) + 30, 9)
hit(S.clink(R, 900, .3), q("4:phone") - 2, -16); hit(S.whoosh(1.0, R), q("4:fire") - 4, -14); boom(q("5:end") - 2, -10)
siren(q("6:siren") - 2, B(5), -20); [beep(q("8:" + w) - 2, 1, 5, 1100, -15) for w in ("second", "three", "four", "five")]; boom(q("9:launch") - 2, -10)
crowd(q("10:yelling") - 4, 5, -15); siren(A(6), B(6), -25); beep(q("12:certain") - 2, 2, 6); [hit(knock(900), k, -19) for k in range(q("13"), B(7), 15)]
hit(pop(330, .7), q("14:five") - 1, -14); bell(q("15:think"), -20); siren(q("16:cop") - 4, q("16:coming") + 6, -27); steps(q("17:walk") - 4, q("17:take"), 7, -19); coins(q("17:five") - 2, 3, -17)
hit(S.whoosh(.9, R), q("18:start") - 3, -17); boom(q("18:five") - 2, -13); hit(S.clink(R, 900, .3), q("19:phone") - 2, -15); swish(q("20:guessing") - 2)
[hit(knock(900), k, -17) for k in range(A(11) + 5, q("22:happens"), 15)]; day(q("22:sun") - 4, B(12), -23); bell(q("22:sun") - 2, -15); steps(A(13) + 2, q("23:in"), 8, -19); hit(thud(95), q("24:told"), -13); paper(q("25:paperwork") - 3, -13)
finish()
