"""Makes plan.json and SHOTPLAN.md out of src/shots.ts written with tell(), then the timing. Run inside the project.
usage: python scripts/plan_from_shots.py <slug_with_underscores>
Each shot: a line "// what we see", then "id line mood light [flash|fadeN|quiet]": (t) => {...}. Lists cue words the script does not have."""
import json, re, subprocess, sys
t = open("src/shots.ts", encoding="utf-8").read(); shots, quiet, rows = [], [], []
for m in re.finditer(r'^// (.*)\n"(\S+) (\S+) (\S+) (\S+?)(?: ([\w ]+))?": ', t, re.M):
    s = {"id": m[2], "at": m[3], "mood": m[4]}
    for x in (m[6] or "").split():
        if x == "flash": s["flash"] = True
        elif x.startswith("fade"): s["fade"] = int(x[4:])
        elif x == "quiet": quiet.append(m[2])
    shots.append(s); rows.append(f"| {m[2]} | {m[3]} | {m[1]} | {m[5]} | {m[4]} |")
assert shots, "no shots written with tell() in src/shots.ts"
json.dump({"slug": sys.argv[1], "quiet": quiet, "cuts": re.findall(r'\.cut\("([^"]+)"', t), "shots": shots}, open("plan.json", "w"), indent=1)
open("SHOTPLAN.md", "w", encoding="utf-8").write("# Shot plan\n\n| Shot | Starts at line | What we see | Light | Music |\n|---|---|---|---|---|\n" + "\n".join(rows) + "\n")
if subprocess.run([sys.executable, "scripts/timing.py"]).returncode: sys.exit(1)
W = json.load(open("src/film.json", encoding="utf-8"))["words"]; n = lambda s: re.sub(r"[^a-z0-9]", "", s.lower()); bad = 0
for q in sorted(set(re.findall(r'"(\d+:[a-z0-9]+(?:#\d)?)(?:[+-]\d+)?"', t))):
    m = re.fullmatch(r"(\d+):([^#]+)(?:#(\d+))?", q); h = [w for w in W if w[0] == int(m[1]) and n(w[1]) == m[2]]
    if len(h) < int(m[3] or 1): bad += 1; print("MISSING", q, "|", " ".join(w[1] for w in W if w[0] == int(m[1])))
print(len(shots), "shots,", bad, "missing cue words")
