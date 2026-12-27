// Shots 6-10: the cutaway, the mine, the elevator, the sugar cube, the growing hole. All times are film frames.
import * as THREE from "three";
import { Actor } from "./stagecraft";
import { ELECTRICIAN, FISHERMAN, MINERS, alarmBox } from "./cast";
import { Card, Lens, Shot, TAU, V, add, at, back, bar, blinkAt, box, clamp01, contact, cyl, glow, glowTex, hash, kick, lam, lin, merge, mineTone, mixN, sm, trees, waterMat } from "./kit";
import { NOINK } from "./look/ink";
import { planksHD } from "./look/paint";
import { TONE, untone } from "./look/shade";
import { ArmSpec, FrontOpts, Pen, fxNote, fxSplash } from "./look/toon";
import { CutSet, Tunnel, arm, cart, digger, fishing, meltable, u3 } from "./places";

export class Shot6 extends Shot {
  set = new CutSet(); fish = new Actor(FISHERMAN, null, 1.5); men = Array.from({ length: 14 }, (_, i) => new Actor(MINERS[i % 4], null, 1.6)); cart = cart(this.root); notes = [0, 1].map(() => new Card(this.root, 220, 260, 0.5));
  constructor() { super("day", V(-0.35, 0.65, 0.8), V(0, -12, -4), 34); this.root.add(this.set.root, this.fish.mesh, ...this.men.map((m) => m.mesh)); }
  update(f: number, cam: THREE.PerspectiveCamera): Lens {
    this.set.time(f); const k = sm(f, 586, 632), dark = sm(f, 600, 622); mineTone(dark); this.fog.near = mixN(110, 24, dark); this.fog.far = mixN(420, 60, dark);
    this.look(cam, V(0.3, mixN(2.2, -16.2, k), mixN(24, 17, k) - (f - 584) * 0.012), V(0, mixN(0.3, -16.9, k), 0), 42);
    this.fish.mesh.position.set(1.3, 0.02 + 0.04 * Math.sin(f * 0.14), -0.4); this.fish.pose(`${f}`, fishing(f, { look: -1 }), cam, this.sunDir);
    const y = -15.75, y2 = -23.25, whist = f > 640, step = (a: number) => ((f - 584) / 30 + a) % 1;
    const P: [number, number, number, FrontOpts][] = [
      [-1.35, y, -1.9, digger(f, -1, 12)], [0.25, y, -1.5, { mode: "stand", seed: 21, facing: whist ? 0 : -1, look: whist ? 0 : -1, expr: f > 632 ? "whistle" : "grin", blink: blinkAt(f, 2), tilt: 3 * Math.sin(f * 0.21), headTilt: 3 * Math.sin(f * 0.21 + 1), arms: [arm([-60, 50], [-44, 82], true), arm([60, 50], [44, 82], true)] }],
      [4.6, y, -2, digger(f, 1, 35)], [-5.4, y, -2, digger(f, 1, 27)],
      [mixN(-0.2, -1.9, lin(f, 616, 710)), y2, -1.5, { mode: "stroll", phase: step(0), seed: 9, facing: -1, look: -1, expr: "smile", blink: blinkAt(f, 6), arms: [arm([-52, 44], [-66, 52], true), arm([-4, 48], [-50, 56], true)] }],
      [1.7, y2, -1.6, digger(f + 9, 1, 14)], [0.7, y2, -3.4, { mode: "stand", seed: 5, expr: "smile", blink: blinkAt(f, 11), wave: Math.sin(f * 0.35) }], [4.9, y2, -1.8, digger(f + 4, 1, 22)], [-5.2, y2, -1.8, digger(f, -1, 31)],
      [1.55, y, -2.6, digger(f + 13, 1, 42)], [-0.45, y, -4.2, { mode: "stroll", phase: step(0.4), seed: 44, facing: 1, look: 1, expr: "smile", blink: blinkAt(f, 14) }], [0.95, y, -4.6, digger(f + 6, 1, 46)],
      [-0.75, y2, -4.4, digger(f + 16, -1, 48)], [1.55, y2, -4.8, { mode: "stand", seed: 50, facing: -1, look: -1, expr: "grin", blink: blinkAt(f, 17), tilt: 2 * Math.sin(f * 0.13) }],
    ];
    this.men.forEach((m, i) => { const [x, yy, z, o] = P[i]; m.mesh.position.set(x, yy, z); m.pose(`${f}`, o, cam, this.sunDir); }); this.cart.position.set(P[4][0] - 1.25, y2, -1.5);
    this.notes.forEach((n, i) => { const u = ((f - 640 + i * 17) % 34) / 34; if (f < 640 + i * 17) return n.hide(); n.draw("n", (p) => fxNote(p, i, "#ffd35a")); n.put(0.75 + 0.35 * u + 0.12 * Math.sin(u * 9), y + 1.9 + 1.2 * u, -1.2, cam, u < 0.85 ? back(u * 5) : (1 - u) / 0.15, 0.2 * Math.sin(u * 8)); });
    return { focus: 16, blur: 0 };
  }
}

