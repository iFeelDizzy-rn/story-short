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
day(A(1), B(1)); hit(S.oof(R), q("1:pick") - 3, -14); hit(S.creak(.8, R), q("1:tank") - 8, -17); steps(q("1:carry") - 2, B(1), 7, -16); hit(squeak(.4, 500), q("1:tank"), -18)
day(A(2), B(2)); hit(squeak(.45, 420), q("2:doesnt") - 2, -13); hit(slide(.5, 500, 240), q("2:real") - 2, -16); [hit(pop(420 + 60 * k, 1.8), q("3:balloons") - 8 + 3 * k, -14) for k in range(3)]; laugh(q("3:balloons"), B(2), 4, -17)
steps(q("4:art") - 6, q("4:theaters") + 6, 9, -18); scratch(A(3) + 6, 5, -20, 8); swish(q("4:picked") - 3, -15); [hit(ding(1175 * 2 ** (n / 12), .5), q("4:" + w) - 2, -16) for w, n in (("painters", 0), ("actors", 4), ("set", 7))]
hit(S.applause(.4, R, 3), A(4) + 8, -24); [hit(pop(330 + 5 * k, 1.5), k_, -19) for k, k_ in enumerate(range(q("5:look"), q("5:men") + 4, 2))]; hit(thud(60), q("5:thirty") - 1, -12)
day(A(5), B(5)); hit(squeak(.3, 460), q("6:shoot") - 2, -18); hit(pop(260, .5), q("7:pop") + 1, -12)
loop(S.crickets(4, R), A(6), q("9"), -25); [(hit(S.breeze(.3, R), k, -13), hit(knock(300), k + 5, -20)) for k in range(A(6) + 4, q("9") - 4, 11)]; hit(squeak(.5, 420), q("8:tanks") - 3, -16)
motor(q("9:engines") - 8, B(6), -10, 38, 50); hit(S.clink(R, 700, .3), q("9:recordings") - 2, -15); loop(S.rattle(3, R), q("9:loud"), B(6), -20); hit(S.whoa(R), q("9:hear") + 2, -17)
loop(S.babble(4, R, 150, 1.0), A(7), B(7), -26); [hit(S.clink(R, 2400, .2), q("10:badges") - 8 + 4 * k, -15) for k in range(3)]; [hit(thud(150), q("10:bar") - 5 + 3 * k, -16) for k in range(3)]; crowd(q("10:complain") - 2, 3, -17); hit(pop(420, 2), q("10:general") - 15, -16); scratch(q("10:complain") + 10, 7, -20, 5)
hit(squeak(.35, 440), q("11:balloon") - 2, -14); march(q("11:army") - 12, q("12") - 2, -17); hit(rustle(.4), q("12:scarecrow") - 8, -14); hit(slide(.12, 620, 380), q("12:scarecrow") + 12, -13); hit(slide(.12, 620, 380), q("12:scarecrow") + 19, -14)
wind(A(8) + 40, B(9), -23); [hit(slide(.12, 620, 380), q("13:chase") + k, -14) for k in (0, 7)]; hit(S.creak(.4, R), q("14:move") - 2, -18); [hit(slide(.12, 620, 380), q("15:know") + k, -13) for k in (0, 6)]; [hit(rustle(.14), q("15:goes") - 2 + 5 * k, -14) for k in range(8)]
[hit(squeak(.3, 400 + 40 * k), q("17:just") - 6 + 3 * k, -16) for k in range(5)]; hit(thud(55), q("17:look") - 2, -10); hit(S.whoosh(.9, R), q("17:just") - 6, -15)
sea(A(11), B(11), -22); march(q("19:real") - 12, q("19:river") + 4, -17); hit(rustle(.3), q("18:big") - 8, -18); hit(thud(50), q("19:enemys") - 2, -11); [hit(thud(70), k, -15) for k in range(q("19:waiting") - 4, B(11), 15)]
motor(A(12), B(12), -15, 40, 52); [hit(S.clink(R, 500, .5), q("20:puts") - 12 + 4 * k, -14) for k in range(3)]; [(hit(slide(.4, 400, 1100), q("20:show") - 16 + 6 * k, -18), hit(thud(60), q("20:show") - 8 + 6 * k, -10), hit(sizzle(.6), q("20:show") - 7 + 6 * k, -17)) for k in range(5)]
sea(A(13), B(13), -22); steps(A(13), B(13), 5, -15); [hit(lp(slide(.8, 90, 60), 300), k, -15) for k in range(A(13) + 10, B(13), 38)]; hit(slide(.1, 420, 300), q("21:nobody") + 2, -15)
loop(S.breeze(2.4, R), q("22:let") - 3, q("22:fold") + 6, -13); hit(squeak(.9, 380), q("22:let"), -16); hit(rustle(.5), q("22:fold") - 2, -14); steps(q("22:go") - 4, B(14), 8, -18)
[hit(knock(900), k, -22) for k in range(A(15) + 4, B(15) - 20, 15)]; hit(S.creak(.5, R), A(15) + 10, -20); hit(lp(sizzle(.5), 7000), q("23:tell") - 2, -18); hit(S.whoa(R), q("23:fifty") + 2, -18); hit(ding(1175, 1.6), q("23:years") - 1, -14)
finish()
