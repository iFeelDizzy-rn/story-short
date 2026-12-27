// Shared stage for many films. Act = a shot that hides everything at the start of a frame and shows only what the frame uses.
// Places: Room, Land, Street, Skyscraper + City, Tent. Things: Table, OldCar, Curtain, bigTree. Picture cards at the bottom.
import * as THREE from "three";
import { Card, Lens, Mood, Shot, V, add, bar, box, cyl, glow, glowTex, hash, lam, merge, setMood, trees } from "./kit";
import { NOINK } from "./look/ink";
import { cobbleHD, grassHD, planksHD, rep } from "./look/paint";
import { untone } from "./look/shade";
import type { FrontOpts, Outfit, P2, Pen } from "./look/toon";
import { drape, houses, tone } from "./paris";
import { Cam, Who } from "./people";
import { arm } from "./places";
import { shot } from "./timing";

type Two = [ReturnType<typeof arm>, ReturnType<typeof arm>];
/** ready arm poses, left then right on screen */
export const ARMS: Record<"rest" | "hip" | "up" | "shrug" | "beg" | "cross" | "carry", Two> = {
  rest: [arm([-62, 42], [-60, 80]), arm([62, 42], [60, 80])], hip: [arm([-62, 40], [-44, 76]), arm([62, 40], [44, 76])],
  up: [arm([-68, 6], [-70, -40]), arm([68, 6], [70, -40])], shrug: [arm([-66, 34], [-84, 24]), arm([66, 34], [84, 24])],
  beg: [arm([-48, 32], [-7, 30], true), arm([48, 32], [7, 30], true)], cross: [arm([-52, 34], [14, 38], true), arm([52, 36], [-14, 46], true)], carry: [arm([-54, 40], [-24, 48], true), arm([54, 40], [24, 48], true)] };
export const DAY = V(-0.55, 0.72, 0.5), LOW = V(-0.6, 0.4, 0.7), IN = V(-0.4, 0.6, 0.8);
export type Light = "day" | "golden" | "warm" | "night" | "storm" | "red" | "cool";

export abstract class Act extends Shot {
  t; private all: ((v: boolean) => void)[] = []; private seeds = 40; flat?: THREE.Mesh;
  constructor(id: string, mood: Mood, sun: THREE.Vector3, R = 14, sky = true, c = V(0, 0, 0)) { super(mood, sun, c, R, sky); this.t = shot(id); }
  u(f: number) { return f - this.t.a; }
  /** character; k = size */
  w(o: Outfit, k = 1, shadow?: string) { const p = new Who(this, o, this.seeds++, 0, 0, 0, k, shadow); this.all.push((v) => p.show(v)); return p; }
  c(w: number, h: number, size: number, soft = false, addi = false) { const q = new Card(this.root, w, h, size, soft, addi); this.all.push((v) => { q.mesh.visible = v; }); return q; }
  /** a set or an object, hidden unless shown with v() */
  g<T extends { root: THREE.Object3D } | THREE.Object3D>(s: T): T { const o = (s as { root?: THREE.Object3D }).root ?? (s as THREE.Object3D); this.root.add(o); this.all.push((v) => { o.visible = v; }); return s; }
  v(...s: ({ root: THREE.Object3D } | THREE.Object3D)[]) { s.forEach((x) => { ((x as { root?: THREE.Object3D }).root ?? (x as THREE.Object3D)).visible = true; }); return this; }
  a(f: number, cam: Cam, p: Who, x: number, z: number, o: FrontOpts, y = 0) { p.a.mesh.rotation.z = 0; p.at(x, y, z).show(true); if (y > 0.02) p.c.visible = false; p.do(f, cam, this, { expr: "neutral", arms: ARMS.rest, ...o }); return p; }
  /** a character lying on its back: head to the left (side -1) or right (1) */
  lie(f: number, cam: Cam, p: Who, x: number, y: number, z: number, side: 1 | -1, o: FrontOpts) { this.a(f, cam, p, x, z, { tilt: 0, ...o }, Math.max(y, 0.03)); p.a.mesh.rotation.z = -side * Math.PI / 2; p.a.mesh.position.set(x - side * 1.0, y, z); }
  light(l: Light) {
    setMood(l === "day" || l === "golden" ? l : "mine"); this.fog.near = l === "day" || l === "golden" ? 110 : 400; this.fog.far = 900; if (this.sky) this.sky.root.visible = l === "day" || l === "golden"; if (this.flat) this.flat.visible = !(l === "day" || l === "golden");
    if (l === "warm") tone([1.3, 1.16, 0.95], [0.5, 0.42, 0.46]); if (l === "night") tone([1.0, 0.98, 1.05], [0.4, 0.42, 0.6]); if (l === "storm") tone([0.92, 0.95, 1.0], [0.44, 0.47, 0.58]); if (l === "red") tone([1.35, 0.92, 0.82], [0.52, 0.3, 0.36]); if (l === "cool") tone([1.06, 1.12, 1.16], [0.5, 0.56, 0.68]);
  }
  /** plain backdrop far behind for night and storm (outdoors); lights "day" and "golden" use the painted sky instead */
  backdrop(col: string, stars = 0) { const m = new THREE.Mesh(new THREE.PlaneGeometry(900, 600).translate(0, 100, -260), new THREE.MeshBasicMaterial({ color: untone(col), fog: false })); m.layers.set(NOINK); this.root.add(m); this.flat = m; for (let i = 0; i < stars; i++) { const s = new THREE.Mesh(new THREE.CircleGeometry(0.35 + 0.5 * hash(i, 4), 8).translate(-110 + 220 * hash(i), 14 + 120 * hash(i, 2), -258), new THREE.MeshBasicMaterial({ color: untone("#fff3c8"), fog: false })); s.layers.set(NOINK); m.add(s); } return m; }
  update(f: number, cam: Cam): Lens { this.all.forEach((h) => h(false)); return this.play(f, cam); }
  abstract play(f: number, cam: Cam): Lens;
}

