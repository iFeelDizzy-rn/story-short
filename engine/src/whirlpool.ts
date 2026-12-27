// Whirlpool look test (shot 11, frame 1232): draining lake seen from above. Pure function of the frame.
// Look values (light, shade, ink, grade) are the cartoon-3d-short template's; geometry and water are ours.
import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { LIGHTS, LOOK } from "./look/lights";
import { LFB, TONE, twoTone, untone } from "./look/shade";
import { NOINK } from "./look/ink";
import { grassHD, planksHD, rng } from "./look/paint";

const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
const TAU = Math.PI * 2;
export const FPS = 30;

// ---------------- shape of the water ----------------
export const FUNNEL = { depth: 27, rc: 8.5, pow: 2.0, hole: 2.6 };
/** water height at radius r: flat lake that bends into a throat */
export const waterY = (r: number) => -FUNNEL.depth / (1 + (r / FUNNEL.rc) ** FUNNEL.pow);
const slope = (r: number) => (waterY(r + 0.05) - waterY(r - 0.05)) / 0.1;
/** lake edge, a wobbly circle */
export const shoreR = (a: number) => 41 + 2.6 * Math.sin(2 * a + 0.6) + 1.7 * Math.sin(3 * a + 2.1) + 0.8 * Math.sin(7 * a);

// ---------------- camera: high aerial, slow orbit, 4 deg roll ----------------
export const camera = (f: number) => {
  const a = 0.1 + (f - 1176) * 0.0009, k = Math.exp(-0.002 * (f - 1176));
  const look = V(0, -4, -3.5), off = V(Math.sin(a) * 65, 78, Math.cos(a) * 65).multiplyScalar(k);
  return { pos: look.clone().add(off), look, fov: 51, roll: 0.07 };
};

// ---------------- boats: [radius, angle] at frame 1232, sliding inward along the spiral ----------------
const HULLS = ["#c2502f", "#2f6f9f", "#d39a2c", "#4e8a4a", "#8f4a3a", "#3f5f8a"];
const BARGES: [number, number][] = [
  [8.2, 2.5], [12.5, 0.75], [14.5, 4.1], [17.5, 5.6], [19, 2.2], [20.5, 3.2], [20.5, 0.1], [26, 4.35], [28, 1.65], [30, 5.15], [31.5, 1.17],
];
const TUG: [number, number] = [23.5, 1.0];
const SPIN = 2.4; // rad/s x (rc / r)^1.4
const omega = (r: number) => SPIN * (FUNNEL.rc / Math.max(r, 4)) ** 1.4;

const lam = (p: THREE.MeshLambertMaterialParameters, lift = 1) => twoTone(new THREE.MeshLambertMaterial(p), lift);
const at = (g: THREE.BufferGeometry, x: number, y: number, z: number) => g.translate(x, y, z);
const box = (w: number, h: number, d: number, x = 0, y = 0, z = 0) => at(new THREE.BoxGeometry(w, h, d), x, y + h / 2, z);
const cyl = (r0: number, r1: number, h: number, x = 0, y = 0, z = 0, n = 16) => at(new THREE.CylinderGeometry(r1, r0, h, n), x, y + h / 2, z);

/** flat-decked barge, raked at both ends, length along x */
const bargeHull = (L: number, W: number, H: number) => {
  const s = new THREE.Shape();
  s.moveTo(-L / 2, H); s.lineTo(L / 2, H); s.lineTo(L / 2 - 0.15, H * 0.55); s.lineTo(L / 2 - 1.1, -0.5); s.lineTo(-L / 2 + 1.1, -0.5); s.lineTo(-L / 2 + 0.15, H * 0.55); s.closePath();
  return at(new THREE.ExtrudeGeometry(s, { depth: W, bevelEnabled: false }), 0, 0, -W / 2);
};
const tugHull = () => {
  const s = new THREE.Shape();
  s.moveTo(-2.3, -1.05); s.lineTo(0.9, -1.05); s.quadraticCurveTo(2.2, -0.9, 2.9, 0); s.quadraticCurveTo(2.2, 0.9, 0.9, 1.05); s.lineTo(-2.3, 1.05); s.quadraticCurveTo(-2.7, 0, -2.3, -1.05);
  const g = new THREE.ExtrudeGeometry(s, { depth: 1.5, bevelEnabled: false, curveSegments: 10 });
  return g.rotateX(-Math.PI / 2).translate(0, -0.5, 0);
};

