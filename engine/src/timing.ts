// Frames from the voice, so nothing is typed by hand: cue("7:alarm") is the frame where "alarm" starts in script line 7.
// Same position syntax as plan.json: "line", "line:word", "line:word#2". src/film.json is written by scripts/timing.py.
import film from "./film.json";
const clean = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, "");
export const FILM = film;
export const cue = (p: string): number => {
  const m = /^(\d+)(?::([^#]+))?(?:#(\d+))?$/.exec(p); if (!m) throw new Error(`cannot read position "${p}"`);
  const hit = (film.words as [number, string, number][]).filter((w) => w[0] === Number(m[1]) && (!m[2] || clean(w[1]) === clean(m[2])))[Number(m[3] ?? 1) - 1];
  if (!hit) throw new Error(`"${p}" is not in the script`); return hit[2];
};
/** first and last-plus-one frame of a shot */
export const shot = (id: string) => { const s = film.shots.find((q) => q.id === id); if (!s) throw new Error(`no shot ${id} in plan.json`); return { a: s.a, b: s.b }; };
