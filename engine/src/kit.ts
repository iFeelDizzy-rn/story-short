// Building blocks for shots 2-16: geometry helpers, boats, rig, trees, calm painted water, the lake set, shot base class.
import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { LIGHTS, LOOK } from "./look/lights";
import { CHAR, LFB, TONE, twoTone, untone } from "./look/shade";
import { CARD_K, blobMaterial } from "./look/cardshade";
import { NOINK } from "./look/ink";
import { grassHD, planksHD, rng } from "./look/paint";
import { INK, Pen, fxContact } from "./look/toon";
import { Sky } from "./stagecraft";
import { shoreR } from "./whirlpool";

export const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
export const TAU = Math.PI * 2;
export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
/** 0..1 eased between frames a and b */
export const sm = (f: number, a: number, b: number) => { const t = clamp01((f - a) / (b - a)); return t * t * t * (t * (6 * t - 15) + 10); };
export const lin = (f: number, a: number, b: number) => clamp01((f - a) / (b - a));
export const mixN = (a: number, b: number, t: number) => a + (b - a) * t;
export const back = (x: number, k = 1.4) => { const t = clamp01(x) - 1; return 1 + (k + 1) * t * t * t + k * t * t; };
/** impact shake: flips sign every frame, dies in 7 frames */
export const kick = (f: number, at: number, amp = 1) => { const k = f - at; return k >= 0 && k < 7 ? amp * (k % 2 ? -1 : 1) * (1 - k / 7) ** 1.5 : 0; };
/** camera distance at which `width` metres fit across the upright picture. A standing person is about 0.75 m wide, arms out 1.2 m */
export const distFor = (width: number, fov = 40) => width / (1.125 * Math.tan((fov * Math.PI) / 360));
export const hash = (i: number, s = 0) => { const v = Math.sin(i * 127.1 + s * 311.7) * 43758.5453; return v - Math.floor(v); };

export const lam = (p: THREE.MeshLambertMaterialParameters, lift = 1) => twoTone(new THREE.MeshLambertMaterial(p), lift);
export const at = (g: THREE.BufferGeometry, x: number, y: number, z: number) => g.translate(x, y, z);
/** box standing on y */
export const box = (w: number, h: number, d: number, x = 0, y = 0, z = 0) => at(new THREE.BoxGeometry(w, h, d), x, y + h / 2, z);
export const cyl = (r0: number, r1: number, h: number, x = 0, y = 0, z = 0, n = 16) => at(new THREE.CylinderGeometry(r1, r0, h, n), x, y + h / 2, z);
/** round bar between two points */
export const bar = (a: THREE.Vector3, b: THREE.Vector3, r: number, n = 8) => {
  const d = b.clone().sub(a), g = new THREE.CylinderGeometry(r, r, d.length(), n);
  g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), d.clone().normalize()));
  return g.translate((a.x + b.x) / 2, (a.y + b.y) / 2, (a.z + b.z) / 2);
};
export const add = (parent: THREE.Object3D, g: THREE.BufferGeometry, m: THREE.Material, shadow = true) => {
  const o = new THREE.Mesh(g, m); o.castShadow = shadow; o.receiveShadow = true; parent.add(o); return o;
};
export const merge = (gs: THREE.BufferGeometry[]) => mergeGeometries(gs.map((g) => (g.index ? g.toNonIndexed() : g)))!;
/** self-lit thing whose on-screen colour is given */
export const glow = (hex: string, k = 1) => new THREE.MeshBasicMaterial({ color: untone(hex).multiplyScalar(k), fog: false });

export const polar = (rings: number, seg: number, R: (k: number, a: number) => number, Y: (k: number, a: number, r: number) => number, uv = 0, a0 = 0, a1 = TAU) => {
  const p: number[] = [], t: number[] = [], ix: number[] = [], n = seg + 1;
  for (let k = 0; k < rings; k++) for (let j = 0; j <= seg; j++) {
    const a = a0 + (j / seg) * (a1 - a0), r = R(k, a), x = Math.cos(a) * r, z = Math.sin(a) * r;
    p.push(x, Y(k, a, r), z); t.push(x * uv, z * uv);
  }
  for (let k = 0; k < rings - 1; k++) for (let j = 0; j < seg; j++) { const a = k * n + j, b = a + 1, c = a + n, d = c + 1; ix.push(a, b, c, b, d, c); }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(p, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(t, 2));
  g.setIndex(ix); g.computeVertexNormals(); return g;
};

