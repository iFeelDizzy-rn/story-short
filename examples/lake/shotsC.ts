// Shots 11-16: the drain, the backwards canal, everybody safe, the barges, the deep, the lost evidence. Film frames.
import * as THREE from "three";
import { Actor } from "./stagecraft";
import { BOSS, CREW, ELECTRICIAN, FISHERMAN, INVESTIGATOR, MINERS, clipboard, drillBit, paper, rowBoat } from "./cast";
import { Card, LEVEL, LakeSet, Lens, Shot, TAU, V, add, back, blinkAt, box, clamp01, contact, cyl, glow, glowTex, hash, kick, lam, lin, makeBarge, makeRig, makeTug, merge, mixN, setMood, sm, trees, waterMat } from "./kit";
import { NOINK } from "./look/ink";
import { grassHD } from "./look/paint";
import { TONE, untone } from "./look/shade";
import { ArmSpec, Expr, FrontOpts, P2, Pen, fxPuff } from "./look/toon";
import { Whirlpool, camera as whirlCam, shoreR } from "./whirlpool";
import { FALL_FRAG, SPLASH, arm, drawFish, fishing } from "./places";

export class Shot11 extends Shot {
  slab = new THREE.Group(); A = -1.7; lake: Whirlpool; scar: THREE.Mesh; splash = [0, 1, 2].map(() => new Card(this.root, 800, 800, 17));
  constructor() {
    super("day", V(58, 72, 18), V(0, 0, 0), 70); this.root.remove(this.sun, this.sun.target);
    const rs = shoreR(this.A), cx = Math.cos(this.A) * (rs + 9), cz = Math.sin(this.A) * (rs + 9); this.lake = new Whirlpool((x, z) => Math.hypot(x - cx, z - cz) < 14); this.lake.tugShift = -4.75; this.root.add(this.lake.root);
    const s = this.slab, gt = grassHD(); add(s, box(17, 3.2, 13, 0, -3.2, 0), lam({ color: "#8a6248" })); add(s, box(17.1, 0.5, 13.1, 0, -0.45, 0), lam({ map: gt, color: "#cfd0b0" }));
    trees(s, [[-6, 0, -3, 2.2], [-2, 0, 2, 1.9], [2.5, 0, -2.5, 2.4], [6, 0, 2.5, 2], [5.8, 0, -4, 1.8], [-6, 0, 3.6, 1.7], [0, 0, -4.8, 1.8]]); this.root.add(s);
    const sh = new THREE.Shape(); for (let i = 0; i < 28; i++) { const a = (i / 28) * TAU, r = 1 + 0.09 * Math.sin(i * 2.7), x = Math.sign(Math.cos(a)) * Math.abs(Math.cos(a)) ** 0.5 * 8.9 * r, y = Math.sign(Math.sin(a)) * Math.abs(Math.sin(a)) ** 0.5 * 7.2 * r; if (i) sh.lineTo(x, y); else sh.moveTo(x, y); }
    this.scar = add(this.root, new THREE.ShapeGeometry(sh).rotateX(-Math.PI / 2), lam({ color: "#6b4a38", side: THREE.DoubleSide }), false); this.scar.position.set(cx, 1.96, cz); this.scar.rotation.y = -this.A + Math.PI / 2;
  }
  update(f: number, cam: THREE.PerspectiveCamera): Lens {
    this.lake.update(f + 56, cam); const HIT = 1286, s = kick(f, HIT, 0.5);
    if (f < 1191) { const c = whirlCam(f + 56), k = 1 - 0.0022 * (f - 1125); this.look(cam, c.look.clone().add(c.pos.clone().sub(c.look).multiplyScalar(k)), c.look, c.fov, c.roll); }
    else { const a = 0.32 + (f - 1191) * 0.0011, d = 1 - 0.0011 * (f - 1191); this.look(cam, V(Math.sin(a) * 50 * d + s, 31 * d + s, Math.cos(a) * 50 * d), V(1.5 + s, -4.5 + s, -4), 50, 0.06); }
    // 65 acres let go of the shore
    const c = Math.cos(this.A), z = Math.sin(this.A), rs = shoreR(this.A), crack = sm(f, 1262, 1272), t = clamp01((f - 1264) / (HIT - 1264)), slide = t * t, after = lin(f, HIT, 1330), r = rs + 9 - 14 * slide - 5 * after;
    this.slab.position.set(c * r, 2.0 - 0.4 * crack - 2.4 * slide - 3 * after, z * r); this.slab.rotation.set(0, 0, 0); this.slab.rotateY(-this.A + Math.PI / 2 + Math.PI); this.slab.rotateX(0.24 * slide + 0.12 * after); this.slab.rotateZ(0.05 * Math.sin(f * 1.3) * crack * (1 - after)); this.scar.visible = f > 1262;
    this.splash.forEach((q, i) => { const u = (f - HIT - i * 2) / 18; if (u < 0 || u > 1) return q.hide(); q.draw(`${f}`, (p) => SPLASH(p, u, "#eef8fb", i * 5)); q.put(c * (rs - 11) + (i - 1) * 6, 4.5, z * (rs - 11) + 1.5 + i, cam); });
    return { focus: 70, blur: 0 };
  }
}

