"""Starts a new film. usage: python new_project.py <folder> [script.txt]
Copies the engine, installs the render packages (about a minute) and notes the library version for save_to_library.py."""
import hashlib, json, os, shutil, subprocess, sys
K = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); D = os.path.abspath(sys.argv[1])
if os.path.exists(D) and os.listdir(D): raise SystemExit(f"{D} is not empty: pick a new folder")
shutil.copytree(os.path.join(K, "engine"), D, dirs_exist_ok=True); base = {}
for r, _, fs in os.walk(D):
    for f in fs: p = os.path.join(r, f); base[os.path.relpath(p, D).replace("\\", "/")] = hashlib.sha256(open(p, "rb").read()).hexdigest()
json.dump(base, open(os.path.join(D, ".library-base.json"), "w"), indent=0)
if len(sys.argv) > 2: shutil.copy(sys.argv[2], os.path.join(D, "script.txt"))
c = subprocess.run(["npm.cmd" if os.name == "nt" else "npm", "ci", "--prefer-offline", "--no-audit", "--no-fund", "--loglevel=error"], cwd=D).returncode
print("ready:" if c == 0 else "npm ci FAILED in", D); sys.exit(c)