// ---------------- boats (same designs as in whirlpool.ts) ----------------
const HULLS = ["#c2502f", "#2f6f9f", "#d39a2c", "#4e8a4a", "#8f4a3a", "#3f5f8a"];
export const makeBarge = (i: number) => {
  const g = new THREE.Group(), L = 6.6, W = 2.5, H = 0.85, s = new THREE.Shape();
  s.moveTo(-L / 2, H); s.lineTo(L / 2, H); s.lineTo(L / 2 - 0.15, H * 0.55); s.lineTo(L / 2 - 1.1, -0.5); s.lineTo(-L / 2 + 1.1, -0.5); s.lineTo(-L / 2 + 0.15, H * 0.55); s.closePath();
  add(g, at(new THREE.ExtrudeGeometry(s, { depth: W, bevelEnabled: false }), 0, 0, -W / 2), lam({ color: HULLS[i % 6] }));
  add(g, box(5.9, 0.1, 2.0, 0, 0.82, 0), lam({ color: "#d9b98a" }));
  const dark = lam({ color: "#3a3436" }), cargo = ["#8c6a4a", "#d8c08a", "#6c7480"].map((h) => lam({ color: h }));
  if (i % 3 === 0) [-1.7, 0, 1.7].forEach((x, k) => add(g, box(1.35, 0.95, 1.5, x, 0.9, 0), cargo[(i + k) % 3]));
  else if (i % 3 === 1) for (const x of [-1.5, 0.2, 1.9]) add(g, at(new THREE.ConeGeometry(0.95, 0.95, 14), x, 1.38, 0), cargo[1]);
  else { add(g, box(4.4, 0.55, 1.5, -0.2, 0.9, 0), cargo[2]); for (const x of [-1.4, 0, 1.2]) add(g, box(0.12, 0.62, 1.6, x, 0.9, 0), dark); }
  for (const x of [-2.75, 2.75]) for (const z of [-0.8, 0.8]) add(g, cyl(0.12, 0.12, 0.4, x, 0.9, z, 8), dark);
  return g;
};
export const makeTug = () => {
  const g = new THREE.Group(), s = new THREE.Shape();
  s.moveTo(-2.3, -1.05); s.lineTo(0.9, -1.05); s.quadraticCurveTo(2.2, -0.9, 2.9, 0); s.quadraticCurveTo(2.2, 0.9, 0.9, 1.05); s.lineTo(-2.3, 1.05); s.quadraticCurveTo(-2.7, 0, -2.3, -1.05);
  const red = lam({ color: "#d5392c" }), cream = lam({ color: "#f3e6c8" }), dark = lam({ color: "#3a3436" });
  add(g, new THREE.ExtrudeGeometry(s, { depth: 1.5, bevelEnabled: false, curveSegments: 10 }).rotateX(-Math.PI / 2).translate(0, -0.5, 0), red);
  add(g, box(3.6, 0.1, 1.6, -0.4, 1, 0), lam({ color: "#d9b98a" })); add(g, box(2.2, 1.1, 1.3, -0.3, 1.05, 0), cream); add(g, box(1.2, 0.95, 1.1, 0.1, 2.15, 0), cream);
  add(g, box(1.5, 0.14, 1.4, 0.1, 3.1, 0), red); add(g, box(0.06, 0.45, 0.85, 0.72, 2.45, 0), dark); add(g, cyl(0.34, 0.34, 1.5, -1, 2.1, 0), dark); add(g, cyl(0.36, 0.36, 0.35, -1, 2.9, 0), cream);
  g.scale.setScalar(1.35); return g;
};