export class Shot12 extends Shot {
  water = waterMat("day"); pit = waterMat("day"); U: Record<string, THREE.IUniform>; leaves: THREE.Mesh[] = []; mist = Array.from({ length: 12 }, () => new Card(this.root, 300, 300, 9)); fish = new Actor(FISHERMAN, null, 1.4); drops = Array.from({ length: 14 }, () => new Card(this.root, 64, 64, 0.5)); H = 46;
  constructor() {
    super("day", V(-0.45, 0.62, -0.65), V(0, -8, 12), 62); const gt = grassHD(); gt.wrapS = gt.wrapT = THREE.RepeatWrapping; const R = this.root, len = 330;
    this.water.u.wAxis.value = 1; add(R, new THREE.PlaneGeometry(10, len, 1, 1).rotateX(-Math.PI / 2).translate(0, 0, len / 2 + 0.6), this.water.m, false);
    for (const s of [-1, 1]) {
      const g = new THREE.PlaneGeometry(220, len).rotateX(-Math.PI / 2).translate(s * 116.2, 1.5, len / 2), uv = g.attributes.uv as THREE.BufferAttribute, p = g.attributes.position; for (let i = 0; i < uv.count; i++) uv.setXY(i, p.getX(i) / 7, p.getZ(i) / 7); add(R, g, lam({ map: gt, color: "#bcc49c" }), false);
      add(R, box(1.6, 3, len, s * 5.6, -1.9, len / 2), lam({ color: "#ab9076" })); add(R, box(0.5, 0.5, len, s * 6.2, 1.02, len / 2), lam({ color: "#7d6656" }));
      ["#7d6656", "#8a6248", "#74503c", "#94705a", "#6b4a3a", "#85644e", "#5d4238"].forEach((c, i) => { const y0 = 1.45 - i * 7.2; add(R, box(150, 7.2, 4, s * (75 + 4.75), y0 - 7.2, 2 + 0.35 * (i % 2)), lam({ color: c })); });
    }
    ["#74503c", "#94705a", "#6b4a3a", "#85644e", "#5d4238"].forEach((c, i) => add(R, box(11, 9.4, 3, 0, -1.6 - (i + 1) * 9.4, 2.4), lam({ color: c })));
    const T: [number, number, number, number][] = []; for (let i = 0; i < 110; i++) { const s = i % 2 ? 1 : -1; T.push([s * (11 + 40 * hash(i, 1) ** 1.7), 1.5, 5 + 190 * hash(i, 2) ** 1.3, 1.9 + 1.5 * hash(i, 3)]); } trees(R, T);
    add(R, new THREE.PlaneGeometry(420, 300).rotateX(-Math.PI / 2).translate(0, -this.H, -146), this.pit.m, false); this.pit.u.wAxis.value = 1; this.pit.u.wCrest.value = 0.06;
    // the falling sheet: over the lip, then straight down
    const g = new THREE.PlaneGeometry(9.8, 1, 24, 80), a = g.attributes.position as THREE.BufferAttribute, uv = g.attributes.uv as THREE.BufferAttribute, L = this.H + 4; for (let j = 0; j <= 80; j++) for (let i = 0; i <= 24; i++) { const v = (j / 80) * L, x = (i / 24 - 0.5) * 9.6, q = Math.min(1, v / 4), k = j * 25 + i; a.setXYZ(k, x * (1 + 0.004 * v), v < 4 ? 0.05 - 1.3 * q * q : -1.25 - (v - 4) * ((this.H - 1.25) / (L - 4)), 1.2 - 3.0 * q - 1.4 * Math.sqrt(Math.max(0, v - 4) / L)); uv.setXY(k, x, v); }
    const c = (h: string) => ({ value: untone(h) }); this.U = { t: { value: 0 }, front: { value: 0 }, len: { value: L }, a: c("#2a9cc4"), b: c("#58c3dc"), d: c("#1f7fb0"), w: c("#f2fafc") };
    const m = new THREE.Mesh(g, new THREE.ShaderMaterial({ uniforms: this.U, side: THREE.DoubleSide, fragmentShader: FALL_FRAG, vertexShader: "varying vec2 vU; void main(){ vU = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }" })); m.layers.set(NOINK); R.add(m);
    const cols = ["#e2582f", "#f0b92e", "#d23b36", "#f28a2c"]; for (let i = 0; i < 26; i++) { const s = new THREE.Shape(); s.moveTo(-0.5, 0); s.quadraticCurveTo(-0.1, 0.42, 0.55, 0); s.quadraticCurveTo(-0.1, -0.42, -0.5, 0); const l = add(R, new THREE.ExtrudeGeometry(s, { depth: 0.05, bevelEnabled: false }).rotateX(-Math.PI / 2), lam({ color: cols[i % 4] })); this.leaves.push(l); }
    R.add(this.fish.mesh); this.mist.forEach((q, i) => q.draw("m", (p) => { for (let k = 0; k < 5; k++) p.ell(150 + 62 * Math.cos(k * 1.3 + i), 165 + 40 * Math.sin(k * 1.3 + i), 62, 58, "#f2fafc", 0); })); this.drops.forEach((d) => d.draw("d", (p) => p.ell(32, 32, 24, 24, "#eaf7fb", 6)));
  }
  update(f: number, cam: THREE.PerspectiveCamera): Lens {
    // current: out to sea, stops on "canal", then runs backwards into the lake
    let s = 0; for (let k = 1296; k < f; k++) s += k < 1322 ? 0.05 : k < 1338 ? 0.05 * (1 - (k - 1322) / 16) : k < 1350 ? 0 : -0.62 * sm(k, 1350, 1386);
    const t = f / 30, fast = sm(f, 1355, 1388), late = f >= 1408; this.water.u.wTime.value = t * (1 + fast); this.water.u.wScroll.value = s; this.water.u.wCrest.value = 0.1 * fast; this.pit.u.wTime.value = t * 2; this.pit.u.wScroll.value = -t * 3; this.U.t.value = t;
    const front = f < 1398 ? 0 : Math.max(0, 0.5 + 0.052 * (f - 1410) ** 2 * (f > 1410 ? 1 : 0)); this.U.front.value = Math.min(60, front + 2.4); const wall = front > 45;
    this.leaves.forEach((l, i) => { const L = 26, z = (((3 + i * 1.03 + s * (0.92 + 0.16 * hash(i, 7))) % L) + L) % L + (late ? 0 : 5.5); l.position.set((hash(i, 5) - 0.5) * 7.4 + 0.1 * Math.sin(t * 2 + i), 0.05 + 0.03 * Math.sin(t * 5 + i), z); l.rotation.y = i * 2.1 + s * 0.35 * (i % 2 ? 1 : -1); });
    if (!late) { const k = sm(f, 1302, 1400); this.look(cam, V(1.2, 2.5 - 0.35 * k, 2.6 - 0.8 * k), V(-0.3, 0.55, 16), 46, 0.02 + 0.05 * fast + 0.004 * fast * Math.sin(f * 1.9)); }
    else { const k = sm(f, 1428, 1482); this.look(cam, V(mixN(10, 27, k), mixN(7.5, -9, k) - 0.02 * (f - 1408), mixN(-17, -67, k)), V(mixN(0.5, 0, k), mixN(-1.4, -20.5, k), 1), mixN(44, 50, k), 0.05 * (1 - k)); }
    this.fish.mesh.position.set(late ? 8.4 : 7.9, 1.5, late ? 2.2 : 14); const fl = !late && f < 1350; this.fish.pose(`${f}`, { mode: "stand", seed: 8, expr: f > 1345 ? "shock" : "smile", facing: -1, look: -1, blink: blinkAt(f, 8), arms: fl ? undefined : [arm([-62, 26], [-72, -16]), arm([62, 26], [72, -16])], headTilt: fl ? 0 : -4 }, cam, this.sunDir);
    this.mist.forEach((q, i) => { if (!wall) return q.hide(); const u = ((f + i * 5) % 26) / 26, x = (i / 11 - 0.5) * 17; q.put(x * (1 + 0.5 * u), -this.H + 1.5 + 4.5 * u, -4.5 - 3 * hash(i), cam, (0.55 + 0.6 * hash(i, 3)) * Math.sin(Math.PI * Math.min(1, u + 0.15)) * back((f - 1438) / 8), i); });
    this.drops.forEach((d, i) => { const u = ((f * 1.4 + i * 9) % 40) / 40; if (!late || front < 3) return d.hide(); d.put((i / 13 - 0.5) * 11.5, 0.8 + 1.5 * u - Math.min(front, 34) * u * u, -2.2 - 2.4 * u, cam, 0.6 + hash(i)); });
    return { focus: 14, blur: late ? 0 : 5 };
  }
}

