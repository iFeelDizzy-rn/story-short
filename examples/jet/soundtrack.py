"""This film's sound. usage: python audio/score.py -> audio/mix.wav + stems
Music comes from each shot's "mood" in plan.json. Effects below: one line per thing the viewer sees happen."""
from fxkit import *
score_from_plan()
q = cue
whistle = lambda f, db=-15, d=.7: hit(lp(horn(d), 1400), f, db)
lever = lambda f, db=-13: (hit(S.clink(R, 700, .3), f, db), hit(thud(130), f, db - 2))
loop(rumble(4, 60, 500), A(1), q("1:gas"), -17); [hit(thud(70), q("1:ran") + k * 8, -13) for k in range(3)]; loop(lpn(3, 300, 1500), q("1:gas"), B(1), -25)
[hit(knock(900), q("2:broken") - 14 + 7 * k, -16) for k in range(3)]; hit(pop(300, .6), q("2:broken") + 4, -16)
scratch(A(3) + 4, 10, -17, 5); hit(ding(1568, .8), q("4:looks") + 6, -14); loop(rumble(3, 80, 900), q("4:they"), B(3), -15, .4)
hit(ding(1320, .5), q("5:beep") - 1, -11); hit(ding(1320, .5), q("5:another"), -11); wind(A(4), B(4), -24)
[hit(slide(.8, 420, 60), q(w) - 2, -13) for w in ("6:left", "6:right")]; hit(thud(60), q("6:dark") - 1, -9)
[hit(S.breeze(.6, R), k, -23) for k in range(A(6) + 6, B(6) - 12, 26)]
hit(bark(), A(7) + 24, -17); hit(rustle(.3), q("9:home"), -16); hit(thud(110), q("9:pounds") - 4, -13)
hit(S.clink(R, 800, .4), q("10:but") + 4, -17); hit(slide(.5, 700, 330), q("10:wednesday") - 4, -20)
hit(thud(70), q("11:kilos") - 2, -12); hit(thud(170), q("11:pounds") - 2, -15); hit(gurgle(.8), q("12:half") - 10, -16)
hit(pop(420, 2), q("13:hobby"), -16); wind(q("14") - 4, B(10), -18); hit(S.bird_chirps(1.2, R), q("14:gliders") - 20, -24)
wind(A(11), B(11), -16); hit(S.whoosh(1.2, R), q("15:fall") - 10, -16)
day(A(12), q("17:nobody"), -25); loop(S.babble(4, R, 170, 1.0), A(12), q("17:nobody"), -25); hit(S.whoosh(1.4, R), q("17:him") - 24, -13)
hit(thud(45), q("18:down") - 1, -6); hit(S.wood_crack(R), q("18:folds") - 1, -11); loop(S.creak(2, R), q("18:folds"), q("18:stop") + 4, -13); hit(sizzle(1.2), q("18:folds") + 4, -18); loop(S.applause(3, R), q("18:everyone") - 2, B(13), -17); crowd(q("18:lives"), 6, -17)
loop(rumble(5, 80, 900), A(14), B(14), -15, .5); hit(ding(1568, 1.3), B(14) - 40, -16)
finish()
