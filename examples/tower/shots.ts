// The Skyscraper With a Secret: 16 shots. id -> class; every time comes from the voice (cue / shot).
import * as THREE from "three";
import { BRIDGEMAN, CLERKS, COOKIE_KID, INVESTIGATOR, PERFECT, REPORTER, STUDENT, WELDER, WELDER_ON, clipboard, mug } from "./cast";
import { Lens, V, add, back, box, cyl, glow, glowTex, hash, kick, lam, lin, merge, mixN, pop, sm } from "./kit";
import type { P2, Pen } from "./look/toon";
import { Cam, hold, sway, talk } from "./people";
import { arm } from "./places";
import { ARMS, Act, City, DAY, IN, LOW, Room, Skyscraper, Table, bubble, desk, gust, redX, stormMap } from "./stages";
import { cue, shot } from "./timing";

const walk = (f: number, sp = 0.028) => (f * sp) % 1;
const miniTower = (p: Pen, x: number, y: number, s: number, done = 0) => { p.poly([[x - 60 * s, y - 60 * s], [x + 60 * s, y - 60 * s], [x + 60 * s, y - 330 * s], [x - 60 * s, y - 390 * s]], "#eef1f4", 8 * s); for (let i = 0; i < 6; i++) p.stroke([[x - 48 * s, y - (95 + i * 40) * s], [x + 48 * s, y - (95 + i * 40) * s]], 15 * s, "#5f8fb8"); p.poly([[x - 11 * s, y - 60 * s], [x + 11 * s, y - 60 * s], [x + 11 * s, y], [x - 11 * s, y]], "#ffd24a", 7 * s); for (const k of [-1, 1]) p.poly([[x + k * 60 * s, y - 60 * s], [x + k * 48 * s, y - 60 * s], [x + k * 48 * s, y], [x + k * 60 * s, y]], "#ffd24a", 7 * s); void done; };
/** a steel joint: two beams and a plate; bolts(n), weld glow, cover plate */
class Joint {
  root = new THREE.Group(); bolts: THREE.Group[] = []; seam: THREE.Mesh; plate: THREE.Mesh;
  constructor() {
    const R = this.root, s = lam({ color: "#a86a54" }), d = lam({ color: "#8a5244" }), g = lam({ color: "#c4cad2" });
    for (const y of [-1.7, 1.7]) add(R, merge([box(1.5, 3.0, 0.16, 0, y - 1.5 + (y > 0 ? 0.05 : -0.05), 0.42), box(1.5, 3.0, 0.16, 0, y - 1.5 + (y > 0 ? 0.05 : -0.05), -0.42)]), s); add(R, box(0.18, 6.4, 0.8, 0, -3.2, 0), d); add(R, box(1.16, 1.7, 0.1, 0, -0.85, 0.55), lam({ color: "#b87a62" }));
    this.seam = add(R, merge([box(1.22, 0.09, 0.08, 0, 0.84, 0.59), box(1.22, 0.09, 0.08, 0, -0.93, 0.59), box(0.09, 1.8, 0.08, -0.6, -0.9, 0.59), box(0.09, 1.8, 0.08, 0.6, -0.9, 0.59)]), glow("#ffb04a", 2.2), false);
    for (let i = 0; i < 8; i++) { const b = new THREE.Group(); add(b, new THREE.CylinderGeometry(0.15, 0.15, 0.16, 6).rotateX(Math.PI / 2), g); add(b, new THREE.CylinderGeometry(0.07, 0.07, 0.26, 12).rotateX(Math.PI / 2), g); b.position.set(i % 2 ? 0.32 : -0.32, 0.62 - 0.41 * Math.floor(i / 2), 0.68); this.bolts.push(b); R.add(b); }
    this.plate = add(R, box(1.5, 2.1, 0.12, 0, -1.05, 0.86), lam({ color: "#7f9fc4" }));
  }
  set(weld: boolean, n: number, plate = false) { this.seam.visible = weld; this.plate.visible = plate; this.bolts.forEach((b, i) => { b.scale.setScalar(Math.max(0.001, back(n - i))); }); }
}
/** 1: sparks in a dark tower */
class S1 extends Act {
  s = this.g(new Skyscraper(true)); c0 = this.g(new City(true)); w1 = this.w(WELDER, 1, "#2a3050"); w2 = this.w(WELDER, 1, "#2a3050"); g1 = [0, 1, 2].map(() => this.c(128, 128, 9, true, true));
  constructor() { super("1", "mine", V(-0.4, 0.6, 0.7), 60); this.backdrop("#26376a", 60); this.g1.forEach((c) => c.draw("g", glowTex("rgba(255,170,70,0.75)"))); }
  play(f: number, cam: Cam): Lens {
    const u = this.u(f); this.light("night"); this.v(this.s, this.c0); this.look(cam, V(1.5, 1.15, 62 - u * 0.03), V(0, 22.5, 0), 55); this.s.weld(f, 9); this.g1.forEach((c, i) => { const on = Math.floor(f / 3 + i) % 4 < 2; if (on) c.put([-2.4, 2.8, 0.4][i], [18, 27, 35][i], 7, cam, 0.8 + 0.3 * hash(f, i)); });
    [this.w1, this.w2].forEach((w, i) => { const x = mixN(-2.4 - i * 1.15, 1.7 - i * 1.15, lin(f, this.t.a - 6, this.t.b)); this.a(f, cam, w, x, 54.6, { mode: "stroll", phase: walk(u + i * 9), facing: 1, look: i ? -1 : 1, expr: "whistle", tilt: 5, headTilt: 5, arms: [arm([-50, 26], [-24, 24], true), arm([54, 26], [38, 22], true)] }, 0.02 + 0.05 * Math.abs(Math.sin(u * 0.17))); }); return { focus: 40, blur: 0 };
  }
}
/** 2: the tower comes down on stilts over the church */
class S2 extends Act {
  s = this.g(new Skyscraper()); c0 = this.g(new City(false)); dust = [0, 1, 2, 3].map(() => this.c(400, 240, 6));
  constructor() { super("2", "day", DAY, 60); this.dust.forEach((c) => c.draw("d", (p) => { for (const [x, y, r] of [[100, 150, 70], [200, 120, 90], [300, 150, 70]]) p.ell(x, y, r, r * 0.8, "#e8e0d0", 10); for (const [x, y, r] of [[100, 150, 66], [200, 120, 86], [300, 150, 66]]) p.ell(x, y, r, r * 0.8, "#e8e0d0", 0); })); }
  play(f: number, cam: Cam): Lens {
    const u = this.u(f), L = cue("2:stilts"), k = sm(f, this.t.a + 14, L), q = (f - L) / 16; this.light("day"); this.v(this.s, this.c0); this.s.tower.position.y = 34 * (1 - k); const h = 1 - k; this.s.church.scale.y = 1 + (h > 0.1 ? 0.03 * Math.sin(f * 0.5) : 0);
    this.look(cam, V(-9 + u * 0.03, 8, 40), V(-1, 11.5, 0), 48, kick(f, L, 0.012)); if (q > 0 && q < 1) this.dust.forEach((c, i) => c.put([-8, 8, -2, 4][i] * (1 + 0.3 * q), 1.9 + q, 7, cam, 0.4 + 0.8 * Math.sin(q * 3.1))); return { focus: 40, blur: 0 };
  }
}
/** 3: not at the corners: in the middle */
class S3 extends Act {
  s = this.g(new Skyscraper()); c0 = this.g(new City(false)); x = [0, 1, 2].map(() => this.c(500, 500, 4.2));
  constructor() { super("3", "day", DAY, 40); this.x.forEach((c) => c.draw("x", redX)); }
  play(f: number, cam: Cam): Lens {
    const u = this.u(f), C = cue("3:corners"), M = cue("3:middle"), a = 0.62 - u * 0.0035; this.light("day"); this.v(this.s, this.c0); this.s.tower.position.y = 0; this.s.hot(f >= M - 2 && (f > M + 14 || Math.floor((f - M) / 4) % 2 === 0));
    this.look(cam, V(Math.sin(a) * 25, 3.6, Math.cos(a) * 25), V(0, 6.6, 0), 48); if (f >= C - 8 && f < M - 3) this.x.forEach((c, i) => c.put([5.6, -5.6, 5.6][i], [6.2, 8.0, 6.2][i] - 1.5, [5.8, 5.8, -5.8][i], cam, Math.max(0.01, back((f - C + 8 - i * 3) / 8)))); return { focus: 24, blur: 0 };
  }
}
/** 4: a question; then the maths */
class S4 extends Act {
  cut = cue("4:so"); r1 = this.g(new Room({ wall: "#e0b87a", win: [-1.5, 1.5], pane: "#a8d8ea" })); r2 = this.g(new Room({ wall: "#4a7a8a", win: [1.1], pane: "#33508c" })); d = this.g(desk()); st = this.w(STUDENT, 1, "#8a5a3a"); e = this.w(BRIDGEMAN, 1.05); b = this.c(700, 560, 1.7); pap = this.c(600, 420, 1.0);
  constructor() { super("4", "mine", IN, 9, false); this.b.draw("b", (p) => bubble(p, -1, (q) => { miniTower(q, 350, 372, 0.72); })); this.pap.draw("p", (p) => { p.poly([[14, 14], [586, 14], [586, 406], [14, 406]], "#fbf6e6", 12); miniTower(p, 160, 370, 0.8); for (let i = 0; i < 6; i++) p.stroke([[290, 80 + i * 52], [i % 3 === 2 ? 420 : 540, 80 + i * 52]], 9, "#8a8496"); }); }
  play(f: number, cam: Cam): Lens {
    const u = this.u(f), Q = cue("4:asking"); this.light("warm");
    if (f < this.cut) { this.v(this.r1); this.look(cam, V(0, 1.75, 5.2 - u * 0.008), V(0, 1.7, 0), 40); const k = back((f - Q + 10) / 9); this.a(f, cam, this.st, -0.35, 0, { facing: 1, look: 1, expr: talk(f, Q - 8, this.cut - 4, "whistle", "neutral"), arms: [arm([-60, 40], [-44, 76]), arm([62, mixN(40, 4, k)], [mixN(56, 58, k), mixN(78, -48, k)], true)] }); this.b.put(0.12, 2.78, -0.3, cam, 0.88 * Math.max(0.01, k), 0.03 * Math.sin(f * 0.15)); return { focus: 5, blur: 7 }; }
    const n = f - this.cut, S = cue("4:stomach"), D = cue("4:drops"), j = f >= D - 2; this.v(this.r2, this.d); this.look(cam, V(0, 1.75, 4.9 - n * 0.009), V(0, 1.42, 0), 40, kick(f, D, 0.012)); const w = 6 * Math.sin(f * 0.9);
    this.a(f, cam, this.e, 0, -0.5, { facing: 0, look: 0, expr: j ? "shock" : f > S - 6 ? "nervous" : "stern", blink: j ? 0 : undefined, headTilt: j ? 0 : 9, arms: j ? [arm([-54, 28], [-20, 62], true), arm([54, 28], [20, 62], true)] : [arm([-56, 34], [-26, 58], true), arm([56, 30], [22 + w, 54], true)], front: j ? undefined : (p, m) => { const [x, y] = m.hands[1]; p.band([[x - 10 * m.u, y + 16 * m.u], [x + 12 * m.u, y - 22 * m.u]], "#f0c243", 5 * m.u, 1.5 * m.u); for (const h of m.hands) p.dot(h[0], h[1], 5.5 * m.u); } }, 0.12); this.pap.put(-0.05, 1.05, 0.68, cam, 0.85, 0.04); return { focus: 4.6, blur: 8 };
  }
}
/** 5: welded in the plan, bolted in the building */
class S5 extends Act {
  j = this.g(new Joint()); r = this.g(new Room({ wall: "#3f5a7a", floor: "#6a6a80", h: 12 })); cash = [0, 1, 2, 3, 4].map(() => this.c(300, 170, 0.75)); g1 = this.c(128, 128, 5, true, true);
  constructor() { super("5", "mine", V(-0.5, 0.6, 0.8), 9, false); this.j.root.position.set(0, 1.9, 0); this.r.root.position.z = -2; this.g1.draw("g", glowTex("rgba(255,160,60,0.6)")); this.cash.forEach((c) => c.draw("c", (p) => { p.poly([[12, 12], [288, 12], [288, 158], [12, 158]], "#8fc48a", 11); p.ell(150, 85, 42, 42, "#dff0d0", 7); p.stroke([[40, 40], [70, 40]], 7, "#5a8a5a"); p.stroke([[230, 130], [260, 130]], 7, "#5a8a5a"); })); }
  play(f: number, cam: Cam): Lens {
    const u = this.u(f), W = cue("5:welded"), B = cue("5:But"), M = cue("5:money"), N = cue("5:bolts"), weld = f >= W - 14 && f < B; this.light("cool"); this.v(this.j, this.r); this.j.set(weld, f >= N - 10 ? (f - N + 10) / 3 : 0); if (weld) this.g1.put(0, 1.9, 1, cam, 0.9 + 0.25 * hash(f)); this.look(cam, V(0.9 - u * 0.004, 2.1, 6.1 - u * 0.009), V(0, 1.95, 0), 40, kick(f, N, 0.01));
    this.cash.forEach((c, i) => { const q = (f - M + 10 - i * 4) / 26; if (q > 0 && q < 1) c.put(mixN(-0.6 + i * 0.3, -1.3 + i * 0.66, q), 1.0 + 2.6 * q, 1.4, cam, Math.min(1, 3 * (1 - q)), 0.4 * Math.sin(f * 0.2 + i)); }); return { focus: 5.6, blur: 3 };
  }
}
/** table demo, used by 6 and 7 */
abstract class InDemo extends Act {
  r = this.g(new Room({ wall: "#e8b060", win: [-1.6], pane: "#a8d8ea", trim: "#8fb89a" })); tb = this.g(new Table()); k = this.w(COOKIE_KID, 1, "#8a5a3a"); cups = ["#d5493c", "#4fa3c9", "#fbf6ea"].map((c) => { const g = new THREE.Group(); add(g, cyl(0.1, 0.13, 0.22, 0, 0, 0, 20), lam({ color: c })); add(g, new THREE.TorusGeometry(0.07, 0.022, 8, 18).translate(0.15, 0.11, 0), lam({ color: c })); return this.g(g); }); hot = glow("#ffd24a", 1.5); wood = lam({ color: "#9a5a34" });
  constructor(id: string) { super(id, "mine", IN, 8, false); }
}
class S6 extends InDemo {
  play(f: number, cam: Cam): Lens { const u = this.u(f), M = cue("6:middle"), h = f >= M - 3 && Math.floor((f - M) / 5) % 2 === 0; this.light("warm"); this.v(this.r, this.tb, ...this.cups); this.tb.root.rotation.y = -0.35 + u * 0.004; this.tb.legs.forEach((l) => { l.material = h ? this.hot : this.wood; }); this.look(cam, V(0.1, 2.0, 5.9 - u * 0.009), V(0.1, 1.05, 0), 40); this.cups.forEach((c, i) => c.position.set([-0.35, 0.1, 0.4][i], 0.96, [0.1, 0.4, -0.15][i])); this.a(f, cam, this.k, -0.72, -1.35, { facing: 1, look: 1, expr: talk(f, cue("6:think"), M, "relief_open", "smile"), arms: [arm([-60, 40], [-44, 72]), arm([62, 26], [80, 22 + 5 * Math.sin(f * 0.2)])] }); return { focus: 5.6, blur: 4 }; }
}
class S7 extends InDemo {
  cut = cue("7:But"); star = this.c(500, 500, 0.9);
  play(f: number, cam: Cam): Lens {
    const u = this.u(f), P = cue("7:straight"), T = cue("7:tip"), C = cue("7:corner"); this.light("warm"); this.v(this.r, this.tb, ...this.cups); this.tb.legs.forEach((l) => { l.material = this.wood; });
    if (f < this.cut) { const s = 0.1 * sm(f, P - 12, P) * (1 - 0.0 * u); this.tb.tip(0); this.tb.root.position.set(0.35 + s, 0, 0); this.tb.root.rotation.y = 0; this.cups.forEach((c, i) => { c.rotation.set(0, 0, 0); c.position.set(0.35 + s + [-0.35, 0.1, 0.4][i], 0.96, [0.1, 0.4, -0.15][i]); }); this.look(cam, V(0, 1.75, 5.9 - u * 0.01), V(0, 1.0, 0), 40); this.a(f, cam, this.k, -0.98 + s, 0.35, { facing: 1, look: 1, expr: f > P + 8 ? "smile" : "pained", tilt: 9, arms: [arm([-10, 40], [54, 40], true), arm([58, 34], [82, 38], true)] }); return { focus: 5.6, blur: 4 }; }
    const k = sm(f, C - 6, T + 4), a = 0.36 * k + 0.02 * Math.sin(f * 0.8) * k; this.tb.root.position.set(-0.25, 0.0, 0); this.tb.root.rotation.y = 0; this.tb.tip(a); this.tb.in.position.set(0.0, 0.17 * k, 0); this.look(cam, V(0, 2.0, 5.7 - (f - this.cut) * 0.01), V(0, 0.95, 0), 40, kick(f, T + 6, 0.01));
    this.cups.forEach((c, i) => { const s = sm(f, C + i * 3, T + 6 + i * 3), x0 = -0.25 + [-0.45, 0.0, 0.3][i], z0 = [0.05, 0.35, -0.25][i], fall = Math.max(0, f - T - 6 - i * 3); const x = x0 + 0.45 * s + 0.012 * fall, z = z0 + 0.45 * s + 0.012 * fall, y = 0.96 + 0.17 * k - Math.tan(a) * ((x + 0.25) + z) * 0.7; c.position.set(x, Math.max(0.05, y - 0.006 * fall * fall), z); c.rotation.set(0.3 * s + 0.12 * fall, 0, -0.3 * s - 0.1 * fall); });
    this.a(f, cam, this.k, 0.62, 1.0, { facing: -1, look: -1, expr: k > 0.5 ? "shock" : "grin", tilt: -9 * k, arms: [arm([-58, 30], [-72, mixN(24, 48, k)], true), arm([58, 30], [70, -10 * k])] }); return { focus: 5.2, blur: 4 };
  }
}
/** 8: wind on the corner */
class S8 extends Act {
  s = this.g(new Skyscraper()); c0 = this.g(new City(false)); w0 = [0, 1, 2, 3, 4].map(() => this.c(400, 400, 9)); star = this.c(500, 500, 9);
  constructor() { super("8", "mine", V(-0.3, 0.7, 0.6), 60); this.backdrop("#8a97ab"); this.w0.forEach((c) => c.draw("g", gust)); }
  play(f: number, cam: Cam): Lens { const u = this.u(f), H = cue("8:hit"); this.light("storm"); this.v(this.s, this.c0); this.s.root.rotation.y = -Math.PI / 4; this.s.hot(false); const lean = 0.035 * sm(f, H, H + 6) + 0.006 * Math.sin(f * 0.7); this.s.tower.rotation.z = lean * 0.7; this.s.tower.rotation.x = 0; this.look(cam, V(3, 7, 62 - u * 0.05), V(2, 25, 0), 50, kick(f, H, 0.01)); this.w0.forEach((c, i) => { const q = (u * 0.03 + i / 5) % 1; c.put(mixN(22, 11.5, q), 16 + i * 7.5, 9, cam, 0.35 + 0.6 * Math.sin(q * 3.1)); }); if (f > H && f < H + 12) this.star.draw(`${f}`, (p) => pop(p, (f - H) / 12, "#ffd97a")).put(9, 34, 10, cam); return { focus: 60, blur: 0 }; }
}
/** 9: once every sixteen years */
class S9 extends Act {
  r = this.g(new Room({ wall: "#4a7a8a" })); e = this.w(BRIDGEMAN); cal = this.c(900, 900, 2.0);
  constructor() { super("9", "mine", IN, 9, false); }
  play(f: number, cam: Cam): Lens {
    const u = this.u(f), O = cue("9:once"), S = cue("9:sixteen"), n = Math.floor(16 * lin(f, this.t.a + 8, S)), st = f >= S - 1; this.light("cool"); this.v(this.r); this.look(cam, V(0, 1.85, 6.2 - u * 0.011), V(0, 1.75, 0), 40, kick(f, S, 0.012)); void O;
    this.cal.draw(`${n}|${st ? f : 0}`, (p) => { for (let i = 0; i < 16; i++) { const x = 24 + (i % 4) * 216, y = 24 + Math.floor(i / 4) * 216, last = i === 15; p.poly([[x, y], [x + 200, y], [x + 200, y + 200], [x, y + 200]], last && st ? "#d5493c" : "#fbf6e6", 10); p.poly([[x, y], [x + 200, y], [x + 200, y + 42], [x, y + 42]], "#4f7fa6", 9); if (i < Math.min(n, 15)) { p.ell(x + 100, y + 122, 34, 34, "#f0c243", 7); for (let k = 0; k < 8; k++) { const a = k * 0.785; p.stroke([[x + 100 + 46 * Math.cos(a), y + 122 + 46 * Math.sin(a)], [x + 100 + 62 * Math.cos(a), y + 122 + 62 * Math.sin(a)]], 9, "#f0a83a"); } } if (last && st) { const q: P2[] = []; for (const s of [0, Math.PI]) { q.length = 0; for (let k = 0; k < 20; k++) { const a = s - f * 0.25 + k * 0.2, r = 8 + k * 3; q.push([x + 100 + r * Math.cos(a), y + 122 + r * Math.sin(a)]); } p.stroke(q, 20, "#fbf6ea"); } } } }).put(0, 2.35, -0.4, cam, st ? 1 + 0.03 * Math.sin(f * 0.6) : 1);
    this.a(f, cam, this.e, 0, 1.2, { facing: 0, look: 0, expr: st ? "shock" : "nervous", arms: st ? [arm([-58, 16], [-46, -14], true), arm([58, 16], [46, -14], true)] : ARMS.beg }, -0.95); return { focus: 5.4, blur: 3 };
  }
}
/** 10: suits out, masks in */
class S10 extends Act {
  cut = cue("10:cover"); r = this.g(new Room({ wall: "#c9b49a", tile: true, floor: "#d8d4cc", win: [-1.7, 0, 1.7], pane: "#33508c", h: 9 })); c1 = this.w(CLERKS[0], 1, "#6a6070"); c2 = this.w(CLERKS[1], 1, "#6a6070"); w1 = this.w(WELDER, 1, "#6a6070"); w2 = this.w(WELDER, 1, "#6a6070"); on = this.w(WELDER_ON, 1.1); j = this.g(new Joint()); r2 = this.g(new Room({ wall: "#33405f", floor: "#6a6a80", h: 12 })); g1 = this.c(128, 128, 3.4, true, true); sp = Array.from({ length: 14 }, () => this.c(64, 64, 0.13));
  constructor() { super("10", "mine", IN, 9, false); this.g1.draw("g", glowTex("rgba(255,170,70,0.8)")); this.sp.forEach((c, i) => c.draw("s", (p) => p.ell(32, 32, 22, 22, i % 2 ? "#ffd24a" : "#ff8a3a", 0))); this.r2.root.position.z = -2; }
  play(f: number, cam: Cam): Lens {
    const u = this.u(f);
    if (f < this.cut) { const k = lin(f, this.t.a - 14, this.cut + 10), W = cue("10:welders"); this.light(f < W - 14 ? "warm" : "night"); this.v(this.r); this.look(cam, V(0, 1.6, 6.6 - u * 0.006), V(0, 1.45, 0), 40); [this.c1, this.c2].forEach((p, i) => this.a(f, cam, p, mixN(1.0 + i * 1.0, -3.4 + i * 1.0, k), -0.5 - i * 0.5, { mode: "stroll", phase: walk(u + i * 11), facing: -1, look: -1, expr: "smile", arms: [arm([-60, 42], [-58, 80]), arm([60, 42], [56, 80])], front: i ? undefined : (p2, m) => { const [x, y] = m.hands[0]; p2.poly([[x - 26 * m.u, y + 4 * m.u], [x + 22 * m.u, y + 4 * m.u], [x + 22 * m.u, y + 36 * m.u], [x - 26 * m.u, y + 36 * m.u]], "#7d4a2a", 2.6 * m.u); } })); [this.w1, this.w2].forEach((p, i) => { const x = mixN(5.2, 0.1, sm(f, this.t.a + 4, this.cut + 2)) + i * 1.05; this.a(f, cam, p, x, 0.7 - i * 0.6, { mode: "stroll", phase: walk(u + i * 9, 0.034), facing: -1, look: -1, expr: "whistle", tilt: -4, arms: ARMS.hip }); }); return { focus: 6, blur: 5 }; }
    const n = f - this.cut, S = cue("10:steel"), pl = f > S - 14; this.light("night"); this.v(this.r2, this.j); this.j.root.position.set(-0.5, 1.75, -0.2); this.j.set(false, 9, pl); this.j.plate.position.x = mixN(1.6, 0, sm(f, S - 14, S - 2)); this.look(cam, V(0.2, 1.7, 5.3 - n * 0.01), V(0, 1.6, 0), 40); const gx = -0.3, gy = 1.45; this.g1.put(gx, gy, 0.85, cam, 0.7 + 0.5 * hash(f)); this.sp.forEach((c, i) => { const q = (f * 0.07 + hash(i)) % 1, a = -0.4 + 3.9 * hash(i, 3); c.put(gx + Math.cos(a) * 0.9 * q, gy + Math.sin(a) * 0.8 * q - 1.0 * q * q, 1.4, cam, 1.2 - q); });
    this.a(f, cam, this.on, 0.42, 1.2, { facing: -1, look: -1, tilt: -5 + sway(f, 2, 1), arms: [arm([-58, 22], [-72, 6], true), arm([50, 34], [-20, 32], true)], front: (p, m) => { const [x, y] = m.hands[0]; p.band([[x + 6 * m.u, y + 4 * m.u], [x - 26 * m.u, y - 8 * m.u]], "#c4cad2", 6 * m.u, 1.6 * m.u); p.dot(x, y, 5.5 * m.u); } }); return { focus: 4.6, blur: 4 };
  }
}
/** 11: half done; and here comes the storm */
class S11 extends Act {
  cut = cue("11:hurricane"); r = this.g(new Room({ wall: "#4a7a8a" })); plan = this.c(700, 900, 2.0); map = this.c(900, 900, 1.9); e = this.w(BRIDGEMAN); tv = this.g((() => { const g = new THREE.Group(); add(g, box(2.3, 2.2, 0.5, 0, 1.35, -1.2), lam({ color: "#8a5638" })); add(g, box(2.6, 0.9, 0.9, 0, 0.45, -1.2), lam({ color: "#6e3f24" })); return g; })());
  constructor() { super("11", "mine", IN, 9, false); }
  play(f: number, cam: Cam): Lens {
    const u = this.u(f), H = cue("11:half"); this.light("night"); this.v(this.r);
    if (f < this.cut) { const n = 8 * lin(f, this.t.a, H); this.plan.draw(`${n.toFixed(1)}`, (p) => { p.poly([[14, 14], [686, 14], [686, 886], [14, 886]], "#2f5f94", 14); p.poly([[190, 780], [510, 780], [510, 150], [190, 70]], "#4a7fb4", 9); for (let i = 0; i < 4; i++) { const y = 300 + i * 150; p.stroke([[190, y - 140], [350, y], [510, y - 140]], 13, "#fbf6ea"); } p.stroke([[350, 780], [350, 850]], 34, "#fbf6ea"); for (let i = 0; i < 16; i++) { const y = 740 - Math.floor(i / 2) * 75, x = i % 2 ? 440 : 260, ok = i < n; p.ell(x, y, 27, 27, ok ? "#6fd07a" : "#d5493c", 7); if (ok) p.stroke([[x - 12, y], [x - 3, y + 10], [x + 13, y - 11]], 7, "#fbf6ea"); } }).put(0, 1.95, -0.6, cam); this.look(cam, V(0, 1.85, 5.9 - u * 0.012), V(0, 1.8, 0), 40); this.a(f, cam, this.e, 0.95, 0.4, { facing: -1, look: -1, expr: "nervous", arms: [arm([-58, 26], [-76, 6]), arm([60, 40], [44, 76])] }); return { focus: 5.8, blur: 3 }; }
    const n = f - this.cut, k = lin(f, this.cut - 4, this.t.b); this.v(this.tv); this.map.draw(`${f}`, (p) => stormMap(p, mixN(0.6, 0.62, k), mixN(0.86, 0.42, k), f * 0.22)).put(0, 2.45, -0.9, cam); this.look(cam, V(0, 1.9, 5.6 - n * 0.014), V(0, 1.95, 0), 40); this.a(f, cam, this.e, 0, 1.2, { facing: 0, look: 0, expr: "shock", blink: 0, arms: [arm([-58, 16], [-44, -12], true), arm([58, 16], [44, -12], true)] }, -0.75); return { focus: 5, blur: 3 };
  }
}
/** 12: a very quiet plan */
class S12 extends Act {
  r = this.g(new Room({ wall: "#6a4a58", trim: "#4a3038" })); tb = this.g(new Table(false, 1.9, "#8a5638")); m = this.g((() => { const g = new THREE.Group(), c = ["#e8cf9a", "#d9a48a", "#a9c0d0"]; for (let i = 0; i < 14; i++) add(g, box(0.2, 0.16 + 0.24 * hash(i), 0.2, -0.72 + (i % 5) * 0.36, 0.96, -0.5 + Math.floor(i / 5) * 0.46), lam({ color: c[i % 3] })); add(g, box(0.2, 0.62, 0.2, 0.46, 0.96, 0.18), lam({ color: "#eef1f4" })); return g; })()); a1 = this.w(INVESTIGATOR); a2 = this.w(PERFECT); a3 = this.w(BRIDGEMAN); lamp = this.g((() => { const g = new THREE.Group(); add(g, cyl(0.02, 0.02, 3, 0, 3.2, 0), lam({ color: "#3a3038" }), false); add(g, cyl(0.5, 0.14, 0.32, 0, 2.95, 0, 28), lam({ color: "#d5392c" }), false); add(g, new THREE.SphereGeometry(0.15, 16, 12).translate(0, 2.95, 0), glow("#ff9a6a", 2), false); return g; })());
  constructor() { super("12", "mine", V(0.1, 0.95, 0.45), 8, false); }
  play(f: number, cam: Cam): Lens { const u = this.u(f), E = cue("12:empty"), S = cue("12:secret"), k = sm(f, E - 8, E + 6); this.light("red"); this.v(this.r, this.tb, this.m, this.lamp); this.look(cam, V(0, 2.25, 6.5 - u * 0.012), V(0, 1.5, 0), 40); this.a(f, cam, this.a1, -0.95, -0.55, { facing: 1, look: 1, expr: talk(f, this.t.a, S + 20, "whistle", "stern"), arms: [arm([-60, 40], [-44, 76]), arm([54, 24], [mixN(18, 74, k), mixN(-2, 22, k)], true)] }); this.a(f, cam, this.a2, 0.98, -0.55, { facing: -1, look: -1, expr: "nervous", headTilt: 5 * Math.sin(u * 0.2), arms: ARMS.beg }); this.a(f, cam, this.a3, 0.0, -1.25, { facing: 0, look: f > S ? -1 : 1, expr: "nervous", arms: ARMS.cross }); return { focus: 6.6, blur: 4 }; }
}
/** 13: it turns around */
class S13 extends Act {
  r = this.g(new Room({ wall: "#6a4a58", trim: "#4a3038" })); map = this.c(900, 900, 2.35); a1 = this.w(INVESTIGATOR); a2 = this.w(PERFECT);
  constructor() { super("13", "mine", IN, 9, false); }
  play(f: number, cam: Cam): Lens { const u = this.u(f), T = cue("13:turns"), G = cue("13:goes"), S = cue("13:sea"), k = lin(f, T, S + 6), x = mixN(0.6, 0.86, k * k), y = 0.42 - 0.1 * Math.sin(k * 3.1) + 0.1 * k, tr: P2[] = []; for (let i = 0; i < 6; i++) tr.push([0.6, 0.86 - i * 0.075]); const ok = f > G + 4; this.light(ok ? "warm" : "red"); this.v(this.r); this.look(cam, V(0, 1.95, 5.8 - u * 0.01), V(0, 1.95, 0), 40); this.map.draw(`${f}`, (p) => stormMap(p, x, y, f * 0.22 * (1 - 0.4 * k), tr, ok ? "#8a97ab" : "#d5392c")).put(0, 2.4, -0.6, cam); [this.a1, this.a2].forEach((p, i) => this.a(f, cam, p, i ? 0.62 : -0.62, 1.1, { facing: i ? -1 : 1, look: ok ? 0 : i ? -1 : 1, expr: ok ? (i ? "relief_open" : "relief") : "nervous", tilt: ok ? (i ? 5 : -5) : 0, arms: ok ? (i ? ARMS.up : [arm([-56, 24], [-10, -18], true), arm([60, 40], [58, 78])]) : ARMS.beg }, -0.85)); return { focus: 5.2, blur: 3 }; }
}
/** 14: the one night nobody reports anything */
class S14 extends Act {
  s = this.g(new Skyscraper(true)); c0 = this.g(new City(true)); p = this.w(REPORTER, 1, "#2a3050"); sg = this.c(500, 760, 1.15); g1 = [0, 1].map(() => this.c(128, 128, 7, true, true));
  constructor() { super("14", "mine", V(-0.4, 0.6, 0.7), 40); this.backdrop("#26376a", 60); this.g1.forEach((c) => c.draw("g", glowTex("rgba(255,170,70,0.8)"))); this.sg.draw("s", (p) => { p.band([[250, 380], [250, 745]], "#c79a5c", 24, 8); p.poly([[20, 20], [480, 20], [480, 400], [20, 400]], "#fbf6e6", 14); p.poly([[130, 80], [370, 80], [370, 340], [130, 340]], "#e4ddc8", 9); p.poly([[155, 105], [345, 105], [345, 150], [155, 150]], "#5a5462", 0); for (let i = 0; i < 4; i++) p.stroke([[160, 190 + i * 38], [340, 190 + i * 38]], 9, "#a8a090"); p.stroke([[80, 60], [420, 360]], 44, "#d5392c"); p.stroke([[420, 60], [80, 360]], 44, "#d5392c"); }); }
  play(f: number, cam: Cam): Lens { const u = this.u(f); this.light("night"); this.v(this.s, this.c0); this.s.church.visible = false; this.s.weld(f, 9); this.look(cam, V(0, 1.4, 36 - u * 0.012), V(0, 4.0, 20), 50); this.g1.forEach((c, i) => { if (Math.floor(f / 3 + i) % 4 < 2) c.put([-3, 2.6][i], [15.5, 19][i], 7, cam, 0.8 + 0.4 * hash(f, i)); }); this.a(f, cam, this.p, -0.42, 31.4, { facing: 0, look: 0, expr: Math.floor(u / 24) % 2 ? "neutral" : "whistle", tilt: 2 * Math.sin(u * 0.12), arms: [arm([-62, 40], [-44, 76]), arm([60, 30], [66, 10], true)] }); this.sg.put(0.36, 2.02, 31.35, cam, 1, 0.05 * Math.sin(u * 0.12)); return { focus: 5, blur: 2 }; }
}
/** 15: seventeen years of silence */
class S15 extends Act {
  r = this.g(new Room({ wall: "#4a7a8a", win: [1.2], pane: "#e8b88a" })); d = this.g(desk()); e = this.w(BRIDGEMAN, 1.05); pg = Array.from({ length: 17 }, () => this.c(200, 220, 0.42));
  constructor() { super("15", "mine", IN, 9, false); this.pg.forEach((c, i) => c.draw("p", (p) => { p.poly([[10, 10], [190, 10], [190, 210], [10, 210]], "#fbf6e6", 10); p.poly([[10, 10], [190, 10], [190, 56], [10, 56]], ["#d5493c", "#4f7fa6", "#6fae4a", "#e8a03a"][i % 4], 9); for (let k = 0; k < 6; k++) p.ell(50 + (k % 3) * 50, 100 + Math.floor(k / 3) * 56, 11, 11, "#b8b0a0", 0); })); }
  play(f: number, cam: Cam): Lens { const u = this.u(f); this.light("warm"); this.v(this.r, this.d); this.look(cam, V(0, 1.8, 5.2 - u * 0.012), V(0, 1.6, 0), 40); this.a(f, cam, this.e, 0, -0.5, { facing: 0, look: [0, -1, 0, 1][Math.floor(u / 12) % 4], expr: "whistle", arms: [arm([-56, 34], [-20, 60], true), arm([56, 26], [12, 6], true)] }, 0.12); this.pg.forEach((c, i) => { const q = (u - i * 2.5 + 16) / 44; if (q > 0 && q < 1) c.put((hash(i) - 0.5) * 2.3 + 0.3 * Math.sin(q * 8 + i), 3.7 - 3.3 * q, 0.7 + 0.5 * hash(i, 2), cam, 1, Math.sin(q * 7 + i) * 0.6); }); return { focus: 5, blur: 4 }; }
}
/** 16: the wind was never that bad */
class S16 extends Act {
  cut = cue("16:they"); c2 = cue("16:dangerous"); r = this.g(new Room({ wall: "#7fb0c0", floor: "#c4cad2", tile: true, trim: "#e4ecf2" })); tb = this.g(new Table(false, 1.5, "#dfe6ec")); mini = this.g((() => { const g = new THREE.Group(), s = new Skyscraper(); s.root.scale.setScalar(0.024); s.church.visible = false; g.add(s.root); return g; })()); fan = this.g((() => { const g = new THREE.Group(); add(g, new THREE.TorusGeometry(0.42, 0.05, 10, 30), lam({ color: "#5a6478" })); for (let i = 0; i < 3; i++) add(g, new THREE.BoxGeometry(0.16, 0.4, 0.04).translate(0, 0.2, 0).rotateZ((i * 6.283) / 3), lam({ color: "#e8b23a" })); return g; })()); st = this.w(CLERKS[1]); ex = this.w(STUDENT); w0 = [0, 1, 2].map(() => this.c(400, 400, 0.6)); r2 = this.g(new Room({ wall: "#d9a878", win: [1.2], pane: "#ffe6b0" })); d = this.g(desk()); e = this.w(BRIDGEMAN, 1.05); mag = this.c(420, 540, 0.62); s = this.g(new Skyscraper()); c0 = this.g(new City(false));
  constructor() { super("16", "golden", LOW, 9); this.w0.forEach((c) => c.draw("g", gust)); this.mag.draw("m", (p) => { p.poly([[12, 12], [408, 12], [408, 528], [12, 528]], "#e8b060", 13); miniTower(p, 210, 480, 1.0); }); this.fan.position.set(1.0, 1.45, 0); this.fan.rotation.y = -0.9; this.mini.position.set(-0.15, 0.96, 0); }
  play(f: number, cam: Cam): Lens {
    const u = this.u(f);
    if (f < this.cut) { this.light("cool"); this.aim(V(0, 0, 0), 9); const M = cue("16:math"); this.v(this.r, this.tb, this.mini, this.fan); this.fan.children.slice(1).forEach((b) => { b.rotation.z = f * 0.7; }); this.look(cam, V(0, 1.95, 6.0 - u * 0.01), V(0, 1.6, 0), 40); this.w0.forEach((c, i) => { const q = (u * 0.04 + i / 3) % 1; c.put(mixN(0.85, 0.25, q), 1.25 + i * 0.3, 0.35, cam, 0.3 + 0.7 * Math.sin(q * 3.1)); }); this.a(f, cam, this.st, -0.95, -0.6, { facing: 1, look: 1, expr: f > M ? "whistle" : "stern", arms: [arm([-52, 36], [-14, 40], true), arm([56, 30], [30, 30], true)], front: hold(1, (p, h, n) => clipboard(p, h, n)) }); this.a(f, cam, this.ex, 0.45, -1.1, { facing: -1, look: -1, expr: f > M ? "neutral" : "smile", headTilt: 6 * Math.sin(u * 0.13), arms: [arm([-60, 40], [-44, 76]), arm([50, 28], [14, 12], true)] }); return { focus: 6, blur: 4 }; }
    if (f < this.c2) { const n = f - this.cut, W = cue("16:wind"), k = sm(f, W, W + 20); this.light("warm"); this.v(this.r2, this.d); this.look(cam, V(0, 1.7, 4.8 - n * 0.009), V(0, 1.42, 0), 40); this.a(f, cam, this.e, 0, -0.5, { facing: 0, look: k > 0.6 ? 0 : -1, expr: k > 0.6 ? "nervous" : "neutral", blink: k > 0.6 ? 0 : undefined, arms: [arm([-56, 32], [-34, 36], true), arm([56, 32], [38, mixN(20, 54, k)], true)], front: hold(1, (p, h, m) => mug(p, h, m)) }, 0.12); this.mag.put(-0.42, 1.28, 0.45, cam, 1, 0.08); return { focus: 4.6, blur: 7 }; }
    const n = f - this.c2; this.light("golden"); this.aim(V(0, 0, 0), 60); this.v(this.s, this.c0); this.look(cam, V(-8, 6, 58 - n * 0.05), V(0, 24, 0), 52); return { focus: 58, blur: 0 };
  }
}
export const SHOTS: Record<string, () => Act> = { "1": () => new S1(), "2": () => new S2(), "3": () => new S3(), "4": () => new S4(), "5": () => new S5(), "6": () => new S6("6"), "7": () => new S7("7"), "8": () => new S8(), "9": () => new S9(), "10": () => new S10(), "11": () => new S11(), "12": () => new S12(), "13": () => new S13(), "14": () => new S14(), "15": () => new S15(), "16": () => new S16() }; void shot;
