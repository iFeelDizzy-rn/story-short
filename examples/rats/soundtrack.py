"""This film's sound. usage: python audio/score.py -> audio/mix.wav + stems
Music comes from each shot's "mood" in plan.json. Effects below: one line per thing the viewer sees happen."""
from fxkit import *
score_from_plan()
c5, c8, c9, c10, c11, c12, c14 = cue("5:But"), cue("8:and#2"), cue("9:Its"), cue("10:Well"), cue("11:Keep"), cue("12:But"), cue("14:and#2")
drip = lambda a, b: [hit(pop(620, 1.9, .09), k, -23, float(R.uniform(-.5, .5))) for k in range(int(a) + 6, int(b), 19)]
# 1 coins, barn opens
coins(cue("1:paid"), 5, -16, 6); hit(S.creak(.6, R), cue("1:farms") - 14, -14); squeaks(cue("1:farms") - 6, B(1), 9, -20)
# 2 ribbon, sparkle
hit(S.clink(R, 2600, .1), cue("2:sewer") - 4, -14); hit(rustle(.15), cue("2:sewer") - 2, -18); loop(S.applause(4, R), cue("2:sewer") + 6, B(2), -22); hit(ding(2093, .9), cue("2:cleanest"), -16)
# 3 suitcase rat, crown
loop(S.water_bed(4, R, .5), A(3), B(3), -26); drip(A(3), B(3)); steps(A(3), cue("3:palace") - 2, 5, -21); hit(ding(1760, 1.0), cue("3:palace") + 1, -13); hit(squeak(.2), cue("3:cool"), -19)
# 4 many
loop(S.water_bed(4, R, .5), A(4), B(4), -28); [hit(pop(420 + 12 * k, 1.8, .06), A(4) + 10 + k * 3, -19, float(R.uniform(-.6, .6))) for k in range(int((B(4) - A(4) - 14) / 3))]; squeaks(A(4) + 12, B(4), 18, -22)
# 5 chase; eyes
steps(A(5), cue("5:day"), 5, -18); [swish(k, -19) for k in range(A(5) + 12, cue("5:day"), 22)]; squeaks(A(5), cue("5:day"), 8, -22); hit(rumble(1.4), c5, -17); drip(c5, B(5)); squeaks(cue("5:coming") - 6, B(5), 10, -22)
# 6 idea
hit(thud(120), cue("6:Fine"), -11); hit(ding(2093, 1.1), cue("6:penny") - 2, -11)
# 7 flies; tail
loop(lp(signal.sawtooth(phase(np.full(ns(4), 210.) * (1 + .06 * smooth_noise(ns(4), R, 6)))), 1800), A(7), B(7), -33); hit(pop(420, 1.8), cue("7:tail") - 4, -13)
# 8 tails fall
[hit(pop(float(R.uniform(240, 420)), .6, .07), cue("8:Tails") - 2 + k * 2, -18 - k % 3, float(R.uniform(-.5, .5))) for k in range(22)]; crowd(c8 + 4, 3, -16); hit(S.clink(R, 2500, .3), c8 + 6, -19)
# 9 runs past; close
[hit(S.stroll_step(R), k, -20, .5 - (k - cue("9:rat")) / 60) for k in range(cue("9:rat") - 6, cue("9:foot") + 10, 3)]; hit(pop(300, 2.2), cue("9:foot") - 6, -13); hit(squeak(.22), c9 + 6, -18); hit(ding(1240, .7), cue("9:tail") - 4, -14)
# 10 tree grows
hit(pop(500, 1.3, .08), A(10) + 14, -20); hit(slide(.45, 260, 720), cue("10:apple") - 12, -17); day(c10, B(10))
# 11 chop, one coin; coins every year
[hit(S.wood_crack(R)[: ns(.2)], cue("11:down") - 7 - k * 9, -13) for k in range(2)]; hit(S.creak(.45, R), cue("11:down") - 4, -15); hit(thud(50), cue("11:down") + 8, -8); hit(ding(1760, .8), cue("11:once") - 3, -14); st = max(2, (cue("11:year") - c11) / 9); [hit(ding(1568 + 90 * k, .5), c11 + 22 + int(k * st), -17) for k in range(10)]
# 12 one; family
hit(ding(1760, .8), cue("12:penny") - 4, -14); [hit(pop(520 + 40 * k, 2, .08), cue("12:babies") - 5 + 3 * k, -16) for k in range(6)]; squeaks(cue("12:babies"), cue("12:tail") - 8, 6, -21); [hit(ding(1568 + 120 * k, .6), cue("12:tail") - 12 + 3 * k, -18) for k in range(6)]
# 13 snip
hit(S.clink(R, 2700, .1), cue("13:snip"), -10); hit(squeak(.14), cue("13:snip") + 4, -17); [hit(S.stroll_step(R), k, -21, -.4) for k in range(cue("13:go") - 6, B(13), 3)]
# 14 door; farm
hit(S.creak(.8, R), cue("14:open") - 4, -12); steps(A(14), cue("14:open") - 6, 7, -22); squeaks(c14, B(14), 14, -21); hit(thud(70), cue("14:farm#2") - 5, -13)
# 15 shutter: almost nothing else
hit(S.rattle(.25, R), cue("15:cancels") - 6, -14); hit(thud(60), cue("15:cancels"), -6); hit(S.clink(R, 900, .4), cue("15:cancels"), -13)
# 16 night
loop(S.crickets(4, R), A(16), B(16), -28); squeaks(A(16) + 6, B(16), 14, -23); hit(pop(360, 2), cue("16:nobody") - 2, -15); hit(slide(.7, 420, 180), B(16) - 26, -19)
finish()
