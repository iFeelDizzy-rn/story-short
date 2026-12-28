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
motor(A(1), q("1:stopped") + 4, -16, 58, 40); [hit(squeak(.25, 1500), q("1:stopped") - 4 + 3 * k, -17) for k in range(3)]; motor(q("1:drove") - 2, B(1), -15, 44, 64)
motor(A(2), B(2), -18, 52, 56); hit(lp(horn(.4), 1600), q("2:left") - 2, -16); hit(pop(420, 2), q("3:right") - 4, -15); hit(ding(1320, .5), q("4:right") - 2, -17)
motor(A(3), B(3), -14, 46, 60); hit(lp(horn(.9), 900), q("5:cant") - 3, -12); hit(S.whoa(R), q("5:cant") + 4, -15); hit(S.whoosh(.7, R), q("5:truck") - 4, -14)
loop(S.babble(3, R, 160, 1.0), A(4), q("7"), -26); crowd(q("7:no") - 3, 7, -11); hit(thud(110), q("8:great") - 1, -14); hit(ding(1568, .7), q("8:switching") - 2, -15)
[hit(rustle(.14), q("9:four") - 4 + 6 * k, -16) for k in range(4)]; [hit(ding(784 * 2 ** (n / 12), .4), q("10:song") - 16 + 5 * k, -13) for k, n in enumerate((0, 4, 7, 12, 7, 12))]; hit(S.applause(.8, R), q("10:it") - 4, -18); hit(gurgle(.5), q("11:cartons") - 4, -14); hit(pop(420, 2), q("11:milk") - 2, -15); hit(S.flag_flutter(1, R), q("12:logo") - 2, -15); hit(pop(330, .7), q("12:underwear") - 1, -13)
loop(S.crickets(4, R), A(6), B(6), -25); [(hit(S.clink(R, 800 + 90 * (k % 3), .3), k_, -14)) for k, k_ in enumerate(range(A(6) + 4, B(6) - 4, 7))]
[hit(ding(660, 1.2), q("14:five") - 8 + 9 * k, -13) for k in range(3)]; motor(q("15"), q("16"), -15, 48, 54); hit(lp(horn(.4), 1600), q("15:side") - 2, -16); [hit(thud(65), k, -14) for k in range(q("16"), B(7), 14)]
hit(slide(.7, 900, 300), q("17:down") - 6, -13); hit(ding(1568, 1), q("17:down") + 4, -15); hit(pop(330, 1.6), q("17:how") - 1, -15)
hit(pop(420, 2), q("18:coffee") - 6, -14); [hit(S.clink(R, 2700, .15), k, -20) for k in range(q("18:filled"), q("18:carpet") - 8, 12)]; steps(q("18:across") - 6, q("19") + 10, 14, -18); hit(ding(1760, .6), q("19:spill") - 1, -17)
hit(S.splash_big(R), q("21:spill") - 1, -15); hit(S.clink(R, 2200, .4), q("21:spill") - 1, -13); hit(S.whoa(R), q("21:thinking") - 4, -16)
motor(A(11), B(12), -19, 50, 54); hit(ding(1568, .8), q("22:looking") - 1, -15); day(A(12), B(12), -25); hit(S.applause(1.5, R), q("23:perfectly") - 4, -17); hit(ding(1760, .7), q("23:weeks") - 2, -17)
motor(A(13), q("24:crashing"), -17, 46, 72); hit(rustle(.3), q("24:used") - 2, -17); hit(S.rattle(.6, R, heavy=True), q("24:crashing") - 1, -9); hit(thud(60), q("24:crashing") - 1, -8); hit(S.clink(R, 1500, .6), q("24:crashing") + 5, -13)
finish()
