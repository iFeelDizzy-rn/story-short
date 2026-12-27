// The Diver Under the Church: 18 shots. id -> class; ids match plan.json, every time comes from the voice (cue / shot).
import * as THREE from "three";
import { BUILDERS, DIVER, DIVER_BARE, ENGINEER, FAMILY, LADY, RIVALS, STATUE, VICAR, bag, bucket, planRoll, rowBoat, shovel, trowel } from "./cast";
import { Below, Close, Plinth, Site, Slice, crack, sackGeo } from "./church";
import { Card, LEVEL, LakeSet, Lens, Shot, V, add, back, box, cyl, glowTex, hash, kick, lam, lin, merge, mixN, pop, sm } from "./kit";
import { NOINK } from "./look/ink";
import { P2, Pen, bodyFront } from "./look/toon";
import { tone } from "./paris";
import { Cam, Who, hold, sway, talk } from "./people";
import { arm } from "./places";
import { untone } from "./look/shade";
import { cue, shot } from "./timing";

const DAY = V(-0.55, 0.72, 0.5), IN = V(-0.45, 0.65, 0.8);
const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
const REST: [ReturnType<typeof arm>, ReturnType<typeof arm>] = [arm([-62, 42], [-60, 80]), arm([62, 42], [60, 80])];
const bubble = (p: Pen) => { p.ell(64, 64, 50, 50, "#d9c09a", 9); p.ell(46, 44, 12, 9, "#ffffff", 0); };
/** bubbles rising from a point; one call per frame */
class Fizz { c: Card[]; constructor(s: Shot, n: number, size = 0.2) { this.c = Array.from({ length: n }, () => new Card(s.root, 128, 128, size)); this.c.forEach((c) => c.draw("b", bubble)); } up(f: number, cam: Cam, x: number, y: number, z: number, h: number, on = 1) { this.c.forEach((c, i) => { const u = ((f * 0.028 + hash(i)) % 1); c.put(x + (hash(i, 2) - 0.5) * 0.5 + 0.08 * Math.sin(u * 12 + i), y + h * u, z, cam, on * (0.4 + 0.8 * hash(i, 4)) * Math.min(1, u * 6) * (u > 0.94 ? 0.4 : 1)); }); } }