// ---------------- drilling rig: origin on the waterline, deck top at y = 3.1 ----------------
export const DECK = 3.1;
export const makeRig = () => {
  const g = new THREE.Group(), red = lam({ color: "#cf4a34" }), white = lam({ color: "#efe6d4" }), steel = lam({ color: "#717b88" }), wood = lam({ map: planksHD(), color: "#e8d2ac" });
  add(g, box(10, 0.45, 9, 0, DECK - 0.45, 0), wood);
  add(g, merge([box(10.3, 0.3, 0.3, 0, DECK - 0.75, 4.4), box(10.3, 0.3, 0.3, 0, DECK - 0.75, -4.4), box(0.3, 0.3, 9, 5, DECK - 0.75, 0), box(0.3, 0.3, 9, -5, DECK - 0.75, 0)]), steel);
  const legs: THREE.BufferGeometry[] = [];
  for (const x of [-4.3, 4.3]) for (const z of [-3.8, 3.8]) legs.push(cyl(0.32, 0.32, 7, x, -4.2, z, 12));
  legs.push(bar(V(-4.3, 0.2, 3.8), V(4.3, 2.4, 3.8), 0.12), bar(V(4.3, 0.2, 3.8), V(-4.3, 2.4, 3.8), 0.12)); add(g, merge(legs), steel);
  // derrick: four leaning legs, five belts, crossed braces; alternate red and white bays
  const H = 14.5, B = 2.5, T = 0.65, P = (c: number, k: number) => { const w = mixN(B, T, k); return V([-w, w, w, -w][c], DECK + H * k, [w, w, -w, -w][c] - 0.6); };
  const bays: THREE.BufferGeometry[][] = [[], []];
  for (let k = 0; k < 5; k++) for (let c = 0; c < 4; c++) {
    const a = k / 5, b = (k + 1) / 5, d = (c + 1) % 4, G = bays[k % 2];
    G.push(bar(P(c, a), P(c, b), 0.16), bar(P(c, b), P(d, b), 0.1)); if (!(c === 0 && k === 0)) G.push(bar(P(c, a), P(d, b), 0.07), bar(P(d, a), P(c, b), 0.07));
  }
  add(g, merge(bays[0]), red); add(g, merge(bays[1]), white);
  add(g, box(2, 0.5, 2, 0, DECK + H, -0.6), steel); add(g, box(0.9, 1.2, 0.7, 0, DECK + 8.2, -0.6), lam({ color: "#e8b23a" })); add(g, cyl(0.13, 0.13, 11.5, 0, DECK - 3.2, -0.6, 10), steel);
  add(g, box(2.6, 2.1, 2.4, -3.4, DECK, -2.6), white); add(g, box(3, 0.2, 2.8, -3.4, DECK + 2.1, -2.6), red); add(g, box(1, 0.8, 0.06, -3.4, DECK + 0.9, -1.38), lam({ color: "#4f7fa6" }));
  for (const [x, z] of [[3.9, -3.2], [3.0, -3.4], [3.5, -2.4]]) add(g, cyl(0.42, 0.42, 1.05, x, DECK, z, 16), lam({ color: "#2f8a7c" }));
  return g;
};

// ---------------- trees ----------------
const LEAF = ["#4f9a3f", "#3f8644", "#77ac40", "#2f7450"];
export const trees = (parent: THREE.Object3D, spots: [number, number, number, number][], tint = 1) => {
  const crowns: THREE.BufferGeometry[][] = [[], [], [], []], trunks: THREE.BufferGeometry[] = [];
  const blob = (s: number, x: number, y: number, z: number) => at(new THREE.IcosahedronGeometry(s, 3), x, y, z);
  spots.forEach(([x, y, z, s], i) => {
    trunks.push(cyl(0.3 * s / 2, 0.22 * s / 2, s * 1.5, x, y - 0.1, z, 7));
    crowns[Math.floor(hash(i, 3) * 4)].push(blob(s, x, y + s * 2, z), blob(s * 0.72, x + s * 0.7, y + s * 1.6, z + s * 0.3), blob(s * 0.66, x - s * 0.6, y + s * 1.65, z + s * 0.45));
  });
  crowns.forEach((g, i) => { if (g.length) add(parent, merge(g), lam({ color: new THREE.Color(LEAF[i]).multiplyScalar(tint) })); });
  if (trunks.length) add(parent, merge(trunks), lam({ color: "#7a5236" }));
};