export class Shot10 extends Shot {
  set = new CutSet(); cart = cart(this.root); bits = Array.from({ length: 10 }, () => new Card(this.root, 128, 128, 0.7));
  constructor() { super("day", V(-0.35, 0.65, 0.8), V(0, -12, -4), 34); mineTone(1); this.fog.near = 40; this.fog.far = 90; this.root.add(this.set.root); this.bits.forEach((b) => b.draw("s", (p) => p.poly([[20, 40], [70, 14], [112, 52], [96, 108], [38, 112]], "#f4f5fa", 8))); }
  update(f: number, cam: THREE.PerspectiveCamera): Lens {
    this.set.time(f); const U = this.set.U, g = (a: number) => back((f - a) / 9, 1.8), h = 0.42 * back((f - 1012) / 8) + 0.62 * g(1052) + 1.15 * g(1073);
    U.uHole.value = f < 1012 ? 0.02 : h * (1 + 0.03 * Math.sin(f * 1.9)); U.uPillar.value = 1.6 - 0.45 * g(1052) - 0.75 * g(1073); U.uLake.value = -0.9 * lin(f, 1052, 1125);
    U.uFill.value = 0.25 * lin(f, 1016, 1040) + 0.7 * sm(f, 1036, 1068) + 1.9 * sm(f, 1068, 1125); const fold = sm(f, 1091, 1101); U.uFold.value = fold; U.uFillB.value = 1.7 * sm(f, 1086, 1125);
    const punch = 0.006 * (Math.min(8, Math.max(0, f - 1052)) + Math.min(8, Math.max(0, f - 1073))), s = kick(f, 1052, 0.1) + kick(f, 1073, 0.16) + kick(f, 1099, 0.12);
    this.look(cam, V(s, -11.6 + s, 33.5 * (1 - punch) * (1 - 0.0008 * (f - 1017))), V(s, -11.7 + s, 0), 42);
    this.cart.position.set(-1.6 - 0.004 * Math.max(0, f - 1040), -15.75 + Math.max(0, U.uFill.value - 0.4), -1.6); this.cart.rotation.z = 0.12 * Math.sin(f * 0.3) * lin(f, 1040, 1060);
    this.bits.forEach((b, i) => { const t0 = i < 4 ? 1052 : i < 7 ? 1073 : 1093, t = (f - t0 - (i % 3) * 2) / 30; if (t < 0 || t > 1.2) return b.hide(); const x0 = i < 7 ? 0.9 + (i % 2 ? 1 : -1) * U.uHole.value : -6 + (i - 8) * 1.6, y0 = i < 7 ? -8 - i * 0.5 : -19.2; b.put(x0 + (i % 2 ? 1 : -1) * t * 1.4, y0 - 6 * t * t, 0.5, cam, 0.6 + hash(i) * 0.7, t * 6 + i); });
    return { focus: 33, blur: 0 };
  }
}

