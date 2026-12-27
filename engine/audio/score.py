"""This film's sound. usage: python audio/score.py -> audio/mix.wav + stems
Music comes from each shot's "mood" in plan.json. Effects below: one line per thing the viewer sees happen."""
from studio import *
score_from_plan()
# examples - replace with this film's own:
# hit(knock(180), cue("1:stuck"), -8)                                  a thud on a word
# hit(S.whoosh(0.4, R), SHOTS["2"]["a"] - 4, -15)                      a whoosh into shot 2
# loop(S.water_bed(3, R), SHOTS["2"]["a"], SHOTS["2"]["b"], -20)       water under a whole shot
finish()
