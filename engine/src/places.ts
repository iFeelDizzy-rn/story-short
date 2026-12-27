// Reusable places, props and poses, lifted out of finished films. Index: LIBRARY.md. Add new ones at the end.
import * as THREE from "three";
import { rod, rowBoat } from "./cast";
import { Card, TAU, V, add, at, back, bar, blinkAt, box, cyl, glow, glowTex, hash, lam, merge, mixN, sm, trees, waterMat } from "./kit";
import { NOINK } from "./look/ink";
import { untone } from "./look/shade";
import { ArmSpec, FrontOpts, P2, Pen } from "./look/toon";

export const arm = (e: [number, number], h: [number, number], front = false): ArmSpec => ({ e, h, front });

/** seated in a small boat (hull drawn over the body, waterline at the card's foot) */
export const fishing = (f: number, o: Partial<FrontOpts> = {}): FrontOpts => ({
  mode: "sit", expr: "neutral", seed: 8, blink: blinkAt(f, 8), arms: [null, arm([52, 48], [56, 40])],
  front: (p, m) => { if (!o.arms) { rod(p, m.hands[1], m.u * 0.92); p.dot(m.hands[1][0], m.hands[1][1], 5.5 * m.u); } rowBoat(p, 300, 955, m.u); }, ...o,
});


export const rowerHull = () => {
  const s = new THREE.Shape(); s.moveTo(-1.35, 2.4); s.quadraticCurveTo(-1.75, 0, -1.25, -1.9); s.quadraticCurveTo(-0.7, -3.2, 0, -3.7); s.quadraticCurveTo(0.7, -3.2, 1.25, -1.9); s.quadraticCurveTo(1.75, 0, 1.35, 2.4); s.closePath();
  return new THREE.ExtrudeGeometry(s, { depth: 0.95, bevelEnabled: false, curveSegments: 16 }).rotateX(-Math.PI / 2).translate(0, -0.3, 0);
};

export const u3 = (h: string) => ({ value: untone(h) });


