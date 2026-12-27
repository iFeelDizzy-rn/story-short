// Shared by every shot: painted sky with clouds, and flat characters lit by the scene's sun.
import * as THREE from "three";
import { LIGHTS, LOOK } from "./look/lights";
import { CHAR, untone } from "./look/shade";
import { NOINK } from "./look/ink";
import { CARD_K, cardShade } from "./look/cardshade";
import { cloudHD } from "./look/paint";
import { FrontOpts, Outfit, Pen, bodyFront } from "./look/toon";

export class Sky {
  root = new THREE.Group();
  private dome: THREE.Mesh; private clouds: THREE.Mesh[] = [];
  constructor(light: "day" | "golden" = "day") {
    const K = LOOK[light], e = K.sky.e.map((d) => THREE.MathUtils.degToRad(d)), u: Record<string, THREE.IUniform> = { e: { value: new THREE.Vector4(e[1], e[2], e[3], e[4]) } };
    K.sky.c.forEach((h, i) => { u["c" + i] = { value: untone(h) }; });
    this.dome = new THREE.Mesh(new THREE.SphereGeometry(850, 48, 24), new THREE.ShaderMaterial({
      uniforms: u, side: THREE.BackSide, depthWrite: false, fog: false,
      vertexShader: "varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
      fragmentShader: `uniform vec3 c0, c1, c2, c3, c4; uniform vec4 e; varying vec3 vP;
        void main(){ float el = asin(clamp(normalize(vP).y, -1.0, 1.0));
          vec3 c = mix(c0, c1, smoothstep(0.0, e.x, el)); c = mix(c, c2, smoothstep(e.x, e.y, el));
          c = mix(c, c3, smoothstep(e.y, e.z, el)); c = mix(c, c4, smoothstep(e.z, e.w, el)); gl_FragColor = vec4(c, 1.0); }`,
    }));
    this.dome.renderOrder = -1; this.dome.frustumCulled = false; this.dome.layers.set(NOINK); this.root.add(this.dome);
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2, d = 600 + (i % 3) * 50, w = 120 + (i % 4) * 30;
      const m = new THREE.Mesh(new THREE.PlaneGeometry(w, w / 2), new THREE.MeshBasicMaterial({ map: cloudHD(i % 4, K.cloud), color: new THREE.Color(1.1, 1.1, 1.1), transparent: true, depthWrite: false, fog: false }));
      m.position.set(Math.cos(a) * d, 75 + (i % 3) * 32, Math.sin(a) * d); m.layers.set(NOINK); this.clouds.push(m); this.root.add(m);
    }
  }
  update(cam: THREE.Camera) { this.dome.position.copy(cam.position); for (const m of this.clouds) m.lookAt(cam.position.x, m.position.y, cam.position.z); }
}

export const SU = 0.00216; // metres per design unit, as in the template
const RES = 3;             // canvas pixels per design unit (medium shots)

/** a flat character that turns to the lens; redrawn only when its pose changes */
export class Actor {
  mesh: THREE.Mesh; private mat: THREE.MeshLambertMaterial; private tex: THREE.CanvasTexture; private cv = document.createElement("canvas"); private key = "";
  /** light = null: the shot has set the card light itself; res = canvas pixels per design unit */
  constructor(private outfit: Outfit, light: "day" | "golden" | null = "day", private res = RES) {
    this.cv.width = 600 * res; this.cv.height = 1000 * res;
    this.tex = new THREE.CanvasTexture(this.cv); this.tex.colorSpace = THREE.SRGBColorSpace; this.tex.anisotropy = 8;
    if (light) { const L = LIGHTS[light];
    CHAR.uCharTint.value.set(...L.charTint); CHAR.uCharShade.value = L.charShade; CHAR.uGrad.value = L.charGrad; CHAR.uBodyGrad.value = L.bodyGrad; CHAR.uSideTint.value.set(...L.sideTint); }
    this.mat = cardShade(new THREE.MeshLambertMaterial({ map: this.tex, alphaTest: 0.5, side: THREE.DoubleSide }));
    const g = new THREE.PlaneGeometry(600 * SU, 1000 * SU); g.translate(0, (975 - 500) * SU, 0);
    this.mesh = new THREE.Mesh(g, this.mat); this.mesh.receiveShadow = true; this.mesh.renderOrder = 1; this.mesh.layers.set(NOINK);
    this.mesh.onBeforeRender = (r) => { const rt = r.getRenderTarget(); CARD_K.uPx.value = (rt ? rt.height : r.domElement.height) / 1920; };
  }
  /** key = anything that changes the drawing; sun = direction toward the sun */
  pose(key: string, o: FrontOpts, cam: THREE.Camera, sun: THREE.Vector3) {
    const p = this.mesh.position; this.mesh.rotation.y = Math.atan2(cam.position.x - p.x, cam.position.z - p.z);
    const right = new THREE.Vector3().setFromMatrixColumn(cam.matrixWorld, 0), st = Math.PI / 4;
    const light = Math.round(Math.atan2(-sun.y, sun.dot(right)) / st) * st, k = key + light.toFixed(2);
    if (k === this.key) return;
    this.key = k;
    const g = this.cv.getContext("2d")!;
    g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, this.cv.width, this.cv.height); g.setTransform(this.res, 0, 0, this.res, 0, 0);
    bodyFront(new Pen(g), this.outfit, { ...o, light }); this.tex.needsUpdate = true;
  }
}