export class Shot7 extends Shot {
  set = new Tunnel(); el = new Actor(ELECTRICIAN, null, 3); mud = waterMat("mud"); water: THREE.Mesh; wave: THREE.Mesh; foam: THREE.Mesh[] = []; box = new Card(this.root, 512, 512, 0.95); hit = new Card(this.root, 500, 500, 1.5); spark = new Card(this.root, 500, 500, 0.7); blob = contact(this.root, "#6a7090");
  constructor() {
    super("mine", V(-0.4, 0.75, 0.75), V(0, 0, -10), 32, false); this.root.add(this.set.root, this.el.mesh);
    this.water = add(this.root, new THREE.PlaneGeometry(40, 66).rotateX(-Math.PI / 2).translate(0, 0, -26), this.mud.m, false); this.mud.u.wAxis.value = 1; this.mud.u.wCrest.value = 0.08;
    this.wave = add(this.root, new THREE.PlaneGeometry(8.5, 1, 40, 12), this.mud.m, false); this.wave.frustumCulled = false;
    const fm = lam({ color: "#f4e8d2" }); for (let i = 0; i < 60; i++) { const m = add(this.root, new THREE.IcosahedronGeometry(0.42, 2), fm, false); this.foam.push(m); }
  }
  update(f: number, cam: THREE.PerspectiveCamera): Lens {
    const cut2 = f >= 746 && f < 796, late = f >= 796, lvl = 0.03 + 0.27 * sm(f, 746, 800) + 0.1 * lin(f, 800, 830); this.water.position.set(0, lvl, mixN(-30, 0, lin(f, 728, 758))); // a brown sheet slides in from the back of the tunnel
    this.mud.u.wTime.value = f / 14; this.mud.u.wScroll.value = (f - 710) * 0.12;
    const s = kick(f, 814, 0.05); this.el.mesh.position.set(late ? 0.15 : 0, 0, 0); this.blob.position.set(0, 0.02, 0); this.blob.visible = f < 751;
    if (cut2) this.look(cam, V(0.2, 0.6, 2.7 - (f - 746) * 0.006), V(0.03, 0.4, 0), 27);
    else if (late) this.look(cam, V(0.05 + s, 1.8 + s, 4.9 - (f - 796) * 0.012), V(-0.3 + s, 1.45 + s, 0), 42, 0.05 * back((f - 795) / 7) + s * 0.3);
    else this.look(cam, V(-0.2, 1.65, 4.3 - (f - 710) * 0.01), V(0.18, 1.5, 0), 40);
    const flick = f < 734 ? (hash(f >> 1, 4) > 0.45 ? 1 : 0.25) : 1; this.set.glows[0].mat.opacity = flick; (this.set.bulbs[0].material as THREE.MeshBasicMaterial).color.copy(untone("#fff0b0")).multiplyScalar(0.7 + 2.3 * flick);
    if (f < 734 && f % 11 < 4) { this.spark.draw(`${f % 11}`, (p) => { for (let i = 0; i < 7; i++) { const a = i * 0.9 + (f % 11), r = 90 + 35 * (f % 11); p.stroke([[250 + r * Math.cos(a), 250 + r * Math.sin(a)], [250 + (r + 55) * Math.cos(a), 250 + (r + 55) * Math.sin(a)]], 14, "#ffd84a"); } }); this.spark.put(1.2, 2.42, -0.2, cam); } else this.spark.hide();
    const slam = sm(f, 806, 814), hitK = f >= 814, down = f >= 737, lid = [0.5, 1, 1, 0.5][f - 735] ?? [0.5, 1, 1, 0.5][f - 800] ?? (f < 730 ? blinkAt(f, 7) : 0);
    const h: [number, number] = [mixN(-60, -142, slam), mixN(-10, 14, slam) - 40 * Math.sin(Math.PI * slam) * (hitK ? 0 : 1)];
    this.el.pose(`${f}`, late ? { mode: "stand", seed: 16, facing: hitK ? -1 : 0, look: hitK ? -1 : f > 804 ? -1 : 0, expr: "shock", blink: lid, tilt: -8 * slam + kick(f, 814, 4), arms: [arm([mixN(-60, -80, slam), 26], h, true), arm([62, 28], [74, -8])] }
      : { mode: "stand", seed: 16, facing: 1, look: 1, expr: down ? "shock" : "neutral", blink: lid, headTilt: down ? 9 : -7, tilt: down ? 3 : 2, arms: [arm([-58, 48], [-44, 80], true), down ? arm([64, 10], [82, -20]) : arm([66, -20], [92, -62 + 4 * Math.sin(f * 0.8)])] }, cam, this.sunDir);
    this.box.mesh.visible = late; if (late) { const r = hitK; this.box.draw(`${r}${r ? f % 4 : 0}`, (p) => alarmBox(p, 256, 256, 6.6, r && f % 4 < 3)); this.box.put(-0.92 + (r ? 0.015 * (f % 2 ? 1 : -1) : 0), 1.42, 0.14, cam); }
    if (f >= 814 && f < 820) { this.hit.draw(`${f}`, (p) => { const u = (f - 814) / 6; for (let i = 0; i < 9; i++) { const a = (i / 9) * TAU, r = 150 + 60 * u; p.stroke([[250 + r * Math.cos(a), 250 + r * Math.sin(a)], [250 + (r + 60 * (1 - u)) * Math.cos(a), 250 + (r + 60 * (1 - u)) * Math.sin(a)]], 13, "#ffd35a"); } }); this.hit.put(-0.92, 1.42, 0.2, cam); } else this.hit.hide();
    // the flood comes round the bend
    const zw = mixN(-34, -5.5, lin(f, 790, 834) ** 1.15), show = late; this.wave.visible = show; const g = this.wave.geometry, pos = g.attributes.position as THREE.BufferAttribute, bx = this.set.bend(zw);
    if (show) { for (let j = 0; j <= 12; j++) for (let i = 0; i <= 40; i++) { const v = 1 - j / 12, x = (i / 40 - 0.5) * 8.5, H = 1.75 + 0.25 * Math.sin(x * 1.7 + f * 0.5) + 0.15 * Math.sin(x * 3.1 - f * 0.7); pos.setXYZ(j * 41 + i, x, v * H, 0.9 * (1 - v) ** 2 * 1.6 + 0.55 * v ** 3); } pos.needsUpdate = true; g.computeVertexNormals(); this.wave.position.set(bx, 0.05, zw); }
    this.foam.forEach((m, i) => { m.visible = show; const top = i < 36, x = ((top ? i : i - 36) / (top ? 35 : 23) - 0.5) * 6.8, b = Math.sin(f * 0.6 + i * 2.1); m.position.set(bx + x, top ? 1.82 + 0.3 * hash(i, 8) + 0.14 * b : 0.22 + 0.12 * b, zw + (top ? 0.45 : 1.75) + 0.2 * Math.cos(f * 0.5 + i)); m.scale.setScalar(0.4 + 0.45 * hash(i, 6) + 0.08 * b); });
    for (let i = 0; i < 6; i++) { const u = ((f + i * 6) % 18) / 18; this.mud.ring(i, (i % 2 ? 0.11 : -0.11) + this.el.mesh.position.x, 0.02, 0.04 + 0.34 * u, f > 752 ? 0.18 * (1 - u) : 0); }
    return cut2 ? { focus: 2.4, blur: 13 } : { focus: 4.3, blur: late ? 7 : 12 };
  }
}

