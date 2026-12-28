"""This film's sound. usage: python audio/score.py -> audio/mix.wav + stems
Music comes from each shot's "mood" in plan.json. Effects below: one line per thing the viewer sees happen."""
from fxkit import *
score_from_plan()
q = cue
whistle = lambda f, db=-15, d=.7: hit(lp(horn(d), 1400), f, db)
lever = lambda f, db=-13: (hit(S.clink(R, 700, .3), f, db), hit(thud(130), f, db - 2))
loop(rumble(4), A(1), B(1), -22); lever(q("1:baboon") - 2); whistle(q("1:baboon") + 14, -18)
squeaks(A(2), B(2), 9, -26); hit(S.creak(.6, R), A(2) + 20, -20); hit(S.oof(R), q("3:pain") - 2, -16)
steps(A(3), q("5") - 4, 14, -21); hit(S.creak(.7, R), q("4:baboon") - 10, -19); hit(pop(420, 2.2), q("5") + 2, -14)
hit(pop(380, 2), q("6:jack"), -15); loop(rumble(2), q("7"), q("7:sweeps"), -20); [hit(rustle(.22), k, -16) for k in range(q("7:sweeps") - 2, q("7:takes") - 4, 9)]; hit(thud(110), q("7:takes") + 14, -13); hit(S.rattle(.3, R), q("7:takes") + 15, -17)
lever(q("8:pull")); whistle(q("9:whistles") - 3, -12, .9); lever(q("9:does") - 1, -11); hit(S.clink(R, 2600, .3), q("9:and") + 26, -20)
loop(rumble(4), A(6), B(6), -22); hit(S.clink(R, 3000, .4), q("11:monkey") + 6, -15); hit(S.whoa(R), q("11:monkey"), -20)
march(A(7), q("12:fire") - 6, -17); hit(thud(75), q("12:fire") - 2, -12)
hit(bark(), q("14:dog") - 2, -14); hit(pop(330, .7), q("15:read") + 6, -17)
hit(rustle(.4), q("16:wrapper") - 3, -13); hit(pop(500, 2), q("16:wrapper") + 8, -16); hit(bark(), q("16:knows"), -16)
[(hit(ding(1175 * 2 ** (n / 12), .8), A(10) + 12 + 18 * i, -15), lever(A(10) + 20 + 18 * i, -18)) for i, n in enumerate((0, 4, 7, 12))]
hit(rustle(.3), q("18:trains") - 4, -17); whistle(q("19") - 4, -14)
[(whistle(q(w) - 2, -15, .4), lever(q(l) - 1, -12)) for w, l in (("20:whistle", "20:lever"), ("20:whistle#2", "20:lever#2"))]; hit(ding(1568, 1.1), q("21:right") - 2, -14)
hit(pop(420, 2), q("22:hire"), -15); coins(q("22:twenty"), 4, -17); hit(S.clink(R, 1900, .5), q("22:bottle") - 1, -13); hit(S.bubbles(.6, R, 14), q("22:beer"), -21)
loop(rumble(4), A(14), B(14), -23); squeaks(A(14), B(14), 5, -29); loop(S.crickets(4, R), A(14), B(14), -27)
finish()