// ---------------- places ----------------
/** indoor box: back wall at z = -2.6; win = x positions of tall windows */
export class Room {
  root = new THREE.Group();
  constructor(o: { wall: string; floor?: string; trim?: string; tile?: boolean; win?: number[]; pane?: string; h?: number; winY?: number } ) {
    const R = this.root, tr = lam({ color: o.trim ?? "#8a5638" }), h = o.h ?? 8; add(R, box(20, 0.2, 14, 0, -0.2, 3), lam({ map: rep(o.tile ? cobbleHD() : planksHD(), 4, 3), color: o.floor ?? "#b8875a" }), false); add(R, box(20, h, 0.3, 0, 0, -2.75), lam({ color: o.wall }), false); add(R, box(20, 1.0, 0.1, 0, 0, -2.56), tr, false); add(R, box(20, 0.1, 0.16, 0, 1.0, -2.54), lam({ color: "#f0e0c0" }), false);
    const y = o.winY ?? 1.7; for (const x of o.win ?? []) { const g = add(R, box(1.1, 2.6, 0.05, x, y, -2.57), glow(o.pane ?? "#9fd0ea"), false); g.layers.set(NOINK); add(R, merge([box(0.1, 2.8, 0.12, x - 0.6, y - 0.1, -2.53), box(0.1, 2.8, 0.12, x + 0.6, y - 0.1, -2.53), box(1.3, 0.1, 0.12, x, y - 0.1, -2.53), box(1.3, 0.1, 0.12, x, y + 2.6, -2.53), box(0.05, 2.6, 0.1, x, y, -2.53), box(1.1, 0.05, 0.1, x, y + 1.3, -2.53)]), lam({ color: "#f3e9d6" }), false); }
  }
}
/** open country: ground, hills, trees far behind; road = dirt strip along x (z -2..2.4) */
export class Land {
  root = new THREE.Group();
  constructor(o: { ground?: string; road?: string; hill?: string; fence?: boolean; barn?: boolean; wood?: boolean } = {}) {
    const R = this.root; add(R, new THREE.PlaneGeometry(500, 500).rotateX(-Math.PI / 2).translate(0, -0.03, 0), lam({ map: rep(grassHD(), 30, 30), color: o.ground ?? "#ffffff" }), false); const hill = [lam({ color: o.hill ?? "#6fae4a" }), lam({ color: o.hill ?? "#5b9a44" }, 0.9)]; for (let i = 0; i < 7; i++) add(R, new THREE.SphereGeometry(30, 32, 16).scale(1.3, 0.3, 0.6).translate(-90 + i * 30, -3, -95 - 14 * (i % 2)), hill[i % 2], false);
    if (o.road) add(R, new THREE.PlaneGeometry(300, 4.6).rotateX(-Math.PI / 2).translate(0, 0.0, 0.2), lam({ color: o.road }), false);
    if (o.fence) { const g: THREE.BufferGeometry[] = [box(80, 0.1, 0.06, 0, 0.45, -4), box(80, 0.1, 0.06, 0, 0.85, -4)]; for (let i = -16; i <= 16; i++) g.push(box(0.14, 1.15, 0.14, i * 2.2, 0, -4)); add(R, merge(g), lam({ color: "#a87048" })); }
    if (o.barn) { const b = new THREE.Group(), s = new THREE.Shape(); s.moveTo(-4, 0); s.lineTo(4, 0); s.lineTo(4, 4); s.lineTo(0, 7); s.lineTo(-4, 4); s.closePath(); add(b, new THREE.ExtrudeGeometry(s, { depth: 8, bevelEnabled: false }), lam({ color: "#c25a44" })); add(b, box(2.4, 2.9, 0.1, 0, 0, 8.05), lam({ color: "#7a3428" })); add(b, merge([box(2.6, 0.18, 0.1, 0, 2.9, 8.1), box(0.18, 2.9, 0.1, -1.3, 0, 8.1), box(0.18, 2.9, 0.1, 1.3, 0, 8.1)]), lam({ color: "#fbf6ea" })); b.position.set(8, 0, -34); R.add(b); }
    const T: [number, number, number, number][] = []; if (o.wood !== false) for (let i = 0; i < 16; i++) T.push([-34 + i * 4.6 + 2 * hash(i), 0, -30 - 12 * hash(i, 2), 1.5 + hash(i, 3)]); trees(R, T);
  }
}
/** cobbled street with cream town houses behind at z = -9 */
export class Street {
  root = new THREE.Group();
  constructor(tint = "#e8d9c4") { const R = this.root; add(R, new THREE.PlaneGeometry(120, 60).rotateX(-Math.PI / 2), lam({ map: rep(cobbleHD(), 18, 9), color: tint }), false); add(R, box(80, 0.16, 2.4, 0, 0, -3.8), lam({ color: "#d8ccb8" }), false); const q: [number, number, number, number][] = []; for (let i = 0; i < 7; i++) q.push([-27 + i * 9, -9.5, 9, 0]); houses(R, q); }
}
const blockWin = (R: THREE.Object3D, w: number, h: number, x: number, z: number, d: number, i: number, lit: boolean, col: string) => { add(R, box(w, h, d, x, 0, z), lam({ color: col })); const g: THREE.BufferGeometry[] = [], k: THREE.BufferGeometry[] = []; for (let r = 0; r < Math.floor(h / 3) - 1; r++) for (let c = 0; c < Math.floor(w / 2.2); c++) (hash(i * 31 + r, c) > (lit ? 0.72 : 2) ? g : k).push(box(1.1, 1.5, 0.12, x - w / 2 + 1.5 + c * 2.2, 2 + r * 3, z + d / 2)); if (g.length) add(R, merge(g), glow("#ffd27a", 1.2), false); if (k.length) add(R, merge(k), lam({ color: lit ? "#33405f" : "#7f9fc0" }), false); };
/** modern city blocks around the origin (left, right and behind); lit = night windows */
export class City {
  root = new THREE.Group();
  constructor(lit: boolean) { const R = this.root, col = lit ? ["#4a5680", "#53608a", "#424d74"] : ["#c9b49a", "#b8a9a0", "#d9c4a4", "#a9a4b0"]; add(R, new THREE.PlaneGeometry(400, 300).rotateX(-Math.PI / 2).translate(0, -0.05, -60), lam({ color: lit ? "#4a5270" : "#b9b4b0" }), false); for (let i = 0; i < 14; i++) { const s = i % 2 ? 1 : -1, n = Math.floor(i / 2); if (n < 3) blockWin(R, 11, 16 + 14 * hash(i), s * (17.5 + 2 * hash(i, 2)), -6 - n * 15, 11, i, lit, col[i % col.length]); else blockWin(R, 12, 18 + 22 * hash(i, 3), (n - 5) * 13 + (s > 0 ? 6 : 0), -46 - 6 * hash(i), 9, i, lit, col[i % col.length]); } }
}
/** office tower on four legs under the MIDDLE of each side, slanted roof. y = 0 street, legs 9 m, body 12 x 40 x 12. church stands under its front left corner */
export class Skyscraper {
  root = new THREE.Group(); tower = new THREE.Group(); legs: THREE.Mesh[] = []; legMat = lam({ color: "#e4e9ee" }); legHot = glow("#ffd24a", 1.5); church = new THREE.Group(); sparks: THREE.Mesh[] = [];
  constructor(night = false) {
    const T = this.tower, wh = lam({ color: night ? "#8f9cc0" : "#eef1f4" }), gl = lam({ color: night ? "#2c3a62" : "#5f8fb8" }); const s = new THREE.Shape(); s.moveTo(-6, 0); s.lineTo(6, 0); s.lineTo(6, 40); s.lineTo(-6, 47); s.closePath(); add(T, new THREE.ExtrudeGeometry(s, { depth: 12, bevelEnabled: false }).translate(0, 9, -6), wh);
    const b: THREE.BufferGeometry[] = []; for (let i = 0; i < 19; i++) b.push(box(12.14, 1.05, 12.14, 0, 10 + i * 2.05, 0)); add(T, merge(b), gl, false); for (const [x, z] of [[0, 5], [5, 0], [-5, 0], [0, -5]]) this.legs.push(add(T, box(2.2, 9.2, 2.2, x, 0, z), this.legMat));
    for (let i = 0; i < 9; i++) { const m = add(T, box(1.5, 0.95, 0.1, -4.6 + 9.2 * hash(i, 1), 10.05 + 2.05 * Math.floor(1 + 13 * hash(i, 2)), 6.1), glow(i % 3 ? "#ffb04a" : "#fff0c0", 2.4), false); m.visible = false; this.sparks.push(m); }
    const C = this.church, st = lam({ color: night ? "#8a80a0" : "#e8d2b0" }), rf = lam({ color: night ? "#5a4468" : "#b8553c" }); const g = new THREE.Shape(); g.moveTo(-1.5, 0); g.lineTo(1.5, 0); g.lineTo(1.5, 2.2); g.lineTo(0, 4); g.lineTo(-1.5, 2.2); g.closePath(); add(C, new THREE.ExtrudeGeometry(g, { depth: 4, bevelEnabled: false }).translate(0, 0, -4), st); for (const k of [-1, 1]) add(C, new THREE.BoxGeometry(2.5, 0.16, 4.3).rotateZ(-k * 0.876).translate(k * 0.82, 3.2, -2), rf); add(C, box(1.1, 4.3, 1.1, 0, 0, 0.35), st); add(C, new THREE.ConeGeometry(0.95, 2.2, 4).rotateY(Math.PI / 4).translate(0, 5.4, 0.35), rf); add(C, box(0.5, 1.1, 0.1, 0, 0, 0.93), lam({ color: "#7a4a2c" })); add(C, new THREE.CylinderGeometry(0.3, 0.3, 0.1, 20).rotateX(Math.PI / 2).translate(0, 2.9, 0.92), glow("#6fb8e0")); C.position.set(-4.0, 0, 5.6); this.root.add(T, C);
  }
  hot(on: boolean) { this.legs.forEach((l) => { l.material = on ? this.legHot : this.legMat; }); }
  weld(f: number, n = 9) { this.sparks.forEach((m, i) => { m.visible = i < n && Math.floor(f / 3 + i * 1.7) % 4 < 2 && Math.floor((f + i * 23) / 26) % 3 < 2; }); }
}
/** square table, top at y = 0.95; mid = legs under the middle of each side, else at the corners. tip(a) leans it toward the front right corner */
export class Table {
  root = new THREE.Group(); in = new THREE.Group(); legs: THREE.Mesh[] = [];
  constructor(mid = true, w = 1.7, col = "#c9804a") { const T = this.in, m = lam({ color: col }), l = lam({ color: "#9a5a34" }); add(T, box(w, 0.1, w, 0, 0.86, 0), m); const e = w / 2 - 0.12; for (const [x, z] of mid ? [[0, e], [e, 0], [-e, 0], [0, -e]] : [[e, e], [-e, e], [e, -e], [-e, -e]]) this.legs.push(add(T, box(0.15, 0.88, 0.15, x, 0, z), l)); this.root.add(T); }
  tip(a: number, x = 1, z = 1) { this.in.quaternion.setFromAxisAngle(V(z, 0, -x).normalize(), a); }
}
/** striped show tent, open at the front (+z) */
export class Tent {
  root = new THREE.Group();
  constructor(a = "#d9583f", b = "#fbf0d8", r = 4) { const A = lam({ color: a, side: THREE.DoubleSide }), B = lam({ color: b, side: THREE.DoubleSide }), n = 20; for (let i = 0; i < n; i++) { const t0 = Math.PI / 2 + 0.42 + (i / n) * (Math.PI * 2 - 0.84), dt = (Math.PI * 2 - 0.84) / n, c = Math.PI / 2 - t0 - dt; add(this.root, new THREE.CylinderGeometry(r, r, 3, 2, 1, true, c, dt).translate(0, 1.5, 0), i % 2 ? A : B); } for (let i = 0; i < n; i++) add(this.root, new THREE.CylinderGeometry(0.1, r * 1.1, 2.4, 2, 1, true, (i / n) * Math.PI * 2, (Math.PI * 2) / n).translate(0, 4.1, 0), i % 2 ? A : B); add(this.root, cyl(0.05, 0.05, 1.3, 0, 5.2, 0, 8), lam({ color: "#7a4a2c" })); add(this.root, box(1.0, 0.5, 0.04, 0.5, 6.0, 0), lam({ color: "#f0c243" })); }
}
/** open car of 1904, nose to -x, 2.9 m long; seat top at y 0.95, x 0.45 */
export class OldCar {
  root = new THREE.Group(); body = new THREE.Group(); wheels: THREE.Group[] = []; door = new THREE.Group();
  constructor(col = "#c23a3a") { const B = this.body, c = lam({ color: col }), br = lam({ color: "#e0b040" }), dk = lam({ color: "#4a3a3a" }), sp = lam({ color: "#f0dfb8" }); add(B, box(2.7, 0.18, 1.1, 0, 0.5, 0), dk); add(B, box(0.95, 0.55, 0.95, -0.95, 0.66, 0), c); add(B, box(0.08, 0.6, 1.0, -1.45, 0.62, 0), br); add(B, box(1.25, 0.32, 1.15, 0.62, 0.66, 0), c); add(B, box(0.25, 1.05, 1.15, 1.2, 0.7, 0), lam({ color: "#6e3f24" })); add(B, bar(V(-0.4, 0.8, 0.2), V(-0.12, 1.35, 0.2), 0.03), br); add(B, new THREE.TorusGeometry(0.2, 0.03, 8, 24).rotateY(1.2).translate(-0.12, 1.36, 0.2), dk); for (const z of [-0.45, 0.45]) add(B, new THREE.SphereGeometry(0.15, 16, 12).translate(-1.45, 1.15, z), br); this.door.position.set(0.1, 0.66, 0.58); add(this.door, box(0.5, 0.42, 0.05, 0.25, 0, 0), c); B.add(this.door); this.root.add(B); for (const x of [-0.95, 0.95]) for (const z of [-0.64, 0.64]) { const w = new THREE.Group(); add(w, new THREE.TorusGeometry(0.42, 0.06, 10, 30), dk); add(w, merge([0, 1, 2, 3].map((i) => new THREE.BoxGeometry(0.8, 0.05, 0.05).rotateZ((i * Math.PI) / 4))), sp); w.position.set(x, 0.48, z); this.root.add(w); this.wheels.push(w); } }
  drive(f: number, on = 1) { this.wheels.forEach((w) => { w.rotation.z = f * 0.3 * on; }); this.body.position.y = on * 0.025 * Math.sin(f * 1.1); this.body.rotation.z = on * 0.012 * Math.sin(f * 0.7); }
}
/** wooden stage with a red curtain: open 0..1; stage floor y = 0.5, people at z = -0.6 */
export class Stage {
  root = new THREE.Group(); private L = drape(5.4, 2.9, "#b3283a"); private Q = drape(5.4, 2.9, "#b3283a");
  constructor(back = "#e8b060") { const R = this.root, gd = lam({ color: "#e0b040" }); add(R, box(20, 0.2, 12, 0, -0.2, 3), lam({ color: "#5a3f58" }), false); add(R, box(7, 0.5, 3.4, 0, 0, -1.2), lam({ map: rep(planksHD(), 2, 1), color: "#c98a5a" })); add(R, box(9, 7, 0.2, 0, 0, -2.9), lam({ color: back }), false); for (const s of [-1, 1]) add(R, box(1.6, 8, 0.6, s * 3.6, 0, 0.1), lam({ color: "#8c3040" }), false); add(R, box(9, 1.6, 0.6, 0, 5.2, 0.15), lam({ color: "#8c3040" }), false); add(R, box(9, 0.14, 0.7, 0, 5.1, 0.15), gd, false); for (let i = 0; i < 7; i++) add(R, new THREE.SphereGeometry(0.1, 12, 8).translate(-2.1 + i * 0.7, 0.52, 0.5), glow("#ffe6a0", 1.8), false); this.L.position.set(-2.9, 0.5, 0.05); this.Q.position.set(0, 0.5, 0.05); R.add(this.L, this.Q); }
  open(k: number) { this.L.scale.x = 1 - 0.8 * k; this.Q.scale.x = 1 - 0.8 * k; this.Q.position.x = 2.9 - 2.9 * this.Q.scale.x; }
}
/** a round tree close to the camera, trunk at the origin, crown from y 3; crown colour given */
export const bigTree = (col = "#5b9a44") => { const g = new THREE.Group(); add(g, cyl(0.34, 0.24, 2.7, 0, 0, 0, 12), lam({ color: "#8a5638" })); add(g, bar(V(0.05, 1.9, 0), V(0.95, 2.9, 0.1), 0.1), lam({ color: "#8a5638" })); const c = lam({ color: col }); for (const [x, y, z, r] of [[0, 3.7, 0, 1.35], [1.1, 3.2, 0.1, 0.9], [-1.15, 3.25, 0.1, 0.95], [0.5, 4.5, -0.1, 0.95], [-0.6, 4.4, 0, 0.9]]) add(g, new THREE.IcosahedronGeometry(r, 4).translate(x, y, z), c); return g; };
/** simple desk: top y 0.92, front face z = 0.75 */
export const desk = (w = 2.5, col = "#9a5a30") => { const g = new THREE.Group(), a = lam({ color: col }), d = lam({ color: "#6e3f24" }); add(g, box(w, 0.08, 1.05, 0, 0.84, 0.28), a); add(g, box(w - 0.14, 0.84, 0.9, 0, 0, 0.28), d); add(g, merge([box(w / 2 - 0.25, 0.55, 0.03, -w / 4, 0.15, 0.74), box(w / 2 - 0.25, 0.55, 0.03, w / 4, 0.15, 0.74)]), a); return g; };