// ---------------- painted water ----------------
const WATER_DECL = /* glsl */ `#include <common>
varying vec3 vWP;
uniform float wTime, wRc, wHole, wSpin;
uniform vec3 cFar, cMid, cDeep, cThroat, cStreak, cFoam, wShade;
uniform vec4 boats[12];   // x, z, heading, half length
float h21(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
// value noise, periodic in x (period = per cells), so the streaks close around the circle
float pn(vec2 p, float per) {
  vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  float x0 = mod(i.x, per), x1 = mod(i.x + 1.0, per);
  return mix(mix(h21(vec2(x0, i.y)), h21(vec2(x1, i.y)), f.x), mix(h21(vec2(x0, i.y + 1.0)), h21(vec2(x1, i.y + 1.0)), f.x), f.y);
}
// crisp painted band: 1 above the threshold with a screen-space soft edge
float cut(float v, float t) { float w = max(fwidth(v), 0.012); return smoothstep(t - w, t + w, v); }`;
const WATER_COL = /* glsl */ `
  float r = length(vWP.xz), th = atan(vWP.z, vWP.x);
  float lr = log(max(r, 0.5) / wRc);
  float turn = th / 6.2831853 - wTime * wSpin / 6.2831853;       // 0..1 around the circle, rotating
  float s1 = turn + 0.42 * lr, s2 = turn + 0.50 * lr;            // log-spiral coordinates: streaks lie along s = const
  float in01 = 1.0 - smoothstep(3.0, 36.0, r);                   // 0 at the shore .. 1 in the throat
  // base colour in 4 painted steps, wobbling along the spiral
  float wob = (pn(vec2(s1 * 9.0, lr * 2.0), 9.0) - 0.5) * 5.0;
  float rr = r + wob * smoothstep(3.0, 14.0, r);
  vec3 wc = mix(cMid, cFar, cut(rr, 25.0));
  wc = mix(cDeep, wc, cut(rr, 13.5));
  wc = mix(cThroat, wc, cut(rr, 6.6));
  // broad arms (5) : lighter / darker ribbons that make the turn direction obvious from far away
  float arm = 0.5 + 0.5 * cos(6.2831853 * 5.0 * s1) + (pn(vec2(s1 * 20.0, lr * 3.0), 20.0) - 0.5) * 0.7;
  wc = mix(wc, wc * 0.72, (1.0 - cut(arm, 0.28)) * 0.75);
  wc = mix(wc, mix(wc, cStreak, 0.6), cut(arm, 0.92) * smoothstep(3.0, 8.0, r));
  // thin foam lines, denser toward the throat
  float n1 = pn(vec2(s2 * 46.0, lr * 2.6 + 7.0), 46.0), n2 = pn(vec2(s1 * 90.0, lr * 4.0 + 3.0), 90.0);
  float foam = cut(n1 * 0.75 + n2 * 0.35 + 0.16 * in01, 0.80);
  // foam rides on the arm crests as solid white ribbons
  float rib = cut(arm + 0.35 * (n1 - 0.5), 1.17 - 0.12 * in01);
  foam = max(foam, rib);
  // broken lace around the lip of the drain
  float lip = 1.0 - smoothstep(0.0, 0.55, abs(rr - wRc * 0.62) / 2.2);
  foam = max(foam, cut(lip * 0.7 + n2 * 0.6, 0.78));
  // white water where the boats cut through it (rounded box around each hull, plus a wake behind)
  for (int i = 0; i < 12; i++) {
    vec2 d = vWP.xz - boats[i].xy; float c = cos(boats[i].z), s = sin(boats[i].z);
    vec2 q = vec2(c * d.x - s * d.y, s * d.x + c * d.y);
    vec2 e = abs(q) - vec2(boats[i].w, 1.35);
    float bd = length(max(e, 0.0)) + min(max(e.x, e.y), 0.0);
    foam = max(foam, 1.0 - cut(bd + (n2 - 0.5) * 0.7, 0.55));
    float wk = step(q.x, 0.0) * (1.0 - smoothstep(0.0, 4.5, -q.x - boats[i].w));
    foam = max(foam, wk * cut(1.0 - abs(abs(q.y) - 1.3 - 0.12 * (-q.x)) * 1.5 + (n2 - 0.5) * 0.5, 0.62));
  }
  wc = mix(wc, cFoam, foam * mix(0.35, 1.0, smoothstep(wHole, 6.5, r)));
  wc *= smoothstep(wHole * 0.75, wHole * 1.9, r);                // black hole in the middle
  diffuseColor.rgb = wc;`;

