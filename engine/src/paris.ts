// 1920s Paris: the iron tower, a street of cream houses, a cafe terrace, a grand hotel room, an office, a bedroom, a cinema.
import * as THREE from "three";
import { Card, V, add, bar, box, cyl, glow, glowTex, hash, lam, merge } from "./kit";
import { NOINK } from "./look/ink";
import { cobbleHD, facadeHD, grassHD, planksHD, rep } from "./look/paint";
import { TONE, untone } from "./look/shade";
import type { Pen } from "./look/toon";
import { trees } from "./kit";

export const tone = (lit: [number, number, number], shade: [number, number, number], lift: [number, number, number] = [0.04, 0.04, 0.05]) => { TONE.uLitCol.value.set(...lit); TONE.uShadeCol.value.set(...shade); TONE.uShadeLift.value.set(...lift); TONE.uBounce.value.set(0, 0, 0); };

/** iron lattice tower standing on y = 0, H metres high. detail 0 = far away, 1 = close */
export const makeTower = (H: number, col = "#9a6238", detail = 0) => {
  const g = new THREE.Group(), q = H / 100, W = (k: number) => 0.19 * Math.exp(-3.4 * k) * H, main: THREE.BufferGeometry[] = [], thin: THREE.BufferGeometry[] = [], B = (a: THREE.Vector3, b: THREE.Vector3, r: number, t = false) => (t ? thin : main).push(bar(a, b, r * q, 6));
  const split = 0.35, inner = (k: number) => W(k) * (0.4 - 0.25 * (k / split)), n1 = 7 + detail * 5, n2 = 11 + detail * 5;
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    const P = (c: number, k: number) => { const w = W(k), i = inner(k); return V(sx * (c === 0 || c === 3 ? w : i), k * H, sz * (c < 2 ? w : i)); };
    for (let j = 0; j < n1; j++) { const a = (j / n1) * split, b = ((j + 1) / n1) * split; for (let c = 0; c < 4; c++) { const d = (c + 1) % 4; B(P(c, a), P(c, b), 0.62); B(P(c, a), P(d, b), 0.24, true); B(P(d, a), P(c, b), 0.24, true); B(P(c, b), P(d, b), 0.26, true); } }
    main.push(box(W(0) * 0.78, 1.8 * q, W(0) * 0.78, sx * W(0) * 0.7, 0, sz * W(0) * 0.7));
  }
  const S = (c: number, k: number) => V([-1, 1, 1, -1][c] * W(k), k * H, [1, 1, -1, -1][c] * W(k));
  let k0 = split; for (let j = 0; j < n2; j++) { const b = split + (0.93 - split) * ((j + 1) / n2) ** 0.92; for (let c = 0; c < 4; c++) { const d = (c + 1) % 4; B(S(c, k0), S(c, b), 0.5); B(S(c, k0), S(d, b), 0.2, true); B(S(d, k0), S(c, b), 0.2, true); } k0 = b; }
  // arches between the feet
  for (let c = 0; c < 4; c++) { let last: THREE.Vector3 | null = null; for (let j = 0; j <= 12; j++) { const a = Math.PI * (j / 12), r = W(0.02) * 0.62, x = -Math.cos(a) * r, y = (0.03 + 0.105 * Math.sin(a)) * H, z = W(y / H) * 0.98, p = [V(x, y, z), V(z, y, -x), V(-x, y, -z), V(-z, y, x)][c]; if (last) B(last, p, 0.5); last = p; } }
  const m = lam({ color: col }), dk = lam({ color: new THREE.Color(col).multiplyScalar(0.8) }); add(g, merge(main), m); add(g, merge(thin), dk);
  for (const [k, h, e] of [[0.17, 2.2, 1.12], [0.35, 1.7, 1.18], [0.93, 1.6, 2.4]]) { add(g, box(W(k) * 2 * e, h * q, W(k) * 2 * e, 0, k * H, 0), m); add(g, box(W(k) * 2 * e * 1.05, 0.5 * q, W(k) * 2 * e * 1.05, 0, k * H + h * q, 0), dk); }
  add(g, merge([cyl(1.0 * q, 0.8 * q, 2.4 * q, 0, H * 0.946, 0, 10), cyl(0.3 * q, 0.1 * q, 5 * q, 0, H * 0.965, 0, 6)]), m);
  return g;
};

