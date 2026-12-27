// The Man Who Sold the Eiffel Tower: 20 shots. id -> class; ids match plan.json, every time comes from the voice (cue / shot).
import * as THREE from "three";
import { CONMAN, CREW, CROOK, DEALER, DEALER_NIGHT, GREEDY, PERFECT, RIVALS, WIFE, cash, decree, envelope, newspaper, suitcase } from "./cast";
import { Card, Lens, Shot, V, add, back, bar, blinkAt, box, contact, cyl, distFor, glowTex, hash, kick, lam, lin, merge, mixN, pop, sm } from "./kit";
import type { Expr, FrontOpts, Outfit, P2, Pen } from "./look/toon";
import { Bedroom, Cafe, Cinema, Hotel, Office, Paris, makeTower, priceTag, tone } from "./paris";
import { arm } from "./places";
import { Actor, Sky } from "./stagecraft";
import { cue, shot } from "./timing";

type Cam = THREE.PerspectiveCamera;
const DAY = V(-0.55, 0.72, 0.5), IN = V(-0.45, 0.7, 0.75);
const talk = (f: number, a: number, b: number, on: Expr = "laugh", off: Expr = "smile"): Expr => (f >= a && f < b && Math.floor(f / 4) % 2 ? on : off);
const sway = (f: number, i: number, k = 1.2) => k * Math.sin(f * 0.09 + i * 1.9);
/** a character standing on y with its soft shadow */
class Who {
  a: Actor; c: THREE.Mesh;
  constructor(s: Shot, o: Outfit, public seed: number, public x = 0, public y = 0, public z = 0, public k = 1, shadow = "#8a86a0") { this.a = new Actor(o, null, 2.8); this.c = contact(s.root, shadow); s.root.add(this.a.mesh); this.at(x, y, z); }
  at(x: number, y: number, z: number) { this.a.mesh.position.set(x, y, z); this.a.mesh.scale.setScalar(this.k); this.c.position.set(x, y + 0.03, z); this.c.scale.setScalar(this.k); return this; }
  show(v: boolean) { this.a.mesh.visible = this.c.visible = v; }
  do(f: number, cam: Cam, s: Shot, o: FrontOpts) { this.a.pose(`${f}`, { mode: "stand", seed: this.seed, blink: blinkAt(f, this.seed), tilt: sway(f, this.seed, 0.8), ...o }, cam, s.sunDir); }
}
const holdPaper = (raise: number, pic = true, rot = 0): Partial<FrontOpts> => { const y = mixN(62, 2, raise); return { arms: [arm([-66, y + 8], [-50, y + 6], true), arm([66, y + 8], [50, y + 6], true)], front: (p, m) => { const X = m.tcx, Y = m.chin + y * m.u; newspaper(p, X, Y, m.u, 1, pic, rot); for (const s of [-1, 1]) p.dot(X + s * 57 * m.u, Y + 5 * m.u, 5.5 * m.u); } }; };
const hold = (i: 0 | 1, fn: (p: Pen, h: P2, u: number) => void): FrontOpts["front"] => (p, m) => { fn(p, m.hands[i], m.u); p.dot(m.hands[i][0], m.hands[i][1], 5.5 * m.u); };
const HUSH: [ReturnType<typeof arm>, ReturnType<typeof arm>] = [arm([-58, 44], [-40, 80]), arm([60, 44], [30, 14], true)];

