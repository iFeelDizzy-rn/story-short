// Shot 1 (frames 0-117). 0-66: the lake swirls down the hole. 66-117: the Boss on a bluff above it, bit in one hand,
// pizza in the other; the pizza arrives on its word (frame 100) and the two match in size.
import * as THREE from "three";
import { Whirlpool, shoreR } from "./whirlpool";
import { Actor, Sky } from "./stagecraft";
import { BOSS, drillBit, pizza } from "./cast";
import { twoTone } from "./look/shade";
import { grassHD } from "./look/paint";

export const CUT = 66, PIZZA = 100;
const A = -0.59;                                   // bank angle: sun behind-left of the lens, dock on the far side
const TOP = 16, RC = shoreR(A) + 9;              // bluff height, distance of its centre from the drain
const dir = new THREE.Vector3(Math.cos(A), 0, Math.sin(A));
const smooth = (x: number) => { const t = Math.max(0, Math.min(1, x)); return t * t * (3 - 2 * t); };
/** eases in and overshoots by about 8 % */
const backOut = (x: number) => { const t = Math.max(0, Math.min(1, x)) - 1; return 1 + 2.4 * t * t * t + 1.4 * t * t; };
const SUN = new THREE.Vector3(58, 72, 18).normalize(); // = the whirlpool world's sun

export class Shot1 {
  root = new THREE.Group();
  private lake: Whirlpool; private sky = new Sky(); private boss = new Actor(BOSS); private bluff: THREE.Mesh;
  get fog() { return this.lake.fog; }
  constructor() {
    // keep trees off the bluff and out of the view line across the lake
    this.lake = new Whirlpool((x, z) => { const along = x * dir.x + z * dir.z, off = Math.abs(x * dir.z - z * dir.x); return along > 0 && off < 17; });
    const pts: THREE.Vector2[] = [];
    for (let i = 0; i <= 24; i++) { const r = 1.9 + (i / 24) * 10; pts.push(new THREE.Vector2(r, TOP * (1 - smooth(i / 24)) + 1.5 * smooth(i / 24))); }
    const g = new THREE.LatheGeometry([new THREE.Vector2(0.001, TOP), ...pts].reverse(), 64), p = g.attributes.position, uv = g.attributes.uv;
    for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) / 5, p.getZ(i) / 5);
    this.bluff = new THREE.Mesh(g, twoTone(new THREE.MeshLambertMaterial({ map: grassHD(), color: "#a4b58c", side: THREE.DoubleSide })));
    this.bluff.position.copy(dir).multiplyScalar(RC); this.bluff.receiveShadow = true;
    this.boss.mesh.position.copy(dir).multiplyScalar(RC - 1.75).setY(TOP);
    this.root.add(this.lake.root, this.sky.root, this.bluff, this.boss.mesh);
  }
  /** returns the lens: focus distance and blur in px */
  update(f: number, cam: THREE.PerspectiveCamera) {
    this.lake.update(1200 + f, cam);
    cam.near = 0.2; cam.updateProjectionMatrix(); // same near plane in both halves: the lens blur caches it on the first frame
    const second = f >= CUT; this.bluff.visible = this.boss.mesh.visible = second;
    if (!second) {
      cam.position.multiplyScalar(1.12 - 0.2 * smooth(f / 90)); cam.updateMatrixWorld(); this.sky.update(cam);
      return { focus: 60, blur: 0 };
    }
    const b = this.boss.mesh.position, side = new THREE.Vector3(dir.z, 0, -dir.x), d = 2.75 * Math.exp(-0.0012 * (f - CUT));
    const look = b.clone().add(new THREE.Vector3(0, 1.2, 0));
    cam.position.copy(look).addScaledVector(dir, d).addScaledVector(side, -0.32).add(new THREE.Vector3(0, 0.42, 0));
    cam.up.set(0, 1, 0); cam.lookAt(look); cam.fov = 39; cam.updateProjectionMatrix(); cam.updateMatrixWorld();
    this.sky.update(cam);
    // acting: admires the bit, blinks, turns to the pizza as it swings up, grins when the two match
    const bit = backOut((f - CUT + 3) / 8), k = backOut((f - PIZZA + 9) / 9), turn = smooth((f - 93) / 5);
    const lid = [0.5, 1, 1, 0.5][f - 77] ?? [0.5, 1, 1, 0.5][f - 93] ?? 0;   // second blink hides the change of side
    const right = f >= 95, grin = f >= 97, cheer = 4 * Math.sin(Math.PI * smooth((f - PIZZA - 1) / 9)); // both props bounce once on the match
    const by = 112 - 24 * bit - cheer, hy = 112 - 24 * k - cheer;
    this.boss.pose(`f${f}`, {
      mode: "stand", expr: grin ? "grin" : "smile", seed: 3, facing: right ? 1 : -1, look: right ? 1 : -1, blink: lid,
      tilt: 0.7 * Math.sin((f - CUT) * 0.12), headTilt: -3 + 6 * turn,
      arms: [{ e: [-70, by - 18], h: [-54 - 5 * bit, by], front: true }, { e: [70, hy - 18], h: [54 + 7 * k, hy], front: true }],
      front: (p, m) => { drillBit(p, m.hands[0], m.u, 0, 1.12); if (k > 0.02) pizza(p, m.hands[1], m.u, 36 * (0.35 + 0.65 * k)); for (const h of m.hands) p.dot(h[0], h[1], 5.5 * m.u); },
    }, cam, SUN);
    return { focus: d, blur: 15 };
  }
}
