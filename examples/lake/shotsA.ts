// Shots 2-5: the calm lake, the stuck drill, the race for shore, the puzzled Boss. All times are film frames.
import * as THREE from "three";
import { Actor } from "./stagecraft";
import { BOSS, CREW, FISHERMAN, mug, paddle, pole, rod, rowBoat } from "./cast";
import { Card, DECK, LEVEL, LakeSet, Lens, Shot, V, add, bar, blinkAt, box, contact, cyl, hash, kick, pop, lam, lin, makeRig, merge, mixN, sm, back } from "./kit";
import { shoreR } from "./whirlpool";
import { Expr, INK } from "./look/toon";
import { arm, fishing, rowerHull } from "./places";

export class Shot2 extends Shot {
  lake = new LakeSet("day", (x, z) => z > 30 && Math.abs(x) < 26); rig = makeRig();
  crew = [0, 1, 2].map((i) => new Actor(CREW[i], null, 1)); boss = new Actor(BOSS, null, 1); fish = new Actor(FISHERMAN, null, 1.6); dip = new Actor(CREW[1], null, 3);
  stick: THREE.Mesh; blobs = [0, 1, 2, 3].map(() => contact(this.root));
  constructor() {
    super("day", V(-0.55, 0.75, 0.42), V(0, 0, 4), 62);
    this.rig.position.set(0, LEVEL, -4); this.stick = add(this.root, cyl(0.045, 0.045, 3.9, 0, 0, 0, 10), lam({ color: "#c79a5c" }));
    this.root.add(this.lake.root, this.rig, this.boss.mesh, this.fish.mesh, this.dip.mesh, ...this.crew.map((c) => c.mesh));
  }
  update(f: number, cam: THREE.PerspectiveCamera): Lens {
    this.lake.time(f); const W = this.lake.water, second = f >= 229;
    this.dip.mesh.visible = this.stick.visible = second;
    if (!second) {
      const k = sm(f, 112, 226), creep = (f - 117) * 0.012;
      this.look(cam, V(mixN(30, 8.5, k), mixN(42, 8.2, k), mixN(66, 25, k) - creep), V(mixN(0, 0.2, k), mixN(2, 7.4, k), -4), 47, mixN(0.05, 0, k));
    } else this.look(cam, V(3.5, LEVEL + 1.55, 25.4 - (f - 229) * 0.012), V(3.05, LEVEL + 1.0, 20), 40);
    const y = LEVEL + DECK, spots = [[1.6, y, -1.2], [-1.6, y, -1.0], [3.6, y, -2.2]];
    this.crew.forEach((c, i) => { const [x, yy, z] = spots[i], q = Math.floor(f / 2) * 2; c.mesh.position.set(x, yy, z); this.blobs[i].position.set(x, yy + 0.02, z);
      c.pose(`${q}`, { mode: "stand", seed: 12 + 9 * i, facing: i === 1 ? 1 : -1, expr: i === 2 ? "whistle" : "grin", blink: blinkAt(q, i), tilt: 2 * Math.sin(q * 0.16 + i), prop: i === 1 ? ["hammer", 0.5 - 0.5 * Math.cos(q * 0.42)] : null }, cam, this.sunDir); });
    this.boss.mesh.position.set(-3.2, y, 1.6); this.blobs[3].position.set(-3.2, y + 0.02, 1.6);
    this.boss.pose(`${Math.floor(f / 2)}`, { mode: "stand", seed: 3, facing: 1, expr: "smile", blink: blinkAt(f, 3), arms: [arm([-62, 48], [-42, 78], true), arm([64, 30], [84, 4 + 6 * Math.sin(f * 0.2)])] }, cam, this.sunDir);
    const fx = mixN(-7, -1.5, lin(f, 117, 268)), fz = 13; this.fish.mesh.position.set(fx, LEVEL - 0.02 + 0.03 * Math.sin(f * 0.13), fz); this.fish.pose(`${Math.floor(f / 2)}`, fishing(f, { tilt: 1.2 * Math.sin(f * 0.1) }), cam, this.sunDir);
    if (second) { this.fish.mesh.position.set(0.9, LEVEL - 0.02, 12); }
    W.hull(0, this.fish.mesh.position.x, this.fish.mesh.position.z, 0, 0.55); [[-4.3, -7.8], [4.3, -7.8], [-4.3, -0.2], [4.3, -0.2]].forEach(([x, z], i) => W.hull(2 + i, x, z, 0, 0.5));
    if (second) {
      // the pole goes in, stops dead on "ten"; he checks, then looks at us
      const HIT = 239, drop = lin(f, 230, HIT) ** 1.6, jolt = kick(f, HIT, 0.05), top = mixN(3.5, 1.5, drop) + jolt, bx = 3.05, after = f >= HIT;
      this.stick.position.set(bx + 0.31, LEVEL + top - 3.9, 19.9); this.stick.rotation.z = jolt * 0.4;
      this.dip.mesh.position.set(bx, LEVEL - 0.02 + 0.02 * Math.sin(f * 0.15), 20);
      const lid = [0.5, 1, 1, 0.5][f - 249] ?? 0, us = f >= 251, hy = 30 + (after ? 2 : mixN(-22, 0, drop)) - jolt * 60;
      this.dip.pose(`${f}`, { mode: "sit", seed: 21, facing: us ? 0 : 1, look: us ? 0 : 1, blink: lid, expr: us ? "neutral" : after ? "shock" : "smile", headTilt: after ? (us ? 0 : 5) : 2, arms: [arm([-20, 58], [44, hy + 24], true), arm([64, 46], [60, hy], true)], front: (p, m) => rowBoat(p, 300, 955, m.u) }, cam, this.sunDir);
      W.hull(1, bx, 20, 0, 0.55); for (let i = 0; i < 3; i++) { const u = lin(f, HIT + i * 5, HIT + 26 + i * 5); W.ring(i, bx + 0.31, 20.12, 0.15 + 1.9 * u, f >= HIT + i * 5 ? 0.45 * (1 - u) : 0); }
      return { focus: 5.4, blur: 10 };
    }
    return { focus: 40, blur: 0 };
  }
}

