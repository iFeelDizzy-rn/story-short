// Small helpers for actors in shots: Who = character + shadow in one line, hold = prop in a hand, talk = mouth flapping, sway = idle movement.
import * as THREE from "three";
import { Shot, blinkAt, contact } from "./kit";
import type { Expr, FrontOpts, Outfit, P2, Pen } from "./look/toon";
import { Actor } from "./stagecraft";
export type Cam = THREE.PerspectiveCamera;
export const talk = (f: number, a: number, b: number, on: Expr = "laugh", off: Expr = "smile"): Expr => (f >= a && f < b && Math.floor(f / 4) % 2 ? on : off);
export const sway = (f: number, i: number, k = 1.2) => k * Math.sin(f * 0.09 + i * 1.9);
export const hold = (i: 0 | 1, fn: (p: Pen, h: P2, u: number) => void): FrontOpts["front"] => (p, m) => { fn(p, m.hands[i], m.u); p.dot(m.hands[i][0], m.hands[i][1], 5.5 * m.u); };
/** a character standing on y with its soft shadow; k = size */
export class Who {
  a: Actor; c: THREE.Mesh;
  constructor(s: Shot, o: Outfit, public seed: number, public x = 0, public y = 0, public z = 0, public k = 1, shadow = "#8a86a0") { this.a = new Actor(o, null, 2.8); this.c = contact(s.root, shadow); s.root.add(this.a.mesh); this.at(x, y, z); }
  at(x: number, y: number, z: number) { this.a.mesh.position.set(x, y, z); this.a.mesh.scale.setScalar(this.k); this.c.position.set(x, y + 0.03, z); this.c.scale.setScalar(this.k); return this; }
  show(v: boolean) { this.a.mesh.visible = this.c.visible = v; return this; }
  do(f: number, cam: Cam, s: Shot, o: FrontOpts) { this.a.pose(`${f}`, { mode: "stand", seed: this.seed, blink: blinkAt(f, this.seed), tilt: sway(f, this.seed, 0.8), ...o }, cam, s.sunDir); }
}
