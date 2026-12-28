"""This film's sound. usage: python audio/score.py -> audio/mix.wav + stems
Music comes from each shot's "mood" in plan.json. Effects below: one line per thing the viewer sees happen."""
from fxkit import *
score_from_plan()
q = cue
whistle = lambda f, db=-15, d=.7: hit(lp(horn(d), 1400), f, db)
lever = lambda f, db=-13: (hit(S.clink(R, 700, .3), f, db), hit(thud(130), f, db - 2))
loop(S.water_bed(4, R), A(1), B(1), -26); coins(q("1:rich") - 8, 12, -16, 3); hit(S.whoa(R), q("1:rich"), -20)
[hit(rustle(.2), A(2) + 20 + 10 * k, -18) for k in range(4)]; hit(ding(1760, 1.2), q("2:government") + 2, -14); coins(q("2:pay") - 6, 14, -16, 3)
hit(S.oof(R), q("3:real"), -20); hit(pop(330, .7), q("4") + 4, -16); hit(thud(90), q("4:ruin") - 1, -13)
hit(pop(420, 2.2), q("5:caribbean") - 10, -14); laugh(q("5:caribbean") + 8, B(4), 2, -21)
loop(S.water_bed(4, R), A(5), B(5), -25); [hit(S.clink(R, 600 + 90 * k, .6), q("6:metal") + 6 * k, -15) for k in range(4)]; hit(sizzle(.9), q("6:hottest") - 4, -19)
hit(ding(1175, .8), q("7:perfect") - 1, -14); hit(gurgle(.9), q("8:ladles"), -16); coins(q("8:sells") - 4, 10, -16, 3)
hit(pop(380, 2), q("9:newcastle") - 8, -15); laugh(q("9:newcastle") + 10, q("10"), 2, -21); [hit(thud(120), q("10:sand") + 9 * k, -16) for k in range(3)]; wind(q("10:thats#2"), B(7), -23)
loop(S.water_bed(3, R), A(8), q("12:miners") - 2, -23); hit(thud(75), q("12:miners") - 1, -13); wind(q("12:strike"), B(8), -17); hit(S.rattle(.4, R), q("12:freezing") - 2, -21)
hit(thud(90), A(9) + 6, -14); coins(q("13:fortune") - 10, 14, -15, 2)
day(A(10), B(10)); [swish(q(w) - 3, -15) for w in ("15:kid", "15:swings", "15:eyes")]
hit(S.wood_crack(R), q("16:two") - 2, -10); hit(S.wood_crack(R), q("16:over") - 10, -10); hit(S.applause(1.2, R), q("16:over"), -17); [hit(thud(150 + 12 * (k % 3)), q("17") + 8 + 8 * k, -18, (k % 3 - 1) * .4) for k in range(6)]
[hit(rustle(.25), A(12) + 6 + 26 * k, -17) for k in range(4)]; hit(S.oof(R), q("18:whole") + 6, -16); loop(S.babble(3, R, 160, 1.0), q("18:people"), B(12), -20); hit(thud(100), q("18:complain") - 1, -14)
hit(rustle(.35), q("19:back") - 6, -15); [hit(pop(500 + 25 * (k % 5), 1.6, .06), q("19:nothing") + 3 * k, -21) for k in range(12)]
[hit(S.rattle(.16, R), q("20:put") + 10 * k, -16) for k in range(4)]; laugh(q("20:want") - 4, B(14), 2, -19)
finish()
