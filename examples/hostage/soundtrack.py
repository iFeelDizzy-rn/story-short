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
sea(A(1), B(1)); hit(rustle(.3), q("1:kidnapped") - 4, -16); hit(S.creak(.7, R), A(1) + 8, -20); hit(S.oof(R), q("1:complained") - 2, -17)
sea(A(2), B(4), -23); hit(ding(1760, .7), q("2:who") + 4, -19); hit(ding(1976, .7), q("3:rich") - 2, -18); hit(S.creak(.8, R), A(2) + 40, -21)
[hit(thud(120 + 6 * k), q("4:twenty") - 10 + 3 * k, -17) for k in range(8)]; coins(q("4:silver") - 2, 6, -17); laugh(q("5:laughs") - 2, B(3), 5, -17)
[hit(thud(110 + 5 * k), q("6:fifty") - 16 + 2 * k, -16) for k in range(12)]; coins(q("6:fifty") + 2, 10, -16)
wind(A(5), B(10), -29); fire(A(5), B(5)); steps(q("7:moves") - 8, q("7:moves") + 14, 7, -20); [hit(thud(150), q("7:in") - 8 + 5 * k, -17) for k in range(3)]
[hit(knock(900 + 120 * k), q("8:games") - 6 + 4 * k, -17) for k in range(4)]; laugh(q("8:games") + 2, A(6) + 60, 3, -20); hit(lp(slide(.9, 90, 60), 300), q("9:nap") + 6, -15); hit(S.whoa(R), q("9:down") - 4, -20)
hit(rustle(.4), q("10:poems") - 5, -15); hit(S.applause(.8, R, 5), q("10:clap") - 2, -17); hit(S.oof(R), q("10:idiots"), -17)
fire(A(8), B(8), -22); loop(S.babble(3, R, 170, 1.0), A(8), B(8), -29); hit(ding(880, 1.2), q("11:back") - 2, -18); laugh(q("12:love") - 4, B(8), 8, -14)
[hit(knock(300), A(9) + 6 + 6 * k, -15) for k in range(2)]; hit(thud(120), q("15") - 1, -13); hit(thud(75), q("16") - 1, -10); coins(q("16:thousand") - 2, 9, -15); hit(slide(.4, 700, 200), q("17:drop") - 8, -18); hit(thud(70), q("17:drop") + 3, -11)
fire(A(10), B(10)); hit(rustle(.3), q("18:careful") - 8, -17); hit(pop(420, 2), q("19:insurance") - 2, -14)
sea(A(11), B(12), -21); hit(S.bird_chirps(1.4, R, .6, "sparrow"), A(11) + 6, -25); [hit(thud(120), q("20:money") - 4 + 4 * k, -16) for k in range(4)]; coins(q("20:comes"), 7, -17); laugh(q("20:wave") - 6, B(11), 4, -18)
hit(S.creak(.9, R), q("21:gets") - 4, -15); hit(S.creak(.9, R), q("21:turns") - 4, -14); hit(S.whoosh(.9, R), q("21:turns") - 4, -15)
fire(A(13), B(14)); hit(S.whoa(R), q("22:right") + 2, -17); hit(thud(60), q("22:left") - 2, -12); hit(thud(50), q("25:julius") - 2, -9); hit(ding(1175, 1.6), q("25:caesar") - 2, -14)
finish()
