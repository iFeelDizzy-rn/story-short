"""This film's sound. usage: python audio/score.py -> audio/mix.wav + stems
Music comes from each shot's "mood" in plan.json. Effects below: one line per thing the viewer sees happen."""
from fxkit import *
score_from_plan()
q = cue
whistle = lambda f, db=-15, d=.7: hit(lp(horn(d), 1400), f, db)
lever = lambda f, db=-13: (hit(S.clink(R, 700, .3), f, db), hit(thud(130), f, db - 2))
hit(thud(65), q("2:buy") - 4, -11); motor(A(1), q("2:buy"), -23); hit(ding(1760, 1), q("2:whole") - 1, -15)
hit(pop(420, 2.2), q("3:notices") - 1, -14); [hit(thud(120 + 12 * k), q("4:seven") - 6 + 6 * k, -16) for k in range(5)]; coins(q("5:jackpot"), 14, -16, 3); hit(S.creak(.6, R), q("5:twenty-seven") - 4, -15)
[hit(ding(1480, .25), A(3) + 4 + 6 * k, -19) for k in range(4)]; loop(S.babble(3, R, 170, 1.0), q("6:thousands"), q("7"), -22); hit(thud(90), q("8:no") - 1, -14)
day(A(4), B(4), -29); hit(S.applause(1.5, R), q("10:raffle") - 2, -21); hit(S.rattle(.4, R), q("10:raffle"), -19)
[hit(rustle(.08), q("11:ten") + 3 * k, -18) for k in range(10)]; coins(q("11:five") - 4, 5, -16, 4); hit(slide(.7, 520, 180), q("12:lost") - 3, -16)
coins(q("13:growing") - 6, 14, -17, 4); hit(ding(1760, .9), q("13:thirty") - 1, -14); hit(rustle(.4), q("14:every") - 3, -14); hit(thud(110), q("14:every"), -14)
[hit(knock(1500, .02), k, -23) for k in range(A(7) + 4, B(7), 15)]; loop(S.crickets(3, R), A(7), B(7), -29)
[hit(rustle(.12), k, -15) for k in range(A(8) + 4, q("16:ships") - 2, 5)]; hit(lp(horn(.9), 800), q("16:ships") + 4, -14); loop(S.water_bed(2, R), q("16:ships"), q("16:and"), -22); steps(q("16:and"), B(8), 5, -17)
steps(A(9), q("17:quits") - 4, 5, -18); [hit(knock(1500, .02), k, -18) for k in range(A(9), q("17:quits") - 6, 12)]; hit(S.rattle(.4, R, heavy=True), q("17:quits") - 12, -14); hit(thud(50), q("17:quits") - 1, -7)
hit(pop(300, .6), q("18:every") - 1, -14); hit(slide(.5, 600, 300), q("18:number") + 2, -19)
[hit(knock(1500, .02), k, -21) for k in range(A(11) + 4, B(11), 15)]; hit(S.creak(.4, R), q("20:hope") - 8, -20)
hit(ding(1568, 1.4), q("21:wins") - 2, -11); coins(q("21:wins"), 16, -15, 2); loop(S.applause(2, R), q("21:wins") + 2, q("21:the"), -18); hit(thud(80), q("21:furious") - 1, -12); hit(rustle(.3), q("21:didnt") - 2, -16)
scratch(q("22:change") - 6, 6, -16, 4); hit(thud(65), q("22:rules") - 1, -9); hit(ding(1175, .9), q("22:rules") + 8, -17)
finish()