export class Shot3 extends Shot {
  lake = new LakeSet("day", (x, z) => z > 24 && Math.abs(x) < 20); rig = makeRig(); table = new THREE.Group(); rail: THREE.Mesh;
  boss = new Actor(BOSS, null, 2.4); crew = [new Actor(CREW[0], null, 2.4), new Actor(CREW[2], null, 2.4)];
  bubble = new Card(this.root, 512, 512, 0.62); burst = new Card(this.root, 500, 500, 1.5); cup = new Card(this.root, 256, 256, 0.42); sparks = new Card(this.root, 500, 500, 1.7);
  constructor() {
    super("day", V(-0.5, 0.75, 0.55), V(0, 4, 0), 22);
    this.rig.position.set(0, LEVEL, 0); const y = LEVEL + DECK, T = this.table, steel = lam({ color: "#8f9aa8" }), yel = lam({ color: "#f0b92e" }), red = lam({ color: "#d5392c" }), dark = lam({ color: "#4a5260" });
    add(this.root, cyl(1.25, 1.25, 0.18, 0, y, 3.0, 40), dark);
    add(T, cyl(0.95, 0.95, 0.22, 0, 0.16, 0, 32), steel); for (let i = 0; i < 6; i++) add(T, cyl(0.09, 0.09, 0.1, 0.72 * Math.cos(i * 1.047), 0.38, 0.72 * Math.sin(i * 1.047), 6), dark);
    add(T, box(0.62, 0.42, 0.62, 0, 0.36, 0), red); add(T, box(0.3, 5, 0.3, 0, 0.3, 0), steel);
    add(T, merge([bar(V(-0.85, 0.62, 0), V(0.85, 0.62, 0), 0.07), bar(V(0, 0.62, -0.85), V(0, 0.62, 0.85), 0.07)]), yel);
    for (let i = 0; i < 9; i++) { const b = add(T, box(0.32, 0.14, 0.32, 0, 1.1 + i * 0.42, 0), i % 2 ? red : yel); b.rotation.y = 0; }
    T.position.set(0, y, 3.0);
    this.rail = add(this.root, box(5, 0.13, 0.34, 0, 0, 0), lam({ color: "#c98f55" }));
    this.root.add(this.lake.root, this.rig, T, this.boss.mesh, ...this.crew.map((c) => c.mesh));
    this.burst.hide(); this.bubble.hide(); this.cup.hide(); this.sparks.hide();
  }
  update(f: number, cam: THREE.PerspectiveCamera): Lens {
    this.lake.time(f); const y = LEVEL + DECK, STUCK = 301, second = f >= 316;
    this.table.visible = !second; this.rail.visible = second; for (const a of [this.boss, ...this.crew]) a.mesh.visible = second;
    if (!second) {
      const slow = f < 292 ? (f - 268) * 0.42 : f < STUCK ? 10.08 + 0.42 * 9 * (1 - (1 - (f - 292) / 9) ** 2) / 1.6 : 12.44;
      this.table.rotation.y = -slow + (f >= STUCK ? kick(f, STUCK, 0.12) : 0.02 * Math.sin(f * 2.2)); const k = kick(f, STUCK, 0.05);
      this.look(cam, V(1.1 + k, y + 1.75 + k, 3 + 4.2 - (f - 268) * 0.012), V(0, y + 0.95 + k, 3), 38, 0.03 + k * 0.3);
      if (f >= STUCK && f < STUCK + 9) { const u = (f - STUCK) / 9; this.sparks.draw(`${f}`, (p) => pop(p, u, "#ffd35a", 9)); this.sparks.put(0.42, y + 0.95, 4.2, cam, 0.6); } else this.sparks.hide();
      return { focus: 4.2, blur: 14 };
    }
    this.sparks.hide();
    const POP = 332, lean = sm(f, 354, 384), roll = -0.1 * lean + kick(f, 354, 0.012), z = 3.4;
    this.look(cam, V(0, y + 1.7, z + 4.9 - (f - 316) * 0.007), V(0, y + 1.3, z), 40, roll);
    const ex: Expr = f < POP ? "nervous" : f < 341 ? "shock" : f < 354 ? "nervous" : "shock", sway = lean * 9;
    const w = [[-0.9, z - 0.8, 0], [0.92, z - 0.75, 1]] as const;
    this.boss.mesh.position.set(0.02, y, z); this.boss.pose(`${f}`, { mode: "stand", seed: 3, expr: f < 326 ? "stern" : ex, look: 0, blink: f < 350 ? blinkAt(f + 9, 4) : 0, tilt: -sway + kick(f, POP, 3), headTilt: f < 354 ? 0 : 3, arms: lean > 0.1 ? [arm([-68, 30], [-84, -2]), arm([68, 30], [84, -2])] : [arm([-62, 50], [-46, 82], true), arm([62, 50], [46, 82], true)] }, cam, this.sunDir);
    this.crew.forEach((c, i) => { const [x, cz] = w[i]; c.mesh.position.set(x, y, cz); c.pose(`${f}`, { mode: "stand", seed: i ? 34 : 12, facing: i ? -1 : 1, look: i ? -1 : 1, expr: ex, blink: f < 350 ? blinkAt(f, i + 5) : 0, tilt: -sway * 1.15 + kick(f, POP, 3), arms: lean > 0.1 ? [arm([-62, 24], [-72, -22]), arm([62, 24], [72, -22])] : undefined }, cam, this.sunDir); });
    // one bubble rises in front of them and goes pop
    if (f < POP) { const u = lin(f, 316, POP); this.bubble.draw("b", (p) => { p.ell(256, 256, 226, 226, "#9fe0f2", 20); p.ell(180, 170, 62, 38, "#f4fdff", 0, 0, 360, -35); p.ell(320, 350, 90, 40, "#6cc4e2", 0, 0, 360, -30); }); this.bubble.put(0.38 + 0.05 * Math.sin(f * 0.5), y + mixN(0.35, 1.02, u), z + 1.3, cam, 0.35 + 0.65 * u); } else this.bubble.hide();
    if (f >= POP && f < POP + 8) { const u = (f - POP) / 8; this.burst.draw(`${f}`, (p) => pop(p, u, "#c8f0fb", 11)); this.burst.put(0.38, y + 1.02, z + 1.3, cam, 0.8); } else this.burst.hide();
    // the mug on the rail slides away as everything tips
    const s = sm(f, 362, 388); this.rail.position.set(0, y + 0.42, z + 0.9); this.cup.draw("m", (p) => mug(p, [110, 160], 7.2)); this.cup.put(mixN(-0.55, 1.75, s), y + 0.71, z + 1.0, cam, 1, roll * 0.5);
    return { focus: 5.0, blur: 12 };
  }
}