/** cream town houses with slate roofs in a row; x runs along the row */
export const houses = (parent: THREE.Object3D, spots: [number, number, number, number][]) => {
  const walls = ["#efe2c6", "#f3e9d6", "#e8d4b4", "#f0dcc0"], sh = ["#7f97a8", "#5f8a86", "#8d9bb5"];
  spots.forEach(([x, z, w, ry], i) => {
    const h = 11.2 + 2.8 * Math.floor(hash(i, 5) * 2), g = new THREE.Group(), tx = facadeHD(`paris${i % 4}${Math.round(w)}${Math.round(h)}`, w, h, { wall: walls[i % 4], shutter: sh[i % 3], door: true });
    const side = lam({ color: walls[i % 4] }), front = lam({ map: tx }); const b = new THREE.Mesh(box(w, h, 9), [side, side, side, side, front, front]); b.castShadow = b.receiveShadow = true; g.add(b);
    const s = new THREE.Shape(); s.moveTo(-4.9, 0); s.lineTo(4.9, 0); s.lineTo(3.7, 2.7); s.lineTo(0, 3.6); s.lineTo(-3.7, 2.7); s.closePath();
    add(g, new THREE.ExtrudeGeometry(s, { depth: w, bevelEnabled: false }).rotateY(Math.PI / 2).translate(-w / 2, h, 0), lam({ color: "#66758f" }));
    for (let k = 0; k < Math.floor(w / 3); k++) { const X = -w / 2 + 1.7 + k * 3; add(g, box(1.2, 1.5, 0.7, X, h + 0.5, 4.3), lam({ color: "#f3e9d6" })); add(g, box(0.75, 1, 0.1, X, h + 0.75, 4.68), lam({ color: "#5d6fa6" })); }
    for (const X of [-w / 2 + 0.7, w / 2 - 0.7]) add(g, box(0.9, 2.2, 1.4, X, h + 2.6, 0), lam({ color: "#c67a54" }));
    g.position.set(x, 0, z); g.rotation.y = ry; parent.add(g);
  });
};

/** the park in front of the tower: gravel path, lawns, trees and houses. People stand near z = 0 */
export class Paris {
  root = new THREE.Group(); tower: THREE.Group;
  constructor(H = 46, Z = -95, col = "#9a6238") {
    const R = this.root, lawn = lam({ map: rep(grassHD(), 30, 30) });
    add(R, new THREE.PlaneGeometry(500, 500).rotateX(-Math.PI / 2).translate(0, -0.06, -100), lawn, false);
    add(R, new THREE.PlaneGeometry(13, 220).rotateX(-Math.PI / 2).translate(0, 0, -92), lam({ color: "#e9d3a4" }), false);
    add(R, merge([box(0.35, 0.22, 200, -6.6, 0, -85), box(0.35, 0.22, 200, 6.6, 0, -85)]), lam({ color: "#d8cdb8" }));
    this.tower = makeTower(H, col); this.tower.position.set(0, 0, Z); R.add(this.tower);
    const t: [number, number, number, number][] = []; for (let i = 0; i < 9; i++) for (const s of [-1, 1]) t.push([s * (11 + hash(i, s) * 1.5), 0, -14 - i * 9, 2 + 0.5 * hash(i, 7)]); trees(R, t);
    houses(R, [[-34, -60, 14, 0.7], [-31, -78, 13, 0.7], [-28, -98, 12, 0.5], [34, -60, 13, -0.7], [31, -78, 14, -0.7], [28, -98, 12, -0.5], [-46, -46, 14, 0.9], [46, -46, 14, -0.9]]);
  }
}