// ---------------- picture cards: give each its own canvas size ----------------
/** 600 x 360, points left */
export const arrow = (col = "#f0c243") => (p: Pen) => p.poly([[24, 180], [230, 30], [230, 110], [576, 110], [576, 250], [230, 250], [230, 330]], col, 18);
/** 500 x 500 */
export const redX = (p: Pen) => { for (const w of [92, 62]) for (const s of [1, -1]) p.stroke([[250 - s * 170, 80], [250 + s * 170, 420]], w, w > 80 ? "#2b2230" : "#d5392c"); };
/** 200 x 200 coin, no text */
export const coin = (p: Pen, col = "#f0c243") => { p.ell(100, 100, 84, 84, col, 12); p.ell(100, 100, 58, 58, "#ffe08a", 6); p.poly([[100, 62], [111, 90], [140, 92], [117, 110], [126, 138], [100, 121], [74, 138], [83, 110], [60, 92], [89, 90]], col, 4); };
/** 500 x 420, facing left. tail 0..1 length, run = phase, stand = on hind legs saluting, bag = travel case */
export const curve = (q: P2[], n = 7): P2[] => { const r: P2[] = []; for (let i = 0; i < q.length - 1; i++) { const a = q[Math.max(0, i - 1)], b = q[i], c = q[i + 1], d = q[Math.min(q.length - 1, i + 2)]; for (let j = 0; j < n; j++) { const t = j / n, t2 = t * t, t3 = t2 * t; r.push([0, 1].map((k) => 0.5 * (2 * b[k] + (c[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t2 + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * t3)) as P2); } } r.push(q[q.length - 1]); return r; };
export const rat = (p: Pen, o: { tail?: number; run?: number; stand?: boolean; bag?: boolean; col?: string; shut?: boolean; baby?: boolean } = {}) => {
  const c = o.col ?? "#a08a94", k = o.tail ?? 1, r = o.run ?? 0, s = Math.sin(r * 6.283), pink = "#f0a8a8"; const y = o.stand ? 0 : 0;
  if (o.stand) { if (k > 0) p.band(curve([[300, 350], [360, 372], [360 + 80 * k, 330], [360 + 120 * k, 250]]), pink, 15, 5, "round"); else p.stroke([[318, 330], [338, 336]], 20, "#f3ece0"); p.ell(250, 270, 82, 104, c, 11); p.ell(236, 290, 48, 66, "#dccbd0", 0); for (const x of [205, 285]) p.ell(x, 376, 36, 15, pink, 8); p.band([[300, 240], [345, 270], [330, 310]], c, 20, 5, "round"); p.band([[196, 230], [150, 190], [176, 128]], c, 20, 5, "round"); if (o.bag) { p.poly([[290, 300], [390, 300], [390, 368], [290, 368]], "#b8703a", 9); p.stroke([[322, 300], [326, 282], [354, 282], [358, 300]], 8); p.stroke([[290, 332], [390, 332]], 6); } }
  else { if (k > 0) p.band(curve([[395, 268], [440, 290], [440 + 25 * k, 240 + 20 * s], [440 + 48 * k, 190]]), pink, 15, 5, "round"); else { p.band([[395, 262], [420, 262]], "#f3ece0", 26, 6); } for (const [x, d] of [[200, s], [250, -s], [340, -s], [385, s]]) p.band([[x, 310], [x + d * 26, 368 - 10 * Math.max(0, d)]], pink, 18, 5, "round"); p.ell(300, 262, 122, 78, c, 11); p.ell(300, 292, 86, 38, "#dccbd0", 0); }
  const hx = o.stand ? 235 : 170, hy = o.stand ? 135 : 215; for (const [a, b] of [[34, -48], [-16, -58]]) { p.ell(hx + a, hy + b, 36, 38, c, 10); p.ell(hx + a, hy + b, 21, 23, pink, 0); } p.poly([[hx + 60, hy - 30], [hx + 66, hy + 22], [hx + 20, hy + 48], [hx - 60, hy + 34], [hx - 100, hy + 16], [hx - 98, hy + 4], [hx - 50, hy - 36], [hx + 8, hy - 52]], c, 11); p.ell(hx - 100, hy + 8, 14, 12, pink, 6); if (o.shut) p.arc(hx - 24, hy - 4, 13, 9, 180, 360, 7); else { p.ell(hx - 24, hy - 6, 14, 17, "#ffffff", 5); p.dot(hx - 27, hy - 3, 8); } for (const d of [-10, 4]) p.stroke([[hx - 66, hy + 20], [hx - 26, hy + 26 + d]], 4); p.poly([[hx - 78, hy + 26], [hx - 64, hy + 28], [hx - 68, hy + 44], [hx - 78, hy + 42]], "#ffffff", 4);
  if (o.stand && !o.bag) { p.band([[178, 128], [200, 96]], c, 20, 5, "round"); p.ell(200, 94, 13, 11, pink, 5); } void y;
};
/** 560 x 420 running dog, facing left */
export const dog = (p: Pen, run: number, col = "#c98a4a") => { const s = Math.sin(run * 6.283); p.band([[430, 200], [490, 150 + 20 * s], [520, 110]], col, 24, 6, "round"); for (const [x, d] of [[210, s], [250, -s], [380, -s], [420, s]]) p.band([[x, 270], [x + d * 60, 360 - 16 * Math.abs(d)]], col, 30, 6, "round"); p.ell(320, 230, 138, 68, col, 12); p.ell(340, 210, 50, 34, "#fbf0d8", 0); p.poly([[200, 150], [212, 220], [150, 252], [60, 236], [46, 206], [110, 176], [130, 132]], col, 12); p.poly([[60, 236], [150, 252], [130, 282], [72, 262]], "#c23a44", 8); p.ell(52, 206, 17, 14, "#2b2230", 0); p.poly([[180, 140], [232, 138], [240, 214], [206, 222]], "#8a5a34", 9); p.ell(124, 178, 13, 16, "#fff", 5); p.dot(120, 180, 7); for (const x of [80, 104, 126]) p.poly([[x, 238], [x + 14, 241], [x + 6, 254]], "#fff", 3); };
/** 900 x 900 weather map: coast on the left, sea on the right; storm at (x, y) 0..1, t = spin */
export const stormMap = (p: Pen, x: number, y: number, t: number, trail: P2[] = [], col = "#d5392c") => {
  p.poly([[14, 14], [886, 14], [886, 886], [14, 886]], "#8fc4d8", 16); p.poly([[22, 22], [560, 22], [520, 110], [560, 170], [470, 230], [430, 300], [450, 350], [380, 400], [360, 500], [400, 560], [330, 620], [280, 720], [290, 800], [250, 878], [22, 878]], "#e8cf9a", 10); for (let i = 1; i < 6; i++) { p.stroke([[22, 146 * i], [878, 146 * i]], 3, "#6fa4ba"); p.stroke([[146 * i, 22], [146 * i, 878]], 3, "#6fa4ba"); } p.ell(478, 214, 24, 24, "#fbf6ea", 9); p.ell(478, 214, 10, 10, "#d5392c", 0);
  for (const [a, b] of trail) p.ell(a * 900, b * 900, 13, 13, "#fbf6ea", 6); const X = x * 900, Y = y * 900; for (const w of [52, 34]) for (const s of [0, Math.PI]) { const q: P2[] = []; for (let i = 0; i <= 26; i++) { const a = s - t + i * 0.17, r = 24 + i * 4.6; q.push([X + r * Math.cos(a), Y + r * Math.sin(a)]); } p.stroke(q, w, w > 40 ? "#2b2230" : col); } p.ell(X, Y, 24, 24, "#fbf6ea", 8);
};
/** 700 x 560 thought or speech bubble; tail to the lower left (side -1) or right (1); fn draws inside around (350, 230) */
export const bubble = (p: Pen, side: number, fn: (p: Pen) => void) => { p.poly([[350 + side * 60, 400], [350 + side * 190, 540], [350 + side * 170, 390]], "#fbf6ea", 12); p.ell(350, 225, 325, 205, "#fbf6ea", 13); p.poly([[350 + side * 70, 392], [350 + side * 183, 520], [350 + side * 160, 380]], "#fbf6ea", 0); fn(p); };
/** 400 x 400 wind swirl with a curl, blows to the left */
export const gust = (p: Pen) => { for (const w of [40, 24]) { p.stroke([[380, 150], [150, 150], [90, 120], [96, 74], [140, 66], [160, 96]], w, w > 30 ? "#2b2230" : "#e6f2f8"); p.stroke([[380, 230], [70, 230]], w, w > 30 ? "#2b2230" : "#e6f2f8"); p.stroke([[380, 310], [190, 310], [140, 336], [150, 372], [190, 370]], w, w > 30 ? "#2b2230" : "#e6f2f8"); } };
export const softGlow = glowTex;