export class Shot13 extends Shot {
  men: { a: Actor; x: number; y: number; z: number; o: FrontOpts; puff: Card; blob: THREE.Mesh }[] = [];
  constructor() {
    super("day", V(-0.5, 0.7, 0.62), V(0, 2, -4), 26); const gt = grassHD(); gt.wrapS = gt.wrapT = THREE.RepeatWrapping;
    const g = new THREE.PlaneGeometry(240, 150, 60, 60).rotateX(-Math.PI / 2).translate(0, 0, -55), p = g.attributes.position as THREE.BufferAttribute, uv = g.attributes.uv as THREE.BufferAttribute; for (let i = 0; i < p.count; i++) { p.setY(i, this.H(p.getZ(i))); uv.setXY(i, p.getX(i) / 8, p.getZ(i) / 8); } g.computeVertexNormals(); add(this.root, g, lam({ map: gt, color: "#bcc49c" }), false);
    trees(this.root, Array.from({ length: 70 }, (_, i) => { const z = -26 - 30 * hash(i, 2); return [(hash(i, 1) - 0.5) * 70, this.H(z), z, 1.8 + 1.4 * hash(i, 3)] as [number, number, number, number]; }));
    const boat = (q: Pen, m: { u: number; chin: number }) => { const old = q.rot; q.rot = [-0.2, 330, m.chin - 4 * m.u]; rowBoat(q, 322, m.chin + 4 * m.u, m.u * 1.25); q.rot = old; };
    const P: [number, number, ConstructorParameters<typeof Actor>[0], Partial<FrontOpts>][] = [
      [-1.45, 0, CREW[0], {}], [-0.7, 0.15, BOSS, {}], [0.08, 0, ELECTRICIAN, {}], [1.12, 0.1, FISHERMAN, { behind: (q, m) => boat(q, m), arms: [null, arm([60, 26], [52, -10])] }],
      [-1.95, -1.5, MINERS[0], {}], [-1.12, -1.6, CREW[2], {}], [-0.32, -1.5, MINERS[1], {}], [0.52, -1.6, CREW[1], {}], [1.95, -1.7, MINERS[2], {}],
      [-2.2, -3.2, MINERS[3], {}], [-1.45, -3.1, MINERS[2], {}], [-0.72, -3.3, MINERS[0], {}], [0.05, -3.1, CREW[0], {}], [0.8, -3.2, MINERS[3], {}], [1.55, -3.3, MINERS[1], {}], [2.3, -3.1, MINERS[0], {}],
    ];
    P.forEach(([x, z, o, extra], i) => { const a = new Actor(o, null, i < 4 ? 2.2 : 1.5), blob = contact(this.root, "#6f8f5a"); blob.position.set(x, this.H(z) + 0.04, z); this.root.add(a.mesh); this.men.push({ a, x, y: this.H(z), z, o: { mode: "stand", seed: 3 + i * 7, facing: x < -0.6 ? 1 : x > 0.6 ? -1 : 0, ...extra }, puff: new Card(this.root, 300, 300, 0.55), blob }); });
  }
  H = (z: number) => (z > 0 ? 0 : 0.24 * -z * (z < -12 ? 12 / -z : 1));
  update(f: number, cam: THREE.PerspectiveCamera): Lens {
    this.look(cam, V(0.25, 4.6, 10.6 - (f - 1487) * 0.014), V(0.02, 1.75, -0.8), 38); const OUT = 1534;
    this.men.forEach((m, i) => {
      const t0 = OUT + (i % 5), q = f - t0, inh = sm(f, t0 - 16, t0 - 2), out = q >= 0 ? Math.exp(-q / 14) : 0, ex: Expr = f < t0 - 16 ? (i % 3 ? "nervous" : "dazed") : f < t0 ? "nervous" : q < 13 ? "relief_open" : i % 2 ? "smile" : "relief", lid = [0.5, 1, 1, 0.5][f - t0 + 18] ?? [0.5, 1, 1, 0.5][q - 11] ?? (f < t0 - 20 ? blinkAt(f, i + 2) : 0);
      m.a.mesh.position.set(m.x, m.y + 0.05 * inh * (q < 0 ? 1 : out) - 0.04 * (q > 0 ? Math.sin(Math.min(1, q / 10) * Math.PI) : 0), m.z); m.a.pose(`${f}`, { ...m.o, expr: ex, blink: lid, look: f < t0 - 16 ? (i % 2 ? 1 : -1) : 0, headTilt: (q >= 0 ? 5 * Math.min(1, q / 6) : -4 * inh) * (i % 2 ? 1 : -1) }, cam, this.sunDir);
      const u = q / 18; if (u < 0 || u > 1) m.puff.hide(); else { m.puff.draw(`${q}`, (p) => fxPuff(p, u)); m.puff.put(m.x + 0.3 + 0.3 * u, m.y + 1.62 + 0.15 * u, m.z + 0.12, cam); }
    });
    return { focus: 10.7, blur: 8 };
  }
}

