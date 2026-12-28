"""This film's sound. usage: python audio/score.py -> audio/mix.wav + stems
Music comes from each shot's "mood" in plan.json. Effects below: one line per thing the viewer sees happen."""
from fxkit import *
score_from_plan()
q = cue
whistle = lambda f, db=-15, d=.7: hit(lp(horn(d), 1400), f, db)
lever = lambda f, db=-13: (hit(S.clink(R, 700, .3), f, db), hit(thud(130), f, db - 2))
loop(S.water_bed(4, R), A(1), B(1), -22); loop(rumble(3, 70, 400), A(1), q("1:pretending") + 10, -18); [hit(pop(f, 1.8, .1), q("1:pretending") + 2 * i, -13) for i, f in enumerate((420, 520))]; hit(pop(600, 1.4, .07), q("1:island") + 15, -17)
hit(lpn(1.6, 100, 600), q("2:ocean") - 38, -17); hit(thud(60), q("2:ocean") + 4, -10); [hit(lp(horn(.5), 900), q("3:australia") - 14 + 12 * k, -19) for k in range(2)]; loop(S.water_bed(4, R), q("3:but"), q("4"), -20); motor(q("3:but"), q("4"), -23, 38, 38); hit(squeak(.15, 1500), q("3:guns"), -17); loop(rumble(3, 80, 600), q("4"), B(2), -12, .4)
loop(S.water_bed(5, R), A(3), B(3), -26); hit(pop(420, 2.2), q("5:idea") - 1, -13); hit(rustle(.3), q("5:idea"), -18); hit(pop(420, 2), q("6") - 3, -16); [hit(S.creak(.3, R), q("7:looks") + 6, -20)]
[hit(S.wood_crack(R), k, -14) for k in range(A(4) + 6, q("8:chop") + 8, 13)]; hit(S.timber_tear(R), q("8:chop") + 10, -15); hit(rustle(.5), q("8:cover") - 2, -13); [hit(rustle(.3), k, -17) for k in range(q("8:cover") + 8, q("9") - 3, 9)]; [hit(rustle(.22), k, -16) for k in range(q("9") + 2, B(4) - 3, 8)]
loop(rumble(4, 70, 400), A(5), B(5), -17); hit(pop(500, 1.8), q("10:little") - 1, -14); hit(pop(320, .6), q("11:thousands") + 11, -17)
loop(S.water_bed(3, R), A(6), q("13"), -21); motor(A(6), q("13") - 4, -24, 36, 36); hit(pop(300, .6), q("12:dont") - 1, -14); [hit(rustle(.15), k, -19) for k in range(q("13") + 4, q("14:still") - 4, 9)]; hit(ding(1320, .6), q("14:laundry"), -17)
hit(S.stroll_step(R), q("15:one") + 7, -11); hit(squeak(.15, 1500), q("15:one") + 8, -18); laugh(q("15:youre"), B(7), 2, -19)
hit(S.rattle(.6, R, heavy=True), q("16:anchor") - 6, -15); hit(S.splash_big(R), q("16:anchor") + 4, -18); loop(S.water_bed(3, R), A(8), B(8), -26); [hit(squeak(.3, 330) + 0 * tt(.3), k, -26) for k in range(q("16:nobody"), B(8) - 4, 8)]
motor(A(9), B(9), -14, 44, 56); loop(S.water_bed(3, R), A(9), B(9), -20); [hit(pop(200, .7, .1), A(9) + 9 * k, -18) for k in range(6)]
loop(rumble(4, 80, 800), A(10), q("18:low") + 24, -8, .6, .6); hit(S.whoosh(1.4, R), q("18:low") - 16, -11); hit(S.breeze(.5, R), q("19:hold") - 8, -16)
[hit(S.breeze(.25, R), q("20:needs") + k, -19) for k in (0, 9, 17)]; hit(squeak(.2, 700), q("20:sneeze") + 2, -18); loop(rumble(3, 80, 500), A(11), B(11), -21); hit(S.breeze(.7, R), q("21:flies") + 6, -14)
motor(A(12), q("23"), -21, 40, 48); loop(S.water_bed(7, R), A(12), B(12), -22); loop(S.crickets(2, R), A(12) + 16, A(12) + 48, -26); hit(lp(horn(1.0), 700), q("23:australia") - 12, -13); hit(S.whoa(R), q("23:australia") - 8, -19); hit(thud(70), q("23:australia") + 16, -14)
day(A(13), B(13), -24); hit(S.clink(R, 600, .5), A(13) + 8, -18); laugh(q("24:as"), B(13), 2, -17); hit(squeak(.15, 1300), q("24:ship") + 6, -18)
finish()