/** 1: a diving suit on the cathedral path */
class S1 extends Shot {
  t = shot("1"); set = new Close(-34); d = new Who(this, DIVER, 12); v = [new Who(this, LADY, 31, -1.02, 0, -1.7), new Who(this, RIVALS[2], 23, 1.05, 0, -1.9), new Who(this, VICAR, 33, -1.35, 0, -4.6), new Who(this, RIVALS[1], 22, 1.45, 0, -5.0)];
  constructor() { super("golden", V(-0.6, 0.4, 0.7), V(0, 0, -15), 50); this.root.add(this.set.root); }
  update(f: number, cam: Cam): Lens {
    const u = f - this.t.a, z = -5.6 + u * 0.036, st = Math.abs(Math.sin((u / 26) * Math.PI)); this.look(cam, V(0.1, 1.0, 5.4 - u * 0.004), V(0, 2.05, 0), 41, 0.004 * Math.sin((u / 13) * Math.PI)); this.d.at(0, 0.05 * st, z);
    this.d.do(f, cam, this, { mode: "stroll", phase: (u / 52) % 1, expr: "whistle", tilt: 3 * Math.sin((u / 26) * Math.PI), arms: [arm([-68, 40], [-74, 74 + 5 * st]), arm([68, 40], [74, 74 - 5 * st])] });
    this.v.forEach((w, i) => { const s = w.x < 0 ? 1 : -1, near = z > w.z - 2.6; w.do(f, cam, this, { facing: s as 1, look: s, expr: near ? "shock" : "neutral", blink: near ? 0 : undefined, tilt: near ? -s * 5 : sway(f, i), arms: near ? [arm([-60, 36], [-34, 12], true), arm([60, 42], [58, 80])] : REST }); });
    return { focus: 5.4 - z, blur: 5 };
  }
}
/** 2: the cathedral sinks, bump by bump */
class S2 extends Shot {
  t = shot("2"); set = new Close(-30); v = new Who(this, VICAR, 33, -0.9, 0, 4.5); dust = [-1, 1].map(() => new Card(this.root, 500, 500, 8));
  constructor() { super("day", DAY, V(0, 8, -30), 60); this.root.add(this.set.root); }
  update(f: number, cam: Cam): Lens {
    const u = f - this.t.a, A = cue("2:giant"), B = cue("2:sinking"), k = 0.5 * sm(f, A, A + 5) + 1.1 * sm(f, B, B + 6); this.set.church.position.y = -k; this.set.church.rotation.z = -0.018 * k;
    this.look(cam, V(1.2, 1.6, 17 - u * 0.03), V(0, 12.6, -30), 44, kick(f, A + 4, 0.008) + kick(f, B + 5, 0.014));
    this.dust.forEach((c, i) => { const q = (f - B - 3) / 16; if (q < 0 || q > 1) return c.hide(); c.draw(`${f}`, (p) => { for (let j = 0; j < 7; j++) { const r = 70 * (0.6 + 0.5 * hash(j)) * Math.sin(Math.PI * Math.min(1, q * 1.1 + 0.1)); p.ell(80 + j * 56, 390 - 40 * hash(j, 2) - 60 * q, r, r * 0.85, "#e2cda0", 8); } }).put(i ? 9.5 : -9.5, 1.4, -28, cam); });
    this.v.do(f, cam, this, { facing: 1, look: 1, expr: f > B ? "shock" : "neutral", arms: f > B ? [arm([-62, 20], [-46, -16], true), arm([62, 20], [46, -16], true)] : REST }); return { focus: 40, blur: 0 };
  }
}
/** 3: the crack overtakes the vicar, then everything leans */
class S3 extends Shot {
  t = shot("3"); cut = cue("3:and"); site = new Site(false); close = new Close(-30); v = new Who(this, VICAR, 33, 0.62, 0, -1.2); l = new Who(this, LADY, 31, -0.85, 0, 5.5); m = new Who(this, RIVALS[0], 21, 0.85, 0, 5.2);
  constructor() { super("day", DAY, V(0, 4, -12), 50); this.root.add(this.site.root, this.close.root); }
  update(f: number, cam: Cam): Lens {
    const u = f - this.t.a, late = f >= this.cut; this.site.root.visible = !late; this.close.root.visible = late; this.v.show(!late); this.l.show(late); this.m.show(late);
    if (!late) { const W = cue("3:walls"), k = 0.12 * sm(f, this.t.a + 6, this.t.a + 14) + 0.88 * lin(f, W - 4, cue("3:cracking") + 8); this.site.crack.draw(`${f}`, (p) => crack(p, k)); this.look(cam, V(0, 1.6, 4.6 - u * 0.006), V(0, 1.85, -1.2), 42, kick(f, W, 0.006)); this.v.do(f, cam, this, { facing: k > 0.3 ? -1 : 0, look: k > 0.3 ? -1 : 0, expr: k > 0.45 ? "shock" : "smile_closed", blink: k > 0.45 ? 0 : undefined, tilt: k > 0.45 ? 6 : 0, arms: k > 0.45 ? [arm([-62, 26], [-72, -4]), arm([62, 26], [72, -4])] : [arm([-54, 44], [-7, 40], true), arm([54, 44], [7, 40], true)] }); return { focus: 4.6, blur: 5 }; }
    const v = f - this.cut, k = sm(f, cue("3:slowly") - 6, cue("3:over") + 14), a = -0.03 - 0.14 * k; this.close.church.rotation.z = a; this.close.church.position.y = -1.6 - 1.2 * k; this.look(cam, V(0.2, 1.5, 15.5 - v * 0.02), V(0.4, 12.2, -30), 45, 0.02 * k);
    this.l.do(f, cam, this, { facing: 1, look: 1, expr: "shock", tilt: 13 * k, headTilt: 9 * k, blink: 0 }); this.m.do(f, cam, this, { facing: -1, look: -1, expr: "nervous", tilt: 13 * k, headTilt: 9 * k }); return { focus: 40, blur: 0 };
  }
}
/** 4: dig, fill, float */
class S4 extends Shot {
  t = shot("4"); site = new Site(); a = new Who(this, BUILDERS[0], 5); b = new Who(this, BUILDERS[1], 6, 1.05, 0, -1.45); dirt = Array.from({ length: 6 }, () => new Card(this.root, 100, 100, 0.26)); fizz = new Fizz(this, 8, 0.16);
  constructor() { super("day", IN, V(0, 0, 0), 16); this.root.add(this.site.root); this.a.c.visible = false; this.dirt.forEach((c) => c.draw("d", (p) => p.poly([[16, 40], [44, 12], [84, 30], [88, 66], [52, 88], [20, 72]], "#8a6040", 7))); }
  update(f: number, cam: Cam): Lens {
    const u = f - this.t.a, F = cue("4:fills"), w = sm(f, F - 14, cue("4:water") + 6), y = mixN(-3, -0.14, w), dig = Math.sin(u * 0.42), wet = w > 0.12, ay = Math.max(-1.75, y - 0.92); this.site.level(y, f); this.a.at(-0.25, ay + (w > 0.5 ? 0.04 * Math.sin(f * 0.2) : 0), 0.25);
    this.site.water.ring(0, -0.1, 0.25, 0.4 + ((f * 0.03) % 1), wet ? 1 - ((f * 0.03) % 1) : 0); this.look(cam, V(0, 3.9, 7.2 - u * 0.006), V(0, 0.55, -0.6), 40);
    this.a.do(f, cam, this, { expr: wet ? (w > 0.8 ? "dazed" : "shock") : "stern", blink: wet ? 0 : undefined, tilt: wet ? 3 * Math.sin(f * 0.15) : 6 * dig, arms: wet ? [arm([-68, 14], [-84, -10 + 8 * Math.sin(f * 0.5)]), arm([68, 14], [84, -10 - 8 * Math.sin(f * 0.5)])] : [arm([-50, 30], [4, 34 + 8 * dig], true), arm([58, 40], [34, 56 + 8 * dig], true)], front: wet ? undefined : (p, m) => { const h = m.hands[0], g = m.hands[1]; shovel(p, [(h[0] + g[0]) / 2, (h[1] + g[1]) / 2], m.u, -38 + 14 * dig); for (const q of [h, g]) p.dot(q[0], q[1], 5.5 * m.u); } });
    this.b.do(f, cam, this, { facing: -1, look: -1, expr: wet ? "shock" : "smile", arms: [arm([-60, 40], [-40, 60], true), arm([60, 42], [44, 62], true)], front: (p, m) => bucket(p, [m.tcx, m.chin + 58 * m.u], m.u * 1.15) });
    this.dirt.forEach((c, i) => { const q = ((u + i * 2.5) % 15) / 15; if (wet || u < 4) return c.hide(); c.put(-0.6 - 1.7 * q - 0.2 * hash(i), -0.1 + 4.6 * q * (1 - q) * 1.5, 0.3 - hash(i, 2) * 0.6, cam, 0.6 + 0.6 * hash(i, 3), q * 9 + i); }); this.fizz.up(f, cam, 0.55, y, 0.5, 0.5, wet && w < 1 ? 1 : 0);
    return { focus: 7, blur: 0 };
  }
}
/** 5: the pump loses */
class S5 extends Shot {
  t = shot("5"); site = new Site(); b = new Who(this, BUILDERS[2], 7, 1.0, 0, -1.5); wheel = new THREE.Group(); body = new THREE.Group(); jet = Array.from({ length: 10 }, () => new Card(this.root, 100, 100, 0.3)); puff = Array.from({ length: 4 }, () => new Card(this.root, 128, 128, 0.7));
  constructor() {
    super("day", IN, V(0, 0, 0), 16); this.root.add(this.site.root, this.body); const red = lam({ color: "#d5452f" }), st = lam({ color: "#5f6672" }), br = lam({ color: "#e0a03a" }), B = this.body; B.position.set(-0.62, 0, -1.5);
    add(B, merge([box(1.35, 0.7, 0.75, 0, 0.35, 0), box(1.5, 0.12, 0.9, 0, 0.28, 0)]), red); add(B, cyl(0.2, 0.2, 0.75, 0.35, 1.05, 0, 20), st); add(B, cyl(0.26, 0.26, 0.1, 0.35, 1.78, 0, 20), br); add(B, cyl(0.24, 0.24, 0.5, -0.35, 1.05, 0, 20), br); for (const x of [-0.45, 0.45]) add(B, new THREE.TorusGeometry(0.2, 0.06, 8, 24).translate(x, 0.24, 0.45), st);
    B.add(this.wheel); this.wheel.position.set(0, 0.72, 0.42); add(this.wheel, merge([new THREE.TorusGeometry(0.33, 0.045, 8, 32), box(0.05, 0.62, 0.05, 0, -0.31, 0), box(0.62, 0.05, 0.05, 0, -0.025, 0)]), br);
    add(this.root, new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V(-0.2, 0.7, -1.2), V(0.1, 0.75, -0.8), V(0.25, 0.1, -0.4), V(0.3, -1.4, -0.2), V(0.3, -2.8, 0)]), 40, 0.09, 10), lam({ color: "#4a4550" })); add(this.root, new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V(-1.1, 0.7, -1.4), V(-1.3, 0.85, -1.2), V(-1.42, 0.7, -0.9)]), 20, 0.09, 10), lam({ color: "#4a4550" }));
    this.jet.forEach((c) => c.draw("j", (p) => p.ell(50, 50, 38, 38, "#a9835a", 7))); this.puff.forEach((c) => c.draw("p", (p) => p.ell(64, 64, 52, 48, "#e8e4ea", 7)));
  }
  update(f: number, cam: Cam): Lens {
    const u = f - this.t.a, P = cue("5:pump"), W = cue("5:water"), RB = cue("5:right"), dn = sm(f, P - 6, W), up = sm(f, RB - 7, RB + 7), y = -0.14 - 1.9 * dn * (1 - up), run = f > P - 8 && f < RB - 4, dead = f >= RB - 4; this.site.level(y, f);
    this.wheel.rotation.z = -(run ? (f - P) * 0.5 : (RB - P) * 0.5); this.body.scale.set(1 + (run ? 0.03 * Math.sin(f * 1.7) : 0), 1 + (run ? 0.05 * Math.sin(f * 1.7 + 1) : dead ? -0.12 * sm(f, RB - 4, RB + 2) : 0), 1); this.look(cam, V(0, 3.9, 7.4 - u * 0.007), V(0, 0.65, -0.6), 40, kick(f, RB, 0.008));
    this.jet.forEach((c, i) => { const q = ((f * 0.07 + i / 10) % 1); c.put(-1.45 - 0.2 * q, 0.65 + 0.2 * q - 0.95 * q * q, -0.85 + 0.9 * q, cam, run ? 0.7 + 0.6 * q : 0); }); this.puff.forEach((c, i) => { const q = ((f * 0.03 + i / 4) % 1); c.put(-0.27 + 0.25 * Math.sin(q * 5 + i), 1.95 + 1.3 * q, -1.5, cam, run ? 0.4 + 0.8 * q : dead && i === 0 ? 0.8 : 0); });
    this.site.water.ring(0, 0.3, 0, 0.3 + ((f * 0.04) % 1), 1 - ((f * 0.04) % 1)); this.b.do(f, cam, this, { facing: -1, look: up > 0.2 ? 0 : -1, expr: up > 0.3 ? "dazed" : run ? "laugh" : "smile", blink: up > 0.3 ? 0 : undefined, arms: up > 0.3 ? REST : [arm([-62, 24], [-74, 4 + 4 * Math.sin(f * 0.6)]), arm([62, 40], [44, 78])] });
    return { focus: 6.6, blur: 0 };
  }
}
/** 6: the engineer has an idea; 7: the builders stare */
class S6 extends Shot {
  t = shot("6"); site = new Site(false); e = new Who(this, ENGINEER, 14, 0, 0, 0);
  constructor() { super("day", IN, V(0, 0, 0), 16); this.root.add(this.site.root); }
  update(f: number, cam: Cam): Lens {
    const u = f - this.t.a, D = cue("6:diver"), k = back((f - cue("6:Get") + 2) / 8); this.look(cam, V(0.05, 1.3, 3.5 - u * 0.01), V(0.05, 1.42, 0), 40, kick(f, D, 0.006));
    this.e.do(f, cam, this, { facing: k > 0.4 ? 0 : 1, expr: talk(f, cue("6:Get"), D + 9, "laugh", "grin"), tilt: 4 * k, arms: [arm([-60, 44], [-34, 58], true), arm([66, mixN(42, 8, k)], [mixN(56, 72, k), mixN(80, -34, k)])], front: hold(0, (p, h, n) => planRoll(p, h, n, -14)) }); return { focus: 3.5, blur: 11 };
  }
}
class S7 extends Shot {
  t = shot("7"); site = new Site(false); b = BUILDERS.map((o, i) => new Who(this, o, 5 + i, [-0.8, 0, 0.8][i], 0, [-0.35, 0.3, -0.35][i]));
  constructor() { super("day", IN, V(0, 0, 0), 16); this.root.add(this.site.root); }
  update(f: number, cam: Cam): Lens {
    const S = cue("7:Sir"), z = sm(f, this.t.a + 10, S + 4), k = back((f - S + 3) / 8); this.look(cam, V(0, 1.5, mixN(6.6, 4.0, z)), V(0, mixN(1.5, 1.38, z), 0.1), 40);
    this.b.forEach((w, i) => { const s = [18, 34, 26][i], q = f - this.t.a - s; w.do(f, cam, this, { tilt: 0, expr: i === 1 ? talk(f, S, this.t.b - 6, "whistle", "stern") : "neutral", blink: q >= 0 && q < 6 ? 1 : 0, look: i === 1 ? 0 : f > S ? (i ? -1 : 1) : 0, facing: 0, arms: i === 1 ? [arm([-60, 42], [-46, 82]), arm([66, mixN(42, 24, k)], [mixN(56, 50, k), mixN(82, -4, k)], true)] : REST }); }); return { focus: mixN(6.2, 3.1, z), blur: 9 };
  }
}
/** 8: in he goes */
class S8 extends Shot {
  t = shot("8"); site = new Site(); d = new Who(this, DIVER, 12); b = [new Who(this, BUILDERS[0], 5, -1.2, 0, -1.45), new Who(this, ENGINEER, 14, 1.2, 0, -1.45)]; fizz = new Fizz(this, 12, 0.26); sp = new Card(this.root, 800, 600, 2.6);
  constructor() { super("day", IN, V(0, 0, 0), 16); this.root.add(this.site.root); }
  update(f: number, cam: Cam): Lens {
    const u = f - this.t.a, C = cue("8:climbs"), H = cue("8:hole"), D = cue("8:disappears"), s = sm(f, H - 4, D + 6), inn = f >= C; this.site.level(-0.16, f); this.look(cam, V(0, 3.7, 7.5 - u * 0.009), V(0, 0.75, -0.5), 40);
    const hop = lin(f, C - 2, H - 4), x = 0, z = mixN(-1.4, 0.3, hop), y = mixN(-2.4, 0, back(lin(u, 0, 9), 0.6)) * (u < 9 ? 1 : 0) + 0.7 * hop * (1 - hop) * 2 - 0.62 * sm(f, H - 7, H - 3) - 1.75 * s; this.d.at(x, u < 9 ? 0 : y, z); this.d.c.visible = !inn; this.d.a.mesh.visible = y > -2.2; this.d.a.mesh.scale.setScalar(u < 9 ? Math.max(0.05, back((u + 1) / 9)) : 1);
    this.d.do(f, cam, this, { expr: "smile", mode: "stand", arms: s > 0.25 ? [arm([-60, 40], [-56, 76]), arm([64, 10], [66 + 10 * Math.sin(f * 0.6), -44])] : [arm([-64, 40], [-46, 74]), arm([64, 40], [46, 74])] });
    const w = this.site.water; for (let i = 0; i < 3; i++) { const q = ((f - H) * 0.035 + i / 3) % 1; w.ring(i, 0, 0.3, 0.3 + 1.3 * q, f > H - 5 ? 1.2 * (1 - q) : 0); } this.fizz.up(f, cam, 0, -0.1, 0.45, 0.75, s > 0.75 ? 1 : 0);
    const q = (f - H + 5) / 13; if (q > 0 && q < 1) this.sp.draw(`${f}`, (p) => { for (let i = 0; i < 9; i++) { const a = -Math.PI * (0.1 + 0.8 * (i / 8)), d = 300 * q * (0.7 + 0.5 * hash(i)); p.ell(400 + d * Math.cos(a), 470 + d * Math.sin(a) * 1.2 + 250 * q * q, 26 * (1 - 0.6 * q), 28 * (1 - 0.6 * q), "#a9835a", 8); } }).put(0, 0.55, 0.6, cam); else this.sp.hide();
    this.b.forEach((m, i) => { const e = i ? -1 : 1; m.do(f, cam, this, { facing: e as 1, look: e, expr: f > D ? "shock" : i ? "smile" : "neutral", tilt: e * 9 * s, arms: i ? [arm([-60, 44], [-44, 76]), arm([60, 44], [44, 76])] : REST }); }); return { focus: 7, blur: 0 };
  }
}
/** 9: nothing but eyes */
class S9 extends Shot {
  t = shot("9"); d = new Who(this, DIVER, 12); dark: THREE.Mesh; eyes = new Card(this.root, 900, 600, 0.86); fizz = new Fizz(this, 9, 0.16); rim = new Card(this.root, 800, 800, 0.68, true);
  constructor() {
    super("mine", V(-0.4, 0.8, 0.6), V(0, 0, 0), 8, false); tone([1.0, 0.86, 0.66], [0.34, 0.28, 0.24]); add(this.root, new THREE.PlaneGeometry(20, 20).translate(0, 0, -2), new THREE.MeshBasicMaterial({ color: untone("#7a5a38"), fog: false }), false);
    this.dark = new THREE.Mesh(new THREE.PlaneGeometry(20, 20), new THREE.MeshBasicMaterial({ color: untone("#160f0c"), transparent: true, opacity: 0, depthWrite: false, fog: false })); this.dark.position.z = 0.6; this.dark.renderOrder = 6; this.dark.layers.set(NOINK); this.root.add(this.dark); this.d.c.visible = false; this.rim.mesh.renderOrder = 8; this.eyes.mesh.renderOrder = 9; this.fizz.c.forEach((c) => { c.mesh.renderOrder = 5; });
  }
  update(f: number, cam: Cam): Lens {
    const u = f - this.t.a, M = cue("9:muddy"), S = cue("9:see"), k = sm(f, this.t.a + 8, M + 4), y = mixN(0.4, 0, sm(u, 0, 26)); this.look(cam, V(0, 1.45, 3.4 - u * 0.005), V(0, 1.42, 0), 40); this.d.at(0, y, 0); this.d.do(f, cam, this, { expr: "nervous", blink: 0, arms: [arm([-66, 30], [-76, 8]), arm([66, 30], [76, 8])] }); this.fizz.up(f, cam, 0.3, 1.6, 0.3, 1.5, 1 - k);
    (this.dark.material as THREE.MeshBasicMaterial).opacity = 0.985 * k; const lx = f < S ? (Math.floor((f - M) / 14) % 2 ? -1 : 1) * 12 : f < cue("9:own") ? -13 : 13, ly = f < S ? 0 : 15, bl = (f - M) % 34 < 3 && f > M + 4;
    this.eyes.draw(`${lx}|${ly}|${bl}`, (p) => { for (const s of [-1, 1]) { const x = 450 + s * 98; if (bl) p.stroke([[x - 58, 300], [x + 58, 300]], 15, "#fff6e0"); else { p.ell(x, 300, 66, 72, "#fff6e0", 0); p.ell(x + lx * 1.7, 300 + ly * 1.8, 30, 34, "#1a1210", 0); } } }).put(0, 1.4, 0.7, cam, k > 0.86 ? sm(k, 0.86, 0.97) : 0);
    this.rim.draw("r", (p) => { const q: P2[] = []; for (let i = 0; i <= 24; i++) { const a = Math.PI * (1.08 + 0.42 * (i / 24)); q.push([400 + 330 * Math.cos(a), 400 + 330 * Math.sin(a)]); } p.stroke(q, 16, "rgba(224,160,58,0.55)"); }).put(0, 1.4, 0.68, cam, k > 0.8 ? 1 : 0); return { focus: 3.3, blur: 0 };
  }
}
/** pit bottom, shared by 10, 11, 12, 14, 15 */
abstract class InPit extends Shot {
  set = new Below(); d = new Who(this, DIVER, 12, 0, 0, 0.75, 1, "#4a3524");
  constructor() { super("mine", V(-0.4, 0.7, 0.7), V(0, 1, 0), 9, false); this.root.add(this.set.root); this.murk(1); }
  murk(k: number) { tone([mixN(1.32, 1.02, k), mixN(1.12, 0.84, k), mixN(0.86, 0.6, k)], [mixN(0.4, 0.34, k), mixN(0.36, 0.28, k), mixN(0.42, 0.24, k)], [0.03, 0.02, 0.02]); }
}
class S10 extends InPit {
  t = shot("10"); cut = cue("10:with"); slice = new Slice(); fizz = new Fizz(this, 10, 0.15); tiny = new Who(this, DIVER, 12, 0.6, -7.3, 8.4, 1.25); bags = Array.from({ length: 5 }, () => add(this.root, sackGeo(), lam({ color: "#d9b27a" }), false));
  constructor() { super(); this.root.add(this.slice.root); this.sky = undefined; const s = new THREE.Mesh(new THREE.PlaneGeometry(400, 260), new THREE.MeshBasicMaterial({ color: untone("#8fc3ee"), fog: false })); s.position.set(0, 60, -120); s.layers.set(NOINK); this.slice.root.add(s); this.fog.near = 300; this.fog.far = 900; this.bags.forEach((b, i) => { b.position.set(-2.8 + (i % 3) * 1.25 + (i > 2 ? 0.6 : 0), -7.15 + (i > 2 ? 0.42 : 0), 8.35); b.scale.setScalar(1.25); }); }
  update(f: number, cam: Cam): Lens {
    const u = f - this.t.a, late = f >= this.cut; this.set.root.visible = !late; this.slice.root.visible = late; this.d.show(!late); this.tiny.show(late); this.tiny.c.visible = false; this.bags.forEach((b) => { b.visible = late; });
    if (!late) { this.murk(1); this.set.count(3); this.set.wet(9, f, 0.42); const T = cue("10:touch"), p1 = 10 * Math.sin(u * 0.28), p2 = 10 * Math.sin(u * 0.28 + 2); this.d.at(0.12 * Math.sin(u * 0.05), 0.03 * Math.sin(u * 0.2), 0.6); this.look(cam, V(0, 1.5, 4.9 - u * 0.006), V(0, 1.42, 0.3), 40); this.d.do(f, cam, this, { expr: f > T ? "whistle" : "neutral", blink: 1, tilt: 4 * Math.sin(u * 0.14), arms: [arm([-74, 22 + p2 * 0.4], [-98, 14 + p1]), arm([74, 22 + p1 * 0.4], [98, 14 + p2])] }); this.fizz.up(f, cam, 0.4, 1.9, 0.5, 1.6); return { focus: 4, blur: 8 }; }
    tone([1.58, 1.5, 1.33], [0.3, 0.29, 0.36], [0.05, 0.06, 0.11]); const v = f - this.cut, k = sm(v, 6, 58), d = mixN(7.5, 56, k); this.look(cam, V(0, mixN(-5.2, 8, k), 8 + d), V(0, mixN(-5.3, 11.6, k), 8), 41); this.tiny.do(f, cam, this, { expr: "whistle", facing: -1, look: -1, arms: [arm([-64, 40], [-60 + 5 * Math.sin(v * 0.3), 50], true), arm([62, 42], [40, 56], true)] }); this.fizz.up(f, cam, 1.1, -5.4, 8.5, 1.4, k < 0.5 ? 1 : 0); return { focus: d, blur: 0 };
  }
}
/** 11: bag after bag after bag */
class S11 extends InPit {
  t = shot("11"); n0 = 2; fly = add(this.root, sackGeo().scale(0.8, 0.8, 0.8), this.set.mat); fizz = new Fizz(this, 10, 0.15);
  update(f: number, cam: Cam): Lens {
    const u = f - this.t.a, T = [0, 26, 48, 66, 80, 91, 100, 107, 113, 119, 125, 131]; let i = 0; while (i < T.length - 1 && u >= T[i + 1]) i++; const len = (T[i + 1] ?? T[i] + 8) - T[i], q = Math.min(1, (u - T[i]) / len), n = this.n0 + i, to = this.set.spots[Math.min(n, 31)];
    this.set.count(n); this.set.wet(9, f, 0.4); const c = sm(q, 0.1, 0.5), dr = sm(q, 0.5, 0.92), x = mixN(1.3, to.x + 0.5, c); this.d.at(clamp(x, -0.72, 0.72), 0.1 * Math.abs(Math.sin(q * 6)), 0.85); this.fly.visible = true; this.fly.position.set(mixN(clamp(x, -0.72, 0.72) - 0.1, to.x, dr), mixN(1.0, to.y, dr) + 0.5 * dr * (1 - dr), mixN(1.15, to.z, dr)); this.fly.rotation.y = 0.2;
    this.look(cam, V(0, 1.8, 7.0 - u * 0.006), V(0, 1.3, 0), 40); this.d.do(f, cam, this, { facing: -1, look: -1, expr: i > 6 ? "dazed" : "neutral", blink: i > 6 ? 0 : undefined, tilt: -8 * dr, arms: [arm([-58, 36], [-30, mixN(40, 66, dr)], true), arm([58, 38], [30, mixN(40, 60, dr)], true)] }); this.fizz.up(f, cam, clamp(x, -0.72, 0.72) + 0.25, 1.9, 0.7, 1.4); return { focus: 5, blur: 4 };
  }
}
/** 12: what is in the bags? */
class S12 extends InPit {
  t = shot("12");
  update(f: number, cam: Cam): Lens { const u = f - this.t.a, B = cue("12:bags"), j = 4 * Math.sin(u * 1.1) * (f > B - 8 ? 1 : 0.2); this.set.count(12); this.set.wet(9, f, 0.32); this.d.at(0, 0, 0.75); this.look(cam, V(0, 1.45, 3.55 - u * 0.014), V(0, 1.36, 0.7), 40); this.d.do(f, cam, this, { expr: "smile", headTilt: 6, tilt: 0, arms: [arm([-72, 44], [-58, 80 + j], true), arm([72, 44], [58, 80 - j], true)], front: (p, m) => { bag(p, [m.tcx, m.chin + 74 * m.u], m.u, 1.35); for (const h of m.hands) p.dot(h[0], h[1], 5.5 * m.u); } }); return { focus: 2.8, blur: 11 }; }
}
/** 13: the leaking boat */
class S13 extends Shot {
  t = shot("13"); lake = new LakeSet("day", (x, z) => z > 20 && Math.abs(x) < 14); b = new Who(this, BUILDERS[1], 6);
  constructor() { super("day", DAY, V(0, 0, 20), 45); this.root.add(this.lake.root); this.b.c.visible = false; }
  update(f: number, cam: Cam): Lens {
    const u = f - this.t.a, P = cue("13:plug"), H = cue("13:hole"), done = f >= P + 3, k = back((f - P + 3) / 7), sink = 0.17 * lin(f, this.t.a, P) * (1 - 0.95 * sm(f, P + 4, H + 12)), ph = (u % 12) / 12, t = done ? 0 : Math.sin(ph * Math.PI * 2); this.lake.time(f); this.b.at(0, LEVEL + 0.2 - sink + 0.03 * Math.sin(f * 0.16), 18);
    this.look(cam, V(0, 2.0, 18 + 4.0 - u * 0.007), V(0, 1.78, 18), 40, 0.02 * Math.sin(f * 0.1)); this.lake.water.ring(0, 0, 18.1, 0.9 + ((f * 0.02) % 1), 1 - ((f * 0.02) % 1));
    this.b.do(f, cam, this, { mode: "sit", expr: done ? "grin" : "shock", blink: done ? undefined : 0, tilt: done ? 0 : 5 * t, arms: done ? [arm([-60, 30], [-50, 54], true), arm([64, 16], [62, -26])] : [arm([-58, 30], [-50, 40], true), arm([66, 24], [62 + 14 * t, 6 - 22 * Math.max(0, t)], true)], front: (p, m) => {
      const { u: q } = m, x = 300 - 40 * q, y = 940; if (!done) { for (let i = 0; i < 9; i++) { const v = ((f * 0.06 + i / 9) % 1); p.ell(x + (i % 2 ? 1 : -1) * 26 * q * v, y - 30 * q - 170 * q * v * (1 - v), 5.5 * q, 6.5 * q, "#7fd3e6", 1.8 * q); } bucket(p, m.hands[1], q * 0.9, 60 * Math.max(0, t)); p.dot(m.hands[1][0], m.hands[1][1], 5.5 * q); }
      rowBoat(p, 300, 944, q * 1.3); const cy = 946; p.ell(x, cy, 9 * q, 8 * q, "#1f2a38", 2 * q); if (!done) p.stroke([[x, cy], [x - 3 * q, cy + 16 * q]], 7 * q, "#7fd3e6"); if (k > 0.05) { const s = Math.min(1.1, k); p.ell(x, cy, 10.5 * q * s, 9.5 * q * s, "#c98a4a", 2.4 * q); p.ell(x - 2 * q, cy - 2 * q, 4 * q * s, 3.5 * q * s, "#e0ab6e", 0); }
    } }); return { focus: 4, blur: 9 };
  }
}
/** 14: every bag is a plug */
class S14 extends InPit {
  t = shot("14"); fly = add(this.root, sackGeo().scale(0.8, 0.8, 0.8), this.set.mat); pops = [0, 1, 2].map(() => new Card(this.root, 500, 500, 0.85)); glows = Array.from({ length: 8 }, () => new Card(this.root, 128, 128, 1.5, true, true)); jets = Array.from({ length: 12 }, () => new Card(this.root, 128, 128, 0.16));
  constructor() { super(); this.glows.forEach((c) => c.draw("g", glowTex("rgba(255,190,80,0.5)"))); this.jets.forEach((c) => c.draw("b", bubble)); }
  update(f: number, cam: Cam): Lens {
    const u = f - this.t.a, L = [cue("14:concrete"), cue("14:every"), cue("14:plug")], P = [12, 14, 13], i = f < L[0] ? 0 : f < L[1] ? 1 : 2, to = this.set.spots[P[i]], q = Math.min(1, Math.max(0, (f - (L[i] - 13)) / 13)), n = 13 + L.filter((x) => f >= x).length; this.set.count(16); P.forEach((h, j) => { if (f < L[j]) this.set.sacks[h].visible = false; }); this.set.wet(9, f, 0.32); this.fly.visible = f < L[2]; this.fly.position.set(mixN(to.x + 0.5, to.x, q), mixN(2.3, to.y, q * q), mixN(0.6, to.z, q));
    this.d.at(0.7, 0, 0.7); const h = f < L[2] ? 1 - q : 0; this.look(cam, V(0, 1.8, 6.8 - u * 0.007), V(0, 1.25, 0), 40, L.reduce((a, x) => a + kick(f, x, 0.006), 0)); this.d.do(f, cam, this, { facing: -1, look: -1, expr: f > L[2] ? "grin" : "smile", arms: [arm([-62, mixN(38, 6, h)], [mixN(-60, -66, h), mixN(56, -20, h)], true), arm([60, 42], [48, 76])] });
    this.pops.forEach((c, j) => { const v = (f - L[j]) / 11, s = this.set.spots[P[j]]; if (v < 0 || v > 1) return c.hide(); c.draw(`${f}`, (p) => pop(p, v, "#ffd97a")).put(s.x, s.y + 0.1, 0.5, cam); }); this.glows.forEach((c, j) => { const s = this.set.spots[8 + j]; c.put(s.x, s.y, s.z + 0.5, cam, (n > 15 || !P.includes(8 + j) || f >= L[P.indexOf(8 + j)]) ? sm(f, L[0] + j * 5, L[0] + j * 5 + 12) : 0); });
    // jets come up through the gap until the last plug lands
    this.jets.forEach((c, j) => { const v = (f * 0.05 + hash(j)) % 1, s = this.set.spots[P[2]]; c.put(s.x + 0.15 * (hash(j, 2) - 0.5), s.y + 1.7 * v, s.z + 0.35, cam, f < L[2] ? 0.6 + hash(j, 3) : 0); }); return { focus: 4.6, blur: 5 };
  }
}
/** 15: the water goes, the bricklayers stroll in */
class S15 extends InPit {
  t = shot("15"); b = BUILDERS.map((o, i) => new Who(this, o, 5 + i, 0, 0, 0, 1, "#6e4a30")); bricks: THREE.Mesh[] = [];
  constructor() { super(); const m = [lam({ color: "#c8603c" }), lam({ color: "#b5502f" })]; for (let r = 0; r < 6; r++) for (let i = 0; i < 9; i++) { const o = add(this.root, box(0.5, 0.2, 0.4, -2.12 + i * 0.53 + (r % 2 ? 0.26 : 0) - 0.13, 0.62 + r * 0.22, -1.5), m[(i + r * 2) % 2]); this.bricks.push(o); } }
  update(f: number, cam: Cam): Lens {
    const u = f - this.t.a, P = cue("15:pump"), W = cue("15:out"), B = cue("15:bricklayers"), E = this.t.b, SE = cue("15:sealed"), k = sm(f, P - 12, W + 20), y = f < P - 12 ? 4.6 : mixN(4.6, 0, k), pat = f < SE - 4, up = back((f - SE + 4) / 8) * (f < P + 6 ? 1 : 0); this.murk(1 - k); this.set.count(16); this.set.wet(y, f, 0.38); this.look(cam, V(0, 1.85, 7.2 - u * 0.006), V(0, 1.5, 0), 40);
    const out = sm(f, W + 6, W + 34); this.d.at(f < SE ? mixN(-0.55, 0.35, lin(f, this.t.a, SE)) : mixN(0.35, 2.2, out), pat ? 0.05 * Math.abs(Math.sin(u * 0.3)) : 0, 0.75); this.d.show(out < 0.98); this.d.do(f, cam, this, { mode: out > 0.02 ? "stroll" : "stand", phase: (u / 20) % 1, facing: out > 0.02 ? 1 : 0, expr: pat ? "whistle" : k > 0.4 ? "relief" : "grin", tilt: pat ? 5 * Math.sin(u * 0.3) : 0, arms: out > 0.02 ? undefined : pat ? [arm([-62, 40], [-70, 66 + 14 * Math.sin(u * 0.6)]), arm([62, 40], [70, 66 - 14 * Math.sin(u * 0.6)])] : [arm([-62, 40], [-44, 76]), arm([64, mixN(40, 12, up)], [mixN(44, 70, up), mixN(76, -40, up)])] });
    this.b.forEach((w, i) => { const s = sm(f, B - 14 + i * 7, B + 22 + i * 7), to = [-0.9, 0, 0.9][i], from = -2.4; w.at(mixN(from, to, s), 0, 0.55 + 0.12 * i); w.show(f > B - 15 + i * 7); const lay = s >= 1 ? 4 * Math.sin(f * 0.5 + i * 2) : 0; w.do(f, cam, this, { mode: s < 1 ? "stroll" : "stand", phase: (u / 18 + i * 0.3) % 1, facing: s < 1 ? 1 : 0, expr: i === 1 ? "whistle" : "smile", arms: [arm([-62, 44], [-56, 78]), arm([64, 38], [56, 34 + lay], true)], front: hold(1, trowel) }); });
    const nb = Math.floor(lin(f, B + 8, E - 4) * 40); this.bricks.forEach((o, i) => { o.visible = i < nb; }); return { focus: 6, blur: 0 };
  }
}
/** 16: it stands; he is a hero */
class S16 extends Shot {
  t = shot("16"); cut = cue("16:Hes"); set = new Close(-30); d = new Who(this, DIVER_BARE, 12, 0, 0, 0.6); crowd: Who[]; hats = Array.from({ length: 7 }, () => new Card(this.root, 260, 160, 0.55)); dust = new Card(this.root, 500, 500, 12); pile: THREE.Mesh[] = [];
  constructor() {
    super("day", DAY, V(0, 4, -15), 50); this.root.add(this.set.root); this.crowd = [BUILDERS[0], VICAR, BUILDERS[2], LADY, ENGINEER, BUILDERS[1], RIVALS[0], RIVALS[2]].map((o, i) => new Who(this, o, 30 + i, [-1.1, 1.7, 1.12, -1.7, -0.62, 0.66, -1.5, 1.5][i], 0, [0, -1, 0, -0.9, -1.3, -1.35, -2.3, -2.4][i]));
    this.hats.forEach((c, i) => c.draw("h", (p) => { const k = ["#8a7a5c", "#5f6f86", "#39364a", "#c9b48a"][i % 4]; p.poly([[70, 95], [66, 50], [100, 28], [160, 28], [194, 50], [190, 95]], k, 9); p.poly([[18, 92], [130, 104], [242, 92], [226, 124], [130, 134], [34, 124]], k, 9); }));
    const g = sackGeo(), m = lam({ color: "#d9b27a" }); for (let r = 0; r < 9; r++) for (let i = 0; i < 12 - r; i++) { const o = add(this.root, g, m); o.scale.setScalar(1.5); o.position.set(3.0 + (i - (12 - r) / 2) * 1.25 * 0.62, 0.28 + r * 0.46, 1.5 - (i % 2) * 0.4); o.rotation.y = 0.2 * (hash(i, r) - 0.5); this.pile.push(o); }
  }
  update(f: number, cam: Cam): Lens {
    const u = f - this.t.a, late = f >= this.cut, S = cue("16:stops"), k = sm(f, S - 12, S); this.pile.forEach((o, i) => { o.visible = !late; const q = Math.min(1, Math.max(0, (u - i * 0.36) / 6)); o.scale.setScalar(q > 0 ? 1.5 * Math.min(1, q + 0.2) : 0.001); }); [this.d, ...this.crowd].forEach((w) => w.show(late)); this.hats.forEach((c) => c.hide()); this.dust.hide();
    if (!late) { this.set.church.rotation.z = -0.17 * (1 - k) + 0.012 * Math.sin((f - S) * 0.8) * (f > S ? Math.exp(-(f - S) * 0.15) : 0); this.set.church.position.y = -2.6 * (1 - k); this.look(cam, V(0, 1.9, 17.5 - u * 0.02), V(0, 12.4, -30), 45, kick(f, S, 0.014)); return { focus: 40, blur: 0 }; }
    const v = f - this.cut; this.set.church.rotation.z = 0; this.set.church.position.y = 0; this.look(cam, V(0, 1.3, 7.4 - v * 0.012), V(0, 1.95, 0), 41); this.d.at(0, 0.28 * Math.abs(Math.sin(v * 0.2)), 0.6); this.d.do(f, cam, this, { expr: "grin", arms: [arm([-68, 6], [-70, -42]), arm([68, 6], [70, -42])] });
    this.crowd.forEach((w, i) => { const j = Math.abs(Math.sin(v * 0.24 + i * 1.1)); w.at(w.x, 0.14 * j, w.z); w.do(f, cam, this, { facing: w.x < 0 ? 1 : -1, look: w.x < 0 ? 1 : -1, expr: "laugh", arms: [arm([-66, 6], [-68, -36 + 8 * j]), arm([66, 6], [68, -36 + 8 * j])] }); }); this.hats.forEach((c, i) => { const q = (v - i * 1.5) / 34; if (q < 0 || q > 1) return; c.put(-1.7 + i * 0.56, 2.1 + 5.2 * q * (1 - q) * 1.6, -0.6 - 0.15 * i, cam, 1, q * 7 * (i % 2 ? 1 : -1)); }); return { focus: 6.3, blur: 5 };
  }
}
/** statue scenes */
abstract class AtStatue extends Shot {
  set = new Close(-34); pl = new Plinth(); st = new Who(this, STATUE, 14, 0, 1.35, 0); constructor() { super("day", DAY, V(0, 2, -10), 40); this.root.add(this.set.root, this.pl.root); this.st.c.visible = false; }
  statue(f: number, cam: Cam) { this.st.do(f, cam, this, { expr: "smile", blink: 0, tilt: 0, look: 0, arms: [arm([-62, 40], [-44, 74]), arm([68, 10], [60, -26])] }); }
}
class S17 extends AtStatue {
  t = shot("17"); v = new Who(this, VICAR, 33, -1.15, 0, 0.5); l = new Who(this, LADY, 31, 1.2, 0, 0.3);
  update(f: number, cam: Cam): Lens { const u = f - this.t.a; this.pl.fall(0); this.st.show(false); this.look(cam, V(0, 1.5, 8.2 - u * 0.012), V(0, 2.05, 0), 41); this.v.do(f, cam, this, { facing: 1, look: 1, expr: "smile_closed", arms: [arm([-60, 42], [-46, 80]), arm([66, 26], [84, 2])] }); this.l.do(f, cam, this, { facing: -1, look: -1, expr: "smile", arms: [arm([-44, 26], [-6, 26 + 3 * Math.sin(f * 0.9)], true), arm([44, 26], [6, 26 - 3 * Math.sin(f * 0.9)], true)] }); return { focus: 7, blur: 6 }; }
}
class S18 extends AtStatue {
  t = shot("18"); cut = cue("18:looks"); fam: Who[]; pic = new Card(this.root, 420, 520, 0.72);
  constructor() {
    super(); this.fam = FAMILY.map((o, i) => new Who(this, o, 50 + i, [-0.95, 0.95, 0][i], 0, [0.8, 0.8, 1.3][i]));
    this.pic.draw("p", (p) => { p.poly([[14, 14], [406, 14], [406, 506], [14, 506]], "#c98a3a", 14); p.poly([[46, 46], [374, 46], [374, 474], [46, 474]], "#dfe9ea", 8); const g = p.g; g.save(); g.beginPath(); g.rect(50, 50, 320, 420); g.clip(); g.translate(210 - 300 * 1.12, 292 - 330 * 1.12); g.scale(1.12, 1.12); bodyFront(new Pen(g), DIVER_BARE, { mode: "stand", expr: "grin", seed: 12, blink: 0, arms: REST }); g.restore(); });
  }
  update(f: number, cam: Cam): Lens {
    const u = f - this.t.a, late = f >= this.cut, F = cue("18:face"), W = cue("18:wrong"), k = sm(f, this.cut + 1, this.cut + 16); this.st.show(late); this.st.c.visible = false; this.pl.fall(k); this.pl.root.visible = late; if (late) this.statue(f, cam);
    if (!late) { const z = -1.4 + u * 0.03; this.look(cam, V(0.05, 1.5, 5.5), V(0, 1.62, 0), 40); this.fam.forEach((w, i) => { w.at([-0.78, 0.8, 0.02][i], 0, z + (i === 2 ? 0.5 : 0)); w.do(f, cam, this, { mode: FAMILY[i].dress ? "stand" : "stroll", phase: (u / 20 + i * 0.4) % 1, expr: "smile", headTilt: 2 * Math.sin(u * 0.2 + i), arms: i === 2 ? [arm([-54, 40], [-26, 52], true), arm([54, 40], [26, 52], true)] : undefined }); }); this.pic.put(0.02, 0.74, z + 0.62, cam, 0.62, 0.03 * Math.sin(u * 0.3)); return { focus: 5.6, blur: 7 }; }
    const v = f - this.cut, z = sm(f, W - 6, this.t.b), sh = f > F; this.look(cam, V(0, mixN(1.75, 1.9, z), mixN(8.0, 7.5, z) - v * 0.002), V(0, mixN(1.85, 1.98, z), 0), 41);
    this.fam.forEach((w, i) => { const s = w.x < 0 ? 1 : -1, g = i === 2; w.at([-0.95, 0.95, 0][i], 0, g ? 1.3 : 0.8); w.do(f, cam, this, { facing: f > W + 14 ? 0 : (s as 1), look: f > W + 14 ? 0 : s, expr: sh ? (f > W + 14 ? "dazed" : "shock") : "smile", blink: sh ? 0 : undefined, tilt: sh ? -s * 4 : 0, arms: g ? [arm([-54, 40], [-26, 52], true), arm([54, 40], [26, 52], true)] : sh ? [arm([-60, 30], [-34, 6], true), arm([60, 44], [54, 80])] : REST }); });
    this.fam[1].show(true); this.pic.put(0, 0.72, 1.45, cam, 0.62, 0.03 * Math.sin(v * 0.2)); return { focus: 6.6, blur: 4 };
  }
}
export const SHOTS: Record<string, () => Shot> = { "1": () => new S1(), "2": () => new S2(), "3": () => new S3(), "4": () => new S4(), "5": () => new S5(), "6": () => new S6(), "7": () => new S7(), "8": () => new S8(), "9": () => new S9(), "10": () => new S10(), "11": () => new S11(), "12": () => new S12(), "13": () => new S13(), "14": () => new S14(), "15": () => new S15(), "16": () => new S16(), "17": () => new S17(), "18": () => new S18() };