/** pavement cafe. abroad = green awning, mountains and domes instead of the Paris street */
export class Cafe {
  root = new THREE.Group();
  constructor(abroad = false) {
    const R = this.root, c1 = abroad ? "#3f8f6f" : "#d5452f";
    add(R, new THREE.PlaneGeometry(90, 90).rotateX(-Math.PI / 2), lam({ map: rep(cobbleHD(), 10, 10) }), false);
    if (abroad) {
      for (let i = 0; i < 7; i++) add(R, new THREE.ConeGeometry(26 + 8 * hash(i), 34 + 20 * hash(i, 2), 5).translate(-75 + i * 25, 12, -110 - 14 * hash(i, 3)), lam({ color: i % 2 ? "#7f93bd" : "#94a7cc" }), false);
      for (let i = 0; i < 7; i++) add(R, new THREE.ConeGeometry(9, 14 + 6 * hash(i, 4), 5).translate(-75 + i * 25, 29 + 8 * hash(i, 2), -109 - 14 * hash(i, 3)), lam({ color: "#f6f8ff" }), false);
      houses(R, [[-15, -27, 12, 0.35], [14, -30, 13, -0.3]]); add(R, cyl(3, 3, 11, 6, 0, -72, 20), lam({ color: "#f3e3bd" })); add(R, new THREE.SphereGeometry(3.6, 24, 16).scale(1, 1.15, 1).translate(6, 12, -72), lam({ color: "#5fae98" })); add(R, cyl(0.5, 0.05, 4, 6, 15.8, -72), lam({ color: "#e8b23a" }));
    } else { houses(R, [[-13, -20, 13, 0.4], [-25, -34, 13, 0.4], [15, -22, 13, -0.5], [24, -38, 13, -0.4]]); const t = makeTower(38, "#a8602f"); t.position.set(-0.5, 0, -78); R.add(t); }
    // awning on two posts, with stripes
    for (let i = 0; i < 9; i++) { const x = -2.8 + i * 0.7, m = lam({ color: i % 2 ? "#fbf3e2" : c1 }); const s = add(R, box(0.7, 0.05, 2.6, 0, 0, 0), m); s.position.set(x, 3.0, -0.7); s.rotation.x = 0.22; add(R, box(0.7, 0.32, 0.05, x, 2.43, 0.55), m); }
    add(R, merge([cyl(0.05, 0.05, 2.7, -3, 0, 0.3), cyl(0.05, 0.05, 2.7, 3, 0, 0.3)]), lam({ color: "#4a4550" }));
    add(R, merge([cyl(0.72, 0.72, 0.06, 0, 0.86, 0.55, 40), cyl(0.05, 0.05, 0.86, 0, 0, 0.55), cyl(0.36, 0.1, 0.1, 0, 0, 0.55, 24)]), lam({ color: "#f6efe0" }));
    add(R, merge([cyl(0.16, 0.17, 0.02, 0.42, 0.925, 0.75, 24), cyl(0.06, 0.09, 0.12, 0.42, 0.94, 0.75, 20)]), lam({ color: "#ffffff" })); add(R, cyl(0.075, 0.075, 0.01, 0.42, 1.055, 0.75, 20), lam({ color: "#5b3520" }), false);
  }
}

/** a pleated cloth panel: x from 0 to 1 m, hangs from y = h down to 0; shrink it with scale.x */
export const drape = (h: number, w: number, col: string) => { const n = 60, sh = new THREE.Shape(); sh.moveTo(0, 0.12 + 0.1); for (let i = 0; i <= n; i++) sh.lineTo((i / n) * w, 0.12 + 0.1 * Math.cos((i / n) * w * 11)); for (let i = n; i >= 0; i--) sh.lineTo((i / n) * w, 0.06 + 0.1 * Math.cos((i / n) * w * 11)); sh.closePath(); return new THREE.Mesh(new THREE.ExtrudeGeometry(sh, { depth: h, bevelEnabled: false }).rotateX(-Math.PI / 2), lam({ color: col })); };

