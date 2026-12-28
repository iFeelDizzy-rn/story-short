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
day(A(1), B(1)); hen(A(1) + 3, -13); hit(pop(300, .6), q("1:head") - 1, -13); steps(A(1) + 20, B(1), 7, -21)
day(A(2), B(2)); hen(A(2) + 14, -18); hit(pop(420, 2), q("3:motherinlaws") - 4, -15); hen(q("3:good"), -18)
hit(S.whoosh(.4, R), q("4:axe") - 5, -11); hit(S.wood_crack(R), q("4:axe") + 4, -11); hit(S.whoa(R), q("4:gets") + 2, -16); steps(q("4:walks") - 4, B(3), 6, -16)
steps(A(4), B(4), 5, -16); hit(S.creak(.4, R), q("5:doesnt") - 2, -19)
hit(S.creak(1, R), q("6:opens") - 6, -13); hit(S.bird_chirps(1.6, R), A(5) + 2, -23); hit(rustle(.4), q("6:tuck") - 2, -17); hit(pop(300, .6), q("7:head") - 1, -14)
hit(pop(330, 1.6), q("9:house") - 6, -15); hit(knock(1200), q("10:lights") - 1, -14); loop(lpn(2, 400, 3000), q("10:tv"), q("10:but"), -26); loop(rumble(3), q("10:heatings"), B(6), -17)
wind(q("12"), q("12") + 14, -16); [hit(thud(70), q("12:heartbeat") + k, -10) for k in (0, 6, 20, 26)]; steps(q("12:walking") - 2, B(7), 6, -15)
hit(S.whoosh(.5, R), q("13:upstairs") - 6, -13); hit(S.wood_crack(R), q("13:upstairs") - 1, -14); loop(rumble(3), q("14"), B(8), -15); hit(ding(1175, .8), q("14:running") - 2, -18)
[hit(gurgle(.25), q("15:eyedropper") + 10 * k, -15) for k in range(4)]; hen(q("15:neck") + 6, -18); [hit(pop(300 + 40 * k, 1.5), q("16:gets") - 4 + 4 * k, -16) for k in range(3)]; hit(thud(60), q("16:fat") - 1, -10); hit(S.creak(.6, R), q("17:almost") - 6, -16); hit(ding(1568, .8), q("17:eight") - 2, -15)
hit(ding(1568, .7), q("18:mike") - 2, -16); [hit(knock(800), q("19:time") - 4 + 4 * k, -17) for k in range(3)]; hit(rustle(.3), q("19:magazine") - 3, -16)
loop(S.babble(4, R, 190, 1.0), A(11), B(11), -24); coins(q("20:half") - 2, 14, -15); [hit(rustle(.12), q("20:thousand") + 4 * k, -17) for k in range(6)]; hit(S.applause(1.5, R), q("20:line") - 2, -19)
day(A(12), B(12)); [hen(f, -16) for f in (A(12) + 6, q("21:chickens"), q("22:try") - 2)]; hit(S.oof(R), q("23") + 6, -18); hit(ding(1175, 1.2), q("23:mike") - 2, -15)
finish()