export class Shot8 extends Shot {
  cage = new THREE.Group(); gate = new THREE.Group(); men = Array.from({ length: 11 }, (_, i) => new Actor(i === 4 ? ELECTRICIAN : MINERS[i % 4], null, 1.8)); red = new Card(this.root, 128, 128, 2.6, true, true); mud = waterMat("mud");
  constructor() {
    super("mine", V(-0.45, 0.7, 0.75), V(0, 2, 0), 18, false); const salt = lam({ color: "#dfe4f1" }), dk = lam({ color: "#3a4058" }), yel = lam({ color: "#e9b32e" }), st = lam({ color: "#6d7686" }), wood = lam({ color: "#9a6a42" });
    this.fog.near = 14; this.fog.far = 60;
    add(this.root, merge([box(9, 12, 1, -7.05, -0.1, -2.9), box(9, 12, 1, 7.05, -0.1, -2.9), box(5.2, 6, 1, 0, 3.75, -2.9)]), salt, false); add(this.root, box(6, 12, 0.3, 0, -1, -6.2), dk, false); add(this.root, box(40, 0.3, 30, 0, -0.3, 4), lam({ color: "#c4cbdf" }), false);
    for (let i = 0; i < 16; i++) add(this.root, new THREE.IcosahedronGeometry(0.5 + 0.5 * hash(i), 0).rotateY(i).translate((i % 2 ? 1 : -1) * (3.6 + 1.2 * hash(i, 3)), i * 0.42 - 0.2, -2.1), salt, false);
    add(this.root, merge([box(0.35, 3.75, 0.4, -2.55, 0, -2.2), box(0.35, 3.75, 0.4, 2.55, 0, -2.2), box(5.7, 0.4, 0.5, 0, 3.7, -2.2)]), wood);
    add(this.root, at(new THREE.SphereGeometry(0.2, 16, 12), 0, 4.45, -2.1), glow("#e8402c", 1.05), false); this.red.draw("r", glowTex("rgba(255,70,40,0.65)")); this.red.mesh.position.set(0, 4.45, -1.9);
    add(this.cage, merge([box(4.5, 0.22, 2.4, 0, -0.1, 0), box(4.5, 0.22, 2.4, 0, 3.05, 0)]), yel); const bars: THREE.BufferGeometry[] = []; for (const x of [-2.2, 2.2]) for (const z of [-1.1, 1.1]) bars.push(cyl(0.09, 0.09, 3.1, x, 0, z, 10)); for (let i = 0; i < 9; i++) bars.push(cyl(0.035, 0.035, 3.1, -2 + i * 0.5, 0, -1.1, 6)); add(this.cage, merge(bars), st);
    const gb = [bar(V(-2.2, 0.35, 0), V(2.2, 0.35, 0), 0.06), bar(V(-2.2, 1.0, 0), V(2.2, 1.0, 0), 0.06)]; for (let i = 0; i <= 8; i++) gb.push(bar(V(-2.2 + i * 0.55, 0.05, 0), V(-2.2 + i * 0.55, 1.0, 0), 0.035)); add(this.gate, merge(gb), yel); this.cage.add(this.gate);
    add(this.cage, bar(V(0, 3.2, 0), V(0, 14, 0), 0.06), dk, false); this.cage.position.z = -3.9;
    const w = add(this.root, new THREE.PlaneGeometry(40, 24).rotateX(-Math.PI / 2).translate(0, 0.1, 9.6), this.mud.m, false); w.receiveShadow = true; this.mud.u.wAxis.value = 1; this.root.add(this.cage, ...this.men.map((m) => m.mesh));
  }
  update(f: number, cam: THREE.PerspectiveCamera): Lens {
    const s = kick(f, 866, 0.03), up = f < 870 ? 0 : 0.0034 * (f - 870) ** 2 + 0.01 * (f - 870), Y = up + (f >= 870 ? 0.015 * (f % 2) : 0); this.mud.u.wTime.value = f / 16; this.mud.u.wScroll.value = -(f - 830) * 0.09;
    this.look(cam, V(0.2 + s, 2.15 + s, 7.7 - (f - 830) * 0.018), V(0, 2.05 + 0.25 * lin(f, 870, 897), -3.5), 42); this.cage.position.y = Y; this.gate.position.set(0, -1.15 * (1 - back((f - 860) / 7, 1.2)) + 0.12, 1.2); this.gate.visible = f > 859;
    this.red.mat.opacity = 0.35 + 0.65 * (f % 10 < 5 ? 1 : 0.1);
    this.men.forEach((m, i) => {
      const front = i < 5, x1 = front ? -1.52 + i * 0.76 : -1.75 + (i - 5) * 0.7, z1 = front ? -3.35 : -4.35, y1 = front ? 0.1 : 0.42, walker = i === 0 || i === 1 || i === 3 || i === 4, d = [0, 6, 0, 3, 9][i] ?? 0, k = walker ? sm(f, 818 + d, 850 + d) : 1, side = x1 < 0 ? -1 : 1;
      const x = mixN(side * (2.0 + 0.5 * (i % 2)), x1, k), z = mixN(0.6, z1, k), walking = walker && k < 0.985;
      m.mesh.position.set(x, y1 * k + Y, z); m.pose(`${f}`, { mode: walking ? "stroll" : "stand", phase: ((f + i * 5) / 17) % 1, lift: 90, seed: 7 + i * 6, facing: walking ? (-side as 1 | -1) : 0, look: walking ? -side : f > 868 ? 0 : side * (i % 2), expr: i === 4 ? "nervous" : f > 876 ? "relief" : i % 3 ? "nervous" : "stern", blink: blinkAt(f, i + 3), tilt: f >= 870 ? kick(f, 870, 4) : 0 }, cam, this.sunDir);
    });
    return { focus: 10, blur: 0 };
  }
}

