// Places for flying stories: patched little plane, Irish field, dawn airfield, hangar, night sea, cockpit, kitchen, ship deck, ocean liner, parade street. Cards: sheep, cloud, calendar.
import * as THREE from "three";
import { Card, V, add, bar, box, cyl, glow, hash, lam, merge, trees, waterMat } from "./kit";
import { NOINK } from "./look/ink";
import { cobbleHD, grassHD, planksHD, rep } from "./look/paint";
import { untone } from "./look/shade";
import type { P2, Pen } from "./look/toon";

const flat = (R: THREE.Object3D, w: number, h: number, x: number, y: number, z: number, c: string) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h).translate(x, y, z), new THREE.MeshBasicMaterial({ color: untone(c), fog: false })); m.layers.set(NOINK); R.add(m); return m; };
/** high-wing plane, nose toward +x, 5.6 m long, 7 m wide, wheels on y = 0. Door, wire and exhaust on the +z side */
export class Plane {
  root = new THREE.Group(); prop = new THREE.Group(); door = new THREE.Group(); hot: THREE.Mesh; disc: THREE.Mesh;
  constructor() {
    const R = this.root, red = lam({ color: "#d9694a" }), cream = lam({ color: "#f0dfb8" }), blue = lam({ color: "#5f93b5" }), dk = lam({ color: "#5a4a48" }), st = lam({ color: "#a9b0ba" }), gls = lam({ color: "#a8dbe6" });
    const s = new THREE.Shape(); s.moveTo(2.2, 0.75); s.lineTo(2.3, 1.5); s.lineTo(1.2, 1.62); s.lineTo(0.95, 2.1); s.lineTo(-0.6, 2.1); s.lineTo(-3.1, 1.5); s.lineTo(-3.1, 1.2); s.lineTo(-1, 0.62); s.lineTo(1.6, 0.6); s.closePath(); add(R, new THREE.ExtrudeGeometry(s, { depth: 1, bevelEnabled: false }).translate(0, 0, -0.5), red);
    add(R, box(1.5, 0.15, 7, 0.25, 2.12, 0), cream); add(R, merge([box(0.5, 0.16, 0.9, -0.1, 2.13, 2.3), box(0.6, 0.16, 0.7, 0.4, 2.13, -2)]), blue); for (const z of [-1, 1]) add(R, merge([bar(V(1.25, 0.8, z * 0.5), V(0.6, 2.1, z * 2.1), 0.045), bar(V(-0.2, 0.8, z * 0.5), V(-0.1, 2.1, z * 2.1), 0.045)]), dk);
    const w = new THREE.Shape(); w.moveTo(0.85, 1.66); w.lineTo(0.75, 2.0); w.lineTo(-0.5, 2.0); w.lineTo(-0.7, 1.66); w.closePath(); add(R, new THREE.ExtrudeGeometry(w, { depth: 1.06, bevelEnabled: false }).translate(0, 0, -0.53), gls); add(R, box(0.06, 0.36, 1.08, 0.12, 1.65, 0), red);
    add(R, box(0.7, 0.4, 0.02, -1.5, 1.05, 0.51), cream); add(R, box(0.45, 0.34, 0.02, 1.55, 1.0, 0.51), blue); add(R, box(0.8, 0.1, 2.3, -2.8, 1.4, 0), cream); const f = new THREE.Shape(); f.moveTo(-2.4, 1.5); f.lineTo(-3.0, 2.35); f.lineTo(-3.45, 2.3); f.lineTo(-3.4, 1.3); f.closePath(); add(R, new THREE.ExtrudeGeometry(f, { depth: 0.1, bevelEnabled: false }).translate(0, 0, -0.05), blue);
    add(R, new THREE.CylinderGeometry(0.42, 0.5, 0.35, 20).rotateZ(-Math.PI / 2).translate(2.4, 1.13, 0), dk); for (let i = 0; i < 5; i++) { const a = (i / 5) * Math.PI * 2 + 0.3; add(R, new THREE.CylinderGeometry(0.1, 0.1, 0.3, 10).rotateX(a).translate(2.4, 1.13 + Math.cos(a) * 0.52, Math.sin(a) * 0.52), st); }
    this.prop.position.set(2.65, 1.13, 0); add(this.prop, merge([box(0.06, 1.9, 0.16, 0, -0.95, 0), new THREE.SphereGeometry(0.15, 14, 10)]), lam({ color: "#8a5530" })); R.add(this.prop); this.disc = new THREE.Mesh(new THREE.CircleGeometry(0.97, 36).rotateY(Math.PI / 2), new THREE.MeshBasicMaterial({ color: "#fff6e0", transparent: true, opacity: 0.35, side: THREE.DoubleSide, depthWrite: false })); this.disc.layers.set(NOINK); this.disc.position.copy(this.prop.position); R.add(this.disc);
    for (const z of [-1, 1]) { add(R, new THREE.TorusGeometry(0.26, 0.1, 10, 24).translate(1.3, 0.36, z * 0.85), dk); add(R, new THREE.CylinderGeometry(0.18, 0.18, 0.12, 16).rotateX(Math.PI / 2).translate(1.3, 0.36, z * 0.85), cream); add(R, bar(V(1.1, 0.75, z * 0.45), V(1.3, 0.36, z * 0.8), 0.05), dk); } add(R, new THREE.TorusGeometry(0.09, 0.05, 8, 16).translate(-3.0, 0.95, 0), dk); add(R, bar(V(-2.9, 1.25, 0), V(-3, 0.98, 0), 0.03), dk);
    this.door.position.set(0.85, 0, 0.51); add(this.door, box(0.95, 0.92, 0.05, -0.47, 0.72, 0.02), lam({ color: "#e88a5f" })); add(this.door, box(0.12, 0.05, 0.05, -0.8, 1.15, 0.06), st); R.add(this.door);
    this.hot = add(R, merge([bar(V(2.1, 0.75, 0.5), V(1.0, 0.6, 0.66), 0.06), bar(V(1.0, 0.6, 0.66), V(0.3, 0.55, 0.7), 0.06)]), dk);
  }
  /** spin the propeller (0 = parked) */
  spin(f: number, on: boolean) { this.prop.rotation.x = on ? f * 1.9 : 0.5; this.disc.visible = on; }
  heat() { this.hot.material = glow("#ff6a2a", 2.2); }
}
export const sheep = (p: Pen, chew = 0, up = 0) => {
  for (const x of [170, 220, 330, 380]) p.band([[x, 300], [x, 385]], "#3a3038", 18, 5); const puff: P2[] = [[150, 230], [190, 180], [250, 160], [320, 165], [380, 190], [410, 240], [380, 290], [320, 310], [250, 312], [185, 295]]; for (const [x, y] of puff) p.ell(x, y, 52, 48, "#fbf6ea", 9); p.ell(280, 238, 120, 72, "#fbf6ea", 0);
  const hx = 108, hy = 190 - up; p.ell(hx + 48, hy - 22, 26, 12, "#3a3038", 5); p.ell(hx, hy, 46, 60, "#4a3f48", 8); p.ell(hx + 14, hy - 52, 36, 24, "#fbf6ea", 8); for (const s of [-1, 1]) { p.ell(hx + s * 17, hy - 8, 12, 14, "#fff", 3); p.ell(hx + s * 17, hy - 6, 5, 6, "#1a1210", 0); } p.stroke([[hx - 15 + chew * 5, hy + 32], [hx + chew * 9, hy + 38 + Math.abs(chew) * 4], [hx + 15 + chew * 5, hy + 32]], 5, "#e8dcd0");
};
export const cloud = (p: Pen, col = "#ffffff") => { const q = [[110, 200, 70], [190, 140, 85], [300, 115, 100], [410, 145, 85], [490, 205, 68], [300, 210, 110], [200, 220, 80], [400, 220, 80]]; for (const [x, y, r] of q) p.ell(x, y, r, r * 0.85, col, 12); for (const [x, y, r] of q) p.ell(x, y, r - 4, r * 0.85 - 4, col, 0); };
/** wall calendar with 14 boxes; n = days crossed off */
export const calendar = (p: Pen, n: number) => { p.poly([[10, 10], [590, 10], [590, 490], [10, 490]], "#fbf8ee", 14); p.poly([[10, 10], [590, 10], [590, 95], [10, 95]], "#d5493c", 14); for (let i = 0; i < 14; i++) { const x = 40 + (i % 5) * 106, y = 125 + Math.floor(i / 5) * 118, k = Math.min(1, Math.max(0, n - i)); p.poly([[x, y], [x + 92, y], [x + 92, y + 102], [x, y + 102]], "#e8dfc8", 5); if (k > 0) p.stroke([[x + 16, y + 16], [x + 16 + 60 * Math.min(1, k * 2), y + 16 + 70 * Math.min(1, k * 2)]], 13, "#c23a2a"); if (k > 0.5) p.stroke([[x + 76, y + 16], [x + 76 - 60 * (k * 2 - 1), y + 16 + 70 * (k * 2 - 1)]], 13, "#c23a2a"); } };
export class Field {
  root = new THREE.Group();
  constructor() {
    const R = this.root; add(R, new THREE.PlaneGeometry(500, 500).rotateX(-Math.PI / 2), lam({ map: rep(grassHD(), 30, 30) }), false); const hill = [lam({ color: "#6fae4a" }), lam({ color: "#5b9a44" })]; for (let i = 0; i < 7; i++) add(R, new THREE.SphereGeometry(30, 32, 16).scale(1.3, 0.35, 0.6).translate(-90 + i * 30, -3, -95 - 14 * (i % 2)), hill[i % 2], false);
    const st = [lam({ color: "#b8b4ac" }), lam({ color: "#a29d96" })]; for (let i = 0; i < 60; i++) for (let r = 0; r < 2; r++) add(R, new THREE.SphereGeometry(0.42, 8, 6).scale(1.25, 0.72, 0.8).translate(-24 + i * 0.82 + r * 0.4, 0.25 + r * 0.45, -26 + 0.2 * hash(i, r)), st[(i + r) % 2]);
    const W = lam({ color: "#fbf6ea" }); add(R, box(6, 2.8, 4, -9, 0, -34), W); const s = new THREE.Shape(); s.moveTo(-2.6, 0); s.lineTo(2.6, 0); s.lineTo(0, 2.3); s.closePath(); add(R, new THREE.ExtrudeGeometry(s, { depth: 6.6, bevelEnabled: false }).rotateY(Math.PI / 2).translate(-12.3, 2.8, -34), lam({ color: "#d9b25a" })); add(R, box(0.9, 1.9, 0.1, -9, 0, -31.95), lam({ color: "#c23a2a" })); trees(R, [[-15, 0, -38, 2.2], [9, 0, -36, 2.4], [13, 0, -40, 2.8], [5, 0, -44, 2]]);
  }
}
const skyline = (R: THREE.Object3D, z: number, cols: string[], k = 1) => { for (let i = 0; i < 26; i++) { const h = (9 + 26 * hash(i, 3) ** 1.6) * k, x = (-60 + i * 4.9) * k, w = (3.4 + 1.6 * hash(i)) * k, m = lam({ color: cols[i % cols.length] }); add(R, box(w, h, 4, x, 0, z), m, false); if (i % 4 === 1) { add(R, box(w * 0.55, h * 0.16, 3, x, h, z), m, false); add(R, new THREE.ConeGeometry(w * 0.2, h * 0.3, 8).translate(x, h * 1.3, z), m, false); } } };
export class Airfield {
  root = new THREE.Group();
  constructor() {
    const R = this.root; add(R, new THREE.PlaneGeometry(500, 500).rotateX(-Math.PI / 2).translate(0, -0.04, 0), lam({ map: rep(grassHD(), 30, 30) }), false); add(R, new THREE.PlaneGeometry(260, 10).rotateX(-Math.PI / 2), lam({ color: "#c9b8a4" }), false); for (let i = 0; i < 30; i++) add(R, new THREE.PlaneGeometry(3, 0.3).rotateX(-Math.PI / 2).translate(-90 + i * 6, 0.02, 0), lam({ color: "#fbf6ea" }), false);
    const w = lam({ color: "#d98a5a" }); add(R, box(12, 4, 9, -12, 0, -18), w); add(R, new THREE.CylinderGeometry(6, 6, 9, 28, 1, false, 0, Math.PI).rotateZ(Math.PI / 2).rotateY(Math.PI / 2).scale(1, 0.55, 1).translate(-12, 4, -18), lam({ color: "#8d9bb5" })); skyline(R, -120, ["#a98aa8", "#b896a8", "#987fa3"]);
  }
}
export class Hangar {
  root = new THREE.Group(); drip: Card; beam: Card;
  constructor() {
    const R = this.root, pl = rep(planksHD(), 4, 3); add(R, box(40, 0.2, 30, 0, -0.2, 0), lam({ color: "#a88f78" }), false); add(R, box(40, 16, 0.3, 0, 0, -5), lam({ map: pl, color: "#c89a6a" }), false); for (let i = -4; i <= 4; i++) add(R, box(0.35, 16, 0.3, i * 3.2, 0, -4.75), lam({ color: "#7a4a2c" }), false); add(R, box(40, 0.5, 0.4, 0, 5.6, -4.7), lam({ color: "#7a4a2c" }), false);
    add(R, merge([box(1.6, 0.12, 0.7, -2.4, 1, -4), box(0.12, 1, 0.6, -3.1, 0, -4), box(0.12, 1, 0.6, -1.7, 0, -4)]), lam({ color: "#9a6236" })); for (let i = 0; i < 3; i++) add(R, cyl(0.12, 0.12, 0.35, -2.8 + i * 0.4, 1.12, -4, 12), lam({ color: ["#c23a2a", "#4fa3c9", "#e8b23a"][i] }));
    this.drip = new Card(R, 100, 140, 0.13); this.drip.draw("d", (p) => p.poly([[50, 8], [80, 70], [82, 100], [50, 130], [18, 100], [20, 70]], "#f0b93a", 9)); this.beam = new Card(R, 400, 800, 7, true, true); this.beam.draw("b", (p) => { const g = p.g.createLinearGradient(0, 0, 400, 800); g.addColorStop(0, "rgba(255,225,160,0.2)"); g.addColorStop(1, "rgba(255,225,160,0)"); p.g.fillStyle = g; p.g.beginPath(); p.g.moveTo(0, 0); p.g.lineTo(150, 0); p.g.lineTo(400, 800); p.g.lineTo(120, 800); p.g.fill(); }); this.beam.mesh.position.set(0, 4.5, 1.4);
  }
}
/** dark sky with stars and moon, sea at y = 0 far below; move the plane, not the sea */
export class NightSea {
  root = new THREE.Group(); water = waterMat("mud"); clouds: Card[] = [];
  constructor() { const R = this.root; flat(R, 900, 500, 0, 150, -260, "#27406f"); for (let i = 0; i < 70; i++) { const m = new THREE.Mesh(new THREE.CircleGeometry(0.35 + 0.5 * hash(i, 4), 8).translate(-110 + 220 * hash(i), 12 + 130 * hash(i, 2), -258), new THREE.MeshBasicMaterial({ color: untone("#fff3c8"), fog: false })); m.layers.set(NOINK); R.add(m); } const mo = new THREE.Mesh(new THREE.CircleGeometry(9, 48).translate(-26, 78, -255), glow("#fff3c8", 1.3)); mo.layers.set(NOINK); R.add(mo); for (const [k, c] of [["cNear", "#28508a"], ["cMid", "#22457c"], ["cFar", "#1f3c6c"], ["cCrest", "#7fa8d6"]] as const) this.water.u[k].value.copy(untone(c)); add(R, new THREE.PlaneGeometry(900, 260).rotateX(-Math.PI / 2).translate(0, 0, -120), this.water.m, false); for (let i = 0; i < 4; i++) { const c = new Card(R, 600, 330, 14); c.draw("c", (p) => cloud(p, "#7f95c4")); this.clouds.push(c); } }
  time(f: number, cam: THREE.Camera, y = 14, sp = 0.35) { this.water.u.wTime.value = f / 25; this.clouds.forEach((c, i) => c.put(((i * 22 - f * sp + 440) % 88) - 44, y + 7 * hash(i, 2) - 4, -30 - 9 * i, cam, 0.8 + 0.4 * hash(i))); }
}
/** inside the little plane, seen from the nose: floor y = 0, back wall z = -1.1; fuel(y) */
export class Cockpit {
  root = new THREE.Group(); fuel: THREE.Mesh; shine: Card[] = []; hole: THREE.Mesh;
  constructor() {
    const R = this.root, red = lam({ color: "#b8553c" }), dk = lam({ color: "#6e3a2c" }), wd = lam({ map: rep(planksHD(), 1, 1), color: "#b8875a" }); flat(R, 60, 40, 0, 6, -12, "#27406f"); for (let i = 0; i < 26; i++) flat(R, 0.09, 0.09, -5 + 10 * hash(i), 1.6 + 4 * hash(i, 2), -11.9, "#fff3c8");
    add(R, box(3.2, 0.2, 5, 0, -0.2, 0.6), wd, false); add(R, box(3.2, 1.25, 0.12, 0, 0, -1.1), red, false); for (const s of [-1, 1]) { add(R, box(0.12, 1.25, 4, s * 1.25, 0, 0.8), red, false); add(R, box(0.12, 1.5, 0.12, s * 1.19, 1.2, -1.05), dk); } add(R, box(3.2, 0.7, 4, 0, 2.6, 0.7), red, false); add(R, merge([box(2.6, 0.12, 0.16, 0, 1.22, -1.05), box(0.1, 1.4, 0.1, 0, 1.2, -1.05)]), dk); for (let i = 0; i < 4; i++) add(R, box(0.08, 1.2, 0.05, -0.9 + i * 0.6, 0, -1.02), dk, false);
    add(R, merge([box(0.85, 0.5, 0.6, 0, 0, -0.6), box(0.85, 1, 0.14, 0, 0.5, -0.88)]), lam({ color: "#7d4a2a" })); const tk = add(R, new THREE.CylinderGeometry(0.24, 0.24, 0.7, 20).rotateX(Math.PI / 2).translate(-0.85, 0.75, -0.55), lam({ color: "#c4cad2" })); void tk;
    this.fuel = new THREE.Mesh(new THREE.PlaneGeometry(2.38, 4).rotateX(-Math.PI / 2).translate(0, 0, 0.9), new THREE.MeshBasicMaterial({ color: untone("#f0b040"), transparent: true, opacity: 0.55, fog: false })); this.fuel.layers.set(NOINK); R.add(this.fuel); this.hole = add(R, new THREE.CircleGeometry(0.17, 24).rotateX(-Math.PI / 2).translate(0.45, 0.012, 0.8), glow("#142340"), false); this.hole.visible = false; for (let i = 0; i < 6; i++) { const c = new Card(R, 200, 60, 0.42); c.draw("s", (p) => p.stroke([[20, 34], [70, 24], [120, 36], [180, 26]], 12, "#fff0b0")); this.shine.push(c); }
  }
  pool(y: number, f: number, cam: THREE.Camera) { this.fuel.visible = y > 0.004; this.fuel.position.y = y; this.shine.forEach((c, i) => c.put(-0.95 + 0.38 * i + 0.06 * Math.sin(f * 0.12 + i), y + 0.03, 0.2 + 1.2 * hash(i, 5), cam, y > 0.004 ? 0.8 : 0)); }
}
export class Kitchen {
  root = new THREE.Group(); jar = new THREE.Group();
  constructor() {
    const R = this.root, wood = lam({ color: "#b8703a" }), cr = lam({ color: "#f3e6c8" }); add(R, box(14, 0.2, 12, 0, -0.2, 2), lam({ map: rep(cobbleHD(), 3, 3), color: "#e8c9a0" }), false); add(R, box(14, 8, 0.3, 0, 0, -2.4), lam({ color: "#e8b060" }), false); add(R, box(14, 1.2, 0.1, 0, 0, -2.2), lam({ color: "#8fb89a" }), false); add(R, box(14, 0.1, 0.16, 0, 1.2, -2.18), cr, false);
    add(R, box(2.6, 0.95, 0.8, -0.1, 0, -1.75), lam({ color: "#5f93a5" })); add(R, box(2.75, 0.1, 0.95, -0.1, 0.95, -1.75), wood); add(R, merge([box(0.06, 0.2, 0.05, -0.75, 0.6, -1.32), box(0.06, 0.2, 0.05, 0.5, 0.6, -1.32)]), cr); add(R, box(2.2, 0.09, 0.4, 0, 2.55, -2.0), wood); for (let i = 0; i < 5; i++) add(R, cyl(0.13, 0.13, 0.3, -0.85 + i * 0.42, 2.64, -2.0, 16), lam({ color: ["#c94f4a", "#f3e6c8", "#4fa3c9", "#5fa88a", "#f3e6c8"][i] }));
    add(this.jar, cyl(0.2, 0.2, 0.36, 0, 0, 0, 24), lam({ color: "#c9e2e6" })); add(this.jar, cyl(0.21, 0.19, 0.08, 0, 0.36, 0, 24), lam({ color: "#d5493c" })); for (let i = 0; i < 5; i++) add(this.jar, cyl(0.13, 0.13, 0.05, 0.04 * (i % 2), 0.03 + i * 0.06, 0.09, 16), lam({ color: "#d99a50" })); this.jar.position.set(0.1, 1.05, -1.7); R.add(this.jar);
    add(R, cyl(0.02, 0.02, 1.6, 0, 3.5, -0.6, 6), lam({ color: "#3a3038" }), false); add(R, cyl(0.42, 0.12, 0.3, 0, 3.2, -0.6, 28), lam({ color: "#d5493c" }), false); add(R, new THREE.SphereGeometry(0.14, 16, 12).translate(0, 3.18, -0.6), glow("#ffe6a0", 1.8), false);
  }
}
/** ship deck: wood floor, rail and sea behind, white wall on the right */
export class Deck {
  root = new THREE.Group(); water = waterMat("day");
  constructor() { const R = this.root, w = lam({ color: "#fbf6ea" }); add(R, box(30, 0.2, 7, 0, -0.2, 0.6), lam({ map: rep(planksHD(), 4, 1), color: "#e0b27a" }), false); add(R, new THREE.PlaneGeometry(800, 600).rotateX(-Math.PI / 2).translate(0, -7, -303), this.water.m, false); const g: THREE.BufferGeometry[] = [box(30, 0.1, 0.12, 0, 1.15, -2.6), box(30, 0.05, 0.06, 0, 0.75, -2.6), box(30, 0.05, 0.06, 0, 0.4, -2.6)]; for (let i = -9; i <= 9; i++) g.push(box(0.08, 1.2, 0.08, i * 1.2 + 0.6, 0, -2.6)); add(R, merge(g), w); for (const x of [-0.75]) { add(R, new THREE.TorusGeometry(0.33, 0.1, 12, 32).translate(x, 0.72, -2.5), lam({ color: "#e8703a" })); }
    const c = lam({ color: "#d5493c" }), wd = lam({ color: "#b8703a" }); add(R, box(0.85, 0.08, 0.9, 0, 0.42, 0.1), c); add(R, new THREE.BoxGeometry(0.85, 1.15, 0.08).rotateX(-0.35).translate(0, 0.95, -0.5), c); add(R, merge([bar(V(-0.48, 0, 0.5), V(-0.48, 1.3, -0.65), 0.04), bar(V(0.48, 0, 0.5), V(0.48, 1.3, -0.65), 0.04), bar(V(-0.48, 0, -0.7), V(-0.48, 0.5, 0.55), 0.04), bar(V(0.48, 0, -0.7), V(0.48, 0.5, 0.55), 0.04)]), wd); }
}
/** ocean liner coming home, bow to the left; skyline behind */
export class Port {
  root = new THREE.Group(); ship = new THREE.Group(); water = waterMat("golden");
  constructor() {
    const R = this.root, S = this.ship; add(R, new THREE.PlaneGeometry(800, 400).rotateX(-Math.PI / 2).translate(0, 0, -100), this.water.m, false); skyline(R, -130, ["#b896a8", "#a98aa8", "#c9a0a0"], 1.5); const h = new THREE.Shape(); h.moveTo(-15, 5.2); h.lineTo(-12.4, -0.5); h.lineTo(12, -0.5); h.lineTo(14, 4.4); h.closePath(); add(S, new THREE.ExtrudeGeometry(h, { depth: 5, bevelEnabled: false }).translate(0, 0, -2.5), lam({ color: "#4a6aa8" })); add(S, box(24.6, 0.9, 5.06, -0.2, -0.4, 0), lam({ color: "#c94a3a" })); const w = lam({ color: "#fbf6ea" }); add(S, merge([box(18, 1.9, 4.4, 0.6, 4.5, 0), box(14, 1.6, 3.8, 0.4, 6.4, 0), box(3, 1.2, 3.6, -5, 8, 0)]), w); const d: THREE.BufferGeometry[] = []; for (let i = 0; i < 14; i++) d.push(box(0.5, 0.5, 0.1, -7.2 + i * 1.2, 5.2, 2.2)); for (let i = 0; i < 10; i++) d.push(box(0.5, 0.5, 0.1, -5.6 + i * 1.3, 7, 1.9)); add(S, merge(d), lam({ color: "#4a67a8" })); for (const x of [-2, 1.8, 5.4]) { add(S, cyl(0.95, 0.95, 4.2, x, 8, 0, 24), lam({ color: "#e8703a" })); add(S, cyl(0.97, 0.97, 0.9, x, 12, 0, 24), lam({ color: "#3a3038" })); } R.add(S);
  }
}
/** street between tall buildings, going away from the camera; open car at the origin facing the camera */
export class Parade {
  root = new THREE.Group(); car = new THREE.Group();
  constructor() {
    const R = this.root, cols = ["#c98a6a", "#d9b48a", "#a98a9a", "#c9a07a"]; add(R, new THREE.PlaneGeometry(200, 300).rotateX(-Math.PI / 2).translate(0, 0, -100), lam({ color: "#c9b8a4" }), false); for (const s of [-1, 1]) { add(R, box(5, 0.16, 200, s * 6.0, 0, -90), lam({ color: "#e0d2bc" }), false); for (let i = 0; i < 7; i++) { const h = 30 + 24 * hash(i, s + 3), z = -4 - i * 13; add(R, box(12, h, 12, s * 11.2, 0, z), lam({ color: cols[(i + (s > 0 ? 2 : 0)) % 4] }), false); const g: THREE.BufferGeometry[] = []; for (let y = 3; y < h - 2; y += 3.1) for (let k = 0; k < 4; k++) { g.push(box(0.12, 1.8, 1.3, s * 5.2, y, z - 4.2 + k * 2.8)); if (i === 0) g.push(box(1.3, 1.8, 0.12, s * (6.6 + k * 2.8), y, z + 6)); } add(R, merge(g), lam({ color: "#5f79a8" }), false); } }
    add(R, box(9, 60, 9, 1, 0, -118), lam({ color: "#d9b48a" }), false); add(R, new THREE.ConeGeometry(3.4, 22, 8).translate(1, 71, -118), lam({ color: "#d9b48a" }), false);
    const C = this.car, b = lam({ color: "#4f86c4" }), ch = lam({ color: "#dfe4ea" }), dk = lam({ color: "#3a3038" }); add(C, box(1.7, 0.55, 3.6, 0, 0.45, -1.1), b); add(C, box(1.0, 0.45, 1.3, 0, 0.95, 0.1), b); add(C, box(0.8, 0.75, 0.08, 0, 0.55, 0.78), ch); for (let i = -3; i <= 3; i++) add(C, box(0.04, 0.68, 0.05, i * 0.1, 0.58, 0.84), dk); for (const s of [-1, 1]) { add(C, new THREE.CylinderGeometry(0.19, 0.15, 0.2, 20).rotateX(Math.PI / 2).translate(s * 0.62, 1.05, 0.72), ch); add(C, new THREE.CircleGeometry(0.15, 20).translate(s * 0.62, 1.05, 0.835), glow("#fff3c0", 1.2), false); add(C, box(0.36, 0.62, 0.66, s * 0.78, 0, 0.25), dk); add(C, new THREE.CylinderGeometry(0.45, 0.45, 0.4, 20, 1, false, 0, Math.PI).rotateZ(Math.PI / 2).rotateX(-Math.PI / 2).translate(s * 0.78, 0.42, 0.25), b); add(C, box(0.05, 0.55, 0.05, s * 0.7, 1.0, -0.75), ch); } add(C, box(1.9, 0.14, 0.12, 0, 0.38, 0.95), ch); add(C, box(1.45, 0.05, 0.05, 0, 1.55, -0.75), ch); R.add(C);
  }
}
