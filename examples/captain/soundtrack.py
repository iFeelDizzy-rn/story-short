"""This film's sound. usage: python audio/score.py -> audio/mix.wav + stems
Music comes from each shot's "mood" in plan.json. Effects below: one line per thing the viewer sees happen."""
from fxkit import *
score_from_plan()
c2, c3, c4, c4b, c5, c6, c8, c12, c14, c14b = cue("2:spent"), cue("3:walks"), cue("4:marches"), cue("4:and"), cue("5:And"), cue("6:and"), cue("8:Well"), cue("12:changes"), cue("14:and"), cue("14:lets")
bars = lambda f, db=-9: (hit(S.clink(R, 420, .9), f, db), hit(thud(65), f, db - 1))
# 1 marching out, coins drop
march(A(1), B(1), -18); coins(cue("1:robbed"), 7, -19, 9)
# 2 hammer; prison
[hit(S.hammer_hit(R, .5), k, -19) for k in range(A(2) + 8, c2 - 4, 15)]; bars(c2 + 1, -15); n = max(1, (cue("2:prison") - c2) / 25); [hit(rustle(.05), c2 + 3 + int(k * n), -22) for k in range(25)]
# 3 clothes; hat lands; attention
for w in ("3:piece", "3:time"): hit(rustle(.25), cue(w) - 3, -16); hit(pop(420, 2), cue(w), -14)
steps(c3, cue("3:Follow") - 14, 8, -20); hit(S.boot(R), cue("3:soldiers") + 6, -13); hit(S.boot(R), cue("3:soldiers") + 7, -15, .3); march(cue("3:do") - 12, B(3), -17)
# 4 train; march; arrest
[hit(S.boot(R), k + j, -20) for k in range(A(4), c4, 12) for j in (0, 3)]; loop(lpn(3, 200, 1400), A(4), c4, -26); hit(lp(horn(.7), 900), A(4) + 6, -18); march(c4, c4b, -14, 13); hit(thud(80), cue("4:arrests"), -10); crowd(cue("4:arrests") + 3, 1, -18)
# 5 bayonets
hit(S.boot(R), cue("5:bayonets") - 12, -14); [hit(S.clink(R, 2900 + 200 * k, .7), cue("5:bayonets") - 5 + k * 3, -13 - k, (k - 1) * .5) for k in range(3)]
# 6 cash box; signature
hit(thud(120), cue("6:cash"), -13); coins(cue("6:takes") + 2, 10, -17, 3); scratch(cue("6:signs") - 3, 9, -15, 4)
# 7 sneeze
hit(S.breeze(.5, R)[..., : ns(.5)], cue("7:boss") - 18, -21); hit(bp(R.standard_normal(ns(.3)), 700, 5000, 1) * np.exp(-tt(.3) / .07), cue("7:boss") - 2, -9); hit(thud(140), cue("7:boss") - 2, -13); [hit(rustle(.2), cue("7:boss") + 4 + k * 6, -18) for k in range(4)]
# 8-9 stroll; vest
march(A(8), c8, -24, 16); steps(c8, cue("9:nobody"), 9, -19); hit(ding(1568, 1.0), cue("9:vest") - 8, -14)
# 10 coat
hit(ding(1175, 1.6), cue("10:nothing") - 6, -13); hit(S.boot(R), cue("10:nothing") + 4, -13); swish(cue("10:nothing") - 12, -18, .5)
# 11 stay; bird
day(A(11), B(11)); hit(S.boot(R), cue("11:Stay"), -14); hit(S.flag_flutter(.5, R), cue("11:half") - 8, -21); hit(S.bird_chirps(.8, R), cue("11:half") + 8, -19, .3); steps(cue("11:hour"), B(11), 8, -21)
# 12 stroll; booth; gone
steps(A(12), c12, 10, -20); [hit(rustle(.15), k, -16) for k in range(c12 + 2, cue("12:clothes"), 6)]; hit(pop(380, .6), cue("12:clothes") + 2, -15); swish(cue("12:clothes") + 4, -15); steps(cue("12:clothes") + 10, B(12), 6, -21)
# 13 door
steps(A(13), cue("13:catch") + 8, 6, -21); hit(S.rattle(.25, R), cue("13:gets") - 5, -17); bars(cue("13:gets") + 2, -7); [hit(rustle(.07), cue("13:four") + 4 * k, -17) for k in range(4)]
# 14 laughter; emperor; free
laugh(A(14) + 2, c14, 5, -19); laugh(c14 + 6, c14b, 2, -18); hit(rustle(.2), c14 + 2, -19); hit(S.creak(.6, R), c14b + 2, -14); hit(ding(1760, .9), c14b + 14, -16)
# 15 on tour
swish(A(15) + 2, -15, .6); loop(S.applause(5, R), cue("15:tour") - 4, B(15), -17); crowd(cue("15:tour"), 7, -16); hit(S.boot(R), cue("15:captain") - 4, -12); hit(ding(1568, 1.4), cue("15:captain") + 2, -13)
finish()