// ---------------- calm / flowing painted water ----------------
const W_DECL = /* glsl */ `#include <common>
varying vec3 vWP;
uniform float wTime, wScroll, wAxis, wCrest; uniform vec3 cNear, cMid, cFar, cCrest, wShade; uniform vec4 rings[10]; uniform vec4 hulls[12];
float h21(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float vn(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(h21(i), h21(i + vec2(1.0, 0.0)), f.x), mix(h21(i + vec2(0.0, 1.0)), h21(i + vec2(1.0, 1.0)), f.x), f.y); }
float cut(float v, float t) { float w = max(fwidth(v), 0.012); return smoothstep(t - w, t + w, v); }`;
const W_COL = /* glsl */ `
  vec2 p = wAxis > 0.5 ? vWP.zx : vWP.xz; p.x -= wScroll;
  float dc = length(cameraPosition - vWP);
  float big = vn(p * vec2(0.10, 0.22) + vec2(wTime * 0.12, 0.0)) * 0.7 + vn(p * vec2(0.25, 0.6) + 7.0) * 0.3;
  vec3 wc = mix(cNear, cMid, cut(big + dc * 0.006, 0.62)); wc = mix(wc, cFar, cut(big + dc * 0.0045, 0.98));
  float c1 = vn(p * vec2(0.34, 2.1) + vec2(wTime * 0.35, wTime * 0.12)), c2 = vn(p * vec2(0.8, 4.6) + vec2(-wTime * 0.3, 11.0));
  float foam = cut(c1 * 0.72 + c2 * 0.36, 0.86 - wCrest) * (1.0 - smoothstep(60.0, 130.0, dc));
  for (int i = 0; i < 10; i++) { if (rings[i].w <= 0.0) continue; float d = length(vWP.xz - rings[i].xy);
    foam = max(foam, cut(1.0 - abs(d - rings[i].z + (c2 - 0.5) * 0.12) / (0.07 + 0.16 * rings[i].w), 0.35) * step(0.02, rings[i].w)); }
  for (int i = 0; i < 12; i++) { if (hulls[i].w <= 0.0) continue; vec2 d = vWP.xz - hulls[i].xy; float c = cos(hulls[i].z), s = sin(hulls[i].z);
    vec2 q = vec2(c * d.x - s * d.y, s * d.x + c * d.y), e = abs(q) - vec2(hulls[i].w, hulls[i].w * 0.40);
    foam = max(foam, 1.0 - cut(length(max(e, 0.0)) + min(max(e.x, e.y), 0.0) + (c2 - 0.5) * 0.4, 0.22)); }
  diffuseColor.rgb = mix(wc, cCrest, foam);`;
export type WaterU = Record<string, THREE.IUniform>;
export const waterMat = (light: "day" | "golden" | "mud" = "day") => {
  const K = light === "mud" ? { near: "#8a6443", mid: "#765238", far: "#4d3a35", crest: "#d9b98e", shade: [0.5, 0.5, 0.62] } : LOOK[light].water;
  const c = (h: string) => ({ value: untone(h) });
  const u: WaterU = { wTime: { value: 0 }, wScroll: { value: 0 }, wAxis: { value: 0 }, wCrest: { value: 0 }, cNear: c(light === "day" ? "#35b3c4" : K.near), cMid: c(light === "day" ? "#1f9cc0" : K.mid), cFar: c(light === "day" ? "#2283b6" : K.far), cCrest: c(K.crest === "#7ddfe8" ? "#d6f3f5" : K.crest),
    wShade: { value: V(...(K.shade as [number, number, number])) }, rings: { value: Array.from({ length: 10 }, () => new THREE.Vector4()) }, hulls: { value: Array.from({ length: 12 }, () => new THREE.Vector4()) } };
  const m = new THREE.MeshLambertMaterial({ color: 0xffffff, side: THREE.DoubleSide });
  m.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, u);
    sh.vertexShader = sh.vertexShader.replace("#include <common>", "#include <common>\nvarying vec3 vWP;").replace("#include <project_vertex>", "#include <project_vertex>\nvWP = (modelMatrix * vec4(transformed, 1.0)).xyz;");
    sh.fragmentShader = sh.fragmentShader.replace("#include <common>", W_DECL).replace("#include <map_fragment>", W_COL).replace("#include <lights_fragment_begin>", "float sunVis = 1.0;\n" + LFB)
      .replace("#include <lights_fragment_end>", "#include <lights_fragment_end>\nreflectedLight.directDiffuse = diffuseColor.rgb * mix(wShade, vec3(1.0), sunVis); reflectedLight.indirectDiffuse = vec3(0.0);");
  };
  m.customProgramCacheKey = () => "calm2";
  return { m, u, ring: (i: number, x: number, z: number, r: number, k: number) => (u.rings.value[i] as THREE.Vector4).set(x, z, r, Math.max(0, k)), hull: (i: number, x: number, z: number, h: number, half: number) => (u.hulls.value[i] as THREE.Vector4).set(x, z, h, half) };
};