/** grand gold hotel room; the red curtain opens on the tower: open(0..1) */
export class Hotel {
  root = new THREE.Group(); L: THREE.Mesh; Rt: THREE.Mesh; glows: Card[] = []; tower: THREE.Group;
  constructor() {
    const R = this.root, wall = lam({ color: "#d99c3c" }), trim = lam({ color: "#fbe6b0" }), wain = lam({ color: "#a8622c" });
    add(R, new THREE.PlaneGeometry(16, 16).rotateX(-Math.PI / 2).translate(0, 0, 2), lam({ map: rep(planksHD(), 3, 3), color: "#d99a62" }), false); add(R, new THREE.CircleGeometry(3.3, 48).rotateX(-Math.PI / 2).translate(0, 0.02, 0.3), lam({ color: "#a8323e" }), false); add(R, new THREE.RingGeometry(2.7, 2.9, 48).rotateX(-Math.PI / 2).translate(0, 0.03, 0.3), lam({ color: "#f2c55a" }), false);
    // back wall with a 3.6 x 4.6 window
    add(R, merge([box(6, 9, 0.4, -4.8, 0, -3), box(6, 9, 0.4, 4.8, 0, -3), box(3.6, 3.9, 0.4, 0, 5.1, -3), box(3.6, 0.5, 0.4, 0, 0, -3)]), wall, false);
    add(R, merge([box(0.4, 9, 16, -5.2, 0, 4), box(0.4, 9, 16, 5.2, 0, 4)]), wall, false);
    add(R, merge([box(3, 1.3, 0.1, -3.4, 0, -2.76), box(3, 1.3, 0.1, 3.4, 0, -2.76)]), wain, false); add(R, merge([box(3, 0.1, 0.16, -3.4, 1.3, -2.74), box(3, 0.1, 0.16, 3.4, 1.3, -2.74), box(0.16, 4.8, 0.2, -1.88, 0.4, -2.78), box(0.16, 4.8, 0.2, 1.88, 0.4, -2.78), box(3.9, 0.2, 0.24, 0, 5.1, -2.78), box(0.07, 4.6, 0.08, 0, 0.5, -3), box(3.6, 0.07, 0.08, 0, 3.4, -3), box(11, 0.35, 0.3, 0, 7.4, -2.7)]), trim, false);
    // framed ovals on the wall and two lamps
    for (const s of [-1, 1]) { add(R, new THREE.TorusGeometry(0.55, 0.07, 10, 40).scale(0.85, 1.15, 1).translate(s * 3.4, 3.1, -2.74), trim, false); add(R, new THREE.CircleGeometry(0.52, 40).scale(0.85, 1.15, 1).translate(s * 3.4, 3.1, -2.77), lam({ color: "#4f7d77" }), false); }
    this.L = drape(5.2, 1.95, "#b3283a"); this.Rt = drape(5.2, 1.95, "#b3283a"); this.L.position.set(-1.95, 0.05, -2.55); this.Rt.position.set(1.95, 0.05, -2.55); R.add(this.L, this.Rt); add(R, bar(V(-2.3, 5.32, -2.42), V(2.3, 5.32, -2.42), 0.06), lam({ color: "#f2c55a" }), false);
    // chandelier
    const gold = lam({ color: "#f2c55a" }); add(R, merge([new THREE.TorusGeometry(1.15, 0.05, 10, 48).rotateX(Math.PI / 2).translate(0, 5.6, 0), new THREE.TorusGeometry(0.6, 0.05, 10, 40).rotateX(Math.PI / 2).translate(0, 6.2, 0), cyl(0.05, 0.05, 3.5, 0, 5.4, 0)]), gold, false);
    for (let i = 0; i < 14; i++) { const o = i > 8, a = (i / (o ? 5 : 9)) * Math.PI * 2, r = o ? 0.6 : 1.15, y = o ? 6.25 : 5.65, x = Math.cos(a) * r, z = Math.sin(a) * r; add(R, cyl(0.05, 0.05, 0.16, x, y, z, 8), lam({ color: "#fff6e0" }), false); add(R, new THREE.SphereGeometry(0.075, 12, 10).translate(x, y + 0.24, z), glow("#fff0b0", 2.6), false); }
    const c = new Card(R, 128, 128, 6.5, true, true); c.draw("g", glowTex("rgba(255,190,90,0.34)")); c.mesh.position.set(0, 5.9, 0.4); this.glows.push(c);
    // outside
    const sky = new THREE.Mesh(new THREE.PlaneGeometry(90, 70), new THREE.MeshBasicMaterial({ color: untone("#8fc3ee"), fog: false })); sky.position.set(0, 20, -70); sky.layers.set(NOINK); R.add(sky); this.tower = makeTower(27, "#a8602f"); this.tower.position.set(0, -2.5, -48); R.add(this.tower); add(R, box(80, 3, 2, 0, -3.6, -50), lam({ color: "#5f9a4a" }), false);
  }
  open(k: number) { this.L.scale.x = this.Rt.scale.x = 1; this.L.scale.x = 1 - 0.76 * k; this.Rt.scale.x = -(1 - 0.76 * k); }
}

