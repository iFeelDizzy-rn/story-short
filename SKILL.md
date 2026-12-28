---
name: story-short
description: Turn a script into a finished vertical cartoon story video (45-70 s, 1440x2560) in the user's own "Who Pulled the Plug?" style - flat ink-outlined cartoon people in a colourful 3D world, Fenrir AI voice, original music and sound effects - reusing a saved library of characters, places, props and shot types. Use when the user gives a script and wants a video "like the lake video", "same style", "same template", says "story short" or "/story-short", or asks to add a character or place to the library.
---

# Story short: script in, finished video out

`K` = this skill's folder. The user's standing choices: this look, voice Fenrir, no captions or labels in the picture, every video in 1440x2560 only (no 1080p copy), reuse saved characters, save new ones, **spend as few tokens as possible**.

## Saving tokens
- Read `LIBRARY.md`, not the source. Open source only at the thing you need (Grep the name, read that range). Never read `src/look/*`, `examples/` or `audio/*` whole.
- Reuse in this order: saved thing as it is, saved thing with other colours or clothes, saved shot type with new content, new thing.
- Look at one contact sheet, not at single pictures. Zoom into a picture only when the sheet shows a problem.
- No subagents unless the user asks. One session per film.

## Rules
- **Facts:** true stories get checked before the voice is made: list each claim with a source in `SCRIPT.md`, and tell the user about any claim that is wrong or doubtful. Never change the user's wording silently: propose the fix and wait.
- Original characters only. Real people are never drawn with a likeness; no company names or logos in the picture.
- Nobody is shown hurt, trapped or dying. If the real story had deaths, say so to the user and keep the tone respectful.
- Main faces (`boss`, `fisherman`, `electrician`) get a different role only if the user says yes. Background people are free to reuse.
- Everything is made here; nothing is uploaded or bought.

## Steps

**1. Script.** Good length is 150-230 words (45-65 s) with one visible event per sentence. Say so if it is far off. Write it to a text file, one sentence per line (join very short ones), numbers the way they should be spoken.

**2. Project.** In the session's folder:
```powershell
python "$HOME/.claude/skills/story-short/scripts/new_project.py" <folder> <script.txt>
```
Run everything below from inside `<folder>`. If the path is refused as not empty, use another name.

**3. Voice** (about a minute; make, then check):
```powershell
& "$HOME/.story-short/voice/Scripts/python.exe" voice/make_voice.py
& "$HOME/.story-short/voice/Scripts/python.exe" voice/check_voice.py
```
Fix misread words by respelling them in `script.txt` (then tell the user). If the voice folder is missing, see `references/voice-setup.md`.

**4. Plan.** Write `plan.json`, then `python scripts/timing.py`. Shots of 2-6 s, 12-17 in a minute. Positions are words, never frame numbers, so a new voice take re-times the film by itself.
```json
{ "slug": "short_name", "quiet": ["5"], "cuts": ["1:drill"],
  "shots": [ {"id": "1", "at": "1", "mood": "opening"}, {"id": "2", "at": "2", "flash": true, "mood": "calm"},
             {"id": "3", "at": "3:stuck", "fade": 8, "mood": "tension"}, {"id": "3b", "overlay": true, "over": "3", "at": "4-24", "fade": 22} ] }
```
`at`: `"line"`, `"line:word"`, `"line:word#2"`, plus `+n`/`-n` frames. `fade`: crossfade, for a change of place or time. `flash`: white flash, once, after the hook. `cuts`: hard cuts inside a shot. `quiet`: shots whose sound stays nearly silent. `overlay`: a second picture that melts in over the end of shot `over`.
Beside it write `SHOTPLAN.md`: one line per shot with place, who, action on which word, camera, and **reused / changed / new**.

**5. New characters and places, then APPROVAL.** Add new characters to `src/cast.ts` and `CAST`, new places to `src/places.ts`. Build every shot far enough for one good still each (`src/shots.ts` maps id to class). Then:
```powershell
npx.cmd tsc --noEmit
node scripts/peek.mjs out/peek 0.4 1:a+20 2@2:hunting 3:b-10
python scripts/sheet.py stills out/peek out/peek.png
```
Show the user this one sheet and the list of what is reused and new, and **wait for their yes**, unless they said to go straight through.

**6. Animate.** One class per shot, `extends Shot` from `kit.ts`, a pure function of the frame. Use `cue("7:alarm")` and `shot("7")` from `src/timing.ts`, never typed frame numbers. Things happen 0-3 frames before their word. Every hold keeps a slow push-in (0.007-0.02 m per frame). Set moods with `super("day" | "golden" | "mine", sunDirection, centre, radius)`.

**7. Render** (15-30 s per shot, about 5 minutes a film; use the background for the whole film):
```powershell
node scripts/film.mjs            # all, or: node scripts/film.mjs 4 6
python scripts/sheet.py motion out/motion.png 12
```
Look at the motion sheet; fix; render only the changed shots again.

**8. Sound.** Music follows each shot's `mood`. Put effects in `audio/score.py`, one line for each thing the viewer sees happen, then `python audio/score.py`. In the printed table music and effects should sit 9-14 under the voice.

**9. Join and check.**
```powershell
python scripts/assemble.py
python scripts/check.py
```
It must say PASS. Look at the frames listed under POPS: planned cuts, pops and face changes are fine, anything else is a glitch. Then look at 6-10 large frames for cut-off heads, floating feet, and props that read as something else.

**10. Deliver.** Copy `out/<slug>.mp4` to the session folder and send it. Say plainly that it was checked by frames and measurements, not watched or listened to, and list what is simplified.