// ---------------- cards ----------------
/** canvas drawing on a flat card; hard cut-out unless soft */
export class Card {
  mesh: THREE.Mesh; mat: THREE.MeshBasicMaterial; private cv = document.createElement("canvas"); private tex: THREE.CanvasTexture; private key = "";
  constructor(parent: THREE.Object3D, public w: number, public h: number, size: number, soft = false, additive = false) {
    this.cv.width = w; this.cv.height = h; this.tex = new THREE.CanvasTexture(this.cv); this.tex.colorSpace = THREE.SRGBColorSpace; this.tex.anisotropy = 8;
    this.mat = new THREE.MeshBasicMaterial({ map: this.tex, side: THREE.DoubleSide, ...(soft ? { transparent: true, depthWrite: false } : { alphaTest: 0.5 }), ...(additive ? { blending: THREE.AdditiveBlending, fog: false } : {}) });
    this.mesh = new THREE.Mesh(new THREE.PlaneGeometry(size, (size * h) / w), this.mat); this.mesh.layers.set(NOINK); this.mesh.renderOrder = soft ? 4 : 1; parent.add(this.mesh);
  }
  draw(key: string, fn: (p: Pen) => void) { if (key !== this.key) { this.key = key; const g = this.cv.getContext("2d")!; g.clearRect(0, 0, this.w, this.h); fn(new Pen(g)); this.tex.needsUpdate = true; } return this; }
  /** place it turned to the lens */
  put(x: number, y: number, z: number, cam: THREE.Camera, s = 1, rot = 0) { const m = this.mesh; m.visible = s > 0.001; m.position.set(x, y, z); m.quaternion.copy(cam.quaternion); m.rotateZ(rot); m.scale.setScalar(Math.max(s, 0.001)); return this; }
  hide() { this.mesh.visible = false; }
}
/** soft dark pool under standing feet */
export const contact = (parent: THREE.Object3D, col = "#7c7da0", size = 0.95) => {
  const cv = document.createElement("canvas"); cv.width = cv.height = 128; fxContact(new Pen(cv.getContext("2d")!), col);
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.generateMipmaps = false; t.minFilter = THREE.LinearFilter;
  const m = new THREE.Mesh(new THREE.PlaneGeometry(size, size * 0.62).rotateX(-Math.PI / 2), blobMaterial(t)); m.layers.set(NOINK); m.renderOrder = 0.5; parent.add(m); return m;
};
export const glowTex = (col: string) => (p: Pen) => {
  const g = p.g, w = g.canvas.width / 2, gr = g.createRadialGradient(w, w, 0, w, w, w); gr.addColorStop(0, col); gr.addColorStop(1, "rgba(0,0,0,0)"); g.fillStyle = gr; g.fillRect(0, 0, 2 * w, 2 * w);
};
/** comic pop: a star that grows and thins out, 500 x 500 canvas, t 0..1 */
export const pop = (p: Pen, t: number, col: string, n = 10) => {
  const e = 1 - (1 - t) ** 3, pts: [number, number][] = [];
  for (let i = 0; i < n * 2; i++) { const a = (i / (n * 2)) * TAU + 0.1, r = i % 2 ? 60 + 60 * e : (110 + 125 * e) * (i % 4 ? 0.82 : 1); pts.push([250 + r * Math.cos(a), 250 + r * Math.sin(a)]); }
  if (t < 0.55) { p.poly(pts, col, 11); p.ell(250, 250, 62 * (1 - t), 62 * (1 - t), "#ffffff", 0); }
  else for (let i = 0; i < n; i++) { const a = (i / n) * TAU + 0.1, r = 130 + 100 * e; p.ell(250 + r * Math.cos(a), 250 + r * Math.sin(a), 20 * (1.1 - t) + 5, 20 * (1.1 - t) + 5, col, 7); }
};
/** blend the day light into the mine light (0 = day, 1 = mine) */
export const mineTone = (k: number) => {
  const L = LIGHTS.day, g = (a: [number, number, number], b: [number, number, number]) => a.map((x, i) => mixN(x, b[i], k)) as [number, number, number];
  TONE.uLitCol.value.set(...g(L.lit, [1.02, 0.95, 0.86])); TONE.uShadeCol.value.set(...g(L.shade, [0.34, 0.37, 0.52])); TONE.uShadeLift.value.set(...g(L.lift, [0.02, 0.03, 0.07]));
};
/** blink schedule: 0 open .. 1 shut */
export const blinkAt = (f: number, i: number) => { let s = Math.round(-70 * hash(i, 9)); for (let n = 0; s <= f && n < 400; n++) { const k = f - s; if (k >= 0 && k < 4) return [0.5, 1, 1, 0.5][k]; s += Math.round(28 + 50 * hash(i * 31 + n, 13)); } return 0; };