export class Shot4 extends Shot {
  lake = new LakeSet("day", (x, z) => z > 20 && Math.abs(x) < 24); rig = makeRig(); boat = new THREE.Group();
  men = [BOSS, CREW[0], CREW[1], CREW[2], CREW[1], CREW[0], CREW[2]].map((o, i) => new Actor(o, null, i ? 1.6 : 2.2)); fish = new Actor(FISHERMAN, null, 1.4);
  foam = [0, 1].map(() => new Card(this.root, 400, 300, 1.7)); oars: THREE.Group[] = [];
  constructor() {
    super("day", V(-0.5, 0.7, 0.6), V(0, 0, 0), 50);
    add(this.boat, rowerHull(), lam({ color: "#d5552f" })); const lip = add(this.boat, rowerHull(), lam({ color: "#f3e6c8" })); lip.scale.set(1.06, 0.13, 1.04); lip.position.y = 0.62;
    const well = add(this.boat, rowerHull(), lam({ color: "#7a4a30" })); well.scale.set(0.9, 0.05, 0.93); well.position.y = 0.745;
    for (let i = 0; i < 6; i++) { const g = new THREE.Group(), s = i % 2 ? 1 : -1; add(g, bar(V(-s * 0.5, 0.75, 0), V(s * 1.0, -0.5, 0), 0.05), lam({ color: "#c79a5c" })); add(g, box(0.5, 0.62, 0.09, 0, -0.31, 0).rotateZ(s * 0.85).translate(s * 1.12, -0.62, 0), lam({ color: "#e9b32e" })); this.oars.push(g); this.root.add(g); }
    this.root.add(this.lake.root, this.rig, this.boat, this.fish.mesh, ...this.men.map((m) => m.mesh));
  }
  update(f: number, cam: THREE.PerspectiveCamera): Lens {
    this.lake.time(f); const W = this.lake.water, bob = 0.05 * Math.sin(f * 0.55), z0 = 14; W.u.wScroll.value = 0;
    const kk = sm(f, 432, 460);
    this.look(cam, V(0.9 - 0.3 * kk, LEVEL + 2.55 + 0.35 * kk, z0 + 10.6 - (f - 390) * 0.012), V(-0.35 - 0.45 * kk, LEVEL + 1.95 + 0.55 * kk, z0), 44, 0.035 * Math.sin((f - 390) * 0.05));
    this.boat.position.set(0, LEVEL + bob - 0.1, z0); this.boat.rotation.set(0.03 * Math.sin(f * 0.55), Math.PI, 0.03 * Math.sin(f * 0.27)); W.hull(0, 0, z0 + 0.4, Math.PI / 2, 3.4);
    const seat: [number, number, number][] = [[0, 0.32, 2.3], [-0.78, 0.42, 1.2], [0.78, 0.42, 1.1], [-0.72, 0.72, 0], [0.74, 0.72, -0.1], [-0.6, 1.02, -1.3], [0.62, 1.02, -1.4]];
    this.men.forEach((m, i) => {
      const [x, y, z] = seat[i], side = i === 0 ? (Math.floor((f - 390) / 14) % 2 ? 1 : -1) : x < 0 ? -1 : 1, st = Math.sin((f + i * 1.3) * 0.449), look = i === 0 && f > 440 ? 0 : 0;
      m.mesh.position.set(x, LEVEL + y + bob - 0.05, z0 + z);
      const far: [number, number] = [side * (52 + 8 * st), 40 + 24 * st], near: [number, number] = [side * 12, 18 + 16 * st];
      m.pose(`${f}`, { mode: "sit", seed: [3, 12, 21, 34, 22, 13, 35][i], look, expr: i === 0 ? "shock" : i % 3 === 1 ? "pained" : i % 3 === 2 ? "nervous" : "shock", blink: i ? blinkAt(f, i) : 0, tilt: side * 5 * st, headTilt: -side * 3 * st,
        arms: side > 0 ? [arm([-10, 44], near, true), arm([62, 44], far, true)] : [arm([-62, 44], far, true), arm([10, 44], near, true)],
        front: (p, mm) => { const h = mm.hands[side > 0 ? 1 : 0], n = mm.hands[side > 0 ? 0 : 1]; const u = mm.u; p.band([[n[0] - side * 6 * u, n[1] - 14 * u], [h[0] + side * 12 * u, h[1] + 40 * u]], "#c79a5c", 4.6 * u, 1.6 * u, "round"); for (const q of [h, n]) p.dot(q[0], q[1], 5.5 * u); void paddle; } }, cam, this.sunDir);
    });
    this.oars.forEach((g, i) => { const s = i % 2 ? 1 : -1, a = (f + i * 2) * 0.449; g.position.set(s * [1.62, 1.6, 1.4][i >> 1], LEVEL + 0.75 + bob, z0 + [1.5, 0.1, -1.2][i >> 1]); g.rotation.set(0.55 * Math.cos(a), 0, s * 0.28 * Math.sin(a)); });
    this.foam.forEach((c, i) => { const s = i ? 1 : -1, u = ((f + i * 7) % 14) / 14; c.draw(`${Math.round(u * 14)}`, (p) => { for (let k = 0; k < 7; k++) { const a = Math.PI * (1.1 + 0.8 * hash(k, i)), d = 40 + 130 * u; p.ell(200 + d * Math.cos(a) * 1.2, 230 + d * Math.sin(a) + 130 * u * u, 26 * (1 - u) + 7, 24 * (1 - u) + 7, "#dff4fa", 7); } }); c.put(s * 2.0, LEVEL + 0.42, z0 + 1.6, cam, 0.75); });
    // the rig goes down behind them
    const g = sm(f, 432, 506), t0 = sm(f, 380, 470); this.rig.position.set(-3.6, LEVEL - 20.5 * g * g * (1.4 - 0.4 * g), -24); this.rig.rotation.z = 0.14 + 0.24 * t0; this.rig.rotation.x = 0.1 * t0; this.rig.visible = g < 0.995;
    for (let i = 0; i < 6; i++) { const s = 436 + i * 11, u = lin(f, s, s + 44); W.ring(i, -3.6, -24, 3 + 12 * u, f >= s ? 2.6 * (1 - u) : 0); }
    this.fish.mesh.position.set(4.3, LEVEL - 0.02 + 0.03 * Math.sin(f * 0.2), -1); this.fish.pose(`${f >> 1}`, fishing(f, { look: f > 470 ? -1 : 1, tilt: 1.5 * Math.sin(f * 0.12) }), cam, this.sunDir); W.hull(1, 4.3, -1, 0, 0.55);
    return { focus: mixN(9, 44, kk), blur: 9 * (1 - 0.55 * kk) };
  }
}

