"""This film's sound. usage: python audio/score.py -> audio/mix.wav + stems
Music comes from each shot's "mood" in plan.json. Effects below: one line per thing the viewer sees happen."""
from fxkit import *
score_from_plan()
c2, c4, c5, c8, c12, c15, c16 = cue("2:and"), cue("4:so#2"), cue("5:so"), cue("8:jogs"), cue("12:Well"), cue("15:and"), cue("16:and#2")
# 1 tape, crowd, car
loop(S.applause(4, R), A(1), B(1), -23); steps(A(1), cue("1:finish"), 6, -21); swish(cue("1:finish") - 3, -15); crowd(cue("1:finish"), 5, -17); hit(horn(.4), cue("1:car"), -15); hit(S.creak(.4, R, 500, 800, S.SMALLMETAL), cue("1:car") + 10, -20)
# 2 heat; ice clinks
wind(A(2), c2, -24); steps(A(2), c2, 6, -22); [hit(S.clink(R, 3000, .12), c2 + 10 + k * 9, -19) for k in range(4)]
# 3 scribbles
wind(A(3), B(3), -26); scratch(A(3) + 8, 12, -23, 6); steps(A(3), B(3), 14, -23)
# 4 dice; coins leave
[hit(knock(420, .02), cue("4:dice") - 12 + k * 3, -14 - k) for k in range(5)]; coins(cue("4:dice") + 3, 6, -17); hit(slide(.4, 520, 200), cue("4:dice") + 4, -20); steps(c4, B(4), 5, -19); hit(pop(420, 2), cue("4:street") - 10, -15)
# 5 crunch, urgh, down
[hit(S.wood_crack(R)[: ns(.12)], cue("5:eats") + k * 7, -16 - k) for k in range(3)]; hit(slide(.5, 380, 150), cue("5:rotten"), -15); hit(thud(75), cue("5:down") + 1, -13); [hit(lp(S.creak(.5, R, 40, 55), 500), k, -21) for k in range(cue("5:nap") - 6, B(5), 26)]
# 6 dog
[hit(bark(), k, -13 - (i % 2) * 2, -.3 if k < cue("6:off") else .4) for i, k in enumerate(list(range(A(6) + 2, cue("6:off"), 11)) + list(range(cue("6:off") + 4, B(6), 13)))]; steps(A(6), B(6), 4, -20)
# 7 car arrives, hops in
motor(A(7) + 4, B(7), -21, 40, 50); hit(pop(300, .6, .1), cue("7:cramps"), -17); hit(pop(380, 2.2), cue("7:hops"), -13); hit(horn(.35), cue("7:car") + 4, -19)
# 8 drives, hops out, crowd
motor(A(8), cue("8:hops"), -21, 52, 46); hit(pop(380, 2.2), cue("8:hops"), -14); steps(c8, cue("8:crowd"), 6, -20); loop(S.applause(4, R), cue("8:crowd") - 8, B(8), -16); crowd(cue("8:crowd") - 4, 8, -14)
# 9 silence
hit(ding(1400, .6), cue("9:Wait") - 4, -18); hit(pop(420, 2), cue("9:car") - 12, -16)
# 10 dizzy
wind(A(10), B(10), -23); [hit(pop(320 + 90 * k, 2.4, .22), cue("10:seeing") - 4 + k * 9, -15) for k in range(3)]; hit(slide(1.4, 420, 300), cue("10:seeing"), -26)
# 11 bottle
hit(S.clink(R, 2100, .2), A(11) + 12, -19); swish(cue("11:rat") - 9, -16); hit(thud(70), cue("11:rat"), -11); hit(squeak(.2), cue("11:rat") + 8, -20)
# 12 static
loop(hp(R.standard_normal(ns(3)), 1500), c12, B(12), -23)
# 13 smack, picture, smack, dead
loop(hp(R.standard_normal(ns(2)), 1500), A(13), cue("13:Smack") + 5, -29); hit(knock(150, .08), cue("13:Smack") + 2, -10); hit(ding(1760, .8), cue("13:Smack") + 7, -16); swish(cue("13:Smack#2") - 6, -15); hit(knock(80, .16), cue("13:Smack#2") + 3, -6); hit(S.wood_crack(R)[: ns(.5)], cue("13:Smack#2") + 4, -14); hit(slide(.7, 900, 60), cue("13:Smack#2") + 7, -17)
# 14 jolts
[hit(sizzle(.09), cue("14:jolts") - 2 + k * 4, -16) for k in range(7)]; hit(pop(420, 2), cue("14:thought") - 3, -16)
# 15 legs keep going; gold
loop(S.applause(4, R), A(15), c15, -24); [hit(pop(500, .7, .05), k, -22) for k in range(A(15) + 2, c15, 6)]; crowd(c15, 6, -16); loop(S.applause(3, R), c15, B(15), -20); hit(ding(1568, 1.2), cue("15:gold"), -12)
# 16 wakes, jogs in
hit(pop(300, 2.4), cue("16:wakes") - 1, -14); steps(c16, cue("16:fourth") + 6, 6, -20); hit(S.wood_crack(R)[: ns(.12)], cue("16:fourth") - 10, -17); loop(S.applause(3, R), c16, B(16), -27); hit(ding(1760, 1.2), cue("16:fourth") + 6, -13)
finish()
