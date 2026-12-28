// The short way to write a shot: scene(id, light, build). build(s) makes people, places and cards once and returns play(f, u), called per frame.
import * as THREE from "three";
import { Card, Lens, V, back, lin } from "./kit";
import type { FrontOpts, Outfit, P2, Pen } from "./look/toon";
import { Cam, Who } from "./people";
import { arm } from "./places";
import { Act, DAY, IN, LOW, Light } from "./stages";
import { cue } from "./timing";
type Two = NonNullable<FrontOpts["arms"]>;
/** both hands [x, y] left then right, elbows worked out; a hand near the body is drawn in front */
export const H = (lx: number, ly: number, rx: number, ry: number): Two => [[-1, lx, ly], [1, rx, ry]].map(([s, x, y]) => { const inner = s * x < 34 && y < 72; return arm([s * (inner ? 53 : s * x > 60 ? 65 : 61), y > 20 ? y * 0.48 + 5 : 21 + (y - 20) * 0.26], [x, y], inner || y < 30); }) as Two;
export const HANG = H(-60, 80, 60, 80), HIPS = H(-44, 76, 44, 76), UP = H(-70, -40, 70, -40), BEG = H(-7, 30, 7, 30), CROSS = H(14, 40, -14, 46), HOLD = H(-24, 48, 24, 48), SHRUG = H(-84, 24, 84, 24), OOPS = H(-46, -12, 46, -12);
export const WALK = (f: number, dir: number, sp = 0.028): FrontOpts => { const k = Math.sin(f * sp * 6.283); return { mode: "stroll", phase: (f * sp) % 1, facing: dir as 1, look: dir, arms: H(-54 + 14 * k, 72, 54 + 14 * k, 72) }; };
export const RUN = (f: number, dir: number): FrontOpts => { const k = Math.sin(f * 0.33); return { mode: "stroll", phase: (f * 0.052) % 1, facing: dir as 1, look: dir, tilt: dir * 8, arms: H(-46 + 16 * k, 18 - 14 * k, 46 + 16 * k, 18 + 14 * k) }; };
export const L1 = (s: number): FrontOpts => ({ facing: s as 1, look: s });
type LO = { x?: number; tx?: number; fov?: number; push?: number; shake?: number; blur?: number; from?: number; focus?: number };
export class Scene extends Act {
  f = 0; cm!: Cam; lens: Lens = { focus: 6, blur: 4 }; pl: (f: number, u: number) => void;
  constructor(public id: string, public lt: Light, build: (s: Scene) => (f: number, u: number) => void, R = 18) { const o = lt === "day" || lt === "golden"; super(id, o ? lt : "mine", lt === "golden" ? LOW : o ? DAY : IN, R, true); this.pl = build(this); }
  play(f: number, cam: Cam): Lens { this.f = f; this.cm = cam; this.light(this.lt); this.pl(f, f - this.t.a); return this.lens; }
  /** frame of a word, e.g. q("9:whistles") */
  q(w: string) { return cue(w); }
  /** hard cut inside the shot at a word; list the same word under "cuts" in plan.json */
  cut(w: string) { return cue(w); }
  /** camera: eye height, distance, look-at height */
  cam(y: number, z: number, ty: number, o: LO = {}) { const n = this.f - (o.from ?? this.t.a), k = z / 7; this.look(this.cm, V(o.x ?? 0, y, z - n * (o.push ?? Math.min(0.012, 0.95 / Math.max(1, this.t.b - (o.from ?? this.t.a))) * k)), V(o.tx ?? o.x ?? 0, ty, 0), o.fov ?? 40, o.shake ?? 0); this.lens = { focus: o.focus ?? z, blur: o.blur ?? 4 }; return this; }
  /** person at x, z (y = height of the floor) */
  p(w: Who, x: number, z: number, o: FrontOpts = {}, y = 0) { return this.a(this.f, this.cm, w, x, z, o, y); }
  /** card: draw once per key, then place */
  d(c: Card, key: string | number | boolean, fn: (p: Pen) => void, x: number, y: number, z: number, s = 1, rot = 0) { if (s <= 0.002) return c; return c.draw(`${key}`, fn).put(x, y, z, this.cm, s, rot); }
  cs(n: number, w: number, h: number, size: number, soft = false, addi = false) { return Array.from({ length: n }, () => this.c(w, h, size, soft, addi)); }
  ws(o: Outfit[], k = 1) { return o.map((x) => this.w(x, k)); }
  /** pop-in 0..1 with a little overshoot, starting at frame a */
  in(a: number, n = 8, k = 1.2) { return back((this.f - a) / n, k); }
}
export const scene = (id: string, lt: Light, build: (s: Scene) => (f: number, u: number) => void, R?: number) => ({ [id]: () => new Scene(id, lt, build, R) });
/** flying path between two points with a bow, q 0..1 */
export const fly = (a: P2, b: P2, q: number, h = 0.8): P2 => [a[0] + (b[0] - a[0]) * q, a[1] + (b[1] - a[1]) * q + h * 4 * q * (1 - q)];
export const seg = lin;
void THREE;
