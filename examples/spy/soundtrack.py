"""This film's sound. usage: python audio/score.py -> audio/mix.wav + stems
Music comes from each shot's "mood" in plan.json. Effects below: one line per thing the viewer sees happen."""
from fxkit import *
score_from_plan()
q = cue
whistle = lambda f, db=-15, d=.7: hit(lp(horn(d), 1400), f, db)
lever = lambda f, db=-13: (hit(S.clink(R, 700, .3), f, db), hit(thud(130), f, db - 2))
hit(S.creak(.5, R), A(1) + 8, -19); [hit(thud(150), q("1:not") + 2 * k, -20) for k in range(3)]; [hit(rustle(.12), q("1:existed") + 3 * k, -16, (k % 3 - 1) * .6) for k in range(5)]
hit(S.creak(.5, R), q("2:asks") - 18, -16); hit(thud(75), q("2:no") + 7, -7); [hit(knock(260), q("2:asks#2") - 13 + 4 * k, -13) for k in range(3)]; hit(S.creak(.3, R), q("2:asks#2"), -18); hit(thud(65), q("2:no#2") + 6, -5)
hit(S.creak(.6, R), A(3) - 2, -14); steps(A(3) + 4, q("3:ill") - 8, 9, -20); hit(ding(1175, .8), q("4:great") - 1, -15); hit(pop(420, 2), q("4:go") - 1, -15); hit(thud(130), q("4:go") + 6, -17)
loop(S.water_bed(5, R), A(4), B(4), -24); hit(S.bird_chirps(1.5, R), A(4) + 6, -23); hit(rustle(.3), q("6:tourist") - 8, -16); [hit(knock(1000 + 110 * (k % 4), .02), q("6:makes") - 3 + 3 * k, -16) for k in range(int((B(4) - q("6:makes")) / 3))]; hit(ding(1976, .4), q("6:makes") + 24, -16)
hit(pop(330, .7), q("7:scotland") - 1, -15); hit(S.clink(R, 2700, .5), q("7:wine") - 9, -14); hit(rustle(.3), q("8") + 2, -16); hit(ding(1568, .7), q("8:believe") - 1, -14)
hit(S.boot(R), A(6) + 6, -17); [hit(rustle(.1), int(q("10:together") - 4 + k * (B(6) - 10 - q("10:together")) / 15), -15, (k % 5 - 2) * .3) for k in range(15)]
hit(slide(.8, 800, 220), q("11:disappear"), -15); hit(rustle(.25), q("11:disappear") + 22, -15); hit(rustle(.35), q("11:obituary") - 12, -14); hit(bell(1.6), q("11:obituary") - 2, -19); steps(q("11:germans") - 6, q("11:germans") + 14, 7, -17); [hit(rustle(.14), q("11:pension") - 12 + 4 * k, -16) for k in range(6)]; hit(S.creak(.4, R), q("12:widow") - 3, -17)
day(A(8), B(8), -28); hit(rustle(.3), q("14:teacher") - 10, -16); [hit(ding(1568, .25), q("15:right") + 3 * k, -16) for k in range(4)]; hit(bell(1.0), q("15:after") - 10, -17); [hit(thud(120), q("15:after") + 3 * k, -16) for k in range(4)]
hit(S.oof(R), q("16:liar") - 5, -19); hit(rumble(1.2), q("17:unlucky") - 9, -11); loop(lpn(3, 1500, 7000), q("17:unlucky") - 2, q("17:so"), -20); hit(rustle(.3), q("17:real") - 4, -15); [hit(knock(1500, .02), k, -19) for k in range(q("17:so"), q("17:late") - 4, 8)]; hit(thud(70), q("17:late") - 4, -11); hit(lp(horn(.7), 800), q("17:late") + 2, -19)
hit(rumble(1.4), q("18:dday") - 4, -11); hit(S.whoosh(.4, R), q("18:dday"), -15); [hit(ding(1320, .07), q("18:lie") + k, -19) for k in (0, 3, 9, 12, 18, 21)]; hit(thud(95), q("19:trick") - 2, -10); hit(S.whoosh(.7, R), q("20:real") - 2, -13); hit(thud(60), q("20:else") + 3, -11)
motor(A(11), q("21:wait"), -18, 40, 30); loop(S.water_bed(4, R), A(11), B(11), -22); [hit(knock(1900, .012), q("21:wait") - 14 + 5 * k, -22, .3) for k in range(9)]
hit(S.clink(R, 2100, .6), q("22:medal") + 3, -12); hit(S.applause(1.5, R), q("22:medal") + 4, -20); steps(q("23:britain") - 16, q("23:britain") + 4, 7, -17); hit(S.clink(R, 2600, .7), q("23:one") + 3, -11); loop(S.applause(2.5, R), q("23:one") + 4, B(12), -17); hit(ding(1760, 1.3), q("23:one") + 6, -15)
finish()