// ---------------- golden evening: nine barges ----------------
export const POPS = [1629, 1634, 1638, 1642, 1646, 1650, 1654, 1658, 1663];
export class Shot14 extends Shot {
  lake = new LakeSet("golden", (x, z) => z > 22 && Math.abs(x) < 26); barges = POPS.map((_, i) => makeBarge(i)); fish = new Actor(FISHERMAN, null, 2.4); splash = POPS.map(() => new Card(this.root, 800, 800, 5));
  AT: [number, number, number][] = [[-3.3, 9, 0.2], [4.4, 3.5, -0.25], [-5, 0, 0.15], [1.2, -5.5, -0.12], [7.2, -10, 0.2], [-6.6, -11.5, -0.2], [0.4, -17, 0.15], [8.4, -20, -0.1], [2.7, 13.6, -0.18]];
  constructor() { super("golden", V(-0.8, 0.45, 0.3), V(0, 0, 0), 60); this.root.add(this.lake.root, this.fish.mesh, ...this.barges); }
  update(f: number, cam: THREE.PerspectiveCamera): Lens {
    this.lake.time(f); const late = f >= 1618; let s = 0; for (const p of POPS) s += kick(f, p, 0.035); const W = this.lake.water;
    if (!late) { const k = sm(f, 1545, 1625); this.look(cam, V(mixN(9, 5, k), mixN(13, 9.5, k), mixN(48, 42, k)), V(0, 2.6, 0), 42); }
    else this.look(cam, V(0.2 + s, LEVEL + 8.6 + s, 38.5 - (f - 1618) * 0.024), V(0.2 + s, LEVEL + 1.0 + s, 5), 42);
    const FX = 0.1, FZ = late ? 21.5 : 15; const any = f >= POPS[0], last = f >= POPS[8], b = last ? 0.14 * Math.exp(-(f - POPS[8]) / 12) * Math.sin((f - POPS[8]) * 0.7) : 0;
    this.fish.mesh.position.set(FX, LEVEL - 0.02 + 0.03 * Math.sin(f * 0.14) + b, FZ); this.fish.mesh.scale.setScalar(late ? 1.7 : 1.9); const ex: Expr = !any ? "smile" : f < 1640 ? "shock" : last ? (f < 1674 ? "shock" : "laugh") : "shock";
    this.fish.pose(`${f}`, fishing(f, { expr: ex, look: any ? (f % 9 < 5 ? -1 : 1) * (last ? 0 : 1) : 0, blink: f >= 1672 && f < 1676 ? 1 : any ? 0 : blinkAt(f, 8), tilt: 2 * Math.sin(f * 0.1) + b * 60 }), cam, this.sunDir); W.hull(0, FX, FZ, 0, 0.8);
    this.barges.forEach((g, i) => {
      const [x, z, h] = this.AT[i], q = (f - POPS[i]) / 30, on = q >= -0.1; g.visible = on; const y = q < 0 ? -2.6 + 26 * (q + 0.1) : 1.75 * Math.exp(-q * 3.4) * Math.sin(q * 9.5 + 0.02) + 0.05 * Math.sin(f * 0.13 + i);
      g.position.set(x, LEVEL + y, z); g.rotation.set(0.34 * Math.exp(-q * 2.6) * Math.sin(q * 11 + i), h, 0.4 * Math.exp(-Math.max(q, 0) * 2.8) * Math.cos(q * 9)); W.hull(i + 1, x, z, h, q > 0 ? 3.2 : 0); if (i < 9) W.ring(i, x, z, 2.4 + 5 * Math.max(0, q), q > 0 ? 0.8 * (1 - q / 1.3) : 0);
      const u = q / 0.6; if (u < 0 || u > 1) this.splash[i].hide(); else { this.splash[i].draw(`${f}`, (p) => SPLASH(p, u, "#ffe9c8", i)); this.splash[i].put(x, LEVEL + 1.6, z + 1.6, cam); }
    });
    return { focus: 24, blur: 0 };
  }
}