/** small dark office: desk with a lamp, tall window at night. The desk front is at z = 0.75, its top at y = 0.92 */
export class Office {
  root = new THREE.Group();
  constructor(wallCol = "#3f6b62") {
    const R = this.root, wood = lam({ color: "#9a5a30" }), dark = lam({ color: "#6e3f24" });
    add(R, new THREE.PlaneGeometry(14, 12).rotateX(-Math.PI / 2), lam({ map: rep(planksHD(), 3, 3), color: "#a87850" }), false); add(R, box(14, 7, 0.3, 0, 0, -2.6), lam({ color: wallCol }), false); add(R, box(14, 1.1, 0.12, 0, 0, -2.42), dark, false); add(R, box(14, 0.09, 0.18, 0, 1.1, -2.42), wood, false);
    add(R, box(1.5, 2.3, 0.06, 1.25, 1.75, -2.44), glow("#3a5c9c"), false); add(R, merge([box(0.1, 2.5, 0.1, 0.48, 1.65, -2.4), box(0.1, 2.5, 0.1, 2.02, 1.65, -2.4), box(1.64, 0.1, 0.1, 1.25, 1.65, -2.4), box(1.64, 0.1, 0.1, 1.25, 4.05, -2.4), box(0.06, 2.3, 0.08, 1.25, 1.75, -2.4), box(1.5, 0.06, 0.08, 1.25, 2.95, -2.4)]), lam({ color: "#e8d9b8" }), false);
    const moon = new THREE.Mesh(new THREE.CircleGeometry(0.2, 32).translate(1.65, 3.4, -2.4), glow("#fff3c8", 1.3)); moon.layers.set(NOINK); R.add(moon);
    add(R, box(1.6, 2.6, 0.5, -1.7, 0.1, -2.3), dark, false); const bk = ["#c2502f", "#2f6f9f", "#d39a2c", "#4e8a4a", "#8f4a3a"]; for (let r = 0; r < 3; r++) for (let i = 0; i < 8; i++) add(R, box(0.14, 0.5 + 0.12 * hash(i, r), 0.12, -2.33 + i * 0.18, 0.3 + r * 0.8, -2.0), lam({ color: bk[Math.floor(hash(i, r + 4) * 5)] }), false);
    add(R, box(2.5, 0.08, 1.05, 0, 0.84, 0.28), wood); add(R, merge([box(0.55, 0.84, 0.95, -0.92, 0, 0.28), box(0.55, 0.84, 0.95, 0.92, 0, 0.28)]), dark); add(R, merge([box(0.45, 0.22, 0.03, 0.92, 0.55, 0.76), box(0.45, 0.22, 0.03, 0.92, 0.25, 0.76), box(0.45, 0.22, 0.03, -0.92, 0.55, 0.76), box(0.45, 0.22, 0.03, -0.92, 0.25, 0.76)]), wood);
    const g = lam({ color: "#e8b23a" }); add(R, merge([cyl(0.13, 0.1, 0.04, 1.0, 0.92, 0.1, 20), cyl(0.02, 0.02, 0.42, 1.0, 0.94, 0.1, 8)]), g); add(R, cyl(0.26, 0.13, 0.2, 1.0, 1.32, 0.1, 24), glow("#ffd27a", 1.5), false);
    const c = new Card(R, 128, 128, 3.2, true, true); c.draw("g", glowTex("rgba(255,170,70,0.4)")); c.mesh.position.set(1.0, 1.35, 0.35);
  }
}