**11. Grow the library**, once the user likes the film:
```powershell
python "$HOME/.claude/skills/story-short/scripts/save_to_library.py" .
python "$HOME/.claude/skills/story-short/scripts/save_to_library.py" . --apply
```
The first line shows what would be saved. Then add a line for each new name to `LIBRARY.md`. Copy a film's shots into `examples/<slug>/` only when they contain a shot type the table lacks. If a new trap cost you time, add it below.

## Look and sound that must not drift
Post chain, light, ink and lens live in `src/Film.tsx` and `src/look/`: leave them alone. Lens blur 12-15 for close-ups, 0 for wide shots. Voice about 3.74 words per second. Mix -14 LUFS, peak under -1 dB.

## Traps already paid for
- A `//` comment in the middle of a long line silently switches off the rest of that line. Comments go on their own line or at the very end.
- People at the sides get cut off when the camera distance is guessed: use `distFor(width, fov)`.
- `back()` overshoots; never use it for something that must stay inside the picture.
- Everything closer than about 2 m to the lens becomes a cut-off blob. Check the frame edges at the first and last frame of each shot.
- Ink lines show through flat painted faces unless the mesh is on layer `NOINK`.
- Keep `cam.near = 0.2` in every half of a shot: the lens blur remembers the first value.
- `trees()` with nothing to draw is fine, but a `Whirlpool` cleared of every tree crashes: clear only where the camera looks.
- A colour on screen is darker than its hex in `mine` mood; sugar and salt need near-white.
- Cue words keep the "s": "tower's" is written `6:towers`. Run `python scripts/cues.py` before the first render.
- An indoor shot (`sky` false) that cuts outdoors shows a black sky: add `this.sky = new Sky("day")` and reset `tone`.
- A hand drawn at the face goes behind the head; draw it in the outfit's `postFace` (see `conFace` in cast.ts).
- Boats and crowds clump: place them by hand and count them against the script.
- Text in the picture is not wanted, so read every prop as a stranger would: a round clock, a rope loop or a red-yellow flag can say the wrong thing.
- Keep the project path short. Remotion's own programs are already copied to a short path by `scripts/common.mjs`.
- One `peek.mjs` and one `film.mjs` can run together (separate bundles); never two of the same.
- At fov 40 people must stay within about 0.2 x camera distance of the centre: at 7 m that is x = 1.1 for a whole person.
- Two boxes whose faces share a plane flicker (grass showing through a pit wall): let one stick out 0.02 m.
- After a longer sentence nobody may stand still for more than about a second: give the person a small job.
- Liquid drawn as a row of drops looks like a rope: draw one widening shape with a light stripe and a few loose drops (pilot `S8`).
- A prop held out to the side (cookie, compass) runs off the edge: move the person toward the middle first.
- Something the viewer must read or count (calendar, headline) needs to be complete about a second before the cut.
- Good stills do not prove the movement: something left over from the frame before (a rotation after lying down, a half-open door) only shows in the motion sheet. Look at it for every film.
- A flat card at the same depth as a wall or tent cuts through it: move the wall back or the card forward (`z` nearer the camera), then check that it still lands on its target.
- Flying coins, sparks and papers start at the hand and pass between the faces, never across them.
- A prop held as its own card needs the hand drawn over it: put the card just behind the person, or it floats.
- Several films at once: share one `cast.ts` and `stages.ts`, render at most two films side by side, and check each one separately.
- New films: write every shot with `scene()` from `src/scene.ts` (see LIBRARY.md); it needs about a third of the text of a class per shot. Read `examples/shed/shots.ts` once as the pattern.
- The back wall of a `Room` is at z -2.6: a person or card near that depth flickers in and out. Keep them at z -2.2 or nearer. Stills do not show it, the motion sheet does.
- A slow push-in on a long shot crops people at the sides by the end: check stills at the END of a shot (`b-10`), not only at the start. `s.cam` limits the total push by itself.
- Every shot needs somebody or something in the picture on its first frame: an empty room for a second looks like a fault.
- `golden` light turns the sea green and `night` or `storm` makes daytime skies black: use `day` for sea, `s.backdrop(colour)` for the rest.
- A batch of films: draw stills and render in two chains side by side, and look at one motion sheet per film.
- `s.v(...)` shows only what it lists: a wall or prop made with `s.g` and left out of `s.v` is simply not there.
- Indoor floors must reach the camera, or a strip of grass shows at the bottom edge; space and night need `s.backdrop`, not a `Room` (it brings a wooden floor).
- `sailShip` sails turn black when the ship turns away from the light: give them a little `emissive` (hostage `12`).
- Join films ONE at a time (`assemble.py` needs several GB). "wrong length" in `check.py` after a "Memory allocation" line in the join log means: join again, the shots are fine.
- Someone behind a desk, car door or counter: raise them 0.15 to 0.45 m so the face clears the edge.
- Cheapest way for a batch: `tell()` (LIBRARY.md). Share one `tell.ts`, `cast.ts` and `props3.ts` between the films and copy them in before rendering.
- `tell()`: a person or card whose first key names a word is hidden until that word. To swap a picture or a person in place, end the old one with scale 0 (person: `y-9`) and give the new one 1 frame, or it visibly grows.
- A person waiting outside the picture needs time to walk in: start the walk with `"+1"`, and never begin the first shot of a film with an empty stage.
- A flat glow or a strip of grass that reaches the ground is cut off in a straight line: keep its lower edge above the ground, or bring it near the camera so the edge falls below the picture.
- A door must start opening about 15 frames before the word on which somebody stands in it.
