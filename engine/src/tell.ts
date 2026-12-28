// The shortest way to write a film: every shot is a timed list. Key: "id at mood light [flash|fadeN|quiet]"; plan.json is made from it by scripts/plan_from_shots.py.
import * as THREE from "three";
import { lin, mixN } from "./kit";
import type { Expr, FrontOpts, Outfit, Pen } from "./look/toon";
import { hold } from "./people";
import { BEG, CROSS, H, HANG, HIPS, HOLD, OOPS, RUN, SHRUG, Scene, UP, WALK, scene } from "./scene";
import { Light } from "./stages";
import { T as put } from "./props2";
export type Pic = { w: number; h: number; fn: (p: Pen) => void };
/** a picture card with its canvas size */
export const pic = (w: number, h: number, fn: (p: Pen) => void): Pic => ({ w, h, fn });
/** picture that changes: key(f) picks the drawing */
export type Live = { w: number; h: number; key: (f: number) => number; at: (k: number) => (p: Pen) => void };
export const live = (w: number, h: number, key: (f: number) => number, at: (k: number) => (p: Pen) => void): Live => ({ w, h, key, at });
/** something held in hand i (0 = left on screen), k = size, dy = up/down in picture units */
export const held = (i: 0 | 1, c: Pic, k = 0.25, dy = 0, rot = 0): FrontOpts => ({ front: hold(i, (p, [x, y], u) => put(p, x, y, u * k, (q) => put(q, -c.w / 2, -c.h / 2 + dy, 1, c.fn), rot)) });
const EX = "neutral stern grin laugh whistle nervous shock relief relief_open dazed pained smile smile_closed lick".split(" ");
const PO: Record<string, FrontOpts["arms"]> = { hang: HANG, hips: HIPS, up: UP, beg: BEG, cross: CROSS, hold: HOLD, shrug: SHRUG, oops: OOPS, point: H(-44, 76, 76, 8), pointL: H(-76, 8, 44, 76), carry: H(-34, 30, 34, 30), chin: H(-14, 44, 12, 22), salute: H(-52, 78, 40, -34), raise: H(-52, 78, 62, -34), raiseL: H(-62, -34, 52, 78), read: H(-26, 34, 26, 34), belly: H(-16, 62, 16, 62), low: H(-30, 74, 30, 74), ears: H(-44, -22, 44, -22), eyes: H(-20, -20, 20, -20), push: H(40, 26, 72, 26), pushL: H(-72, 26, -40, 26), phone: H(-46, 78, 40, -14), nose: H(-46, 78, 8, -4) };
/** person key: [when, x, z, "words", more?] words = expression, pose, L R F (turn), sit, run, y0.3, and movements nod shiver hop sway wave work clap talk pant */
export type PK = [string, number, number, string?, FrontOpts?];
/** card / object key: [when, x, y, z, size?, turn?, frames?] */
export type CK = [string, number, number, number, number?, number?, number?];
type Part = { a: number; lt: Light; cam: (f: number) => void; shown: THREE.Object3D[]; run: ((f: number) => void)[]; z?: number; zm?: number };
export class Tell {
  parts: Part[] = []; p: Part; private n = 0;
  constructor(public s: Scene, lt: Light) { this.p = { a: s.t.a, lt, cam: () => undefined, shown: [], run: [] }; this.parts.push(this.p); }
  /** frame of "" (start of this part), "4:word", "4:word+6", "+20" (after start) */
  q(w: string) { if (!w) return this.p.a - 400; const m = /^(.*?)([+-]\d+)?$/.exec(w)!, o = m[2] ? +m[2] : 0; return (m[1] ? this.s.q(m[1]) : this.p.a) + o; }
  /** hard cut at a word; list goes to plan.json by itself */
  cut(w: string, lt?: Light) { this.p = { a: this.s.cut(w), lt: lt ?? this.p.lt, cam: () => undefined, shown: [], run: [] }; this.parts.push(this.p); return this; }
  cam(y: number, z: number, ty: number, o: Parameters<Scene["cam"]>[3] & { to?: [string, number, number, number, number?] } = {}) { this.p.z = o.to ? Math.min(z, o.to[2]) : z; this.p.zm = o.to ? Math.max(z, o.to[2]) : z; const a = this.p.a, { to, ...r } = o, t0 = to ? this.q(to[0]) : 0; this.p.cam = (f) => { const k = to ? lin(f, t0, t0 + (to[4] ?? 24)) : 0, e = k * k * (3 - 2 * k); this.s.cam(to ? mixN(y, to[1], e) : y, to ? mixN(z, to[2], e) : z, to ? mixN(ty, to[3], e) : ty, { from: a, blur: 1, ...r }); }; return this; }
  set(...g: ({ root: THREE.Object3D } | THREE.Object3D)[]) { for (const x of g) { const o = (x as { root?: THREE.Object3D }).root ?? (x as THREE.Object3D); if (!this.seen.has(o)) { this.seen.add(o); this.s.g(o); } this.p.shown.push(o); } return this; }
  private seen = new Set<THREE.Object3D>();
  run(fn: (f: number) => void) { this.p.run.push(fn); return this; }
  who(o: Outfit, keys: PK[], size = 1, live?: (f: number) => FrontOpts) {
    const w = this.s.w(o, size), id = this.n++, K = keys.map(([t, x, z, d = "", more], i) => { const g: { at: number; x: number; z: number; go: number; r: number; o: FrontOpts; y: number; m: Set<string> } = { at: t ? this.q(t) - 3 : this.p.a - 400, x, z, go: 0, r: 0, o: { facing: 0, look: 0 }, y: 0, m: new Set() }; for (const k of d.split(" ").filter(Boolean)) { if (EX.includes(k)) g.o.expr = k as Expr; else if (PO[k]) g.o.arms = PO[k]; else if (k === "L" || k === "R" || k === "F") { const v = (k === "L" ? -1 : k === "R" ? 1 : 0) as 1; g.o.facing = v; g.o.look = v; } else if (k === "lookL" || k === "lookR") g.o.look = k === "lookL" ? -0.9 : 0.9; else if (k === "sit") g.o.mode = "sit"; else if (/^rot-?\d+$/.test(k)) g.r = (+k.slice(3) * Math.PI) / 180; else if (/^y-?[\d.]+$/.test(k)) g.y = +k.slice(1); else g.m.add(k); } if (more) g.o = { ...g.o, ...more }; if (i) { const [, a, b, pd = ""] = keys[i - 1], D = Math.hypot(x - a, z - b); g.go = /rot/.test(d + pd) ? (D < 0.03 && !/rot/.test(d) ? 1 : 12) : D < 0.03 ? 0 : Math.max(7, D / (g.m.has("run") ? 0.1 : 0.045)); } return g; });
    const P = this.p; let fit = false; /* people stay whole inside the picture */
    this.p.run.push((f) => {
      if (!fit) { fit = true; if (P.z) for (const g of K) { const L = Math.max(0.1, 0.165 * (P.z - 0.4 - g.z) - 0.36 * size), v = Math.abs(g.x); if (!g.r && v > L && v < L + 0.62) g.x = Math.sign(g.x) * L; else if (!g.r && v > L && P.zm) g.x = Math.sign(g.x) * Math.max(v, 0.207 * (P.zm - g.z) + 0.7 * size); /* waiting: fully outside */ } }
      if (f < K[0].at) return; let i = 0; while (i + 1 < K.length && f >= K[i + 1].at) i++; const c = K[i], b = K[Math.max(0, i - 1)], k = c.go ? lin(f, c.at, c.at + c.go) : 1, x = mixN(b.x, c.x, k), z = mixN(b.z, c.z, k), y0 = mixN(b.y, c.y, k), m = c.m, S = Math.sin; let o: FrontOpts = { headTilt: 1.6 * S(f * 0.06 + id * 2.1), ...c.o }; let y = y0;
      if (k < 1 && k > 0 && !c.r && !b.r) { const dir = (c.r || b.r ? 0 : Math.abs(c.x - b.x) < 0.2 ? 0 : c.x > b.x ? 1 : -1) as 1, st = m.has("run") ? RUN(f + id * 5, dir) : WALK(f + id * 9, dir, 0.036); o = { ...o, ...st, ...(c.o.arms && !m.has("run") ? { arms: c.o.arms } : {}) }; if (c.o.front) o.front = c.o.front; }
      else {
        if (m.has("nod")) o.headTilt = 7 * S(f * 0.35 + id); if (m.has("shiver")) o.tilt = 1.8 * S(f * 1.9 + id); if (m.has("sway")) o.tilt = 5 * S(f * 0.13 + id); if (m.has("hop")) y += 0.16 * Math.abs(S(f * 0.3 + id * 1.3)); if (m.has("pant")) o.tilt = 2.5 * S(f * 0.5 + id);
        if (m.has("wave")) o.arms = H(-46, 78, 60 + 14 * S(f * 0.5 + id), -36); if (m.has("work")) o.arms = H(-28, 40 + 12 * S(f * 0.45 + id), 28, 40 - 12 * S(f * 0.45 + id)); if (m.has("clap")) { const q = 9 + 14 * Math.abs(S(f * 0.45 + id)); o.arms = H(-q, 30, q, 30); } if (m.has("cheer")) { o.arms = H(-66, -30 + 14 * S(f * 0.45 + id), 66, -30 - 14 * S(f * 0.45 + id)); y += 0.07 * Math.abs(S(f * 0.32 + id)); } if (m.has("shake")) o.look = 0.9 * S(f * 0.45);
        if (m.has("march")) o = { ...o, mode: "stroll", phase: (f * 0.036 + id * 0.27) % 1 }; if (m.has("talk") && f < c.at + 60 && Math.floor(f / 4) % 2) o.expr = o.expr === "laugh" ? "grin" : o.expr === "shock" ? "nervous" : o.expr === "grin" ? "laugh" : o.expr === "stern" ? "pained" : "relief_open";
      }
      this.s.p(w, x, z, { ...o, ...(live ? live(f) : {}) }, y); const rr = mixN(b.r, c.r, k); if (rr) { w.a.mesh.rotation.z = rr; const hh = 1.1 * size; w.a.mesh.position.x = x + hh * Math.sin(rr); w.a.mesh.position.y = y + hh * (1 - Math.cos(rr)) - (Math.abs(rr) > 0.9 ? hh : 0) + (c.r && b.r === 0 && k < 1 ? 0.5 * Math.sin(k * 3.14) : 0); } });
    return w;
  }
  private track(keys: CK[]) { const K = keys.map(([t, x, y, z, s = 1, r = 0, n = 8], i) => ({ at: t ? this.q(t) - 3 : this.p.a - 400, x, y, z, s, r, n, pop: i === 0 && !!t })); return (f: number) => { if (f < K[0].at) return null; let i = 0; while (i + 1 < K.length && f >= K[i + 1].at) i++; const c = K[i], b = K[Math.max(0, i - 1)]; if (i === 0) { const k = c.pop ? this.s.in(c.at, Math.min(c.n, 10), 1) : 1; return { x: c.x, y: c.y, z: c.z, s: c.s * k, r: c.r }; } const q = lin(f, c.at, c.at + c.n), k = c.n > 14 ? q : q * q * (3 - 2 * q); return { x: mixN(b.x, c.x, k), y: mixN(b.y, c.y, k), z: mixN(b.z, c.z, k), s: mixN(b.s, c.s, k), r: mixN(b.r, c.r, k) }; }; }
  /** flat picture; bob = gentle floating; soft = glow */
  card(c: Pic | Live, size: number, keys: CK[], o: { bob?: number; soft?: boolean; add?: boolean; rock?: number } = {}) { const q = this.s.c(c.w, c.h, size, o.soft || o.add, o.add), id = this.n++, tr = this.track(keys); this.p.run.push((f) => { const v = tr(f); if (!v || v.s < 0.01) return; const k = "key" in c ? c.key(f) : 0; this.s.d(q, k, "key" in c ? c.at(k) : c.fn, v.x, v.y + (o.bob ?? 0) * Math.sin(f * 0.14 + id), v.z, v.s, v.r + (o.rock ?? 0) * Math.sin(f * 0.2 + id)); }); return q; }
  /** solid object on a track; turn = lean to the side, ry fixed turn */
  obj(g: { root: THREE.Object3D } | THREE.Object3D, keys: CK[], o: { ry?: number; bob?: number; shake?: number } = {}) { const r = (g as { root?: THREE.Object3D }).root ?? (g as THREE.Object3D), tr = this.track(keys), id = this.n++; if (!this.seen.has(r)) { this.seen.add(r); this.s.g(r); } this.p.run.push((f) => { const v = tr(f); if (!v || v.s < 0.01) return; r.visible = true; r.position.set(v.x + (o.shake ?? 0) * Math.sin(f * 1.7), v.y + (o.bob ?? 0) * Math.sin(f * 0.12 + id), v.z); r.scale.setScalar(v.s); r.rotation.set(0, o.ry ?? 0, v.r); }); return this; }
  /** many cards from a list of places, popping in one after another from word a to word b */
  many(c: Pic | Live | ((i: number) => Pic | Live), size: number, at: [number, number, number][], a = "", b = "", o: Parameters<Tell["card"]>[3] = {}) { const A = a ? this.q(a) : 0, B = b ? this.q(b) : A; at.forEach(([x, y, z], i) => this.card(typeof c === "function" ? c(i) : c, size, [[a ? `+${Math.round(A + ((B - A) * i) / Math.max(1, at.length) - this.p.a)}`.replace("+-", "-") : "", x, y, z]], o)); return this; }
  play(f: number) { let i = 0; while (i + 1 < this.parts.length && f >= this.parts[i + 1].a) i++; const p = this.parts[i]; this.s.light(p.lt); p.shown.forEach((o) => { o.visible = true; }); p.cam(f); p.run.forEach((r) => r(f)); }
}
export const tell = (o: Record<string, (t: Tell) => void>) => Object.assign({}, ...Object.entries(o).map(([k, fn]) => { const [id, , , lt] = k.split(" "); return scene(id, lt as Light, (s) => { const t = new Tell(s, lt as Light); fn(t); return (f) => t.play(f); }, 22); })) as Record<string, () => Scene>;