// ---------------- the earth cut open: lake on top, white salt tunnels below ----------------
export const CUT_FRAG = /* glsl */ `
varying vec2 vP; uniform float t, uHole, uPillar, uFill, uFillB, uFold, uLake;
uniform vec3 kInk, kLake, kLake2, kCrest, kGrass, kSoil, kMud, kClay, kSalt, kSalt2, kBrown, kBrown2;
float h21(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float vn(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(h21(i), h21(i + vec2(1.0, 0.0)), f.x), mix(h21(i + vec2(0.0, 1.0)), h21(i + vec2(1.0, 1.0)), f.x), f.y); }
float rb(vec2 p, vec2 c, vec2 h, float r) { vec2 d = abs(p - c) - h + r; return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0) - r; }
float cut(float v, float e) { float w = max(fwidth(v), 0.004); return smoothstep(e - w, e + w, v); }
void main() {
  vec2 p = vP, w = p + 0.34 * (vec2(vn(p * 0.8), vn(p * 0.8 + 9.0)) - 0.5) + 0.10 * (vec2(vn(p * 3.0), vn(p * 3.0 + 5.0)) - 0.5);
  float bank = smoothstep(17.0, 21.0, abs(p.x)), top = mix(-3.0, 1.5, bank) + 0.35 * (vn(vec2(p.x * 0.5, 2.0)) - 0.5);
  vec2 q = vec2(mod(w.x + 3.0, 6.0) - 3.0, w.y); float cell = floor((w.x + 3.0) / 6.0);
  float dA = rb(q, vec2(0.0, -13.5), vec2(3.0 - uPillar * 0.5, 2.3), 0.9), fh = 2.3 * (1.0 - uFold * step(abs(cell + 1.0), 0.1));
  float dB = rb(q, vec2(0.0, -23.3 + fh), vec2(3.0 - uPillar * 0.5, max(fh, 0.02)), min(0.9, fh));
  float hx = 0.9 + 0.25 * sin(p.y * 0.9), hr = uHole * (1.0 + 0.45 * smoothstep(-6.0, -3.0, p.y) + 0.12 * sin(p.y * 2.1)), dH = uHole > 0.01 ? max(abs(w.x - hx) - hr, max(p.y - top - 0.3, -11.9 - p.y)) : 9.0;
  float open = min(min(dA, dB), dH), wave = 0.07 * sin(p.x * 2.2 + t * 7.0) + 0.05 * sin(p.x * 4.7 - t * 9.0), px = fwidth(p.x);
  float line = max(0.075, 2.2 * px);
  float st = vn(vec2(p.x * 5.0, p.y * 0.9 + t * 13.0)), st2 = vn(vec2(p.x * 11.0, p.y * 1.7 + t * 17.0));
  float deepK = smoothstep(-3.5, -11.0, p.y);
  vec3 fall = mix(mix(kLake, kBrown, deepK), mix(kCrest, kBrown2, deepK * 0.6), cut(st * 0.7 + st2 * 0.4, 0.62));
  vec3 c;
  if (p.y > top && dH > 0.0) {                       // open air or lake
    float s = uLake + wave * 0.6; if (p.y > s) discard;
    c = mix(kLake, kLake2, cut(vn(vec2(p.x * 0.35 + t * 0.2, p.y * 1.6)) - p.y * 0.12, 0.72)); c = mix(c, kCrest, 1.0 - cut(s - p.y, 0.16));
    if (uHole > 0.01) { float pull = exp(-abs(p.x - hx) / (1.2 + 2.2 * uHole)); c = mix(c, kCrest, cut(vn(vec2((p.x - hx) * 2.0 / (0.4 + uHole), p.y * 1.4 + t * 9.0)) * pull, 0.42)); }
    c = mix(kInk, c, cut(p.y - top, line * 0.6));
  } else if (dH < 0.0) { c = mix(kInk, fall, cut(hr - abs(w.x - hx), line * 0.6)); }
  else if (min(dA, dB) < 0.0) {
    bool A = dA < 0.0; float fl = A ? -15.8 : -23.3, lev = fl + (A ? uFill : uFillB) + wave * 1.4, d = A ? dA : dB;
    float jet = A && uHole > 0.01 ? 1.0 - cut(abs(w.x - hx), hr) : 0.0;
    if (jet > 0.5) c = fall; else if (p.y < lev && (A ? uFill : uFillB) > 0.02) { c = mix(kBrown, kBrown2, cut(vn(vec2(p.x * 0.9 + t * 2.0, p.y * 2.4)), 0.68)); c = mix(kCrest, c, cut(lev - p.y, 0.13)); }
    else if (-d < line * 0.5) c = kInk; else discard;
    c = mix(kInk, c, max(jet, cut(-d, line * 0.5)));
  } else {
    float y = p.y + 0.8 * (vn(p * vec2(0.25, 0.6)) - 0.5);
    c = kSoil; c = mix(kMud, c, cut(y, -4.6)); c = mix(kClay, c, cut(y, -7.0));
    vec3 salt = mix(kSalt, kSalt2, cut(vn(vec2(p.x * 0.22, p.y * 1.5) + 3.0) * 0.7 + vn(p * vec2(0.8, 4.0)) * 0.3, 0.55)); salt = mix(salt, vec3(1.15), cut(h21(floor(p * 3.0)), 0.965) * (1.0 - cut(length(fract(p * 3.0) - 0.5), 0.16)));
    float b = y + 8.7; c = mix(salt, c, cut(b, 0.0)); c = mix(kInk, c, cut(abs(b), line * 0.5));
    if (b > 0.0) c = mix(c, c * 0.72, 1.0 - cut(length(fract(p * vec2(0.55, 0.9) + vec2(floor(p.y * 0.9) * 0.37, 0.0)) - 0.5), 0.05 + 0.14 * h21(floor(p * vec2(0.55, 0.9) + vec2(floor(p.y * 0.9) * 0.37, 0.0)))));
    if (bank > 0.5) c = mix(c, kGrass, cut(p.y - top, -0.5));
    c = mix(kInk, c, cut(min(open, top - p.y), line * 0.5));
  }
  gl_FragColor = vec4(c, 1.0);
}`;
export class CutSet {
  root = new THREE.Group(); U: Record<string, THREE.IUniform>; water = waterMat("day"); lamps: Card[] = [];
  constructor() {
    this.U = { t: { value: 0 }, uHole: { value: 0 }, uPillar: { value: 1.6 }, uFill: { value: 0 }, uFillB: { value: 0 }, uFold: { value: 0 }, uLake: { value: 0 }, kInk: u3("#241726"), kLake: u3("#2fa9c6"), kLake2: u3("#2386b8"), kCrest: u3("#dff2f6"), kGrass: u3("#7fb743"),
      kSoil: u3("#8a6248"), kMud: u3("#74503c"), kClay: u3("#5d4038"), kSalt: u3("#e2e6f0"), kSalt2: u3("#c8d0e4"), kBrown: u3("#8a6443"), kBrown2: u3("#c79f72") };
    const face = new THREE.Mesh(new THREE.PlaneGeometry(90, 60).translate(0, -20, 0), new THREE.ShaderMaterial({ uniforms: this.U, fog: false, fragmentShader: CUT_FRAG, vertexShader: "varying vec2 vP; void main(){ vP = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }" }));
    face.layers.set(NOINK); this.root.add(face);
    const lake = add(this.root, new THREE.PlaneGeometry(200, 70).rotateX(-Math.PI / 2).translate(0, -0.02, -35.2), this.water.m, false); lake.receiveShadow = true;
    add(this.root, box(260, 2, 60, 0, -0.6, -98), lam({ color: "#86b04c" })); trees(this.root, Array.from({ length: 60 }, (_, i) => [-62 + i * 2.1 + hash(i), 1.3, -72 - 9 * hash(i, 2), 2 + 1.4 * hash(i, 4)] as [number, number, number, number]));
    const salt = lam({ color: "#cfd6e8" }), dark = lam({ color: "#aeb8d2" });
    for (const y of [-15.95, -23.45]) {
      add(this.root, box(60, 0.5, 9, 0, y - 0.25, -5.5), salt); add(this.root, box(60, 0.4, 9, 0, y + 4.75, -5.5), dark, false); add(this.root, box(60, 6, 0.4, 0, y - 0.4, -9.8), dark, false);
      for (let i = -4; i < 4; i++) add(this.root, box(1.5, 5, 1.4, i * 6 + 3.9, y, -5.4), salt);
      for (let i = -2; i <= 2; i++) { add(this.root, at(new THREE.SphereGeometry(0.16, 14, 10), i * 6 - 1.0, y + 3.9, -1.2), glow("#fff0b0", 3), false); add(this.root, bar(V(i * 6 - 1, y + 4.0, -1.2), V(i * 6 - 1, y + 4.9, -1.2), 0.03), lam({ color: "#3a3436" }), false);
        const g = new Card(this.root, 128, 128, 4.6, true, true); g.draw("g", glowTex("rgba(255,170,70,0.42)")); g.mesh.position.set(i * 6 - 1, y + 3.7, -1.0); this.lamps.push(g); }
    }
  }
  time(f: number) { this.U.t.value = f / 30; this.water.u.wTime.value = f / 30; }
}
export const pick = (p: Pen, x: number, y: number, u: number, rot: number) => { const old = p.rot; p.rot = [rot, x, y]; p.band([[x, y + 24 * u], [x, y - 44 * u]], "#a9713f", 5 * u, 1.6 * u, "round"); p.poly([[x - 34 * u, y - 34 * u], [x - 14 * u, y - 48 * u], [x + 14 * u, y - 48 * u], [x + 34 * u, y - 34 * u], [x + 12 * u, y - 38 * u], [x - 12 * u, y - 38 * u]], "#aab3bf", 2.2 * u); p.rot = old; p.dot(x, y, 5.5 * u); };
/** miner swinging a pickaxe toward `side` */
export const digger = (f: number, side: 1 | -1, seed: number, o: Partial<FrontOpts> = {}): FrontOpts => {
  const c = ((f + seed * 5) % 22) / 22, k = c < 0.6 ? sm(c, 0, 0.6) : 1 - back((c - 0.6) / 0.16, 1.2), h: [number, number] = [side * mixN(66, 52, k), mixN(46, -22, k)];
  return { mode: "stand", seed, facing: side, expr: "grin", blink: blinkAt(f, seed), tilt: side * mixN(9, -5, k), arms: side > 0 ? [arm([10, 50], [h[0] - 22, h[1] + 16], true), arm([64, 30], h, true)] : [arm([-64, 30], h, true), arm([-10, 50], [h[0] + 22, h[1] + 16], true)],
    front: (p, m) => pick(p, m.hands[side > 0 ? 1 : 0][0], m.hands[side > 0 ? 1 : 0][1], m.u, side * mixN(1.25, -0.35, k)), ...o };
};
export const cart = (parent: THREE.Object3D) => {
  const g = new THREE.Group(); add(g, box(1.5, 0.75, 1, 0, 0.35, 0), lam({ color: "#d59a2c" })); add(g, box(1.62, 0.14, 1.1, 0, 1.05, 0), lam({ color: "#8a5a34" }));
  for (const x of [-0.45, 0.45]) add(g, new THREE.CylinderGeometry(0.24, 0.24, 0.12, 16).rotateX(Math.PI / 2).translate(x, 0.24, 0.5), lam({ color: "#3a3436" }));
  add(g, merge([[-0.4, 0.42], [0.1, 0.5], [0.45, 0.36], [-0.1, 0.4]].map(([x, s], i) => at(new THREE.IcosahedronGeometry(s, 0).rotateY(i), x, 1.22 + (i === 3 ? 0.25 : 0), (i % 2) * 0.2 - 0.1))), lam({ color: "#f4f5fa" })); parent.add(g); return g;
};