/** blue moonlit bedroom with one bed for two; sleepers sit at y = 0.5, z = -0.7 */
export class Bedroom {
  root = new THREE.Group();
  constructor() {
    const R = this.root, wood = lam({ color: "#8a5638" });
    add(R, new THREE.PlaneGeometry(14, 12).rotateX(-Math.PI / 2), lam({ map: rep(planksHD(), 3, 3), color: "#8f86a8" }), false); add(R, box(14, 7, 0.3, 0, 0, -1.8), lam({ color: "#6f7fb8" }), false); for (let i = 0; i < 18; i++) add(R, box(0.09, 7, 0.02, -4.2 + i * 0.5, 0, -1.63), lam({ color: "#7f90c8" }), false).layers.set(NOINK);
    add(R, new THREE.CylinderGeometry(1.25, 1.25, 0.12, 40, 1, false, 0, Math.PI).rotateX(Math.PI / 2).rotateZ(Math.PI / 2).scale(1, 0.42, 1).translate(0, 1.18, -1.5), wood); add(R, box(2.5, 1.2, 0.12, 0, 0, -1.5), wood);
    add(R, box(2.3, 0.5, 2.5, 0, 0, -0.2), lam({ color: "#f0ead8" })); for (const s of [-1, 1]) add(R, new THREE.SphereGeometry(0.5, 24, 16).scale(1, 0.62, 0.35).translate(s * 0.56, 0.98, -1.25), lam({ color: "#fbf8ee" }));
    add(R, new THREE.CylinderGeometry(0.34, 0.34, 2.42, 32).rotateZ(Math.PI / 2).scale(1, 0.95, 2.6).translate(0, 0.52, 0.35), lam({ color: "#d5604c" })); add(R, box(2.46, 0.09, 0.32, 0, 0.8, -0.28), lam({ color: "#fbf8ee" })); for (let i = 0; i < 5; i++) add(R, new THREE.CylinderGeometry(0.345, 0.345, 0.17, 32).rotateZ(Math.PI / 2).scale(1, 0.95, 2.6).translate(-0.96 + i * 0.48, 0.52, 0.35), lam({ color: "#f2c55a" })).layers.set(NOINK);
    add(R, merge([box(0.5, 0.7, 0.5, 1.6, 0, -1.2)]), wood); add(R, cyl(0.03, 0.03, 0.3, 1.6, 0.7, -1.2), lam({ color: "#e8b23a" })); add(R, cyl(0.24, 0.12, 0.26, 1.6, 0.98, -1.2, 24), glow("#ffc766", 1.7), false); const c = new Card(R, 128, 128, 3.4, true, true); c.draw("g", glowTex("rgba(255,160,70,0.5)")); c.mesh.position.set(1.6, 1.1, -0.95);
    add(R, box(1.3, 1.7, 0.05, -0.1, 2.75, -1.62), glow("#2c4a94"), false); add(R, merge([box(0.09, 1.9, 0.1, -0.78, 2.65, -1.6), box(0.09, 1.9, 0.1, 0.58, 2.65, -1.6), box(1.45, 0.09, 0.1, -0.1, 2.65, -1.6), box(1.45, 0.09, 0.1, -0.1, 4.45, -1.6), box(0.05, 1.7, 0.08, -0.1, 2.75, -1.6)]), lam({ color: "#f3e9d6" }), false); const m = new THREE.Mesh(new THREE.CircleGeometry(0.22, 32).translate(0.24, 3.45, -1.57), glow("#fff3c8", 1.4)); m.layers.set(NOINK); R.add(m);
  }
}