// ---------------- shot base ----------------
export type Lens = { focus: number; blur: number };
export type Mood = "day" | "golden" | "mine";
export const setMood = (mood: Mood) => {
  const L = LIGHTS[mood === "golden" ? "golden" : "day"], K = LOOK[mood === "golden" ? "golden" : "day"];
  TONE.uLitCol.value.set(...L.lit); TONE.uShadeCol.value.set(...L.shade); TONE.uShadeLift.value.set(...L.lift); TONE.uLambert.value = L.lambert; TONE.uSideK.value = L.sideK; TONE.uTerm.value = L.term; TONE.uBounce.value.set(...K.bounce); TONE.uSat.value = K.sat;
  CHAR.uCharTint.value.set(...L.charTint); CHAR.uCharShade.value = L.charShade; CHAR.uGrad.value = L.charGrad; CHAR.uBodyGrad.value = L.bodyGrad; CHAR.uSideTint.value.set(...L.sideTint);
  if (mood === "mine") { TONE.uLitCol.value.set(1.02, 0.95, 0.86); TONE.uShadeCol.value.set(0.34, 0.37, 0.52); TONE.uShadeLift.value.set(0.02, 0.03, 0.07); TONE.uSat.value = 1; CARD_K.uGain.value = 0.9; }
};
export abstract class Shot {
  root = new THREE.Group(); fog: THREE.Fog; sky?: Sky; sunDir: THREE.Vector3; sun: THREE.DirectionalLight;
  constructor(public mood: Mood, sunDir: THREE.Vector3, center = V(0, 0, 0), R = 60, sky = true) {
    setMood(mood); this.sunDir = sunDir.clone().normalize();
    const L = LIGHTS[mood === "golden" ? "golden" : "day"];
    this.fog = mood === "mine" ? new THREE.Fog(untone("#1c2744"), 9, 60) : new THREE.Fog(untone(L.fog), mood === "golden" ? 60 : 110, 420);
    this.sun = new THREE.DirectionalLight(L.sunCol, L.sunI); this.sun.castShadow = true; this.sun.shadow.mapSize.set(4096, 4096); this.root.add(this.sun, this.sun.target);
    this.aim(center, R); this.sun.shadow.bias = -0.0004; this.sun.shadow.normalBias = 0.02 + R * 0.0006;
    if (sky) {
      this.sky = new Sky(mood === "golden" ? "golden" : "day"); this.root.add(this.sky.root);
      if (mood === "golden") { const d = new THREE.Mesh(new THREE.CircleGeometry(24, 40), new THREE.MeshBasicMaterial({ color: new THREE.Color(6, 4.4, 2.4), fog: false, side: THREE.DoubleSide })); d.position.copy(this.sunDir).multiplyScalar(800); d.lookAt(0, 0, 0); d.layers.set(NOINK); this.root.add(d); }
    }
  }
  aim(center: THREE.Vector3, R: number) {
    this.sun.position.copy(center).addScaledVector(this.sunDir, 200); this.sun.target.position.copy(center);
    Object.assign(this.sun.shadow.camera, { left: -R, right: R, top: R, bottom: -R, near: 5, far: 420 }); this.sun.shadow.camera.updateProjectionMatrix();
  }
  look(cam: THREE.PerspectiveCamera, pos: THREE.Vector3, target: THREE.Vector3, fov: number, roll = 0) {
    cam.position.copy(pos); cam.up.set(0, 1, 0); cam.lookAt(target); cam.rotateZ(roll); cam.fov = fov; cam.near = 0.2; cam.far = 900; cam.updateProjectionMatrix(); cam.updateMatrixWorld(); this.sky?.update(cam);
  }
  abstract update(f: number, cam: THREE.PerspectiveCamera): Lens;
}

