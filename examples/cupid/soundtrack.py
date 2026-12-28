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
loop(S.crickets(4, R), A(1), B(1), -25); scratch(A(1) + 6, 7, -16, 9); hit(thud(100), q("1:fake") - 2, -13)
hit(pop(330, .7), q("2:broke") - 1, -16); hit(knock(700), q("2:broke") + 6, -20); scratch(q("2:nobodys"), 4, -22, 8)
day(A(3), B(3)); [hammer(k, -17) for k in range(A(3) + 8, q("3:beautiful"), 12)]; hit(ding(1760, .8), q("3:cupid") - 2, -16); swish(q("4:nobody") - 2, -18); hit(thud(110), q("5:ancient") - 2, -13); coins(q("5:ancient") + 3, 5, -17)
hit(pop(420, 2), q("6:dirt") - 4, -15); coins(q("6:fortune") - 2, 8, -16)
scratch(q("7:scratch") - 2, 6, -15, 4); hit(gurgle(.5), q("7:stain") - 2, -17); scratch(q("7:buries") - 6, 6, -14, 8); hit(thud(85), q("7:vineyard"), -14)
day(A(6), B(6)); scratch(A(6) + 2, 4, -15, 7); hit(S.whoosh(.5, R), q("9") - 6, -16); hit(ding(1568, 1), q("9") + 2, -15); crowd(q("9:look") - 2, 3, -17)
hit(pop(330, 1.6), q("12") + 2, -15); hit(rustle(.25), q("12:nice") - 2, -17); hit(pop(420, 1.8), q("13") - 1, -15); hit(rustle(.25), q("13:holes") - 4, -15); coins(q("13:hundred") - 2, 6, -17)
hit(thud(120), A(8) + 6, -15); hit(S.breeze(.5, R), q("16:dirt") - 4, -16); coins(q("16:dirt"), 9, -15)
loop(S.babble(4, R, 170, 1.0), A(9), B(9), -27); coins(q("17:buys") - 2, 5, -17); hit(thud(110), q("17:collection") - 4, -15); hit(S.applause(1.3, R), q("17:shows") - 2, -18)
hit(S.wood_crack(R), q("18:fake") - 1, -14); hit(S.whoa(R), q("18:fake") + 2, -16); hit(thud(70), q("19:name") - 2, -12)
steps(A(11), B(11), 11, -16); hit(thud(50), q("21:finished") - 2, -12)
hit(S.creak(.5, R), q("22:looks") - 2, -21); hit(S.creak(.5, R), q("22:looks#2") - 2, -21); hit(pop(420, 2), q("22:thinking") + 4, -16); hit(ding(1568, .9), B(12) - 22, -16)
coins(q("23:pay") - 2, 8, -15); hammer(q("24:career") - 2, -12); hammer(q("25") + 6, -13); hit(ding(1175, 1.6), q("25:michelangelo") - 2, -14)
finish()