/** 1: the handshake, the tower with a price tag */
class S1 extends Shot {
  t = shot("1"); set = new Paris(52); con = new Who(this, CONMAN, 12, -0.5); deal = new Who(this, DEALER, 3, 0.52); tag = new Card(this.root, 400, 520, 11);
  constructor() { super("day", DAY, V(0, 0, -20), 60); this.root.add(this.set.root); this.tag.draw("t", priceTag); }
  update(f: number, cam: Cam): Lens {
    const u = f - this.t.a, sh = 7 * Math.sin(u * 0.75) * (1 - sm(u, 34, 52)), w = cue("1:never"), look = f >= w;
    this.look(cam, V(0, 0.85, 5.1 - u * 0.006), V(0, 1.78, 0), 40);
    this.tag.put(6.6 + 0.3 * Math.sin(u * 0.08), 28.5, -86, cam, back(u / 10 + 0.35), 0.1 * Math.sin(u * 0.09) - 0.08);
    this.con.do(f, cam, this, { facing: look ? 0 : 1, look: look ? 0 : 1, expr: look ? "grin" : "smile", blink: f > w + 12 && f < w + 22 ? 0.5 : 0, arms: [arm([-60, 40], [-40, 74]), arm([72, 44], [97, 44 + sh], true)] });
    this.deal.do(f, cam, this, { facing: -1, look: -1, expr: "laugh", arms: [arm([-76, 42], [-101, 44 + sh], true), arm([66, 44], [62, 84])] });
    return { focus: 5, blur: 3 };
  }
}
/** 2: he owns nothing; 3: nice suit, fake papers */
class S2 extends Shot {
  t = shot("2"); set = new Paris(44, -80); con = new Who(this, CONMAN, 12, 0);
  constructor() { super("day", DAY, V(0, 0, -20), 60); this.root.add(this.set.root); }
  update(f: number, cam: Cam): Lens {
    const u = f - this.t.a, k = back((f - cue("2:doesnt") + 3) / 8);
    this.look(cam, V(0.25, 0.9, 4.3 - u * 0.012), V(0.05, 1.62, 0), 40);
    this.con.do(f, cam, this, { expr: k > 0.5 ? "smile_closed" : "smile", headTilt: 7 * k + 2 * Math.sin(u * 0.5), arms: [arm([-62, 42], [mixN(-58, -88, k), mixN(80, 26, k)]), arm([62, 42], [mixN(58, 88, k), mixN(80, 26, k)])] });
    return { focus: 4.2, blur: 6 };
  }
}
class S3 extends Shot {
  t = shot("3"); set = new Paris(44, -80); con = new Who(this, CONMAN, 12, 0);
  constructor() { super("day", DAY, V(0, 0, -20), 60); this.root.add(this.set.root); }
  update(f: number, cam: Cam): Lens {
    const u = f - this.t.a, F = cue("3:fake"), k = back((f - F + 4) / 8), fall = Math.max(0, f - cue("3:papers") - 4), tie = f < F - 4 ? 3 * Math.sin(u * 0.9) : 0;
    this.look(cam, V(-0.05, 1.45, 3.15 - u * 0.006), V(0.08, 1.33, 0), 40);
    this.con.do(f, cam, this, { facing: k > 0.5 ? 1 : 0, look: k > 0.5 ? 1 : 0, expr: fall > 6 ? "nervous" : "grin", arms: [arm([-56, 44], k > 0.5 ? [-42, 78] : [-7 + tie, 14], true), arm([64, 46], k > 0.5 ? [58, mixN(80, 22, k)] : [7 + tie, 16], true)],
      front: k > 0.02 && f > F - 5 ? hold(1, (p, h, n) => decree(p, h, n * 1.05, 5 + 2 * Math.sin(u * 0.2), Math.min(140, fall * fall * 0.7))) : undefined });
    return { focus: 3.1, blur: 13 };
  }
}
/** 4: the cafe and the rust headline */
class S4 extends Shot {
  t = shot("4"); set = new Cafe(); con = new Who(this, CONMAN, 12, 0, 0, 0);
  constructor() { super("day", V(-0.5, 0.6, 0.65), V(0, 0, -10), 40); this.root.add(this.set.root); }
  update(f: number, cam: Cam): Lens {
    const u = f - this.t.a, k = 1 - sm(f, cue("4:tower") - 2, cue("4:rusting") + 3);
    this.look(cam, V(0.1, 1.55, 4.5 - u * 0.01), V(0.05, 1.5, 0), 40);
    this.con.do(f, cam, this, { expr: k < 0.5 ? "grin" : "neutral", headTilt: k < 0.4 ? 4 : 0, ...holdPaper(k, true, 1.5 * Math.sin(u * 0.12)) });
    return { focus: 3.8, blur: 12 };
  }
}
/** 5: one painter, one very big rusty tower */
class S5 extends Shot {
  t = shot("5"); set = new Paris(1, -900); tower = makeTower(100, "#b5602c", 1); man = new Who(this, CREW[2], 6, 0, 0, 0); P = V(5.4, 25.2, 8.9); flakes = Array.from({ length: 12 }, () => new Card(this.root, 64, 64, 0.16));
  constructor() {
    super("day", V(-0.5, 0.6, 0.65), V(0, 40, 0), 75); this.set.tower.visible = false; this.root.add(this.set.root, this.tower); const P = this.P, w = lam({ color: "#d9b98a" });
    add(this.root, box(1.7, 0.1, 0.6, P.x, P.y - 0.1, P.z), w); add(this.root, merge([-0.8, 0.8].map((x) => bar(V(P.x + x, P.y, P.z), V(P.x + x * 0.6, P.y + 9, P.z - 1.4), 0.025))), lam({ color: "#f3e6c8" })); add(this.root, cyl(0.13, 0.16, 0.28, P.x - 0.55, P.y, P.z + 0.1, 16), lam({ color: "#4aa3d8" }));
    // the painted patch
    add(this.root, box(1.0, 0.95, 0.12, P.x + 0.5, P.y + 1.05, P.z - 0.42), lam({ color: "#fbf0d8" })); add(this.root, box(2.6, 3.0, 0.1, P.x + 0.1, P.y - 0.5, P.z - 0.52), lam({ color: "#b5602c" }));
    this.flakes.forEach((c, i) => c.draw("f", (p) => p.poly([[14, 20], [38, 10], [54, 34], [34, 54], [12, 44]], i % 2 ? "#8a3f18" : "#d9773a", 4)));
  }
  update(f: number, cam: Cam): Lens {
    const u = f - this.t.a, P = this.P, k = sm(u, 14, 62), d = mixN(4.4, 118, k ** 1.6), st = 14 * Math.sin(u * 0.55); this.man.at(P.x - 0.1, P.y, P.z);
    this.look(cam, V(mixN(P.x, 14, k), mixN(P.y + 1.4, 12, k), P.z + d), V(mixN(P.x + 0.05, 0, k), mixN(P.y + 1.15, 44, k), mixN(P.z, 0, k)), 41);
    this.man.do(f, cam, this, { facing: 1, look: 1, expr: "nervous", arms: [arm([-58, 46], [-44, 80]), arm([66, 20], [70, -6 + st], true)], front: hold(1, (p, [x, y], n) => { p.band([[x, y + 10 * n], [x + 4 * n, y - 16 * n]], "#a9713f", 5 * n, 1.6 * n, "round"); p.poly([[x - 6 * n, y - 15 * n], [x + 14 * n, y - 18 * n], [x + 16 * n, y - 30 * n], [x - 5 * n, y - 27 * n]], "#fbf0d8", 2 * n); }) });
    this.flakes.forEach((c, i) => { const v = ((u * 0.05 + hash(i)) % 1); c.put(P.x - 1.3 + 2.6 * hash(i, 2) + 0.15 * Math.sin(v * 9 + i), P.y + 3.2 - 4.4 * v, P.z + 0.35, cam, k > 0.3 ? 0 : 1, v * 8 + i); });
    return { focus: d, blur: k < 0.2 ? 5 : 0 };
  }
}

