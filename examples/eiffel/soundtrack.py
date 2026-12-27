"""This film's sound. usage: python audio/score.py -> audio/mix.wav + stems
Music comes from each shot's "mood" in plan.json. Effects below: one line per thing the viewer sees happen."""
from studio import *
score_from_plan()
A = lambda i: SHOTS[str(i)]["a"]; B = lambda i: SHOTS[str(i)]["b"]
def rustle(d=0.25): n = ns(d); return bp(R.standard_normal(n), 1500, 7000, 1) * np.abs(np.interp(np.arange(n), np.linspace(0, n, 14), R.uniform(0.1, 1, 14))) * np.linspace(1, 0.1, n)
def ding(f=1760, d=0.9): return modal(d, [(f, 1, .3), (f * 2.76, .5, .14), (f * 5.4, .25, .06)], R)
def coins(f, db, n=5): [hit(ding(float(R.uniform(2300, 4300)), 0.3), f + i * 2.2, db - i, 0.1) for i in range(n)]
def crowd(f, n=6, db=-14): [hit(S.whoa(R), f + i * 2, db - 1.5 * (i % 3), float(R.uniform(-.7, .7))) for i in range(n)]
# places
for i in (1, 2, 3, 19): loop(S.breeze(4, R), A(i), B(i), -26); loop(S.bird_chirps(4, R), A(i), B(i), -27)
c17, c18, c9 = cue("19:the#2"), cue("20:The"), cue("8:or")
for a, b in ((A(4), B(4)), (c17, B(17)), (A(18), c18)): loop(S.breeze(4, R), a, b, -26); loop(S.bird_chirps(4, R), a, b, -28)
loop(S.breeze(4, R, 1.4), A(5), B(5), -20); loop(S.crickets(4, R), A(11), B(11), -27)
# 1 handshake, tag swings in, he turns round
[hit(S.clink(R), k, -20 - i) for i, k in enumerate((3, 11, 20))]; hit(pop(300, 2.4), 2, -14, .3); hit(ding(), cue("1:never") + 12, -17)
# 2-3 shrug, tie, papers, seal falls off
hit(S.whoosh(.35, R), A(2) - 3, -16); hit(pop(260, 1.8), cue("2:doesnt"), -14); hit(rustle(.15), A(3) + 6, -20); hit(ding(2100), cue("3:suit"), -19); hit(rustle(.3), cue("3:fake") - 3, -13); hit(slide(.4, 900, 300), cue("3:papers") + 4, -20); hit(knock(520, .03), cue("3:papers") + 17, -15)
# 4-5 newspaper, painter, long pull back
hit(rustle(.4), A(4) + 4, -15); hit(rustle(.3), cue("4:tower"), -13); [hit(S.whoosh(.18, R), A(5) + 2 + k * 11, -21, .2) for k in range(3)]; hit(S.whoosh(1.4, R), A(5) + 16, -15); hit(S.creak(.6, R), A(5) + 34, -21)
# 6-7 leaning in, curtain, hands up
loop(S.babble(4, R, 130, 1.0), A(6), cue("5:secret") - 26, -27); hit(S.creak(.5, R), cue("5:secret") - 22, -19); hit(lpn(.3, 3000, 8000).mean(0), cue("5:secret"), -20)
hit(lpn(.9, 900, 5000).mean(0) * np.hanning(ns(.9)), cue("6:towers") - 6, -15); hit(ding(1320, 1.4), cue("6:down"), -15); crowd(cue("6:buy") - 2, 4, -15)
# 8 the scale
hit(slide(.3, 1300, 300), A(8), -16); hit(rumble(1.0), A(8) + 9, -7); hit(knock(70, .14), A(8) + 9, -5); hit(S.chain_groan(.9, R), A(8) + 13, -17); [hit(S.clink(R), A(8) + 12 + k * 3, -21) for k in range(9)]
# 9 shh, then the mob
hit(lpn(.45, 3000, 8000).mean(0), A(9) + 4, -17); crowd(c9, 9, -14); loop(S.babble(3, R, 170, 1.0), c9, B(9), -22)
# 10 hug; 11 bedroom
hit(S.creak(.4, R), A(10) + 8, -18); hit(pop(500, 2), A(10) + 2, -15); hit(rustle(.3), cue("10:asks") - 8, -21); hit(knock(140), cue("10:nervous"), -14); [hit(knock(75, .06), cue("10:nervous") + k, -14) for k in (8, 12, 22, 26)]
# 12-13 office
hit(S.creak(.6, R), cue("11:does"), -17); hit(pop(330, 2.4), cue("12:bribe") - 3, -11); hit(ding(2400), cue("12:bribe"), -13); hit(slide(.6, 520, 240), cue("13:relaxes") - 6, -20)
# 14-15 cinema: projector, sparkles, the peel, halo, jackpot
[hit(S.clink(R), k, -31) for k in range(A(14) + 4, B(15), 4)]; [hit(ding(f, .7), cue("15:perfect") - 8 + i * 5, -18) for i, f in enumerate((2093, 2637, 3136))]
hit(S.timber_tear(R, .6), cue("15:fake") - 7, -14); hit(rustle(.6), cue("15:fake") - 7, -11); hit(pop(600, .4), cue("15:fake") + 11, -14); hit(ding(1568, 1.2), cue("16:honest") - 8, -15); hit(S.whoosh(.4, R), cue("17:Only") - 4, -18); hit(ding(1175, .8), cue("17:crooked") - 4, -12); coins(cue("17:crooked") - 1, -13, 7)
# 16 paid twice
hit(knock(130, .08), cue("18:tower"), -6); hit(rustle(.2), cue("18:tower"), -13); hit(knock(260), cue("18:bribe"), -8); hit(rustle(.2), cue("18:bribe"), -12); coins(cue("18:bribe") + 5, -17)
# 17-18 shock, paper after paper, under the desk
hit(slide(.4, 900, 300), cue("19:figures"), -18); hit(S.whoa(R), cue("19:figures") + 2, -12); hit(knock(520, .03), cue("19:figures") + 14, -16); hit(S.whoosh(.3, R), c17 - 3, -18)
for k, f in enumerate(range(c17 + 21, B(17), 21)): hit(rustle(.35), f, -12); hit(S.whoosh(.3, R), f, -18, .4 if k % 2 else -.4); hit(knock(300, .03), f + 13, -20, .4 if k % 2 else -.4)
hit(rustle(.3), cue("20:no") - 3, -13); hit(knock(150), c18, -11); [hit(S.clink(R), c18 + 5 + k * 3, -24) for k in range(18)]
# 19-20 strolling back, the curtain again, a last wink
[hit(S.stroll_step(R), A(19) + k * 11, -14) for k in range(9)]; hit(lpn(.8, 900, 5000).mean(0) * np.hanning(ns(.8)), cue("21:up") - 5, -14); crowd(cue("21:sale") - 3, 4, -16); hit(ding(1760, 1.2), cue("21:sale") + 9, -11)
[note(I.brass(m2f(m), .35, .9, R, "stab"), cue("21:sale") + 2, -17) for m in (48, 55, 60, 64)]; note(I.cymbal(.5, R, 1.2), cue("21:sale") + 2, -21)
finish()
