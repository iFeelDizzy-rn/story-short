"""This film's sound. usage: python audio/score.py -> audio/mix.wav + stems
Music comes from each shot's "mood" in plan.json. Effects below: one line per thing the viewer sees happen."""
from fxkit import *
score_from_plan()
q = cue
whistle = lambda f, db=-15, d=.7: hit(lp(horn(d), 1400), f, db)
lever = lambda f, db=-13: (hit(S.clink(R, 700, .3), f, db), hit(thud(130), f, db - 2))
loop(S.creak(3, R), A(1) + 6, q("1:inside"), -19); hit(thud(55), q("1:lifted"), -13); hit(S.clink(R, 2500, .4), q("1:inside"), -17)
loop(gurgle(3), A(2), B(2), -22); hit(S.creak(.6, R), A(2) + 30, -19); hit(S.oof(R), q("3:sick") - 2, -17)
hit(S.boot(R), q("4:dig") - 2, -13); hit(gurgle(.6), q("4:dig") + 2, -16); hit(pop(400, 2.2), q("5:raise") - 1, -13); hit(rustle(.2), q("5:raise"), -17)
hit(pop(330, 1.6), q("6:mean"), -17); swish(q("6:no") - 4, -15); hit(thud(80), q("6:ones") - 1, -13)
hit(thud(60), q("7:thousand"), -12); [hit(S.clink(R, 900 + 60 * (k % 4), .3), A(5) + 6 + k * 9, -19, (k % 3 - 1) * .5) for k in range(int((B(5) - A(5) - 8) / 9))]
hit(S.wood_crack(R), q("8:cracking") - 1, -12); hit(pop(420, 2), q("9") + 2, -15); [hit(pop(900, 1.3, .06), q("9:big") + k * 3, -21) for k in range(5)]
hit(slide(.5, 600, 180), q("10:floor") - 14, -17); hit(thud(95), q("10:floor") - 1, -11); [hit(S.creak(.25, R), k, -22) for k in range(q("11"), B(7), 16)]; hit(ding(1760, 1), q("11:even"), -16)
[(hit(S.creak(.35, R), k, -15), hit(S.clink(R, 700, .3), k + 5, -16)) for k in range(A(8) + 4, B(8) - 6, 17)]
hit(S.clink(R, 2700, .5), q("13:nobody"), -15); [hit(thud(130 + 14 * k), q("14") + 10 + 13 * k, -14) for k in range(4)]
steps(A(10), q("15:eyes") - 6, 9, -20); swish(q("15:over") - 6, -15); hit(slide(.5, 260, 620), q("15:over") - 2, -18)
loop(S.creak(3, R), A(11), B(11), -21); hit(ding(1568, .7), A(11) + 20, -17); hit(ding(1760, .7), A(11) + 48, -18)
loop(rumble(4), A(12), B(12), -18); hit(S.creak(.8, R), q("18:rollers") - 10, -15)
loop(rumble(5), A(13), B(13), -20); [hit(pop(420 + 30 * k, 1.8, .08), q("19:nine") - 6 + 5 * k, -18) for k in range(6)]
finish()