// ---------------- a white salt tunnel seen from inside ----------------
export class Tunnel {
  root = new THREE.Group(); bend = (z: number) => (z < -8 ? -0.0045 * (z + 8) ** 2 : 0); glows: Card[] = []; bulbs: THREE.Mesh[] = [];
  constructor(R = 3.3, len = 58) {
    const nz = 44, na = 18, p: number[] = [], ix: number[] = [];
    for (let i = 0; i <= nz; i++) for (let j = 0; j <= na; j++) { const z = 7 - (i / nz) * len, a = (j / na) * Math.PI, n = R * (1 + 0.09 * (hash(i * 41 + j, 2) - 0.5)); p.push(this.bend(z) + Math.cos(a) * n * 1.05, -0.15 + Math.sin(a) ** 0.75 * n, z); }
    for (let i = 0; i < nz; i++) for (let j = 0; j < na; j++) { const a = i * (na + 1) + j, b = a + 1, c = a + na + 1, d = c + 1; ix.push(a, c, b, b, c, d); }
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(p, 3)); g.setIndex(ix); const flat = g.toNonIndexed(); flat.computeVertexNormals();
    add(this.root, flat, lam({ color: "#dfe4f1", side: THREE.DoubleSide }), false).layers.set(NOINK);
    add(this.root, new THREE.PlaneGeometry(60, len).rotateX(-Math.PI / 2).translate(0, 0, 7 - len / 2), lam({ color: "#c4cbdf" }), false);
    const wood = lam({ color: "#9a6a42" });
    for (let i = 0; i < 6; i++) { const z = -3.2 - i * 6.2, x = this.bend(z); add(this.root, merge([box(0.3, 3.0, 0.3, x - 2.75, 0, z), box(0.3, 3.0, 0.3, x + 2.75, 0, z), box(6.1, 0.32, 0.36, x, 2.75, z)]), wood); }
    for (let i = 0; i < 6; i++) { const z = -0.4 - i * 6.2, x = this.bend(z) + 1.25; this.bulbs.push(add(this.root, at(new THREE.SphereGeometry(0.13, 16, 12), x, 2.5, z), glow("#fff0b0", 3), false)); add(this.root, merge([bar(V(x, 2.6, z), V(x, 3.3, z), 0.025), cyl(0.2, 0.07, 0.14, x, 2.6, z, 14)]), lam({ color: "#3a3436" }), false);
      const c = new Card(this.root, 128, 128, 4.2, true, true); c.draw("g", glowTex("rgba(255,168,70,0.5)")); c.mesh.position.set(x, 2.45, z - 0.1); this.glows.push(c); }
  }
}

