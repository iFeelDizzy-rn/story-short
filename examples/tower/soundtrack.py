"""This film's sound. usage: python audio/score.py -> audio/mix.wav + stems
Music comes from each shot's "mood" in plan.json. Effects below: one line per thing the viewer sees happen."""
from fxkit import *
score_from_plan()
c4, c7, c10, c11, c16a, c16b = cue("4:so"), cue("7:But"), cue("10:cover"), cue("11:hurricane"), cue("16:they"), cue("16:dangerous")
# 1 night city, welding high up
wind(A(1), B(1), -25); [hit(sizzle(.35), k, -21, .3) for k in range(A(1) + 8, B(1) - 8, 24)]
# 2 tower lands; dust
day(A(2), B(2)); T = B(2) - 44; swish(A(2) + 24, -17, .5); hit(thud(52), T, -9); hit(rumble(1.0), T, -18)
# 3 red X on the corners, legs glow
for k in range(4): hit(knock(95, .1), cue("3:corners") + k * 4, -14 - k)
hit(ding(1568, 1.0), B(3) - 26, -15)
# 4 question bubble; the stomach drops
hit(pop(420, 2.1), cue("4:asking") - 6, -13); hit(rustle(.2), c4 + 3, -19); hit(slide(.6, 620, 90), cue("4:drops") - 4, -20); hit(thud(60), cue("4:drops") + 12, -13)
# 5 weld seam; bolts instead
hit(sizzle(.9), cue("5:welded") - 14, -18); [hit(S.clink(R, 1500, .12), B(5) - 44 + k * 5, -15 - k % 2, (k % 2 - .5) * .5) for k in range(7)]
# 6-7 table
[hit(pop(520, 1.5, .08), cue("6:middle") + k * 10, -18) for k in range(2)]; hit(S.creak(.35, R), cue("7:straight") - 8, -18); hit(ding(1760, .7), cue("7:straight") + 9, -19)
T = cue("7:tip"); hit(S.creak(.7, R), cue("7:corner") - 6, -14); hit(slide(.45, 700, 260), T - 4, -19); [hit(S.clink(R, 1900 + 300 * k, .22), T + 12 + k * 5, -13 - k, .3) for k in range(3)]; hit(thud(90), T + 7, -13)
# 8-9 wind; sixteen days
wind(A(8), B(8), -15); hit(S.creak(1.3, R), A(8) + 22, -21); [hit(pop(480 + 16 * k, 1.3, .06), A(9) + 20 + k * 4, -21) for k in range(15)]; hit(horn(.6), A(9) + 92, -20)
# 10 steps; welding
steps(A(10), c10, 7, -23); hit(sizzle((B(10) - c10) / 30), c10, -18); hit(thud(100), cue("10:steel") - 2, -13)
# 11 half; storm on the map
[hit(pop(600, 1.4, .07), cue("11:half") - 10 + k * 3, -20) for k in range(4)]; hit(rumble(1.7), c11, -15); wind(c11, B(11), -18)
# 12 model blocks
[hit(knock(230, .03), k, -19) for k in range(A(12) + 12, B(12) - 6, 14)]
# 13 storm turns
wind(A(13), B(13), -19); hit(slide(.9, 300, 640), cue("13:storm") + 14, -21); hit(ding(1760, 1.2), B(13) - 20, -16)
# 14 nearly silent street
loop(S.crickets(3, R), A(14), B(14), -31); hit(thud(110), cue("14:strike"), -15)
# 15 calendars
[hit(rustle(.16), k, -17, float(R.uniform(-.5, .5))) for k in range(A(15) + 3, B(15) - 4, 7)]
# 16 fan; engineer; evening
motor(A(16), c16a, -26, 70, 70); wind(A(16), c16a, -22); scratch(A(16) + 20, 5, -22); hit(pop(360, 2), c16a + 6, -17); wind(c16b, B(16), -25); hit(ding(1568, 1.4), B(16) - 16, -13)
finish()
