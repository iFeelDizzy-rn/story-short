"""This film's sound. usage: python audio/score.py -> audio/mix.wav + stems
Music comes from each shot's "mood" in plan.json. Effects below: one line per thing the viewer sees happen."""
from fxkit import *
score_from_plan()
q = cue
sea = lambda a, b, db=-22: loop(S.water_bed(4, R), a, b, db)
fire = lambda a, b, db=-25: loop(S.rattle(3, R, 9), a, b, db)
hammer = lambda f, db=-14: hit(S.hammer_hit(R), f, db)
quack = lambda f, db=-17: hit(S.bird_chirps(.5, R), f, db)
pigeon = lambda f, db=-16: hit(lp(slide(.35, 300, 360), 900), f, db)
hen = lambda f, db=-16: [hit(slide(.09, 700 + 130 * (k == 2), 520), f + 5 * k, db) for k in range(3)]
day(A(1), B(1)); coins(q("1:fortune") - 4, 9, -15); hit(pop(420, 2), q("1:babies") - 2, -14); [hit(slide(.2, 760, 560), q("1:babies") + 2 + 7 * k, -18) for k in range(3)]
[hit(thud(130), q("2:rich") - 6 + 4 * k, -16) for k in range(4)]; coins(q("2:lawyer"), 5, -18); hit(pop(330, .7), q("2:wife") - 1, -16); hit(pop(300, .7), q("2:kids") - 1, -16)
hit(S.creak(.6, R), q("3:whole") - 6, -16); hit(S.splash_big(R), q("3:pranks") - 1, -12); laugh(q("3:pranks") + 4, q("4"), 4, -15); scratch(q("4:writes") - 2, 8, -16, 4); hit(thud(80), q("4:will") - 2, -12)
hit(thud(90), q("5:beer") - 2, -13); hit(S.bubbles(.6, R, 20), q("5:beer"), -17); hit(S.whoa(R), q("5:church") - 1, -15); [hit(knock(700 + 60 * (k % 2)), q("6:racetrack") - 4 + 5 * k, -16) for k in range(6)]; hit(S.oof(R), q("6:against") + 2, -17)
sea(A(5), B(6), -23); hit(ding(1568, .7), q("7:vacation") - 2, -16); hit(thud(100), q("7:stand") - 2, -13); hit(rustle(.3), q("7:together") - 3, -16)
hit(S.whoosh(.6, R), q("8:where") - 6, -15); hit(pop(300, .6), q("8:where") + 2, -14); [hit(knock(1400), A(6) + 10 + 4 * k, -21) for k in range(8)]; crowd(q("9:years") - 4, 3, -14)
day(A(7), B(7)); hit(rustle(.3), q("11:dropping") - 1, -14); hit(rustle(.5), q("11:hiding") - 4, -13); steps(q("12") - 6, q("13"), 9, -19); hit(pop(420, 1.8), q("13:see") - 2, -16); hit(rustle(.2), q("13:people") - 2, -17)
[hit(thud(110 + 10 * (k % 3)), q("14:everything") - 14 + 3 * k, -16) for k in range(7)]; hit(S.creak(.6, R), q("15:there") - 6, -17); hit(pop(300, .6), q("15:watch") - 2, -17)
hit(rustle(.5), q("16:last") - 3, -14); [hit(rustle(.1), q("16:ten") - 6 + 3 * k, -17) for k in range(10)]; hit(thud(90), q("16:money") - 2, -14); [hit(pop(420 + 40 * k, 1.8), q("16:babies") - 10 + 3 * k, -16) for k in range(6)]
loop(S.babble(4, R, 150, 1.0), A(10), q("18"), -22); [hit(knock(260, .06), q("17:highest") + 7 * k, -12) for k in range(2)]; hit(knock(200, .09), q("18:legal") - 2, -8); hit(S.whoa(R), q("18:legal") + 4, -16)
[hit(pop(380 + 9 * k, 1.6), A(11) + 6 + 2 * k, -20) for k in range(30)]; hit(ding(1568, .7), q("20:tie") - 1, -14); [hit(pop(420 + 60 * k, 2), q("20:four") - 2 + 4 * k, -14) for k in range(4)]; [hit(slide(.2, 760, 560), q("20:nine") + 8 * k, -17) for k in range(4)]
coins(q("21:hundred") - 4, 14, -14); laugh(q("21:hundred"), B(12), 7, -15); loop(S.applause(3, R), q("21:ten") - 4, B(12), -18)
finish()
