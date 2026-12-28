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
[hit(thud(140 + 4 * k), A(1) + 2 + 3 * k, -18) for k in range(16)]; hit(S.rattle(.5, R), q("1:pudding") - 4, -17); hit(S.creak(.5, R), q("1:want") - 4, -19)
hit(ding(1760, .2), q("2:reading") - 2, -18); hit(rustle(.3), q("2:frozen") - 6, -16); [hit(ding(2000, .1), q("3:ten") - 6 + 3 * k, -18) for k in range(8)]; hit(S.whoosh(.8, R), q("3:miles") - 6, -13); hit(S.whoosh(.8, R), q("4:double") - 4, -13); hit(ding(1568, .7), q("4:double") - 1, -16)
swish(q("5:throw") - 2, -14); hit(S.rattle(.3, R), q("5:away") - 2, -14); [hit(knock(1500), q("6:calculator") - 8 + 4 * k, -16) for k in range(7)]; hit(ding(1760, .5), q("6:calculator") + 22, -16)
squeaks(A(4), q("8:finds"), 8, -23); hit(ding(1568, 1), q("8:pudding") - 6, -13); hit(S.clink(R, 2600, .3), q("9:cup") - 1, -15); hit(ding(2000, .18), q("10:bar") - 2, -13)
hit(pop(420, 2), q("12:cereal") - 4, -14); hit(S.rattle(.4, R), q("12:cereal"), -16); hit(rustle(.4), q("13:cereal") - 4, -17); hit(slide(.5, 400, 900), q("14:toy") - 4, -16); hit(ding(1760, .9), q("14:toy") - 1, -14)
hit(S.creak(.7, R), q("15:worth") - 2, -14); hit(thud(60), q("15:hundred") - 1, -10); hit(pop(330, .8), q("16:pudding") - 2, -16); [hit(rustle(.12), q("17:tickets") - 6 + 4 * k, -15) for k in range(4)]; hit(ding(1568, .7), q("17:free") - 1, -16)
squeaks(A(7), B(7), 9, -20); hit(S.rattle(.5, R), q("18:ten") - 4, -14); hit(S.rattle(.5, R), q("18:stores") - 2, -15)
loop(S.babble(4, R, 160, 1.0), A(8), q("20"), -26); hit(S.creak(.4, R), q("19:stare") - 2, -18); hit(thud(45), q("21:end") - 2, -9); hit(rumble(1.2), q("21:world") - 4, -13); crowd(q("21:believe") - 2, 4, -16)
[hit(rustle(.13), A(9) + 6 + 9 * k, -16) for k in range(10)]; [hit(knock(900), k, -17) for k in range(q("22:running") - 4, B(9), 8)]
[hit(ding(1320, .3), q("23:calls") + 5 * k, -16) for k in range(3)]; [hit(rustle(.13), q("24") + 5 * k, -15) for k in range(7)]; laugh(q("24:keep"), B(10), 5, -17)
[hit(rustle(.12), q("25:three") + 4 * k, -16) for k in range(4)]; [hit(S.whoosh(.4, R), q("26:million") - 8 + 7 * k, -16) for k in range(4)]; hit(ding(1568, 1), q("26:miles") - 1, -14)
[hit(S.whoosh(.9, R), k, -14) for k in range(q("27:fly") - 6, B(12) - 10, 22)]; hit(ding(1760, .8), q("27:times") - 3, -16)
coins(q("28:tax") - 4, 8, -14); hit(ding(1568, 1.4), q("28:tax") - 2, -14); laugh(q("28:too") - 4, B(13), 4, -16)
finish()
