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
[pigeon(A(1) + 10 + 16 * k, -15) for k in range(4)]; hit(S.clink(R, 600, .5), q("1:missile") - 2, -13); hit(ding(1320, .5), q("1:steer") - 1, -17)
wind(A(2), q("3"), -20); hit(slide(.8, 900, 260), q("2:keep") - 6, -16); hit(thud(50), q("2:missing") - 1, -11); loop(S.rattle(2, R), q("3"), B(2), -23); [hit(ding(1000 + 150 * (k % 3), .2), q("3:computer") + 6 * k, -19) for k in range(5)]
loop(rumble(4), A(3), B(3), -18); [hit(S.rattle(.2, R), k, -20) for k in range(A(3) + 6, B(3), 24)]; pigeon(q("4:birds") - 2, -16); swish(q("4:turn") - 4, -14); [hit(knock(1500), q("5:seeds") - 6 + 3 * k, -17) for k in range(5)]
steps(A(4), q("6:military"), 9, -19); hit(thud(110), q("7") - 2, -15); hit(pop(420, 2), q("8:number") - 6, -13); pigeon(q("8:twelve") + 10, -14)
[hit(knock(1700), q("9:blinks") - 1 + 9 * k, -14) for k in range(2)]; pass
motor(A(5), B(5), -21, 90, 90); [hit(ding(1175 + 130 * k, .3), q("11:claw") - 2 + 5 * k, -16) for k in range(4)]; hit(S.clink(R, 900, .4), q("12:right") + 2, -13); hit(ding(1760, .9), q("12:middle") - 1, -14)
hit(ding(1320, .4), q("13:screen") - 2, -14); [hit(knock(1100), q("14:pecks") + 5 * k, -13) for k in range(3)]; hit(S.whoosh(.6, R), q("14:turns") - 5, -14); hit(ding(1568, .6), q("15:middle") - 1, -14); [hit(knock(1500), q("15:snack") - 2 + 3 * k, -16) for k in range(4)]
hit(thud(60), q("16:missile") - 2, -14); [hit(knock(1400), q("17:lunch") - 6 + 4 * k, -15) for k in range(5)]; pigeon(q("17:lunch") + 14, -16)
[hit(knock(1000 + 60 * (k % 3)), k_, -16 - k % 2) for k, k_ in enumerate(range(q("18:pecks") - 4, q("19") - 4, 3))]; [hit(pop(420 + 60 * k, 1.8), q("19:three") - 2 + 8 * k, -15) for k in range(3)]; hit(ding(1568, .7), q("19:vote") - 1, -14)
hit(S.creak(.5, R), A(9) + 6, -19); [hit(knock(1100), q("21:pigeon") + 6 * k, -14) for k in range(4)]; hit(ding(1760, 1), q("21:right") - 1, -14)
hit(thud(65), q("22:no") - 2, -10); hit(ding(1320, .8), q("22:president") - 8, -15); hit(ding(1320, .8), q("22:president") + 4, -16); hit(S.oof(R), q("22:its") - 2, -18)
day(A(11), B(11)); steps(A(11), B(11), 10, -20); [pigeon(A(11) + 14 + 18 * k, -18) for k in range(3)]
hit(S.creak(.5, R), A(12) + 4, -20); hit(ding(1320, .5), q("24:target") - 2, -15); [hit(knock(1100), q("25:still") + 5 * k, -13) for k in range(4)]; hit(ding(1568, 1.4), q("25:remember") - 1, -13)
finish()