/** polar strip mesh: rings of radius fn(k, angle) and height fn */
const polar = (rings: number, seg: number, R: (k: number, a: number) => number, Y: (k: number, a: number, r: number) => number, uv = 0) => {
  const p: number[] = [], t: number[] = [], ix: number[] = [];
  for (let k = 0; k < rings; k++) for (let j = 0; j <= seg; j++) {
    const a = (j / seg) * TAU, r = R(k, a), x = Math.cos(a) * r, z = Math.sin(a) * r;
    p.push(x, Y(k, a, r), z); t.push(x * uv, z * uv);
  }
  const n = seg + 1;
  for (let k = 0; k < rings - 1; k++) for (let j = 0; j < seg; j++) { const a = k * n + j, b = a + 1, c = a + n, d = c + 1; ix.push(a, b, c, b, d, c); }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(p, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(t, 2));
  g.setIndex(ix); g.computeVertexNormals();
  return g;
};

export class Whirlpool {
  root = new THREE.Group();
  private boats: THREE.Group[] = [];
  private U: Record<string, THREE.IUniform>;
  fog: THREE.Fog;
  /** extra angle for the tug (shot 11 needs it on the far side) */
  tugShift = 0;
  /** true: empty water, no barges or tug (shot 16) */
  noBoats = false;