export class Shot5 extends Shot {
  lake = new LakeSet("day", (x, z) => z > 30 && Math.abs(x) < 16); boss = new Actor(BOSS, null, 3); fish = new Actor(FISHERMAN, null, 2); Z = shoreR(Math.PI / 2) + 3.3; q = new Card(this.root, 300, 300, 0.4);
  constructor() { super("day", V(-0.55, 0.72, 0.5), V(0, 0, 30), 45); this.root.add(this.lake.root, this.boss.mesh, this.fish.mesh); this.q.hide(); }
  update(f: number, cam: THREE.PerspectiveCamera): Lens {
    this.lake.time(f); const Z = this.Z, W = this.lake.water, roll = 0.07 * back((f - 503) / 7, 2) * 0.9;
    this.look(cam, V(0.1, 1.9 + 1.7, Z + 3.7 - (f - 504) * 0.008), V(0.14, 1.9 + 1.25, Z), 38, roll);
    const water = f >= 519 && f < 534, pol = f >= 508 && f < 519, van = f >= 538, lid = [0.5, 1, 1, 0.5][f - 517] ?? [0.5, 1, 1, 0.5][f - 533] ?? 0;
    this.boss.mesh.position.set(-0.12, 1.9, Z);
    this.boss.pose(`${f}`, { mode: "stand", seed: 3, facing: water || van ? 1 : -1, look: pol ? -1 : water ? 1 : 0, blink: lid, expr: van ? "shock" : f < 508 ? "shock" : "stern", headTilt: pol ? -7 : water ? 7 : van ? 0 : -2, tilt: kick(f, 538, 3),
      arms: [arm([-62, 44], [-58, 24], true), van ? arm([64, 34], [80, 6]) : arm([62, 50], [46, 82], true)], front: (p, m) => { pole(p, m.hands[0], m.u, 118, 200); p.dot(m.hands[0][0], m.hands[0][1], 5.5 * m.u); if (!van) p.dot(m.hands[1][0], m.hands[1][1], 5.5 * m.u); } }, cam, this.sunDir);
    const sh = f >= 558 ? back((f - 558) / 6, 2) : 0, fx = 1.62, fz = Z - 7.4; this.fish.mesh.position.set(fx, LEVEL - 0.02 + 0.03 * Math.sin(f * 0.14), fz); W.hull(0, fx, fz, 0, 0.55);
    this.fish.pose(`${f}`, fishing(f, sh ? { arms: [arm([-56, 56 - 4 * sh], [-60 - 22 * sh, 62 - 34 * sh]), arm([56, 56 - 4 * sh], [60 + 22 * sh, 62 - 34 * sh])], headTilt: -6 * sh, blink: 0 } : { look: -1 }), cam, this.sunDir);
    return { focus: f < 556 ? 3.5 : mixN(3.5, 10.5, sm(f, 556, 562)), blur: 13 };
  }
}
export { INK };
