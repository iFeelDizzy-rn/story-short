"""This film's sound. usage: python audio/score.py -> audio/mix.wav + stems
Music comes from each shot's "mood" in plan.json. Effects below: one line per thing the viewer sees happen."""
from fxkit import *
score_from_plan()
q = cue
whistle = lambda f, db=-15, d=.7: hit(lp(horn(d), 1400), f, db)
lever = lambda f, db=-13: (hit(S.clink(R, 700, .3), f, db), hit(thud(130), f, db - 2))
wind(A(1), B(1), -19); squeaks(A(1), B(1), 4, -27); hit(S.creak(.5, R), q("1:lawn") - 4, -18)
motor(A(2), B(2), -24); hit(pop(420, 2), q("2:wanted"), -15); hit(S.bird_chirps(1, R), q("2:fly"), -24)
squeaks(A(3), q("4"), 9, -21); hit(S.creak(.5, R), q("3:forty-two") - 2, -17); hit(thud(140), q("4:sandwiches") - 2, -15); hit(S.clink(R, 1900, .5), q("4:beer") - 2, -13); hit(thud(100), q("4:gun") - 2, -13)
day(A(4), B(4)); hit(ding(1320, .6), q("5:brakes") - 2, -15)
hit(pop(420, 2), q("6:plan") - 2, -15); hit(slide(.7, 330, 560), q("6:float"), -20); hit(S.creak(.4, R), q("6:rope") - 2, -18)
hit(S.wood_crack(R), q("7:snaps") - 1, -8); hit(S.chain_whip(R), q("7:snaps"), -15); hit(slide(1.6, 200, 1100), q("8") - 6, -15); wind(q("8"), B(6), -14)
loop(S.water_bed(5, R), A(7), B(7), -22); hit(S.bubbles(.8, R, 16), q("9:beach"), -19); hit(S.splash_big(R), q("11:shoots") - 2, -10); hit(thud(150), q("11:hits") - 1, -10); hit(squeak(.2, 1500), q("11:hits"), -18)
hit(S.whoosh(1.0, R), q("12:beach") - 4, -12); wind(A(8), B(8), -18); hit(S.whoa(R), q("12:guy") - 1, -16)
wind(A(9), B(9), -15); hit(S.rattle(.5, R), q("13:freezing") - 2, -20); loop(rumble(4, 80, 700), q("13:airline") - 4, B(9), -19)
wind(A(10), B(10), -20); [hit(pop(260, .5, .2), q("14:shoots") + 9 * k, -10) for k in range(3)]; hit(slide(.9, 700, 260), q("14:sink") - 2, -18); hit(slide(.7, 900, 200), q("14:drops") + 3, -16)
hit(S.chain_whip(R), q("15:power") - 1, -13); hit(sizzle(.7), q("15:power"), -13); hit(thud(50), q("15:knocks") - 1, -9); loop(S.crickets(4, R), q("15:lights"), B(11), -25)
[hit(S.boot(R), q("16:police") + 8 * k, -17) for k in range(3)]; hit(thud(110), q("16:flight") - 2, -14)
hit(thud(65), A(13) + 3, -12); [hit(rustle(.22), k, -16) for k in range(A(13) + 12, B(13) - 14, 13)]; hit(S.clink(R, 2500, .4), B(13) - 14, -18)
finish()