// ---------------- under water ----------------
export class Shot15 extends Shot {
  U: Record<string, THREE.IUniform>; fish = new Card(this.root, 900, 640, 1.7); bub = Array.from({ length: 46 }, () => new Card(this.root, 128, 128, 0.35)); rays = [0, 1, 2, 3].map(() => new Card(this.root, 128, 128, 1, true, true)); rig = makeRig(); two = [makeBarge(9), makeBarge(10)]; pals = [0, 1, 2, 3, 4].map(() => new Card(this.root, 256, 160, 0.9));
  constructor() {
    super("mine", V(-0.3, 0.9, 0.35), V(0, -34, 0), 50, false); this.sun.castShadow = false; this.fog.color.copy(untone("#1b5f8c")); this.fog.near = 10; this.fog.far = 62; TONE.uLitCol.value.set(0.62, 0.95, 1.12); TONE.uShadeCol.value.set(0.2, 0.36, 0.56);
    this.U = { c0: { value: untone("#4cc6d6") }, c1: { value: untone("#1f86b4") }, c2: { value: untone("#123a6c") }, c3: { value: untone("#0a1838") } };
    const dome = new THREE.Mesh(new THREE.CylinderGeometry(70, 70, 240, 40, 1, true).translate(0, -60, 0), new THREE.ShaderMaterial({ uniforms: this.U, side: THREE.BackSide, fog: false, vertexShader: "varying float y; void main(){ y = position.y; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }", fragmentShader: "varying float y; uniform vec3 c0, c1, c2, c3; void main(){ vec3 c = mix(c1, c0, smoothstep(-6.0, 14.0, y)); c = mix(c2, c, smoothstep(-44.0, -6.0, y)); c = mix(c3, c, smoothstep(-86.0, -40.0, y)); gl_FragColor = vec4(c, 1.0); }" })); dome.layers.set(NOINK); this.root.add(dome);
    const bot = new THREE.Mesh(new THREE.CircleGeometry(70, 40).rotateX(-Math.PI / 2).translate(0, -118, 0), new THREE.MeshBasicMaterial({ color: untone("#0a1838"), fog: false })); bot.layers.set(NOINK); this.root.add(bot);
    const rock = [[], [], []] as THREE.BufferGeometry[][]; for (let i = 0; i < 190; i++) { const a = i * 2.399, y = -15 - i * 0.55, r = 13.5 + 2.5 * hash(i, 1), s = 3 + 2.2 * hash(i, 2); rock[i % 3].push(new THREE.IcosahedronGeometry(s, 1).scale(1.25, 0.62, 1.1).rotateY(i).translate(Math.cos(a) * r, y, Math.sin(a) * r)); }
    ["#b0896a", "#94705a", "#c9a684"].forEach((c, i) => add(this.root, merge(rock[i]), lam({ color: c }), false));
    this.two[0].position.set(-6.4, -27, -4); this.two[0].rotation.set(0.2, 0.5, -0.25); this.two[1].position.set(6.6, -45, -2); this.two[1].rotation.set(-0.2, -0.6, 0.3); this.rig.position.set(-1.5, -86, -5); this.rig.rotation.set(-0.35, 0.5, 0.42); this.root.add(this.rig, ...this.two);
    this.bub.forEach((b) => b.draw("b", (p) => { p.ell(64, 64, 50, 50, "#a9e4f0", 8); p.ell(46, 44, 14, 9, "#ffffff", 0); })); this.rays.forEach((r) => r.draw("r", (p) => { const g = p.g.createLinearGradient(0, 0, 0, 128); g.addColorStop(0, "rgba(190,240,240,0.34)"); g.addColorStop(1, "rgba(190,240,240,0)"); p.g.fillStyle = g; p.g.beginPath(); p.g.moveTo(44, 0); p.g.lineTo(84, 0); p.g.lineTo(122, 128); p.g.lineTo(6, 128); p.g.fill(); }));
    this.pals.forEach((q, i) => q.draw("p", (p) => { p.poly([[170, 80], [245, 30], [245, 130]], "#e2a03a", 7); p.ell(110, 80, 88, 52, ["#f0b92e", "#7fc4b8", "#e8697c"][i % 3], 9); p.dot(62, 68, 11); }));
  }
  update(f: number, cam: THREE.PerspectiveCamera): Lens {
    const d = clamp01((f - 1711) / 44), fall = 76 * d * d * (1.5 - 0.5 * d), tilt = sm(f, 1708, 1722), yuck = f >= 1698 ? 1 : 0, lick = sm(f, 1687, 1692) * (1 - yuck), a = 0.006 * (f - 1711) * tilt;
    this.look(cam, V(0.4 * tilt + 1.6 * Math.sin(a), 0 - fall, 5.2 - (f - 1684) * 0.012 * (1 - tilt)), V(0.4 * tilt, -fall - 11 * tilt, -1.5 * tilt), mixN(40, 62, tilt), 0.12 * tilt * Math.sin((f - 1711) * 0.05));
    const j = kick(f, 1698, 0.06), sh = yuck ? 0.03 * Math.sin(f * 2.4) * Math.exp(-(f - 1698) / 10) : 0; this.fish.draw(`${f}`, (p) => drawFish(p, f, { yuck, lick, lid: f >= 1694 && f < 1698 ? 1 : 0 })); this.fish.put(mixN(1.6, 0.1, sm(f, 1674, 1690)) + sh + j, 0.02 + 0.05 * Math.sin(f * 0.2) + 7 * lin(f, 1712, 1726), 0, cam, 1 + 0.08 * yuck * back((f - 1697) / 5), 0.05 * Math.sin(f * 0.17) - tilt * 0.3);
    this.bub.forEach((b, i) => { if (i < 14) { const u = ((f * 0.8 + i * 13) % 80) / 80; b.put(-2.2 + 4.4 * hash(i, 1) + 0.12 * Math.sin(u * 12 + i), -2.6 + 5.4 * u - (f > 1711 ? fall * 0 : 0), -1.5 + 2.2 * hash(i, 2), cam, 0.25 + 0.7 * hash(i, 3)); } else { const y = -4 - (i - 14) * 2.6; b.put(-4 + 8 * hash(i, 1), y + (f - 1700) * 0.05, -4 + 7 * hash(i, 2), cam, 0.7 + 1.5 * hash(i, 3)); } });
    this.rays.forEach((r, i) => { const m = r.mesh; m.position.set(-3.6 + i * 2.6, 1.2, -4); m.quaternion.copy(cam.quaternion); m.rotateZ(-0.28); m.scale.set(4 + i, 11, 1); r.mat.opacity = (0.5 + 0.3 * Math.sin(f * 0.07 + i * 2)) * (1 - tilt); });
    this.pals.forEach((q, i) => q.put(5 * Math.cos(i * 2.2 + f * 0.012) , -9 - i * 11, -2 + 4 * Math.sin(i * 2.2 + f * 0.012), cam, 1.3));
    return { focus: 5, blur: 12 * (1 - tilt) };
  }
}