/** dark cinema: bright screen (bottom edge y = 1.5, z = -4), red curtains, rows of seats with people seen from behind */
export class Cinema {
  root = new THREE.Group(); beam: Card;
  constructor() {
    const R = this.root, red = lam({ color: "#9c2436" });
    add(R, new THREE.PlaneGeometry(16, 20).rotateX(-Math.PI / 2), lam({ color: "#4a3550" }), false); add(R, box(16, 10, 0.3, 0, 0, -4.6), lam({ color: "#3a2a48" }), false);
    const s = new THREE.Mesh(new THREE.PlaneGeometry(3.7, 3.9).translate(0, 3.2, -4.3), glow("#d9b878", 0.8)); s.layers.set(NOINK); R.add(s); const sp = new THREE.Mesh(new THREE.CircleGeometry(1.75, 48).translate(0, 3.2, -4.27), glow("#efd9a0", 0.82)); sp.layers.set(NOINK); R.add(sp);
    add(R, merge([box(3.9, 0.12, 0.1, 0, 1.13, -4.2), box(3.9, 0.12, 0.1, 0, 5.15, -4.2), box(0.12, 4.1, 0.1, -1.9, 1.13, -4.2), box(0.12, 4.1, 0.1, 1.9, 1.13, -4.2)]), lam({ color: "#f2c55a" }), false); add(R, box(9, 0.9, 1.2, 0, 0, -4), lam({ color: "#6e3f24" }), false);
    for (const k of [-1, 1]) { const d = drape(6.2, 2.4, "#b3283a"); d.position.set(k < 0 ? -4.4 : 1.98, 0.6, -4.15); R.add(d); }
    for (let r = 0; r < 2; r++) for (let i = 0; i < 5; i++) { const x = -2.6 + i * 1.3 + (r ? 0.65 : 0), z = -0.6 + r * 1.5; add(R, box(1.0, 1.0, 0.25, x, 0, z), red, false); if (i !== 2 || r) { add(R, new THREE.SphereGeometry(0.27, 20, 16).translate(x, 1.3, z - 0.15), lam({ color: "#2b2438" }), false); add(R, merge([cyl(0.36, 0.34, 0.05, x, 1.4, z - 0.15, 24), cyl(0.24, 0.2, 0.26, x, 1.44, z - 0.15, 20)]), lam({ color: ["#3a3446", "#4a3a34", "#35405a"][(i + r) % 3] }), false); } }
    this.beam = new Card(R, 128, 128, 9, true, true); this.beam.draw("g", glowTex("rgba(255,225,160,0.07)")); this.beam.mesh.position.set(0, 3.2, -3.4);
  }
}

/** big paper price tag, drawn on a 400 x 520 card: a gold coin instead of a number */
export const priceTag = (p: Pen) => {
  p.stroke([[200, 0], [196, 60], [200, 110]], 9, "#6e4a30"); p.poly([[200, 78], [330, 190], [330, 500], [70, 500], [70, 190]], "#fff3cf", 12); p.ell(200, 152, 20, 20, "#7a93b8", 8);
  p.ell(200, 325, 88, 88, "#f6c62d", 10); p.ell(200, 325, 64, 64, "#ffe07a", 6); p.stroke([[200, 285], [200, 365]], 14, "#c9862a"); p.stroke([[110, 455], [290, 455]], 12, "#d5452f");
};
