"""This film's sound. usage: python audio/score.py -> audio/mix.wav + stems
Music comes from each shot's "mood" in plan.json. Effects below: one line per thing the viewer sees happen."""
from fxkit import *
score_from_plan()
q = cue
sea = lambda a, b, db=-22: loop(S.water_bed(4, R), a, b, db)
fire = lambda a, b, db=-25: loop(S.rattle(3, R, 9), a, b, db)
hammer = lambda f, db=-14: hit(S.hammer_hit(R), f, db)
quack = lambda f, db=-17: hit(S.bird_chirps(.5, R), f, db)
pigeon = lambda f, db=-16: hit(lp(slide(.35, 300, 360), 900), f, db)
hen = lambda f, db=-16: [hit(slide(.09, 700 + 130 * (k == 2), 520), f + 5 * k, db) for k in range(3)]
loop(S.bubbles(4, R, 14), A(1), B(1), -21); [hit(knock(170, .06), q("1:door") - 6 + 7 * k, -11) for k in range(3)]; [hit(sizzle(.5), q("1:dissolving") + 9 * k, -19) for k in range(3)]
hit(thud(110), q("2:two") - 2, -16); [hit(ding(1760 + 200 * k, .9), q("2:gold") - 2 + 6 * k, -16) for k in range(2)]
hit(thud(75), q("3:crime") - 2, -11); scratch(q("4:carved") - 4, 5, -16, 4); hit(ding(1568, .7), q("4:front") - 2, -18)
march(q("5:soldiers") - 6, q("5:soldiers") + 30, -19); hit(thud(60), q("5:killed") - 2, -12)
hit(S.clink(R, 2600, .4), q("6:bury") - 2, -16); hit(thud(120), q("7:dig") - 1, -13)
[hit(S.bubbles(.5, R, 26), q("8:drops") + 6 * k, -14) for k in range(2)]; [hit(S.clink(R, 2400, .3), q("8:drops") + 7 * k, -14) for k in range(2)]; loop(S.bubbles(4, R, 12), q("8:strongest"), B(6), -21); hit(pop(330, .7), q("10") + 4, -17)
march(A(7), B(7), -14); motor(A(7), B(7), -23, 40, 52)
hit(pop(420, 2), q("13:tea") - 8, -15); [hit(S.clink(R, 3000, .12), q("13:sugar") + 3 * k, -18) for k in range(3)]; [hit(S.clink(R, 2500 + 90 * (k % 3), .15), q("14") + 4 + 6 * k, -17) for k in range(4)]; hit(ding(1760, .6), q("14:gone") - 2, -17); hit(gurgle(.5), q("15:sip") - 1, -14)
hit(S.whoosh(.4, R), q("16:hid") - 6, -17); loop(S.bubbles(4, R, 8), q("17"), B(9), -24); [hit(ding(1568 * (1 + .25 * k), 1.1), q("18:two") - 2 + 6 * k, -14) for k in range(2)]
hit(S.clink(R, 1900, .5), q("19:shelf") - 2, -13); steps(q("20:run") - 4, B(10), 4, -15); hit(S.creak(.4, R), q("20:run") - 8, -18)
march(q("21:years") - 4, q("21:nobody"), -21); [hit(knock(900), k, -23) for k in range(A(11) + 4, B(11), 15)]
hit(S.creak(.7, R), A(12) + 4, -15); steps(q("22:comes") - 6, q("23") - 6, 9, -19); hit(S.clink(R, 1900, .5), q("23:shelf") - 2, -13); hit(ding(1760, 1), q("23:shelf") + 2, -17)
loop(S.bubbles(2, R, 18), q("24"), q("24:out") + 10, -19); hit(rustle(.3), q("24:sends") - 3, -17); [hit(ding(1568 * (1 + .25 * k), 1.2), q("25:two") - 2 + 5 * k, -13) for k in range(2)]; hit(S.applause(1.6, R), q("25:medals") - 4, -17)
finish()