// ---------------- sugar in tea ----------------
export class Shot9 extends Shot {
  cube = meltable(22); mesh: THREE.Mesh; tea = waterMat("mud"); splash = new Card(this.root, 800, 800, 2.2); fizz = Array.from({ length: 22 }, () => new Card(this.root, 64, 64, 0.09)); steam = [0, 1, 2].map(() => new Card(this.root, 128, 128, 1.1, true));
  constructor() {
    super("golden", V(-0.55, 0.62, 0.6), V(0, 0, 0), 14, false); this.fog.near = 100; TONE.uLitCol.value.set(1.4, 1.2, 0.92); TONE.uShadeCol.value.set(0.55, 0.47, 0.5); TONE.uShadeLift.value.set(0.05, 0.04, 0.05); TONE.uBounce.value.set(0, 0, 0);
    add(this.root, box(16, 0.5, 9, 0, -0.5, 0), lam({ map: planksHD(), color: "#f0c890" })); add(this.root, box(30, 20, 0.4, 0, -4, -9), lam({ color: "#f2c98a" }), false);
    add(this.root, box(5, 6, 0.2, -2.6, 1.2, -8.7), glow("#ffe9b8", 1.25), false); add(this.root, merge([box(5.6, 0.4, 0.4, -2.6, 0.9, -8.6), box(5.6, 0.4, 0.4, -2.6, 7.1, -8.6), box(0.4, 6.6, 0.4, -5.3, 0.9, -8.6), box(0.4, 6.6, 0.4, 0.1, 0.9, -8.6), box(0.2, 6, 0.3, -2.6, 1.2, -8.6), box(5, 0.2, 0.3, -2.6, 4.2, -8.6)]), lam({ color: "#fff3dc" }), false);
    add(this.root, box(5, 0.3, 1.2, 4.3, 3.4, -8.2), lam({ color: "#a9713f" })); [["#c2502f", 3.1], ["#2f8a7c", 4.3], ["#e9b32e", 5.4]].forEach(([c, x]) => add(this.root, cyl(0.4, 0.46, 1.1, x as number, 3.7, -8.2), lam({ color: c as string })));
    // tea glass: saucer, amber body behind and in front, rim, handle
    add(this.root, new THREE.LatheGeometry([[0, 0.02], [1.5, 0.04], [2.0, 0.22], [2.04, 0.28], [1.5, 0.14], [0, 0.12]].map(([x, y]) => new THREE.Vector2(x, y)), 72), lam({ color: "#4f8fc0", side: THREE.DoubleSide }));
    const wall = (y0: number, y1: number) => new THREE.CylinderGeometry(1.12, 1.0, y1 - y0, 72, 1, true).translate(0, (y0 + y1) / 2, 0);
    const backM = new THREE.Mesh(wall(0.16, 1.72), new THREE.MeshBasicMaterial({ color: untone("#e8973c"), side: THREE.BackSide, fog: false })); backM.layers.set(NOINK); this.root.add(backM);
    const floor = new THREE.Mesh(new THREE.CircleGeometry(1.0, 64).rotateX(-Math.PI / 2).translate(0, 0.2, 0), new THREE.MeshBasicMaterial({ color: untone("#c4702a") })); floor.layers.set(NOINK); this.root.add(floor);
    const frontM = new THREE.Mesh(wall(0.16, 1.72), new THREE.MeshBasicMaterial({ color: untone("#e08a32"), transparent: true, opacity: 0.13, depthWrite: false, fog: false })); frontM.layers.set(NOINK); frontM.renderOrder = 6; this.root.add(frontM);
    const glass = new THREE.Mesh(new THREE.CylinderGeometry(1.2, 1.12, 0.42, 72, 1, true).translate(0, 1.93, 0), new THREE.MeshBasicMaterial({ color: untone("#fff4dc"), transparent: true, opacity: 0.3, side: THREE.DoubleSide, depthWrite: false })); glass.layers.set(NOINK); glass.renderOrder = 6; this.root.add(glass);
    add(this.root, new THREE.TorusGeometry(1.2, 0.035, 10, 80).rotateX(Math.PI / 2).translate(0, 2.14, 0), glow("#fff8e8", 1.1), false);
    const top = new THREE.Mesh(new THREE.CircleGeometry(1.12, 64).rotateX(-Math.PI / 2).translate(0, 1.72, 0), new THREE.MeshBasicMaterial({ color: untone("#f6b45a"), transparent: true, opacity: 0.6, depthWrite: false, side: THREE.DoubleSide })); top.layers.set(NOINK); top.renderOrder = 5; this.root.add(top);
    this.mesh = add(this.root, this.cube.g, lam({ color: "#fffaf2" }, 1.2)); this.fizz.forEach((c) => c.draw("b", (p) => { p.ell(32, 32, 25, 25, "#fff1cf", 5); })); this.steam.forEach((c) => c.draw("s", glowTex("rgba(255,250,240,0.5)")));
  }
  update(f: number, cam: THREE.PerspectiveCamera): Lens {
    const HIT = 903, melt = sm(f, 930, 1000), k = sm(f, 922, 990), y = f < HIT ? mixN(5.2, 1.75, clamp01((f - 891) / 12) ** 2) : f < 916 ? mixN(1.75, 0.62, 1 - (1 - (f - HIT) / 13) ** 2) : mixN(0.62, 0.5, melt);
    this.look(cam, V(0, mixN(2.55, 1.25, k), mixN(8.6, 3.9, k) - (f - 897) * 0.002), V(0, mixN(1.25, 0.62, k), 0), 38); this.cube.set(0.12 + 0.62 * melt, 0.8 - 0.14 * melt, 0.8 - 0.1 * melt); this.mesh.position.set(0, y, 0); this.mesh.rotation.set(f < HIT ? (HIT - f) * 0.09 : 0, 0.5 + (f < HIT ? (HIT - f) * 0.07 : 0), 0);
    if (f >= HIT && f < HIT + 13) { const u = (f - HIT) / 13; this.splash.draw(`${f}`, (p) => { for (let i = 0; i < 11; i++) { const a = -Math.PI * (0.08 + 0.84 * (i / 10)), d = 330 * u * (0.7 + 0.5 * hash(i)), r = 30 * (1 - 0.6 * u) * (0.6 + 0.7 * hash(i, 2)); p.ell(400 + d * Math.cos(a), 640 + d * Math.sin(a) * 1.5 + 420 * u * u, r, r * 1.15, "#f0a748", 9); } }); this.splash.put(0, 2.5, 0.2, cam); } else this.splash.hide();
    this.fizz.forEach((c, i) => { const u = ((f * 0.9 + i * 11) % 34) / 34; if (f < 908 + i || y > 1.2) return c.hide(); const a = i * 2.4; c.put(0.48 * Math.cos(a) + 0.05 * Math.sin(u * 14 + i), 0.55 + 1.1 * u, 0.3 + 0.35 * Math.sin(a), cam, (0.5 + hash(i)) * (u > 0.92 ? 0.3 : 1)); });
    this.steam.forEach((c, i) => { const u = ((f + i * 25) % 75) / 75; c.mat.opacity = 0.5 * Math.sin(Math.PI * u) * (1 - k * 0.7); c.put(-0.4 + i * 0.4 + 0.2 * Math.sin(u * 5 + i), 2.2 + 1.9 * u, -0.2, cam, 0.7 + u); });
    return { focus: mixN(8.6, 3.9, k), blur: 16 };
  }
}
export class Shot9b extends Shot {
  set = new Tunnel(7, 40); pil = meltable(24); mud = waterMat("mud"); mesh: THREE.Mesh;
  constructor() { super("mine", V(-0.55, 0.62, 0.6), V(0, 2, 0), 22, false); this.root.add(this.set.root); this.mesh = add(this.root, this.pil.g, lam({ color: "#fbf9f6" }, 1.2)); this.mesh.position.y = 1.7; add(this.root, box(16, 1, 16, 0, 5.3, 0), lam({ color: "#dfe4f1" }), false); add(this.root, new THREE.PlaneGeometry(50, 60).rotateX(-Math.PI / 2).translate(0, 0.3, -18), this.mud.m, false); this.mud.u.wCrest.value = 0.05; }
  update(f: number, cam: THREE.PerspectiveCamera): Lens { this.mud.u.wTime.value = f / 14; this.mud.u.wScroll.value = (f - 990) * 0.05; this.pil.set(0.62 + 0.1 * lin(f, 992, 1022), 3.0, 4.4, 2); this.mesh.rotation.y = 0.5; this.mud.ring(0, 0, 0, 1.75 + 0.08 * Math.sin(f * 0.6), 1.2); this.look(cam, V(0, 3.4, 14.4 - (f - 992) * 0.03), V(0, 2.0, 0), 38); return { focus: 14, blur: 10 }; }
}
void THREE; void fxSplash;
