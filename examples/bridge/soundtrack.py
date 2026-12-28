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
wind(A(1), B(1), -24); hit(thud(50), q("1:bridge") - 1, -11); hit(S.clink(R, 700, .4), q("1:home") - 2, -18)
loop(gurgle(3), A(2), B(2), -22); loop(rumble(3), A(2), B(2), -21); hit(S.creak(1, R), q("2:sinking") - 4, -14); hit(ding(1320, .5), q("3:inch") - 1, -17)
loop(S.babble(4, R, 150, 1.0), A(3), B(3), -30); hit(knock(500), q("4:sell") - 2, -15); laugh(q("5:laughs") - 2, B(3), 10, -13)
hit(thud(60), q("6:american") - 2, -11); motor(q("7:selling") - 4, q("7:chainsaws") + 20, -15, 74, 96); wind(q("7:bought"), B(4), -20); hit(thud(110), q("7:build") - 2, -15)
wind(A(5), B(5), -19); hit(S.creak(.6, R), q("8:nobody") - 2, -19); hit(pop(330, .7), q("9:bridge") - 2, -17)
hit(pop(420, 2), q("10:lemonade") - 4, -14); wind(q("10:middle"), q("12"), -21); hit(S.clink(R, 2600, .4), q("11:lemonade") - 2, -18); hit(thud(50), q("12:dinosaur") - 2, -9); hit(S.rattle(.5, R), q("12:dinosaur"), -17); loop(S.babble(2, R, 200, 1.0), q("12:line") - 6, B(6), -20)
hit(S.clink(R, 2600, .5), q("14:lemonade") - 4, -14); [hit(rustle(.12), q("15:pays") + 3 * k, -16) for k in range(10)]; coins(q("15:dollars") - 2, 7, -16)
[hit(S.clink(R, 1100, .2), q("16:number") + 5 * k, -16) for k in range(3)]; sea(q("16:ship"), q("16:build"), -17); hit(lp(horn(.8), 900), q("16:ship") + 2, -17); [hammer(q("16:build") + 7 * k, -15) for k in range(4)]; hit(thud(60), q("16:puzzle") - 2, -11)
motor(A(9), q("17:see"), -17, 60, 44); hit(S.creak(.3, R), q("17:see") - 2, -17); wind(q("17:desert"), B(9), -18); hit(pop(330, .6), q("17:nothing") + 6, -16)
wind(A(10), B(10), -23); hit(ding(1568, .7), q("18:not") - 1, -17)
motor(A(11), q("19:under"), -16, 44, 52); scratch(q("19:digs") - 2, 5, -14, 7); hit(S.splash_big(R), q("19:river") - 1, -14); sea(q("19:river"), B(12), -21)
loop(S.babble(4, R, 200, 1.0), A(12), B(12), -24); loop(S.applause(3, R), q("21:two") - 4, B(12), -18); hit(ding(1568, 1.2), q("21:city") - 2, -15)
finish()