// ---------------- the lake, calm and full ----------------
export const LEVEL = 0.9;
export class LakeSet {
  root = new THREE.Group(); water; surface: THREE.Mesh;
  constructor(light: "day" | "golden", clear: (x: number, z: number) => boolean = () => false) {
    const R = this.root, ds = THREE.DoubleSide, rnd = rng(1980);
    this.water = waterMat(light);
    this.surface = new THREE.Mesh(new THREE.CircleGeometry(47, 128).rotateX(-Math.PI / 2), this.water.m); this.surface.position.y = LEVEL; this.surface.receiveShadow = true; R.add(this.surface);
    const ring = (r0: number, y0: number, r1: number, y1: number, m: THREE.Material, n = 2, uv = 0) => add(R, polar(n, 256, (k, a) => shoreR(a) + r0 + (r1 - r0) * (k / (n - 1)), (k) => y0 + (y1 - y0) * (k / (n - 1)), uv), m);
    ring(-3.5, -2.4, 0.6, 0.35, lam({ color: "#66534a", side: ds })); ring(0.6, 0.35, 2.4, 1.0, lam({ color: "#ab9076", side: ds })); ring(2.4, 1.0, 2.7, 1.9, lam({ color: "#7d6656", side: ds }));
    const gt = grassHD(); gt.wrapS = gt.wrapT = THREE.RepeatWrapping; gt.anisotropy = 16; ring(2.7, 1.9, 420, 1.9, lam({ map: gt, side: ds, color: "#bcc49c" }), 24, 1 / 9);
    const T: [number, number, number, number][] = [];
    for (let i = 0; i < 330; i++) { const a = rnd() * TAU, r = shoreR(a) + 5.5 + 75 * rnd() ** 1.5, s = 1.5 + rnd() * 1.3, x = Math.cos(a) * r, z = Math.sin(a) * r; if (!clear(x, z)) T.push([x, 1.9, z, s]); }
    trees(R, T);
    const dock = new THREE.Group(), post = lam({ color: "#6b4a30" }); add(dock, box(11, 0.25, 2.6, -5.5, 1.75, 0), lam({ map: planksHD() }));
    for (const x of [-10.5, -7, -3.5]) for (const z of [-1.2, 1.2]) add(dock, cyl(0.17, 0.17, 5, x, -2.4, z, 8), post);
    dock.position.set(Math.cos(2.55) * (shoreR(2.55) + 3), 0, Math.sin(2.55) * (shoreR(2.55) + 3)); dock.rotation.y = -2.55; R.add(dock);
  }
  time(f: number) { this.water.u.wTime.value = f / 30; }
}
export { INK };
