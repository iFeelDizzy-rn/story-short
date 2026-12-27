"""This film's sound. usage: python audio/score.py -> audio/mix.wav + stems
Music comes from each shot's "mood" in plan.json. Effects below: one line per thing the viewer sees happen."""
from fxkit import *
score_from_plan()
c2, c3a, c3b, c3c, c4, c5, c8, c9, c10, c14 = cue("2:and"), cue("3:gets"), cue("3:pours"), cue("3:and"), cue("4:and"), cue("5:Theres"), cue("8:puts"), cue("9:But"), cue("10:One"), cue("14:You")
gav = lambda f, db=-9: (hit(knock(260, .06), f, db), hit(thud(110), f, db - 3))
# 1 court
gav(A(1) + 3, -14); hit(rumble(.6), cue("1:both"), -20); hit(pop(300, .6, .12), cue("1:fake"), -13)
# 2 argument; idea
[hit(S.babble(.5, R, 130 + 40 * (i % 2), 1.0), k, -23, .3 if i % 2 else -.3) for i, k in enumerate(range(A(2) + 6, c2 - 8, 17))]; hit(pop(420, 2.1), cue("2:giants") - 10, -15); steps(c2, cue("2:make") - 8, 6, -19); hit(ding(1760, .9), cue("2:make") - 4, -14)
# 3 block, chisels, acid, burial
hit(thud(48), cue("3:block"), -7); hit(rumble(.7), cue("3:block"), -16); [hit(S.clink(R, 1500, .09), k, -15 - i % 2, (i % 2 - .5) * .6) for i, k in enumerate(range(c3a + 2, c3b - 3, 5))]
loop(S.water_bed(3, R, .9), c3b, c3c, -21); hit(sizzle(1.6), c3b + 6, -23); hit(S.bubbles(1.2, R, 22, 200, 900), c3b + 6, -19)
loop(S.crickets(3, R), c3c, B(3), -27); [hit(rustle(.22), k, -16) for k in range(c3c + 6, B(3), 20)]
# 4 seasons; X
Q = (c4 - A(4)) / 4; [hit(pop(480 + 70 * k, 1.5, .09), A(4) + int(Q * k), -17) for k in range(4)]; day(A(4), c4 - int(Q)); wind(c4 - int(Q), c4, -18); day(c4, B(4)); hit(thud(95), cue("4:Right"), -13)
# 5 clunk
hit(S.clink(R, 760, .7), cue("5:Clunk") + 2, -7); hit(knock(240, .1), cue("5:Clunk") + 2, -8); crowd(c5 + 2, 2, -17); day(c5, B(5))
# 6 tent up, coins in the bucket
swish(cue("6:tent") - 8, -15, .4); hit(rustle(.4), cue("6:tent") - 4, -17); steps(A(6) + 10, B(6), 9, -25); coins(cue("6:paying") - 2, 12, -16, 5)
# 7 cash; no
day(A(7), B(7)); hit(rustle(.3), cue("7:offers") - 5, -16); [hit(pop(260, .7, .1), cue("7:They") + k * 7, -15) for k in range(3)]
# 8 copy; curtain
loop(S.crickets(3, R), A(8), c8, -30); hit(pop(360, 2.2), cue("8:copy") - 6, -14); swish(c8 + 2, -16, .6); loop(S.applause(4, R), c8 + 14, B(8), -21); crowd(c8 + 18, 4, -18)
# 9 pointing; stuck between
swish(cue("9:sue") - 7, -15); hit(thud(70), c9, -14); hit(rumble(.6), c9, -20)
# 10-11 watches
[hit(S.clink(R, 3300, .03), k, -26) for k in range(A(10) + 6, B(11) - 40, 8)]; swish(c10, -17); T = cue("11:isnt")
for k0, p in ((T - 4, .5), (T + 3, -.5)): hit(pop(700, .4, .1), k0, -14, p); [hit(S.clink(R, float(R.uniform(1900, 3600)), .14), k0 + 4 + k * 2, -16 - k % 3, p) for k in range(8)]
# 12 wheels in; Bible
hit(S.creak(1.4, R), cue("12:Bring"), -17); hit(rumble(1.3), cue("12:Bring"), -20); hit(thud(75), cue("12:swear") - 6, -15)
# 13 stare
hit(S.creak(.3, R, 300, 90, S.CHAIN), B(13) - 16, -25)
# 14 gavel; cheers
gav(cue("14:closed")); loop(S.applause(3, R), c14, B(14), -25); crowd(cue("14:calling"), 3, -18)
# 15 museum
steps(A(15), cue("15:museum") + 26, 7, -24); [hit(rustle(.1), cue("15:pay") - 8 + k * 6, -18) for k in range(3)]; coins(cue("15:pay") + 2, 3, -17); hit(ding(1568, 1.3), B(15) - 14, -13)
finish()