/** cube whose corners melt: u 0 = sharp block, 1 = pebble */
export const meltable = (n: number) => { const g = new THREE.BoxGeometry(1, 1, 1, n, n, n), src = (g.attributes.position.array as Float32Array).slice(); return { g, set: (u: number, sx: number, sy: number, seed = 0) => { const a = g.attributes.position as THREE.BufferAttribute; for (let i = 0; i < a.count; i++) { const x = src[i * 3], y = src[i * 3 + 1], z = src[i * 3 + 2], l = Math.hypot(x, y, z), k = (mixN(1, 0.56 / l, u) * (1 + u * 0.1 * Math.sin(x * 9 + seed) * Math.cos(y * 8 + z * 7))); a.setXYZ(i, x * k * sx, y * k * sy, z * k * sx); } a.needsUpdate = true; g.computeVertexNormals(); } }; };

/** water thrown up, 800 x 800 card, u 0..1 */
export const SPLASH = (p: Pen, u: number, col = "#e6f6fa", seed = 0) => { for (let i = 0; i < 13; i++) { const a = -Math.PI * (0.06 + 0.88 * (i / 12)), d = 360 * u * (0.65 + 0.5 * hash(i, seed)), r = 46 * (1 - 0.65 * u) * (0.6 + 0.7 * hash(i, seed + 2)); p.ell(400 + d * Math.cos(a), 700 + d * Math.sin(a) * 1.6 + 420 * u * u, r, r * 1.1, col, 9); } };


