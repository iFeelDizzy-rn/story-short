"""Puts a finished film's new characters, places, props and sounds into the skill, so the next film can reuse them.
usage: python save_to_library.py <project folder>            shows what would change
       python save_to_library.py <project folder> --apply    saves it (the old files are kept in ~/.story-short/backups)
Refuses to drop anything the library already has, or to overwrite changes another film saved in the meantime."""
import hashlib, json, os, re, shutil, sys, time
K = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); D = os.path.abspath(sys.argv[1]); APPLY = "--apply" in sys.argv; E = os.path.join(K, "engine")
base = json.load(open(os.path.join(D, ".library-base.json"))); sha = lambda p: hashlib.sha256(open(p, "rb").read()).hexdigest(); text = lambda p: open(p, encoding="utf-8-sig").read()
LIB = [f for f in base if re.match(r"src/(look/.+|cast\.ts|kit\.ts|places\.ts|paris\.ts|church\.ts|flight\.ts|people\.ts|stagecraft\.ts|stages\.ts|scene\.ts|props\.ts|props2\.ts|props3\.ts|tell\.ts|whirlpool\.ts)$|audio/(studio|fxkit|sfx_gen|instruments|dsp)\.py$", f)]
def names(f):
    s = text(f); n = set(re.findall(r"^export (?:abstract )?(?:const|class|type|function) (\w+)", s, re.M)) | set(re.findall(r"^def (\w+)", s, re.M)); c = re.search(r"export const CAST.*?= \{(.*?)\n\};", s, re.S)
    return n | ({"CAST." + k for k in re.findall(r"(\w+):", c[1])} if c else set())
todo, stop = [], []
for f in LIB:
    mine, lib = os.path.join(D, f), os.path.join(E, f)
    if not os.path.exists(mine) or sha(mine) == base[f]: continue
    if sha(lib) == sha(mine): continue
    gone, new = names(lib) - names(mine), names(mine) - names(lib)
    if sha(lib) != base[f]: stop.append(f"{f}: the library changed since this film started; merge by hand")
    elif gone: stop.append(f"{f}: would lose {sorted(gone)}")
    else: todo.append(f); print(f"{f}: new {sorted(new) if new else '(nothing named; an existing part was changed, so check older characters still look right)'}")
for f in sorted(os.listdir(os.path.join(D, "src"))):
    if f.endswith(".ts") and "src/" + f not in base and f != "film.ts": print(f"src/{f}: a new file, not saved by this script; copy it to engine/src and add it to LIB above if it is reusable")
if stop: print("NOT SAVED\n" + "\n".join(stop)); sys.exit(1)
if not todo: print("nothing new to save"); sys.exit(0)
if not APPLY: print("run again with --apply to save"); sys.exit(0)
B = os.path.join(os.path.expanduser("~"), ".story-short", "backups", time.strftime("%Y%m%d-%H%M%S"))
for f in todo:
    os.makedirs(os.path.dirname(os.path.join(B, f)), exist_ok=True); shutil.copy(os.path.join(E, f), os.path.join(B, f)); shutil.copy(os.path.join(D, f), os.path.join(E, f)); base[f] = sha(os.path.join(E, f))
json.dump(base, open(os.path.join(D, ".library-base.json"), "w"), indent=0); print("saved", len(todo), "files; old ones in", B, "\nNow add a line to LIBRARY.md for each new name.")