  /** clear(x, z) = true: no tree there */
  constructor(clear: (x: number, z: number) => boolean = () => false) {
    const R = this.root, L = LIGHTS.day, rnd = rng(1980);
    // ---- light: template "day" two-tone values ----
    TONE.uLitCol.value.set(...L.lit); TONE.uShadeCol.value.set(...L.shade); TONE.uShadeLift.value.set(...L.lift);
    TONE.uLambert.value = L.lambert; TONE.uSideK.value = L.sideK; TONE.uTerm.value = L.term; TONE.uSat.value = LOOK.day.sat;
    const sun = new THREE.DirectionalLight(L.sunCol, L.sunI);
    sun.position.set(58, 72, 18); sun.castShadow = true; sun.shadow.mapSize.set(4096, 4096);
    Object.assign(sun.shadow.camera, { left: -75, right: 75, top: 75, bottom: -75, near: 5, far: 220 });
    sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.05;
    R.add(sun, sun.target);
    const fogC = untone(L.fog); this.fog = new THREE.Fog(fogC, 110, 420);

    // ---- water ----
    const c = (h: string) => ({ value: untone(h) });
    this.U = {
      wTime: { value: 0 }, wRc: { value: FUNNEL.rc }, wHole: { value: FUNNEL.hole }, wSpin: { value: 1.1 },
      cFar: c("#35b3c4"), cMid: c("#1d8dbb"), cDeep: c("#175f9c"), cThroat: c("#123a6c"), cStreak: c("#8fe3ea"), cFoam: c("#dfecf0"),
      wShade: { value: V(0.5, 0.56, 0.72) }, boats: { value: Array.from({ length: 12 }, () => new THREE.Vector4()) },
    };
    const wm = new THREE.MeshLambertMaterial({ color: 0xffffff, side: THREE.DoubleSide });
    wm.onBeforeCompile = (sh) => {
      Object.assign(sh.uniforms, this.U);
      sh.vertexShader = sh.vertexShader.replace("#include <common>", "#include <common>\nvarying vec3 vWP;")
        .replace("#include <project_vertex>", "#include <project_vertex>\nvWP = (modelMatrix * vec4(transformed, 1.0)).xyz;");
      sh.fragmentShader = sh.fragmentShader.replace("#include <common>", WATER_DECL).replace("#include <map_fragment>", WATER_COL)
        .replace("#include <lights_fragment_begin>", "float sunVis = 1.0;\n" + LFB)
        .replace("#include <lights_fragment_end>", `#include <lights_fragment_end>
  float side = NUM_DIR_LIGHTS > 0 ? max(dot(geometryNormal, directionalLights[0].direction), 0.0) : 1.0;
  float lk = sunVis * smoothstep(0.02, 0.22, side);
  reflectedLight.directDiffuse = diffuseColor.rgb * mix(wShade, vec3(1.0), lk);
  reflectedLight.indirectDiffuse = vec3(0.0);`);
    };
    wm.customProgramCacheKey = () => "whirl1";
    const N = 90;
    const water = new THREE.Mesh(polar(N, 256, (k) => 47 * (k / (N - 1)) ** 1.7, (_k, _a, r) => waterY(r)), wm);
    water.receiveShadow = true; water.castShadow = true; R.add(water);

    // ---- banks: wet mud, dry mud, grass ----
    const add = (g: THREE.BufferGeometry, m: THREE.Material, parent: THREE.Object3D = R) => {
      const o = new THREE.Mesh(g, m); o.castShadow = o.receiveShadow = true; parent.add(o); return o;
    };
    const ring = (r0: number, y0: number, r1: number, y1: number, m: THREE.Material, n = 2, uv = 0) =>
      add(polar(n, 256, (k, a) => shoreR(a) + r0 + (r1 - r0) * (k / (n - 1)), (k) => y0 + (y1 - y0) * (k / (n - 1)), uv), m);
    const ds = THREE.DoubleSide;
    ring(-3.5, -2.4, 0.6, 0.35, lam({ color: "#66534a", side: ds }));      // wet band the lake has just left
    ring(0.6, 0.35, 2.4, 1.0, lam({ color: "#ab9076", side: ds }));        // dry mud
    ring(2.4, 1.0, 2.7, 1.9, lam({ color: "#7d6656", side: ds }));         // cut bank
    const gt = grassHD(); gt.wrapS = gt.wrapT = THREE.RepeatWrapping; gt.anisotropy = 16;
    ring(2.7, 1.9, 420, 1.9, lam({ map: gt, side: ds, color: "#cfd0b0" }), 24, 1 / 9);

    // ---- trees ----
    const leaf = ["#4f9a3f", "#3f8644", "#77ac40", "#2f7450"].map((h) => lam({ color: h })), bark = lam({ color: "#7a5236" });
    const blob = (s: number, x: number, y: number, z: number) => at(new THREE.IcosahedronGeometry(s, 3), x, y, z);
    const crowns: THREE.BufferGeometry[][] = [[], [], [], []], trunks: THREE.BufferGeometry[] = [];
    for (let i = 0; i < 330; i++) {
      const a = rnd() * TAU, r = shoreR(a) + 5.5 + 75 * rnd() ** 1.5, s = 1.5 + rnd() * 1.3, x = Math.cos(a) * r, z = Math.sin(a) * r;
      if (Math.abs(a - 2.55) < 0.13 && r < shoreR(a) + 14) continue; // keep the dock clear
      if (clear(x, z)) continue;
      trunks.push(cyl(0.3, 0.22, s * 1.5, x, 1.8, z, 7).toNonIndexed());
      const g = crowns[Math.floor(rnd() * 4)];
      g.push(blob(s, x, 1.8 + s * 2, z), blob(s * 0.72, x + s * 0.7, 1.8 + s * 1.6, z + s * 0.3), blob(s * 0.66, x - s * 0.6, 1.8 + s * 1.65, z + s * 0.45));
    }
    crowns.forEach((g, i) => add(mergeGeometries(g)!, leaf[i])); add(mergeGeometries(trunks)!, bark);

    // ---- dock, left high and dry ----
    const dock = new THREE.Group(), pt = planksHD(), wood = lam({ map: pt }), post = lam({ color: "#6b4a30" });
    add(box(11, 0.25, 2.6, -5.5, 1.75, 0), wood, dock);
    for (const x of [-10.5, -7, -3.5]) for (const z of [-1.2, 1.2]) add(cyl(0.17, 0.17, 5, x, -2.4, z, 8), post, dock);
    dock.position.set(Math.cos(2.55) * (shoreR(2.55) + 3), 0, Math.sin(2.55) * (shoreR(2.55) + 3)); dock.rotation.y = -2.55; R.add(dock);

    // ---- barges and tug ----
    const deckM = lam({ color: "#d9b98a" }), dark = lam({ color: "#3a3436" }), cream = lam({ color: "#f3e6c8" }), red = lam({ color: "#d5392c" });
    const cargo = ["#8c6a4a", "#d8c08a", "#6c7480"].map((h) => lam({ color: h }));
    BARGES.forEach((_, i) => {
      const g = new THREE.Group(), hull = lam({ color: HULLS[i % HULLS.length] });
      add(bargeHull(6.6, 2.5, 0.85), hull, g); add(box(5.9, 0.1, 2.0, 0, 0.82, 0), deckM, g);
      if (i % 3 === 0) for (const x of [-1.7, 0, 1.7]) add(box(1.35, 0.95, 1.5, x, 0.9, 0), cargo[(i + Math.round(x)) % 3 < 0 ? 0 : (i + Math.round(x)) % 3], g);
      else if (i % 3 === 1) for (const x of [-1.5, 0.2, 1.9]) { const m = add(new THREE.ConeGeometry(0.95, 0.95, 14), cargo[1], g); m.position.set(x, 1.38, 0); }
      else { add(box(4.4, 0.55, 1.5, -0.2, 0.9, 0), cargo[2], g); for (const x of [-1.4, 0, 1.2]) add(box(0.12, 0.62, 1.6, x, 0.9, 0), dark, g); }
      for (const x of [-2.75, 2.75]) for (const z of [-0.8, 0.8]) add(cyl(0.12, 0.12, 0.4, x, 0.9, z, 8), dark, g);
      this.boats.push(g); R.add(g);
    });
    const tug = new THREE.Group();
    add(tugHull(), red, tug); add(box(3.6, 0.1, 1.6, -0.4, 1.0, 0), deckM, tug);
    add(box(2.2, 1.1, 1.3, -0.3, 1.05, 0), cream, tug); add(box(1.2, 0.95, 1.1, 0.1, 2.15, 0), cream, tug); add(box(1.5, 0.14, 1.4, 0.1, 3.1, 0), red, tug);
    add(box(0.06, 0.45, 0.85, 0.72, 2.45, 0), dark, tug);
    add(cyl(0.34, 0.34, 1.5, -1.0, 2.1, 0), dark, tug); add(cyl(0.36, 0.36, 0.35, -1.0, 2.9, 0), cream, tug);
    tug.children.forEach((o) => (o as THREE.Mesh).geometry.scale(1.35, 1.35, 1.35)); // hero size: it has to read at phone size
    this.boats.push(tug); R.add(tug);
    R.traverse((o) => { if (o.layers.mask === 1 << NOINK) o.castShadow = false; });
  }

