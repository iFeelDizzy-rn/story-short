// A sinking stone cathedral: the building, its lawn, the flooded pit beside the wall, the pit bottom under water, and a cut through the ground.
import * as THREE from "three";
import { Card, V, add, box, cyl, glow, hash, lam, merge, trees, waterMat } from "./kit";
import { NOINK } from "./look/ink";
import { grassHD, planksHD, rep, stoneHD } from "./look/paint";
import { untone } from "./look/shade";
import type { P2, Pen } from "./look/toon";

const arch = (w: number, h: number, d: number, x: number, y: number, z: number) => { const s = new THREE.Shape(); s.moveTo(-w / 2, 0); s.lineTo(w / 2, 0); s.lineTo(w / 2, h - w * 0.75); s.quadraticCurveTo(w / 2, h - w * 0.2, 0, h); s.quadraticCurveTo(-w / 2, h - w * 0.2, -w / 2, h - w * 0.75); s.closePath(); return new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: false, curveSegments: 10 }).translate(x, y, z); };
const spire = (x: number, y: number, z: number, r: number, h: number) => merge([box(r * 1.5, h * 0.35, r * 1.5, x, y, z), new THREE.ConeGeometry(r, h * 0.7, 4).rotateY(Math.PI / 4).translate(x, y + h * 0.7, z)]);
/** gothic cathedral, front to +z, about 31 m high and 19 m wide, standing on y = 0. Tilt or sink the group */
export const makeCathedral = () => {
  const g = new THREE.Group(), st = lam({ color: "#e2d3b2" }), dk = lam({ color: "#c4b28f" }), roof = lam({ color: "#7587a0" }), glass = lam({ color: "#4a67a8" }), wood = lam({ color: "#8a4a30" });
  const gable = (w: number, h0: number, h1: number, d: number, z: number) => { const s = new THREE.Shape(); s.moveTo(-w / 2, 0); s.lineTo(w / 2, 0); s.lineTo(w / 2, h0); s.lineTo(0, h1); s.lineTo(-w / 2, h0); s.closePath(); return new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: false }).translate(0, 0, z); };
  add(g, gable(9.4, 15, 21, 34, -34), st); add(g, gable(10.2, 15.2, 21.4, 33, -34.2).translate(0, 0.15, 0), roof).scale.set(1, 1, 0.985);
  for (const s of [-1, 1]) { add(g, box(4.6, 8.6, 32, s * 6.9, 0, -17), st); const r = new THREE.Mesh(box(5.4, 0.35, 32.4, 0, 0, 0), roof); r.position.set(s * 6.8, 9.5, -17); r.rotation.z = -s * 0.42; r.castShadow = true; g.add(r); }
  add(g, box(9.5, 28, 9.5, 0, 0, -21), st); add(g, merge([box(10.1, 0.7, 10.1, 0, 27.6, -21), box(10, 0.5, 10, 0, 22.4, -21)]), dk); for (const x of [-1, 1]) for (const z of [-1, 1]) add(g, spire(x * 4.5, 28, -21 + z * 4.5, 0.8, 3.6), dk); for (const x of [-2, 2]) add(g, arch(2, 4.2, 0.2, x, 23.2, -16.3), glass);
  // west front: turrets, great window, doors, belts
  for (const s of [-1, 1]) { add(g, box(1.7, 18.5, 1.9, s * 4.7, 0, 0), st); add(g, spire(s * 4.7, 18.5, 0, 1.25, 6.5), dk); add(g, box(1.4, 10, 1.7, s * 9.0, 0, -0.6), st); add(g, spire(s * 9.0, 10, -0.6, 1, 4), dk); for (let i = 0; i < 5; i++) { add(g, box(1.6, 7.2, 1, s * 9.7, 0, -5 - i * 6), dk); } }
  add(g, arch(6.6, 11, 0.25, 0, 6.4, 0.05), dk); add(g, arch(5.8, 10, 0.25, 0, 6.8, 0.16), glass); const bars: THREE.BufferGeometry[] = []; for (const x of [-1.95, -0.98, 0, 0.98, 1.95]) bars.push(box(0.17, 9.6 - Math.abs(x) * 1.55, 0.16, x, 6.8, 0.42)); for (const y of [9, 11.4, 13.6]) bars.push(box(5.6 - (y > 13 ? 1.2 : 0), 0.17, 0.16, 0, y, 0.42)); add(g, merge(bars), st);
  add(g, merge([box(11, 0.4, 0.5, 0, 5.7, 0.1), box(19, 0.6, 1.4, 0, 0, 0.6)]), dk); for (const [x, w, h] of [[0, 2.8, 4.6], [-6.9, 1.9, 3.4], [6.9, 1.9, 3.4]]) { add(g, arch(w + 0.8, h + 0.6, 0.3, x, 0.3, 0.25), dk); add(g, arch(w, h, 0.3, x, 0.3, 0.42), wood); }
  for (const s of [-1, 1]) add(g, arch(2, 3.4, 0.2, s * 6.9, 4.7, -0.92), glass);
  return g;
};
/** lawn, path and trees with the cathedral at z = Z; tilt it with .church.rotation.z, sink it with .church.position.y */
export class Close {
  root = new THREE.Group(); church = makeCathedral(); mound: THREE.Mesh;
  constructor(Z = -34, tree = true, front = 80) {
    const R = this.root; add(R, new THREE.PlaneGeometry(500, 400).rotateX(-Math.PI / 2).translate(0, -0.05, front - 200), lam({ map: rep(grassHD(), 30, 30) }), false); add(R, new THREE.PlaneGeometry(4.6, front - Z).rotateX(-Math.PI / 2).translate(0, 0, (front + Z) / 2), lam({ color: "#e6d2a8" }), false);
    this.church.position.z = Z; R.add(this.church); this.mound = add(R, new THREE.TorusGeometry(12, 0.8, 8, 48).rotateX(Math.PI / 2).scale(1, 0.7, 1.75).translate(0, -0.2, Z - 16), lam({ color: "#8a6a48" }), false);
    if (tree) { const t: [number, number, number, number][] = []; for (let i = 0; i < 10; i++) for (const s of [-1, 1]) t.push([s * (17 + 9 * hash(i, s)), 0, Z + 12 - i * 7, 2.1 + 0.8 * hash(i, 7)]); trees(R, t); }
  }
}
export const HOLE = { x: 1.05, z0: -0.85, z1: 1.35, deep: 3 };
/** work site: stone wall of the cathedral, lawn, a square pit with water. level(y): water height, -3 = dry, -0.1 = brim. People: z = -1.45 behind the pit, x = +-2.4 beside it */
export class Site {
  root = new THREE.Group(); water = waterMat("mud"); pool: THREE.Mesh; crack: Card;
  constructor(pit = true) {
    const R = this.root, H = HOLE, g = rep(grassHD(), 6, 6), lawn = lam({ map: g }), soil = lam({ color: "#8a6040" }), stone = lam({ map: rep(stoneHD(), 5, 3) }), dk = lam({ color: "#b9a783" });
    if (pit) { add(R, merge([box(30, 0.2, 20, 15 + H.x, -0.2, 4), box(30, 0.2, 20, -15 - H.x, -0.2, 4), box(2 * H.x, 0.2, 9, 0, -0.2, H.z0 - 4.5), box(2 * H.x, 0.2, 14, 0, -0.2, H.z1 + 7)]), lawn, false); }
    else add(R, box(60, 0.2, 24, 0, -0.2, 4), lawn, false);
    if (pit) {
      const d = H.deep, zc = (H.z0 + H.z1) / 2, zl = H.z1 - H.z0; add(R, merge([box(0.26, d - 0.01, zl, -H.x - 0.1, -d, zc), box(0.26, d - 0.01, zl, H.x + 0.1, -d, zc), box(2 * H.x, d - 0.01, 0.26, 0, -d, H.z0 - 0.1), box(2 * H.x, 0.2, zl, 0, -d - 0.2, zc)]), soil, false);
      const w = lam({ map: planksHD(), color: "#d9b07a" }); add(R, merge([box(2 * H.x + 0.5, 0.16, 0.2, 0, 0, H.z0 - 0.1), box(2 * H.x + 0.5, 0.16, 0.2, 0, 0, H.z1 + 0.1), box(0.2, 0.16, zl, -H.x - 0.1, 0, zc), box(0.2, 0.16, zl, H.x + 0.1, 0, zc)]), w); for (const x of [-0.8, 0.8]) add(R, box(0.16, d, 0.1, x, -d, H.z0 + 0.05), w);
      for (let i = 0; i < 2; i++) add(R, new THREE.ConeGeometry(0.95, 0.8, 14).scale(1.2, 1, 1).translate(i ? 2.5 : -2.6, 0.3, 0.3 + i * 0.6), soil);
    }
    for (const [k, c] of [["cNear", "#80573a"], ["cMid", "#754d30"], ["cFar", "#6b452b"], ["cCrest", "#a87f55"]] as const) this.water.u[k].value.copy(untone(c)); this.pool = add(R, new THREE.PlaneGeometry(2 * H.x, H.z1 - H.z0).rotateX(-Math.PI / 2).translate(0, 0, (H.z0 + H.z1) / 2), this.water.m, false); this.pool.visible = pit;
    add(R, box(34, 15, 1, 0, 0, -3.1), stone, false); add(R, merge([box(34, 0.5, 1.5, 0, 0, -3.1), box(34, 0.3, 1.3, 0, 2.9, -3.1)]), dk); for (const s of [-1, 1]) { add(R, box(1.1, 9, 1.4, s * 3.8, 0, -2.7), stone); add(R, box(1.3, 0.3, 1.6, s * 3.8, 5, -2.7), dk); }
    add(R, arch(3.3, 6, 0.2, 0, 3.6, -2.66), dk, false); add(R, arch(2.7, 5.4, 0.2, 0, 3.8, -2.58), lam({ color: "#4a67a8" }), false); add(R, merge([box(0.13, 5, 0.12, 0, 3.8, -2.36), box(0.11, 4, 0.12, -0.8, 3.8, -2.36), box(0.11, 4, 0.12, 0.8, 3.8, -2.36), box(2.6, 0.12, 0.12, 0, 5.4, -2.36), box(2.6, 0.12, 0.12, 0, 6.9, -2.36)]), dk, false);
    this.crack = new Card(R, 700, 1000, 2.6); this.crack.mesh.position.set(-0.3, 1.86, -2.42);
  }
  level(y: number, f: number) { this.pool.position.y = y; this.water.u.wTime.value = f / 20; }
}
const ZIG: P2[] = [[560, 0], [500, 90], [560, 170], [430, 260], [470, 350], [330, 430], [385, 540], [250, 610], [290, 720], [170, 800], [215, 890], [140, 1000]];
/** crack that runs down a 700 x 1000 card; k 0..1 */
export const crack = (p: Pen, k: number) => {
  const n = k * (ZIG.length - 1), pts: P2[] = ZIG.slice(0, Math.floor(n) + 1); if (n < ZIG.length - 1) { const i = Math.floor(n), t = n - i; pts.push([ZIG[i][0] + (ZIG[i + 1][0] - ZIG[i][0]) * t, ZIG[i][1] + (ZIG[i + 1][1] - ZIG[i][1]) * t]); }
  if (pts.length < 2) return; const L: P2[] = [], Q: P2[] = []; pts.forEach(([x, y], i) => { const w = 5 + 17 * (1 - i / pts.length) * Math.min(1, k * 2); L.push([x - w, y]); Q.unshift([x + w, y + 6]); }); p.poly([...L, ...Q], "#2d2230", 5);
  for (let i = 2; i < pts.length; i += 2) { const s = i % 4 ? 1 : -1; p.stroke([pts[i], [pts[i][0] + s * 70, pts[i][1] + 34], [pts[i][0] + s * 95, pts[i][1] + 84]], 8, "#2d2230"); }
};
/** burlap sack, 1 m long */
export const sackGeo = () => { const g = new THREE.SphereGeometry(1, 24, 16), a = g.attributes.position as THREE.BufferAttribute, q = (v: number, e: number) => Math.sign(v) * Math.abs(v) ** e; for (let i = 0; i < a.count; i++) a.setXYZ(i, q(a.getX(i), 0.6) * 0.5, q(a.getY(i), 0.75) * 0.19, q(a.getZ(i), 0.65) * 0.32); g.computeVertexNormals(); return g; };
/** bottom of the pit: foundation stones above, mud below, sacks that pile up. wet(y): height of the brown water in front (9 = everything under water, 0 = dry) */
export class Below {
  root = new THREE.Group(); sheet: THREE.Mesh; top: THREE.Mesh; sacks: THREE.Mesh[] = []; spots: THREE.Vector3[] = []; mat = lam({ color: "#d9b27a" }); lamps: THREE.Mesh[] = [];
  constructor() {
    const R = this.root; add(R, box(14, 0.4, 10, 0, -0.4, 0), lam({ color: "#7d5638" }), false); add(R, box(14, 3.1, 0.6, 0, 0, -2.2), lam({ color: "#8f6442" }), false); for (let i = 0; i < 16; i++) add(R, new THREE.SphereGeometry(0.1 + 0.12 * hash(i), 10, 8).scale(1.4, 0.8, 0.5).translate(-4 + 8 * hash(i, 2), 0.7 + 2.1 * hash(i, 3), -1.88), lam({ color: i % 2 ? "#a98560" : "#6e4a30" }), false);
    add(R, box(14, 7, 1.2, 0, 3.05, -2.0), lam({ map: rep(stoneHD(), 2, 1) }), false); add(R, box(14, 0.3, 1.4, 0, 2.95, -2.0), lam({ color: "#c4b28f" }), false); const w = lam({ map: planksHD(), color: "#c08a54" }); for (const s of [-1, 1]) add(R, merge([box(0.24, 5, 0.24, s * 1.85, 0, -1.2)]), w); add(R, merge([box(4, 0.24, 0.24, 0, 3.5, -1.2)]), w);
    const g = sackGeo(); for (let r = 0; r < 4; r++) for (let z = 0; z < 2; z++) for (let i = 0; i < 4; i++) { const p = V((-1.5 + i + (r % 2 ? 0.18 : -0.12)) * 0.78, 0.15 + r * 0.25, -1.05 + z * 0.5); this.spots.push(p); const m = add(R, g, this.mat); m.position.copy(p); m.scale.setScalar(0.8); m.rotation.y = 0.12 * (hash(i, r + z) - 0.5); m.visible = false; this.sacks.push(m); }
    this.sheet = new THREE.Mesh(new THREE.PlaneGeometry(16, 1).translate(0, 0.5, 0), new THREE.MeshBasicMaterial({ color: untone("#5f4327"), transparent: true, opacity: 0.5, depthWrite: false, fog: false })); this.sheet.position.z = 1.7; this.sheet.renderOrder = 7; this.sheet.layers.set(NOINK); R.add(this.sheet);
    this.top = new THREE.Mesh(new THREE.PlaneGeometry(16, 0.09), new THREE.MeshBasicMaterial({ color: untone("#e8cfa0"), transparent: true, opacity: 0.9, depthWrite: false, fog: false })); this.top.position.z = 1.71; this.top.renderOrder = 8; this.top.layers.set(NOINK); R.add(this.top);
    for (const s of [-1, 1]) { this.lamps.push(add(R, new THREE.SphereGeometry(0.12, 16, 12).translate(s * 1.5, 3.15, -1.05), glow("#ffe09a", 2.4), false)); add(R, cyl(0.02, 0.02, 0.3, s * 1.5, 3.2, -1.05, 6), lam({ color: "#3a3436" })); }
  }
  /** n sacks lie in place; the rest are hidden */
  count(n: number) { this.sacks.forEach((m, i) => { m.visible = i < n; m.position.copy(this.spots[i]); m.scale.setScalar(0.8); }); }
  wet(y: number, f = 0, op = 0.5) { this.sheet.scale.y = Math.max(0.001, y); this.sheet.visible = y > 0.02; (this.sheet.material as THREE.MeshBasicMaterial).opacity = op; this.top.visible = y > 0.02 && y < 8; this.top.position.y = y + 0.03 * Math.sin(f * 0.4); this.lamps.forEach((l) => { l.visible = y < 3; }); }
}
/** the ground cut open under the cathedral; a small flooded chamber round (0, -5.4) at z = 8 */
export class Slice {
  root = new THREE.Group(); close = new Close(-1, true, 8);
  constructor() {
    const R = this.root; this.close.mound.visible = false; R.add(this.close.root); const flat = (w: number, h: number, x: number, y: number, z: number, c: string) => { const m = add(R, new THREE.PlaneGeometry(w, h).translate(x, y, z), new THREE.MeshBasicMaterial({ color: untone(c), fog: false }), false); return m; };
    // the lawn in front of the cut is hidden by the earth face itself: the camera stays below or level with it
    flat(120, 60, 0, -30.1, 8, "#8a5f3f"); flat(120, 0.9, 0, -0.45, 8.03, "#5f9a45"); flat(120, 0.25, 0, -1.0, 8.02, "#5a3b26"); for (let i = 0; i < 26; i++) { const x = -22 + 44 * hash(i), y = -2 - 14 * hash(i, 2); if (Math.abs(x) < 5 && y > -9) continue; add(R, new THREE.CircleGeometry(0.25 + 0.4 * hash(i, 3), 7).scale(1.5, 0.8, 1).translate(x, y, 8.03), new THREE.MeshBasicMaterial({ color: untone(i % 2 ? "#a67a52" : "#6e4a30"), fog: false }), false); }
    flat(7.6, 4.6, 0, -5.4, 8.02, "#5a3b26"); flat(7, 4, 0, -5.4, 8.04, "#6b5a3a"); flat(9.5, 2.2, 0, -2.0, 8.05, "#d3c2a0"); for (const x of [-3.2, -1, 1.2, 3.4]) flat(0.1, 2.2, x, -2.0, 8.06, "#8f7f63"); flat(9.5, 0.1, 0, -2.0, 8.06, "#8f7f63");
  }
}
/** pedestal at the origin, 1.35 m high, and a cloth for the statue on it: fall(0..1) */
export class Plinth {
  root = new THREE.Group(); cloth: THREE.Mesh;
  constructor() {
    const R = this.root, s = lam({ color: "#d9cba8" }), d = lam({ color: "#b9a783" }); add(R, box(1.5, 0.22, 1.2, 0, 0, 0), d); add(R, box(1.15, 0.95, 0.9, 0, 0.22, 0), s); add(R, box(1.4, 0.18, 1.1, 0, 1.17, 0), d);
    const prof = [[0.0, 2.22], [0.24, 2.2], [0.36, 2.02], [0.4, 1.7], [0.52, 1.35], [0.62, 0.8], [0.74, 0.2], [0.82, 0]], n = 72, p: number[] = [], ix: number[] = []; prof.forEach(([r, y], k) => { for (let i = 0; i <= n; i++) { const a = (i / n) * Math.PI * 2, w = 1 + 0.03 * k * Math.sin(a * 9); p.push(Math.cos(a) * r * w, y, Math.sin(a) * r * w * 0.8); } }); for (let k = 0; k < prof.length - 1; k++) for (let i = 0; i < n; i++) { const a = k * (n + 1) + i, b = a + 1, c = a + n + 1, e = c + 1; ix.push(a, b, c, b, e, c); }
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(p, 3)); g.setIndex(ix); g.computeVertexNormals(); this.cloth = add(R, g, lam({ color: "#d5495a", side: THREE.DoubleSide })); this.cloth.position.y = 1.3;
  }
  fall(k: number) { const c = this.cloth; c.scale.set(1 + 0.25 * k, 1 - 0.93 * k, 1 + 0.25 * k); c.position.y = 1.3 - 1.28 * k ** 2; c.position.z = 0.75 * k; c.position.x = 0.15 * k; }
}