/** the hotel, shared by 6, 7, 9, 10 and 20 */
abstract class InHotel extends Shot {
  set = new Hotel(); con = new Who(this, CONMAN, 12, 0, 0, -1.5, 1, "#7a4a30"); men: Who[];
  constructor(who: [Outfit, number, number, number][]) { super("day", IN, V(0, 2, 0), 12, false); tone([1.42, 1.2, 0.9], [0.52, 0.4, 0.42], [0.05, 0.04, 0.04]); this.root.add(this.set.root); this.men = who.map(([o, s, x, z]) => new Who(this, o, s, x, 0, z, 1, "#7a4a30")); }
}
const GUESTS: [Outfit, number, number, number][] = [[RIVALS[0], 21, -1.3, 0.35], [RIVALS[1], 22, -0.72, -0.5], [DEALER, 3, 0.78, -0.4], [RIVALS[2], 23, 1.3, 0.4]];
class S6 extends InHotel {
  t = shot("6"); constructor() { super(GUESTS); }
  update(f: number, cam: Cam): Lens {
    const u = f - this.t.a, S = cue("5:secret"), q = sm(f, S - 26, S - 6), h = f >= S - 5;
    this.set.open(0); this.look(cam, V(0, mixN(2.3, 1.9, q), mixN(10.4, 9.1, sm(u, 0, 150)) - u * 0.003), V(0, mixN(2.75, 2.4, q), -0.6), 40);
    this.con.do(f, cam, this, { tilt: 5 * q, expr: h ? "whistle" : talk(f, this.t.a, S - 10), arms: h ? HUSH : [arm([-64, 40], [-88, 30 + 5 * Math.sin(u * 0.2)]), arm([64, 40], [88, 30 - 5 * Math.sin(u * 0.2)])] });
    this.men.forEach((m, i) => { const s = m.x < 0 ? 1 : -1; m.do(f, cam, this, { facing: s as 1, look: s, expr: q > 0.5 ? "neutral" : "smile", tilt: s * 7 * q + sway(f, i) }); });
    return { focus: 9, blur: 0 };
  }
}
class S7 extends InHotel {
  t = shot("7"); constructor() { super(GUESTS); }
  update(f: number, cam: Cam): Lens {
    const u = f - this.t.a, k = sm(f, cue("6:towers") - 6, cue("6:down") + 8), b = cue("6:buy");
    this.set.open(k); this.con.at(mixN(0, 0.35, k), 0, -1.7); this.look(cam, V(-0.1, 1.5, 9.5 - u * 0.012), V(0.02, 2.5, -1), 40);
    this.con.do(f, cam, this, { facing: 0, expr: talk(f, this.t.a, b, "laugh", "grin"), arms: [arm([-66, 30], [-96, 2 - 6 * k], true), arm([60, 44], [44, 78])] });
    this.men.forEach((m, i) => { const s = m.x < 0 ? 1 : -1, up = back((f - b - i * 2 + 6) / 8); m.do(f, cam, this, { facing: s as 1, look: s, expr: k > 0.5 ? (up > 0.3 ? "laugh" : "shock") : "neutral", tilt: s * 3 + sway(f, i), arms: up > 0.05 && i !== 4 ? (s > 0 ? [arm([-66, mixN(46, 6, up)], [-72, mixN(82, -34, up)]), null] : [null, arm([66, mixN(46, 6, up)], [72, mixN(82, -34, up)])]) : undefined }); });
    return { focus: 7.4, blur: 0 };
  }
}
/** 8: the tower on a kitchen scale */
class S8 extends Shot {
  t = shot("8"); set = new Paris(1, -900); tower = makeTower(16, "#9a6238"); needle: THREE.Mesh; pan = new THREE.Group(); con = new Who(this, CONMAN, 12, -4.6, 0, -3.2); dust = new Card(this.root, 500, 500, 7);
  constructor() {
    super("day", DAY, V(0, 6, -8), 30); this.set.tower.visible = false; const red = lam({ color: "#d5452f" }), cream = lam({ color: "#fbf3e2" }); this.root.add(this.set.root, this.pan); this.pan.add(this.tower);
    add(this.root, merge([box(7.4, 0.5, 5, 0, 0, -8), box(6, 3.4, 3.6, 0, 0.5, -8)]), red); add(this.root, new THREE.CylinderGeometry(1.55, 1.55, 0.2, 48).rotateX(Math.PI / 2).translate(0, 2.2, -6.15), cream); for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2; add(this.root, box(0.12, 0.34, 0.05, 0, 1.0, 0).rotateZ(a).translate(0, 2.2, -6.02), lam({ color: "#4a4550" }), false); }
    this.needle = add(this.root, box(0.16, 1.2, 0.06, 0, -0.1, 0), lam({ color: "#d5352b" }), false); this.needle.position.set(0, 2.2, -5.95); add(this.pan, box(8.2, 0.35, 6.2, 0, -0.35, 0), lam({ color: "#c9d0da" })); add(this.root, cyl(0.9, 0.9, 1, 0, 3.6, -8), lam({ color: "#717b88" }));
  }
  update(f: number, cam: Cam): Lens {
    const u = f - this.t.a, HIT = 9, d = u < HIT ? 16 * (1 - (u / HIT) ** 2) : 0, sq = u >= HIT ? 0.45 * Math.exp(-(u - HIT) * 0.16) * Math.cos((u - HIT) * 0.8) : 0;
    this.pan.position.set(0, 4.95 - (u >= HIT ? 0.35 : 0) - sq * 0.6, -8); this.tower.position.y = d; this.tower.scale.set(1 + sq * 0.12, 1 - sq * 0.16, 1 + sq * 0.12); this.needle.rotation.z = u < HIT ? 0 : -(Math.PI * 9.6 * (1 - Math.exp(-(u - HIT) * 0.09)) + 0.09 * Math.sin(u * 1.7));
    this.look(cam, V(-2.5, 3.0, 25.5 - u * 0.02), V(0, 9.6, -8), 41, kick(f, this.t.a + HIT, 0.02)); if (u >= HIT && u < HIT + 8) this.dust.draw(`${u}`, (p) => pop(p, (u - HIT) / 8, "#ffe9b0")).put(0, 4.4, -4.2, cam); else this.dust.hide();
    this.con.do(f, cam, this, { facing: 1, look: 1, expr: u > HIT ? "laugh" : "grin", arms: [arm([-60, 44], [-42, 78]), arm([66, 20], [84, -10])] });
    return { focus: 30, blur: 0 };
  }
}
/** 9: not a word... or the public goes crazy */
class S9 extends InHotel {
  t = shot("9"); cut = cue("8:or"); out = new Paris(44, -70); inside = new THREE.Group(); mob: Who[];
  constructor() {
    super([]); this.sky = new Sky("day"); this.root.add(this.sky.root); this.inside.add(this.set.root); this.root.add(this.inside, this.out.root); const all = [RIVALS[0], WIFE, CREW[1], RIVALS[2], GREEDY, CREW[0], RIVALS[3], CREW[2], RIVALS[1]];
    this.mob = all.map((o, i) => new Who(this, o, 30 + i, [-1.5, -0.5, 0.55, 1.5, -2.1, 2.2, -1.0, 0.05, 1.15][i], 0, [0, 0.4, 0.2, 0, -1.6, -1.6, -1.7, -1.5, -1.8][i]));
  }
  update(f: number, cam: Cam): Lens {
    const u = f - this.t.a, late = f >= this.cut; this.inside.visible = !late; this.out.root.visible = late; this.con.show(!late); this.mob.forEach((m) => m.show(late));
    if (!late) { this.set.open(1); this.con.at(0, 0, 0); this.look(cam, V(0.05, 1.5, 2.7 - u * 0.01), V(0, 1.4, 0), 40); this.con.do(f, cam, this, { expr: "whistle", headTilt: 3 * Math.sin(u * 0.3), tilt: 3, look: Math.sin(u * 0.25) > 0 ? 1 : -1, arms: HUSH }); return { focus: 2.7, blur: 13 }; }
    tone([1.58, 1.5, 1.33], [0.3, 0.29, 0.36], [0.05, 0.06, 0.11]); const v = f - this.cut;
    this.look(cam, V(0, 1.7, 8.6 - v * 0.02), V(0, 2.35, 0), 40, 0.012 * Math.sin(v * 0.9));
    this.mob.forEach((m, i) => { const j = Math.abs(Math.sin(v * 0.42 + i * 1.3)); m.at(m.x + 0.06 * Math.sin(v * 0.3 + i), 0.16 * j, m.z); m.do(f, cam, this, { expr: i % 3 ? "shock" : "stern", blink: 0, tilt: 7 * Math.sin(v * 0.42 + i * 1.3), arms: [arm([-68, 6], [-74 + 8 * Math.sin(v * 0.7 + i), -30]), arm([68, 6], [74 + 8 * Math.sin(v * 0.7 + i), -30])] }); });
    return { focus: 8, blur: 0 };
  }
}
/** 10: he wants it badly */
class S10 extends InHotel {
  t = shot("10"); toy = makeTower(0.74, "#d99a3a"); constructor() { super([[DEALER, 3, 0, 0]]); this.con.show(false); this.root.add(this.toy); }
  update(f: number, cam: Cam): Lens {
    const u = f - this.t.a, r = 0.07 * Math.sin(u * 0.35); this.set.open(1); this.toy.position.set(r * 0.6, 0.6, 0.34); this.toy.rotation.set(0, 0.35, -r);
    this.look(cam, V(0, 1.5, 3.0 - u * 0.014), V(0, 1.33, 0), 40); this.men[0].do(f, cam, this, { tilt: r * 57, expr: "relief", headTilt: 6 * Math.sin(u * 0.35), arms: [arm([-66, 40], [-24, 46], true), arm([66, 40], [24, 56], true)] });
    return { focus: 2.9, blur: 13 };
  }
}
/** 11: his wife has a question */
class S11 extends Shot {
  t = shot("11"); set = new Bedroom(); he = new Who(this, DEALER_NIGHT, 3, -0.56, 0.5, -0.72); she = new Who(this, WIFE, 9, 0.56, 0.5, -0.72);
  constructor() { super("mine", V(0.7, 0.45, 0.6), V(0, 1, 0), 10, false); tone([1.12, 0.98, 0.95], [0.3, 0.34, 0.58], [0.02, 0.03, 0.08]); this.root.add(this.set.root); this.he.c.visible = this.she.c.visible = false; }
  update(f: number, cam: Cam): Lens {
    const u = f - this.t.a, A = cue("10:asks"), Q = cue("10:hotel"), N = cue("10:nervous"), k = sm(f, A, Q + 10), n = f > Q + 6;
    this.look(cam, V(0.05, 1.75, mixN(6.0, 4.75, k) - u * 0.003), V(0.05, mixN(1.5, 1.3, k), -0.8), 40);
    this.she.do(f, cam, this, { mode: "sit", facing: f > A - 8 ? -1 : 0, look: f > A - 8 ? -1 : 0, expr: n ? "stern" : talk(f, A + 6, Q + 8, "shock", "stern"), headTilt: f > A ? -5 : 0, arms: [arm([-56, 40], [-40, f > A && !n ? 24 + 8 * Math.sin(u * 0.3) : 62], true), arm([56, 40], [34, 62], true)] });
    this.he.do(f, cam, this, { mode: "sit", facing: n && f < N ? 1 : 0, look: n ? (f > N ? -1 : 1) : 0, expr: n ? "nervous" : "neutral", blink: 0, tilt: n ? 0.8 * Math.sin(u * 1.9) : 0, arms: [arm([-54, 36], [-20, n ? 14 : 58], true), arm([54, 36], [20, n ? 14 : 58], true)] });
    return { focus: 6, blur: 3 };
  }
}
/** the office, shared by 12, 13, 16 and the end of 18 */
abstract class InOffice extends Shot {
  set = new Office(); deal = new Who(this, DEALER, 3, -0.62, 0, -0.5, 1, "#4a3a34"); con = new Who(this, CONMAN, 12, 0.42, 0, -0.5, 1, "#4a3a34");
  constructor() { super("mine", V(0.75, 0.5, 0.6), V(0, 1, 0), 10, false); tone([1.3, 1.05, 0.78], [0.32, 0.32, 0.46], [0.03, 0.03, 0.06]); this.root.add(this.set.root); }
}
class S12 extends InOffice {
  t = shot("12");
  update(f: number, cam: Cam): Lens {
    const u = f - this.t.a, I = cue("11:insane"), k = sm(f, cue("11:does") - 2, I);
    this.look(cam, V(-0.05, 1.7, mixN(5.4, 4.5, k) - u * 0.004), V(-0.05, 1.45, -0.4), 40);
    this.con.do(f, cam, this, { facing: -1, look: -1, tilt: -9 * k, expr: k > 0.6 ? "smile_closed" : "smile", arms: [arm([-58, 44], [mixN(-40, -52, k), mixN(76, 40, k)], true), arm([58, 44], [44, 78])] });
    this.deal.do(f, cam, this, { facing: 1, look: 1, tilt: -4 * k + 0.7 * Math.sin(u * 1.7), expr: "nervous", arms: [arm([-58, 40], [-14, 40], true), arm([58, 40], [14, 42], true)] });
    return { focus: 4.8, blur: 8 };
  }
}
class S13 extends InOffice {
  t = shot("13"); bub = new Card(this.root, 520, 420, 0.95);
  constructor() { super(); this.bub.draw("b", (p) => { p.ell(260, 175, 235, 150, "#fffaf0", 13); p.poly([[330, 300], [395, 400], [400, 270]], "#fffaf0", 12); p.poly([[318, 296], [404, 266], [360, 220]], "#fffaf0", 0); cash(p, [255, 238], 4.6, 3, 1.5); }); }
  update(f: number, cam: Cam): Lens {
    const u = f - this.t.a, B = cue("12:bribe"), R = cue("13:relaxes"), W = cue("13:But"), k = back((f - cue("12:asks") + 2) / 8), r = sm(f, R - 8, R + 4), z = sm(f, W - 4, W + 24);
    this.look(cam, V(mixN(-0.05, -0.5, z), 1.65, mixN(4.4, 3.2, z) - u * 0.002), V(mixN(-0.05, -0.55, z), mixN(1.6, 1.38, z), -0.4), 40);
    this.con.do(f, cam, this, { facing: -1, look: -1, tilt: -4, expr: f > B ? "grin" : "smile", arms: [arm([-62, 46], [mixN(-40, -86, k), mixN(76, 42 + 2 * Math.sin(u * 0.4), k)], true), arm([58, 44], [44, 78])] });
    this.deal.do(f, cam, this, { facing: f > W ? 0 : 1, look: f > W ? 0 : 1, expr: r > 0.5 ? (f > W + 4 ? "smile" : "relief") : f > B - 2 ? "shock" : "nervous", tilt: r > 0.5 ? 3 * Math.sin((f - R) * 0.12) : 0.7 * Math.sin(u * 1.7), arms: [arm([-60, mixN(36, 48, r)], [mixN(-14, -46, r), mixN(38, 86, r)], r < 0.5), arm([60, mixN(36, 48, r)], [mixN(14, 48, r), mixN(40, 86, r)], r < 0.5)] });
    this.bub.put(0.1, 2.22, -0.3, cam, f < B - 3 ? 0 : back((f - B + 3) / 8) * (1 - sm(f, W - 8, W)), 0.03 * Math.sin(u * 0.15));
    return { focus: 4.2, blur: 9 };
  }
}
/** a drawing that peels off like a sticker from the top right corner */
const curl = (mesh: THREE.Mesh, src: Float32Array, k: number) => { const a = mesh.geometry.attributes.position as THREE.BufferAttribute, nx = -0.72, ny = -0.69, r = 0.13, start = mixN(-1.35, 1.6, k); for (let i = 0; i < a.count; i++) { const x = src[i * 3], y = src[i * 3 + 1], d = (x - 0) * nx + (y - 1) * ny, over = start - d; if (over <= 0) { a.setXYZ(i, x, y, 0); continue; } const th = Math.min(over / r, Math.PI), rest = Math.max(0, over - Math.PI * r), t = over - (r * Math.sin(th) - rest); a.setXYZ(i, x + nx * t, y + ny * t, r * (1 - Math.cos(th))); } a.needsUpdate = true; mesh.geometry.computeVertexNormals(); };
const star = (p: Pen) => p.poly([[64, 6], [76, 52], [122, 64], [76, 76], [64, 122], [52, 76], [6, 64], [52, 52]], "#fff6c8", 7);
class S14 extends Shot {
  t = shot("14"); set = new Cinema(); good = new Who(this, PERFECT, 15, 0, 1.28, -4.02, 1.72); bad = new Who(this, CROOK, 15, 0, 1.28, -4.16, 1.72); st = Array.from({ length: 5 }, () => new Card(this.root, 128, 128, 0.42)); src: Float32Array;
  constructor() {
    super("mine", V(0.2, 0.5, 0.85), V(0, 2, -2), 12, false); tone([1.25, 1.18, 1.05], [0.4, 0.36, 0.5]); this.root.add(this.set.root); this.good.c.visible = this.bad.c.visible = false;
    const m = this.good.a.mesh, g = new THREE.PlaneGeometry(600 * 0.00216, 1000 * 0.00216, 40, 64); g.translate(0, 475 * 0.00216, 0); m.geometry = g; this.src = (g.attributes.position.array as Float32Array).slice(); m.frustumCulled = false; this.st.forEach((c) => c.draw("s", star));
  }
  update(f: number, cam: Cam): Lens {
    const u = f - this.t.a, G = cue("15:guy"), P = cue("15:perfect"), F = cue("15:fake"), k = sm(f, G - 14, G + 14), q = lin(f, F - 7, F + 13);
    this.look(cam, V(0, mixN(2.5, 3.1, k), mixN(6.4, 2.6, k) - u * 0.004), V(0, mixN(2.75, 3.0, k), -4), 40);
    this.good.a.mesh.visible = q < 1; this.good.do(f, cam, this, { expr: "grin", blink: 0, tilt: 0, headTilt: 3 * Math.sin(u * 0.15), arms: [arm([-60, 42], [-42, 78], true), arm([64, 22], [46, -14], true)] }); curl(this.good.a.mesh, this.src, q);
    this.bad.a.mesh.visible = f > F - 9; this.bad.do(f, cam, this, { expr: "nervous", blink: 0, arms: [arm([-68, 20], [-74, -20]), arm([68, 20], [74, -20])] });
    this.st.forEach((c, i) => { const v = Math.sin((f - P) * 0.35 + i * 1.7); c.put([-0.85, 0.92, -0.95, 0.88, 0.62][i], [4.3, 3.7, 2.75, 2.3, 4.65][i], -3.85, cam, f > P - 16 && f < F - 5 ? Math.max(0, v) : 0, i); });
    return { focus: 7, blur: 0 };
  }
}
class S15 extends Shot {
  t = shot("15"); set = new Cinema(); good = new Who(this, PERFECT, 15, -0.84, 1.28, -4.02, 1.42); bad = new Who(this, GREEDY, 16, 0.84, 1.28, -4.02, 1.42); halo = new Card(this.root, 300, 120, 0.8); glow = new Card(this.root, 128, 128, 3.0, true, true); burst = new Card(this.root, 500, 500, 2.8);
  constructor() { super("mine", V(0.2, 0.5, 0.85), V(0, 2, -2), 12, false); tone([1.25, 1.18, 1.05], [0.4, 0.36, 0.5]); this.root.add(this.set.root); this.good.c.visible = this.bad.c.visible = false; this.halo.draw("h", (p) => { p.ell(150, 60, 125, 40, "#2d2430", 0); p.ell(150, 60, 112, 28, "#ffd94a", 0); p.g.globalCompositeOperation = "destination-out"; p.ell(150, 60, 76, 13, "#000000", 0); p.g.globalCompositeOperation = "source-over"; }); this.glow.draw("g", glowTex("rgba(255,200,60,0.55)")); }
  update(f: number, cam: Cam): Lens {
    const u = f - this.t.a, H = cue("16:honest"), O = cue("17:Only"), C = cue("17:crooked"), k = back((f - H + 8) / 9), z = sm(f, O - 6, O + 16), c = back((f - C + 6) / 9);
    this.look(cam, V(mixN(-0.08, 0.08, z), 2.9, 4.5 - u * 0.006), V(mixN(-0.08, 0.08, z), 2.95, -4), 40);
    this.good.do(f, cam, this, { expr: z > 0.6 ? "nervous" : "smile_closed", facing: z > 0.6 ? 1 : 0, look: z > 0.6 ? 1 : 0, arms: [arm([-56, 40], [-7, 30], true), arm([56, 40], [7, 30], true)] });
    this.bad.do(f, cam, this, { expr: c > 0.4 ? "laugh" : "smile", tilt: 2 * Math.sin(u * 0.2), arms: [arm([-64, 44], [-58, 32], true), arm([64, 44], [58, 32], true)], front: c > 0.2 ? (p, m) => { for (const i of [0, 1]) { cash(p, m.hands[i], m.u, 1 + Math.round(3 * Math.min(1, c)), 0.95); p.dot(m.hands[i][0], m.hands[i][1], 5.5 * m.u); } } : undefined });
    this.halo.put(-0.84, 4.05 + 0.04 * Math.sin(u * 0.2), -3.9, cam, f < H - 8 ? 0 : k * (1 - z)); this.glow.put(0.84, 2.7, -4.12, cam, z); if (f >= C - 3 && f < C + 11) this.burst.draw(`${f}`, (p) => pop(p, (f - C + 3) / 14, "#ffd94a")).put(0.84, 2.6, -4.1, cam); else this.burst.hide();
    return { focus: 7.6, blur: 0 };
  }
}
/** 16: he pays twice */
class S16 extends InOffice {
  t = shot("16"); pile = new Card(this.root, 420, 420, 0.62); env = new Card(this.root, 300, 300, 0.4);
  constructor() { super(); this.pile.draw("c", (p) => { cash(p, [130, 400], 4, 5); cash(p, [290, 400], 4, 4); cash(p, [210, 250], 4, 4); }); this.env.draw("e", (p) => envelope(p, [150, 190], 5.6)); }
  update(f: number, cam: Cam): Lens {
    const u = f - this.t.a, T = cue("18:tower"), B = cue("18:bribe"), k = lin(f, T - 9, T), e = lin(f, B - 8, B), drop = (q: number) => 0.55 * (1 - q * q);
    this.look(cam, V(0, 1.75, 4.5 - u * 0.007), V(-0.02, 1.38, -0.2), 40, kick(f, T, 0.006) + kick(f, B, 0.004));
    this.pile.put(-0.18, 1.21 + drop(k), 0.42, cam, f < T - 9 ? 0 : 1); this.env.put(0.3, 1.03 + drop(e), 0.6, cam, f < B - 8 ? 0 : 1, -0.1);
    this.deal.do(f, cam, this, { facing: 1, look: 1, expr: f > T ? "laugh" : "smile", arms: [arm([-60, 46], [-46, 82]), arm([68, 40], [f < B ? 62 : 78, f < T - 9 ? 30 : 46], true)] });
    this.con.do(f, cam, this, { facing: f > B ? 0 : -1, look: f > B ? 0 : -1, expr: f > T ? "grin" : "smile", tilt: f > B ? 2 * Math.sin(u * 0.4) : 0, arms: [arm([-58, 40], [-12 + 3 * Math.sin(u * 0.8), 40], true), arm([58, 40], [12 - 3 * Math.sin(u * 0.8), 40], true)] });
    return { focus: 4.4, blur: 8 };
  }
}
/** 17: he works it out too late; the con man reads abroad; 18: no story, and the hiding dealer */
class S17 extends Shot {
  t = shot("17"); cut = cue("19:the#2"); par = new Paris(44, -80); caf = new Cafe(true); deal = new Who(this, DEALER, 3, 0); con = new Who(this, CONMAN, 12, 0); old = Array.from({ length: 9 }, () => new Card(this.root, 400, 320, 0.62));
  constructor() { super("day", V(-0.5, 0.6, 0.65), V(0, 0, -15), 50); this.root.add(this.par.root, this.caf.root); this.old.forEach((c) => c.draw("n", (p) => newspaper(p, 200, 155, 3, 1, false))); }
  update(f: number, cam: Cam): Lens {
    const u = f - this.t.a, late = f >= this.cut; this.par.root.visible = !late; this.caf.root.visible = late; this.deal.show(!late); this.con.show(late);
    if (!late) { const O = cue("19:figures"), s = f > O; this.old.forEach((c) => c.hide()); this.look(cam, V(0.1, 1.2, 3.7 - u * 0.012), V(0.05, 1.5, 0), 40); const fall = Math.max(0, f - O); this.deal.do(f, cam, this, { facing: s ? 0 : 1, look: s ? 0 : 1, expr: s ? "shock" : "smile", blink: s ? 0 : blinkAt(f, 3), tilt: s ? -3 : 0, arms: [arm([-62, 44], [-48, 82]), arm([64, 46], [52, 26], true)], front: hold(1, (p, h, n) => decree(p, h, n, 6, Math.min(140, fall * fall * 0.7))) }); return { focus: 3.7, blur: 11 }; }
    const v = f - this.cut, every = 21, n = Math.floor(v / every), w = v % every, r = w < 5 ? w / 5 : 1; this.look(cam, V(0.05, 1.6, 4.9 - v * 0.006), V(0, 1.42, 0), 40);
    this.con.do(f, cam, this, { expr: "neutral", look: w % 10 < 5 ? -1 : 1, headTilt: w < 5 ? 5 : 0, ...holdPaper(mixN(0.1, 0.33, r), false, w < 5 ? -8 * (1 - r) : 0) });
    this.old.forEach((c, i) => { const g = v - (i + 1) * every; if (i >= n) return c.hide(); const q = Math.min(1, g / 13), sd = i % 2 ? 1 : -1, x1 = sd * (0.6 + 0.08 * hash(i)), y1 = 0.12 + Math.floor(i / 2) * 0.17; c.put(mixN(0, x1, q), mixN(1.5, y1, q) + 1.5 * q * (1 - q) * 2, mixN(0.35, 0.35, q), cam, 1, sd * (1 - q) * 4 + 0.1 * (hash(i, 3) - 0.5)); });
    return { focus: 4.4, blur: 11 };
  }
}
class S18 extends InOffice {
  t = shot("18"); cut = cue("20:The"); caf = new Cafe(true); day = new THREE.Group(); boss2 = new Who(this, CONMAN, 12, 0);
  constructor() { super(); this.day.add(this.caf.root); this.root.add(this.day); this.con.show(false); this.fog.near = 300; this.fog.far = 900; this.sky = new Sky("day"); this.root.add(this.sky.root); }
  update(f: number, cam: Cam): Lens {
    const u = f - this.t.a, late = f >= this.cut; this.day.visible = !late; this.set.root.visible = late; this.deal.show(late); this.boss2.show(!late);
    if (!late) { tone([1.58, 1.5, 1.33], [0.3, 0.29, 0.36], [0.05, 0.06, 0.11]); const k = 1 - sm(f, cue("20:no") - 4, cue("20:story") + 2); this.look(cam, V(0.05, 1.55, 4.2 - u * 0.01), V(0, 1.5, 0), 40); this.boss2.do(f, cam, this, { expr: "grin", headTilt: 5 * (1 - k), ...holdPaper(k, false) }); return { focus: 3.4, blur: 12 }; }
    const v = f - this.cut; this.deal.k = 0.66; this.deal.at(0, 0, 0.42); this.look(cam, V(0.15, 0.72, 3.5 - v * 0.008), V(0, 0.72, 0.4), 40);
    this.deal.do(f, cam, this, { mode: "sit", expr: v > 40 ? "nervous" : "dazed", look: Math.sin(v * 0.13) > 0 ? 1 : -1, tilt: 0.8 * Math.sin(v * 1.8), arms: [arm([-56, 34], [-26, 22], true), arm([56, 34], [26, 22], true)] });
    return { focus: 3.2, blur: 6 };
  }
}
/** 19: back to Paris with the case */
class S19 extends Shot {
  t = shot("19"); set = new Paris(44, -80); con = new Who(this, CONMAN, 12, 0);
  constructor() { super("golden", V(-0.55, 0.42, 0.72), V(0, 0, -20), 60); this.root.add(this.set.root); }
  update(f: number, cam: Cam): Lens {
    const u = f - this.t.a, z = -7 + u * 0.062; this.con.at(0.05, 0, z); this.look(cam, V(0.2, 0.9, z + 4.5), V(0.02, 1.6, z), 40);
    this.con.do(f, cam, this, { mode: "stroll", phase: (u / 22) % 1, expr: f > cue("21:Paris") ? "grin" : "whistle", arms: [arm([-62, 44], [-58, 66 + 2 * Math.sin(u * 0.57)], true), arm([64, 40], [66 + 12 * Math.sin(u * 0.285), 74])], front: hold(0, suitcase) });
    return { focus: 4.5, blur: 6 };
  }
}
/** 20: same room, new faces */
class S20 extends InHotel {
  t = shot("20"); constructor() { super([[GREEDY, 41, -1.3, 0.35], [RIVALS[3], 24, -0.72, -0.5], [RIVALS[2], 23, 0.78, -0.4], [RIVALS[1], 22, 1.3, 0.4]]); }
  update(f: number, cam: Cam): Lens {
    const u = f - this.t.a, S = cue("21:sale"), k = sm(f, cue("21:up") - 5, S), w = f >= S + 2; this.set.open(k); this.con.at(0, 0, -1.4);
    this.look(cam, V(0, 1.6, mixN(9.4, 8.5, sm(u, 6, 66))), V(0, 2.45, -1.2), 40);
    this.con.do(f, cam, this, { expr: w ? "grin" : "smile", blink: f > S + 9 && f < S + 17 ? 0.5 : 0, headTilt: w ? 5 : 0, arms: [arm([-66, mixN(44, 26, k)], [mixN(-46, -92, k), mixN(78, -4, k)]), arm([66, mixN(44, 26, k)], [mixN(46, 92, k), mixN(78, -4, k)])] });
    this.men.forEach((m, i) => { const s = m.x < 0 ? 1 : -1; m.do(f, cam, this, { facing: s as 1, look: s, expr: k > 0.7 ? "shock" : "smile", tilt: s * 4 * k + sway(f, i) }); });
    return { focus: 6.5, blur: 0 };
  }
}
export const SHOTS: Record<string, () => Shot> = { "1": () => new S1(), "2": () => new S2(), "3": () => new S3(), "4": () => new S4(), "5": () => new S5(), "6": () => new S6(), "7": () => new S7(), "8": () => new S8(), "9": () => new S9(), "10": () => new S10(), "11": () => new S11(), "12": () => new S12(), "13": () => new S13(), "14": () => new S14(), "15": () => new S15(), "16": () => new S16(), "17": () => new S17(), "18": () => new S18(), "19": () => new S19(), "20": () => new S20() };
