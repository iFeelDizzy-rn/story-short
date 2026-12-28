"""This film's sound. usage: python audio/score.py -> audio/mix.wav + stems
Music comes from each shot's "mood" in plan.json. Effects below: one line per thing the viewer sees happen."""
from fxkit import *
score_from_plan()
q = cue
whistle = lambda f, db=-15, d=.7: hit(lp(horn(d), 1400), f, db)
lever = lambda f, db=-13: (hit(S.clink(R, 700, .3), f, db), hit(thud(130), f, db - 2))
[hit(ding(1320 * 2 ** (k / 6), .5), q("1:top-rated") - 4 + 3 * k, -17) for k in range(5)]; hit(S.creak(.6, R), q("1:food") - 16, -14); hit(squeak(.2, 1300), q("1:food") + 6, -15); hit(squeak(.12, 1500), q("1:food") + 12, -17)
[hit(knock(1100 + 90 * (k % 3), .02), A(2) + 3 * k, -21) for k in range(int((q("3:wonder") - A(2)) / 3))]; [hit(ding(1760, .3), A(2) + 24 + 20 * k, -21) for k in range(4)]; hit(pop(420, 2.2), q("4:restaurant") - 7, -13)
hit(ding(1480, .4), q("5:cheap") - 8, -16); [hit(pop(420 + 50 * k, 1.8, .08), q("5:builds") + 4 + 6 * k, -16) for k in range(5)]; hit(S.clink(R, 1500, .15), q("5:shed") - 1, -11); hit(sizzle(.25), q("5:shed"), -18)
hit(sizzle(1.1) * np.linspace(1, .3, ns(1.1)), q("6:foam") - 22, -13); hit(gurgle(.4), q("6:foam") + 8, -20); hit(thud(220), q("6:garnish") + 2, -14); hit(ding(1568, .5), q("6:garnish") + 5, -17); hit(S.clink(R, 1500, .15), q("6:foot") - 22, -12); hit(squeak(.18, 1700), q("6:foot") - 1, -15)
hit(slide(1.6, 260, 900), q("7:climbing") - 24, -15); [hit(ding(1568, .3), A(5) + 10 + 14 * k, -20) for k in range(5)]
[hit(ding(1480 + 120 * (k % 2), .18), A(6) + 6 + 3 * k, -16) for k in range(int((q("8:ringing") + 12 - A(6)) / 3))]; hit(S.clink(R, 900, .2), q("8:ringing") + 14, -16); hit(pop(330, .7), q("8:sorry") - 1, -17); hit(thud(110), q("9:booked") - 1, -13)
[hit(ding(1200 + 130 * (k % 5), .18), A(7) + 2 * k, -18, (k % 5 - 2) * .3) for k in range(int((B(7) - A(7)) / 2))]
[hit(ding(f, .6), A(8) + 10 * k, -19) for k, f in enumerate((1047, 1319, 1568, 1319, 1047, 1319, 1568, 2093, 1568, 1319, 1047, 1319))]; wind(q("12:nobody"), q("13"), -23)
steps(A(9), q("14:already"), 5, -20); loop(S.babble(4, R, 180, 1.0), A(9), B(9), -25); hit(pop(330, .7), q("14:already") + 4, -16)
loop(S.babble(3, R, 170, 1.0), A(10), B(10), -23); hit(S.clink(R, 1400, .3), A(10) + 8, -17); laugh(q("15:line"), B(10), 2, -20)
hit(thud(55), q("16:number") - 1, -8); [hit(ding(1320 * 2 ** (k / 6), .7), q("16:number") + 3 + 2 * k, -15) for k in range(5)]; loop(S.applause(2, R), q("16:number"), B(11), -17)
steps(q("18:blindfolds") - 2, q("18:serves"), 8, -18); loop(S.crickets(5, R), A(12), q("18:serves"), -26); [hit(ding(1976, .7), q("18:microwave") + 5 * k, -12, (k - 1) * .5) for k in range(3)]; loop(lpn(2, 90, 300), q("18:serves"), q("18:microwave"), -20)
loop(S.crickets(6, R), A(13), B(13), -26); hit(pop(330, .7), q("19:easier") - 1, -16); hit(ding(1568, 1.2), q("19:again") + 6, -15)
finish()
