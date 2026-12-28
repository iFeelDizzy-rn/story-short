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
day(A(1), B(3)); steps(A(1), q("1:jump"), 5, -17); swish(q("1:backwards") - 6, -14); crowd(q("1:backwards"), 4, -17); swish(q("2:goes") - 3, -15); hit(thud(75), q("2:down") + 4, -14)
steps(A(3), q("4:cant") - 2, 5, -18); hit(S.clink(R, 800, .4), q("4:do") - 1, -13); hit(thud(70), q("4:it") + 2, -11); hit(S.clink(R, 700, .4), q("5:five") - 2, -14)
swish(q("7:back") - 4, -16); swish(q("8:more") - 4, -15); swish(q("9:over") - 5, -12); hit(thud(65), B(5) - 8, -13); laugh(q("10:laugh") - 2, B(6), 8, -14); paper(q("10:newspaper") - 3, -14); hit(S.oof(R), q("11:please") - 2, -16)
day(A(8), B(9)); hit(S.whoosh(.6, R), q("13:rope") - 4, -16); hit(S.creak(.6, R), q("13:fence") - 2, -18); hit(pop(420), q("14:middles") - 1, -16); pops(q("14:hanging") - 2, 2, 5)
hit(S.creak(.5, R), q("16:bends") - 2, -18); swish(q("16:hang") - 3); swish(q("17:over") - 4, -15); bell(q("17:under") - 1, -15)
loop(S.babble(4, R, 170, 1.0), A(11), B(12), -24); crowd(q("18:eighty"), 5, -16); [hit(S.clink(R, 700, .3), q("18:misses") - 2 + 7 * k, -13) for k in range(2)]; [hit(thud(60), k, -16) for k in range(A(12) + 6, B(12), 22)]
swish(q("20:backwards") - 6, -12); clap(q("20:wins") - 4, 2.0, -12); crowd(q("20:gold") - 2, 6, -13); bell(q("20:gold"), -14); swish(q("21:most") - 2, -14); swish(q("21:doing") - 2, -16); hit(slide(.12, 620, 380), q("22:weird") + 6, -14)
finish()
