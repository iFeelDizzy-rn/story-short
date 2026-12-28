"""This film's sound. usage: python audio/score.py -> audio/mix.wav + stems
Music comes from each shot's "mood" in plan.json. Effects below: one line per thing the viewer sees happen."""
from fxkit import *
score_from_plan()
q = cue
whistle = lambda f, db=-15, d=.7: hit(lp(horn(d), 1400), f, db)
lever = lambda f, db=-13: (hit(S.clink(R, 700, .3), f, db), hit(thud(130), f, db - 2))
wind(A(1), B(1), -24); hit(thud(75), q("1:birds") - 2, -13); hit(gurgle(.5), q("1:won") - 2, -15); hit(S.oof(R), q("1:won") + 1, -19)
[hit(pop(300 + 25 * (k % 5), 1.6, .08), q("2:twenty") - 14 + 2 * k, -20, (k % 5 - 2) * .3) for k in range(20)]; [hit(S.stroll_step(R), k, -18, (k % 5 - 2) * .3) for k in range(q("2:walked") - 10, q("3"), 3)]; [hit(rustle(.12), k, -16) for k in range(q("3") + 2, B(2) - 3, 7)]
hit(thud(80), q("4:army") - 1, -10); hit(S.boot(R), q("5:major") - 5, -13); [hit(S.boot(R), q("5:two") + 3 * k, -13, (k * 2 - 1) * .5) for k in range(2)]; [(hit(thud(85), q("5:two#2") + 1 + 3 * k, -11), hit(S.clink(R, 700, .4), q("5:two#2") + 1 + 3 * k, -16)) for k in range(2)]
wind(A(4), B(4), -25); hit(pop(330, .7), q("6:for") - 2, -16); hit(gurgle(.45), q("7:weekend"), -18)
hit(rustle(.4), q("8:hide") - 6, -13); loop(S.crickets(3, R), A(5) + 10, B(5), -27); [hit(S.stroll_step(R), k, -19, (k % 5 - 2) * .3) for k in range(q("8:thousand") - 20, q("8:right") + 6, 3)]; hit(gurgle(.5), q("8:right") + 4, -15)
[hit(lp(knock(140, .05), 1400), k, -11) for k in range(q("9:open") - 2, q("9:jams") - 10, 3)]; hit(S.clink(R, 500, .5), q("9:jams") - 2, -8); hit(S.creak(.4, R), q("9:jams"), -14); hit(sizzle(.8), q("9:jams") + 4, -20); [hit(S.stroll_step(R), k, -16, (k % 5 - 2) * .3) for k in range(q("10"), q("10:gone") + 8, 2)]; hit(S.whoosh(.9, R), q("10") - 3, -14)
[hit(S.clink(R, 1200, .3), q("11:bolts") + 8 + 4 * k, -15) for k in range(4)]; motor(q("11:chases") - 14, B(7), -15, 48, 66); [hit(S.stroll_step(R), k, -19, -.4) for k in range(q("11:chases") - 8, B(7), 4)]; swish(q("12:cant") + 18, -14, .5); [(hit(S.rattle(.2, R), k, -17), hit(thud(110), k, -15)) for k in range(q("12:bouncing") - 8, B(7) - 3, 9)]
[hit(S.clink(R, float(R.uniform(2300, 3600)), .1), q("14:dropping") + int(12 + k * 1.1), -17 - k % 3, float(R.uniform(-.4, .5))) for k in range(30)]; hit(ding(1568, .6), q("15:pile"), -19); [hit(S.clink(R, 2600 + 60 * k, .1), q("15:pick") - 2 + 2 * k, -19) for k in range(10)]
[hit(S.clink(R, float(R.uniform(2200, 3600)), .1), A(9) + k * 2, -16 - k / 4, float(R.uniform(-.9, .9))) for k in range(26)]; hit(thud(130), q("16:knees") - 1, -13); hit(S.oof(R), q("16:knees") + 2, -18)
hit(thud(55), q("17:bang") - 1, -6); hit(lp(knock(140, .08), 1800), q("17:bang") - 1, -9); [hit(S.stroll_step(R), k, -15, (k % 7 - 3) * .28) for k in range(q("17:bang") + 2, q("17:bang") + 56, 2)]; wind(q("17:left") - 10, B(10), -19)
motor(A(11), B(11), -17, 48, 40); hit(S.rattle(.3, R), A(11) + 20, -20); hit(gurgle(.4), A(11) + 34, -18)
loop(S.babble(4, R, 150, 1.0), A(12), q("20:give") - 8, -26); hit(S.clink(R, 2200, .5), q("19:medal") - 6, -14); hit(S.boot(R), q("20:give") - 8, -16); laugh(q("20:emus") - 1, B(12), 6, -14); hit(S.applause(1.2, R), q("20:emus") + 4, -20)
wind(A(13), B(13), -24); hit(ding(1568, 1.5), q("21:won") - 2, -12); loop(S.applause(3, R), q("21:won") - 4, B(13), -18); hit(gurgle(.5), B(13) - 20, -15)
finish()