// ---------------- canal that empties into the pit ----------------
export const FALL_FRAG = /* glsl */ `varying vec2 vU; uniform float t, front, len; uniform vec3 a, b, d, w;
float h21(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float vn(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(h21(i), h21(i + vec2(1.0, 0.0)), f.x), mix(h21(i + vec2(0.0, 1.0)), h21(i + vec2(1.0, 1.0)), f.x), f.y); }
float cut(float v, float e) { float k = max(fwidth(v), 0.01); return smoothstep(e - k, e + k, v); }
void main() { float y = vU.y, x = vU.x, edge = front + 2.4 * (vn(vec2(x * 1.4, 3.0)) - 0.5) + 1.2 * (vn(vec2(x * 4.0, 8.0)) - 0.5); if (y > edge) discard;
  float s = vn(vec2(x * 1.7, y * 0.16 - t * 5.0)) * 0.62 + vn(vec2(x * 4.5, y * 0.3 - t * 7.5)) * 0.42; vec3 c = mix(a, b, cut(s, 0.44)); c = mix(d, c, cut(s, 0.3)); c = mix(c, w, max(cut(s, 0.62), cut(y - edge, -1.3))); c = mix(c, w, cut(abs(x), 4.15)); gl_FragColor = vec4(c, 1.0); }`;

// ---------------- under water ----------------
/** our fish, facing left-front, on a 900 x 640 canvas */
export const drawFish = (p: Pen, f: number, o: { yuck: number; lick: number; lid: number }) => {
  const { yuck, lick, lid } = o, c = yuck > 0.5 ? "#c9c45a" : "#f28a35", d = yuck > 0.5 ? "#a39a3e" : "#d8662a", w = 10 * Math.sin(f * 0.5), E = (x: number, y: number, a: number, b: number): P2[] => Array.from({ length: 40 }, (_, i) => { const t = (i / 40) * TAU; return [x + a * Math.cos(t), y + b * Math.sin(t)]; });
  p.poly([[620, 320], [800, 200 + w], [850, 180 + w], [815, 320 + w * 0.6], [850, 465 + w], [790, 445 + w]], d, 12); p.poly([[340, 160], [400, 62], [520, 78], [560, 178]], d, 12); p.poly([[430, 475], [455, 565 + w], [545, 540 + w], [540, 455]], d, 12);
  const B = E(400, 320, 285, 185); p.poly(B, c, 0); p.clip(B, () => { p.ell(400, 520, 270, 150, "#ffd9a0", 0); for (const x of [500, 590]) p.band([[x + 30, 110], [x - 12, 320], [x + 30, 530]], "#fff4dc", 34, 8); }); p.poly(B, null, 15);
  p.poly([[420, 350], [530, 310 + w], [545, 385 + w], [440, 410]], d, 10);
  for (const x of [205, 345]) { p.ell(x, 250, 62, 68, "#ffffff", 11); if (yuck > 0.5) { p.poly([[x - 62, 180], [x + 62, 180], [x + 58, 246], [x - 58, 246]], c, 9); p.stroke([[x - 44, 262], [x + 44, 262]], 12); } else { p.dot(x - 12, 262 + 14 * lick, 24); p.dot(x - 20, 253 + 14 * lick, 8, "#ffffff"); if (lid > 0.4) { p.ell(x, 250, 62, 68, c, 11); p.stroke([[x - 48, 262], [x + 48, 262]], 11); } } }
  if (yuck > 0.5) { p.stroke([[185, 398], [215, 378], [245, 402], [275, 378], [305, 402], [335, 380]], 15); p.poly([[238, 398], [292, 398], [288, 470 + 6 * Math.sin(f * 1.7)], [262, 486 + 6 * Math.sin(f * 1.7)], [242, 468]], "#e8697c", 9); p.stroke([[160, 176], [240, 200]], 14); p.stroke([[390, 176], [310, 200]], 14); }
  else if (lick > 0.05) { p.ell(265, 392, 40, 24 + 14 * lick, "#5a1f2c", 11); p.poly([[242, 398], [290, 398], [288, 420 + 55 * lick], [265, 438 + 55 * lick], [244, 420 + 55 * lick]], "#e8697c", 8); } else p.arc(265, 372, 46, 28, 20, 160, 13);
};
