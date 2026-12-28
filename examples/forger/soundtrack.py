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
talk(A(1), q("1:executed") - 6); [hit(knock(260), q("1:criminal") - 2 + 7 * k, -12) for k in range(2)]; boom(q("1:executed") - 2, -11); hit(S.creak(.6, R), q("2:find") - 3, -14); bell(q("2:priceless") - 1, -15); hit(S.whoa(R), q("2:nazis") - 2, -17)
swish(q("3:trace") - 2); hit(pop(420), q("3:one") - 2, -14); knocks(A(4), 2, 5, -11); door(q("4:arrest") - 2); boom(q("6:death") - 2, -9); swish(q("7:fake") - 3, -15); hit(pop(300, .7), q("7:painted") - 1, -15)
hit(S.whoa(R), q("8:impossible") - 2, -14); hit(thud(90), q("8:studied") - 2, -15); crowd(q("10:others") - 2, 3, -15); scratch(q("11:fake") - 4, 6, -17, 6)
hit(gurgle(.4), q("12:mixed") - 2, -15); door(q("12:oven") - 3, -15); fire(q("12:baked"), q("12:rolled"), -19); hit(lp(slide(.6, 90, 70), 400), q("12:rolled") - 2, -13); hit(S.wood_crack(R), q("12:crack") - 1, -13); scratch(q("12:rubbed") - 2, 5, -16, 5); hit(slide(.12, 620, 380), q("13:liar") + 1, -15)
scratch(q("14:copy") - 2, 8, -16, 4); hit(S.clink(R, 1500, .15), q("16:pen") - 2, -13); hit(thud(110), q("17:paint") - 2, -15); hit(S.clink(R, 600, .4), q("17:lock") - 2, -11); [scratch(k, 3, -17, 5) for k in range(q("18:paints") - 4, q("20:slowly"), 30)]; [hit(knock(900), k, -22) for k in range(A(13), B(13), 15)]; pops(q("19:reporters") - 2, 3, 4, -17); bell(q("20:perfect") - 1, -14); hit(S.whoa(R), q("20:wasnt") - 2, -17)
paper(q("21:drop") - 2, -13); hit(knock(260), q("22:one") - 2, -11); clap(q("23:loves") - 6, 2.0, -13); crowd(q("23:him") - 4, 5, -14); motor(A(16), B(16), -18, 46, 40); laugh(q("25:real") - 2, B(16), 3, -17)
finish()
