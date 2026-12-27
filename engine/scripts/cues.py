"""Check that every cue("line:word") in src/shots.ts exists in the script. usage: python scripts/cues.py"""
import json,re
W=json.load(open('src/film.json'))['words'];c=lambda s:re.sub(r'[^a-z0-9]','',s.lower());bad=0
for p in sorted(set(re.findall(r'cue\("([^"]+)"\)',open('src/shots.ts',encoding='utf8').read()))):
    m=re.fullmatch(r'(\d+)(?::([^#]+))?(?:#(\d+))?',p);h=[w for w in W if w[0]==int(m[1]) and (not m[2] or c(w[1])==c(m[2]))]
    if len(h)<int(m[3] or 1): bad+=1;print('missing',p,'| line:',' '.join(w[1] for w in W if w[0]==int(m[1])))
print(bad,'missing')