export class Shot16 extends Shot {
  lake = new LakeSet("golden", (x, z) => z > 30 && Math.abs(x) < 16); inv = new Actor(INVESTIGATOR, null, 2.8); boss = new Actor(BOSS, null, 2.8); board = new Card(this.root, 400, 400, 0.62); Z = shoreR(Math.PI / 2) + 3.3; whirl = new Whirlpool((x, z) => Math.hypot(x, z) < 75); near = new THREE.Group(); pages = Array.from({ length: 7 }, () => new Card(this.root, 256, 256, 7.2)); clip = new Card(this.root, 400, 400, 11); day = { lit: V(0, 0, 0) }; blobs = [0, 1].map(() => contact(this.near, "#5d5a78"));
  constructor() {
    super("golden", V(-0.55, 0.42, -0.72), V(0, 0, 30), 50); const drop = this.whirl.root.children.filter((o) => (o as THREE.Light).isLight); this.whirl.root.remove(...drop); this.whirl.noBoats = true; setMood("golden");
    this.near.add(this.lake.root, this.inv.mesh, this.boss.mesh, this.board.mesh); this.root.add(this.near, this.whirl.root); this.board.draw("c", (p) => clipboard(p, [200, 250], 4.9)); this.clip.draw("c", (p) => clipboard(p, [200, 250], 4.9)); this.pages.forEach((c) => c.draw("p", (p) => paper(p, 128, 128, 6.3, 0)));
  }
  update(f: number, cam: THREE.PerspectiveCamera): Lens {
    const late = f >= 1827; this.near.visible = !late; this.whirl.root.visible = late; const Z = this.Z;
    if (late) {
      this.whirl.update(f + 56, cam); this.aim(V(0, 0, 0), 60); const k = sm(f, 1838, 1893), a = 0.4 + (f - 1827) * 0.004; this.look(cam, V(Math.sin(a) * mixN(15, 7, k), mixN(41, 15, k), Math.cos(a) * mixN(15, 7, k)), V(0, mixN(-4, -13, k), 0), 46, 0.07);
      // pages circle once and go down the plughole, the last one on "drain"
      [this.clip, ...this.pages].forEach((c, i) => { const u = (f - 1824 - i * 3.4) / (i ? 34 : 30); if (u < 0 || u > 1) return c.hide(); const r = mixN(17, 1.6, u ** 1.25), th = 1.1 + i * 0.85 + 7.5 * u ** 1.6, y = -27 / (1 + (r / 8.5) ** 2) + 0.7; c.mesh.visible = true; c.mesh.position.set(r * Math.cos(th), y, r * Math.sin(th)); c.mesh.rotation.set(-Math.PI / 2, 0, 0); c.mesh.rotateZ(-th * 1.3 + i); c.mesh.rotateX(0.3 * Math.sin(f * 0.3 + i)); c.mesh.scale.setScalar((i ? 0.62 : 0.6) * mixN(1, 0.3, u ** 2)); });
      return { focus: 30, blur: 0 };
    }
    this.lake.time(f); this.pages.forEach((c) => c.hide()); this.clip.hide(); const hide = sm(f, 1792, 1799), slip = f >= 1816, q = clamp01((f - 1816) / 11), lidB = [0.5, 1, 1, 0.5][f - 1791] ?? blinkAt(f, 3), lidI = [0.5, 1, 1, 0.5][f - 1812] ?? (f < 1810 ? blinkAt(f, 5) : 0);
    this.look(cam, V(0.02, 1.9 + 1.75, Z + 5.3 - (f - 1751) * 0.008), V(0.02, 1.9 + 1.28, Z), 36, kick(f, 1816, 0.01)); this.inv.mesh.position.set(-0.56, 1.9, Z); this.boss.mesh.position.set(0.5, 1.9, Z + 0.1); this.blobs[0].position.set(-0.56, 1.93, Z); this.blobs[1].position.set(0.5, 1.93, Z + 0.1);
    this.inv.pose(`${f}`, { mode: "stand", seed: 41, facing: slip ? 0 : 1, look: slip ? 0 : 1, expr: slip ? "shock" : "stern", blink: lidI, headTilt: slip ? 0 : 3 * Math.sin(f * 0.12), tilt: slip ? -3 : 2, arms: slip ? [arm([-60, 26], [-72, -4]), arm([58, 30], [44, 2], true)] : [arm([-56, 46], [-22, 50], true), arm([58, 46], [30, 42 + 5 * Math.sin(f * 0.9)], true)], front: (p, m) => { if (!slip) { clipboard(p, [300 - 2 * m.u, m.chin + 52 * m.u], m.u, -6); p.dot(m.hands[0][0], m.hands[0][1], 5.5 * m.u); const [x, y] = m.hands[1]; p.band([[x + 6 * m.u, y - 16 * m.u], [x - 7 * m.u, y + 9 * m.u]], "#f2c230", 4 * m.u, 1.4 * m.u, "round"); p.dot(x, y, 5.5 * m.u); } } }, cam, this.sunDir);
    const bx = mixN(46, 60, hide), by = mixN(26, 66, hide), ex: Expr = f < 1778 ? "smile" : f < 1795 ? "nervous" : f < 1816 ? "whistle" : "shock";
    this.boss.pose(`${f}`, { mode: "stand", seed: 3, facing: -1, look: f > 1794 && f < 1816 ? 1 : -1, expr: ex, blink: lidB, headTilt: hide > 0.5 && !slip ? 6 : 0, tilt: kick(f, 1799, 2), arms: [arm([-62, 48], [-42, 80], true), arm([64, mixN(48, 44, hide)], [bx, by], hide < 0.4)], front: (p, m) => { if (hide < 0.4) { drillBit(p, m.hands[1], m.u, 0, 0.95); p.dot(m.hands[1][0], m.hands[1][1], 5.5 * m.u); } }, behind: (p, m) => { if (hide >= 0.4) drillBit(p, [m.tcx + 44 * m.u, m.chin + 72 * m.u], m.u, 62, 1); } }, cam, this.sunDir);
    this.board.mesh.visible = slip; if (slip) this.board.put(-0.55 + 0.5 * q, 1.9 + 1.0 + 0.85 * q - 2.3 * q * q, Z + 0.5 + 0.7 * q, cam, 1, -4 * q);
    return { focus: 5.3, blur: 12 };
  }
}
void cyl; void glow; void glowTex;