  update(f: number, cam: THREE.PerspectiveCamera) {
    const c = camera(f), t = f / FPS, dt = (f - 1232) / FPS;
    cam.position.copy(c.pos); cam.up.set(0, 1, 0); cam.lookAt(c.look); cam.rotateZ(c.roll); cam.fov = c.fov; cam.near = 1; cam.far = 900;
    cam.updateProjectionMatrix(); cam.updateMatrixWorld();
    this.U.wTime.value = t;
    [...BARGES, TUG].forEach(([r0, a0], i) => {
      const r = Math.max(3, r0 - dt * 14 / r0), a = a0 + omega(r0) * dt + (i === 11 ? this.tugShift : 0), g = this.boats[i];
      const er = V(Math.cos(a), 0, Math.sin(a)), et = V(-Math.sin(a), 0, Math.cos(a));   // outward, direction of travel (+angle)
      const up = er.clone().multiplyScalar(-slope(r)).add(V(0, 1, 0)).normalize();
      const fw = et.clone().addScaledVector(er, -0.3); fw.addScaledVector(up, -fw.dot(up)).normalize();
      g.matrixAutoUpdate = false;
      const m = new THREE.Matrix4().makeBasis(fw, up, fw.clone().cross(up));
      m.multiply(new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(0.07 * Math.sin(i * 2.3 + t * 3), 0, 0.06 * Math.sin(i * 1.7 + t * 2.6))));
      g.matrix.copy(m).setPosition(er.x * r, waterY(r), er.z * r); g.matrixWorldNeedsUpdate = true;
      (this.U.boats.value as THREE.Vector4[])[i].set(er.x * r, er.z * r, -Math.atan2(fw.z, fw.x), i === 11 ? 3.6 : 3.2);
      if (this.noBoats) { g.visible = false; (this.U.boats.value as THREE.Vector4[])[i].set(900, 900, 0, 0); }
    });
  }
}
