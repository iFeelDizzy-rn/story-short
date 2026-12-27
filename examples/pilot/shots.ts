// The Pilot Who Went the Wrong Way: 17 shots. id -> class; ids match plan.json, every time comes from the voice (cue / shot).
import * as THREE from "three";
import { BUILDERS, COOKIE_KID, INVESTIGATOR, LADY, MUM, OFFICER38, PILOT, PILOT_DECK, RIVALS, VICAR, broccoli, compass, cookie, screwdriver } from "./cast";
import { Airfield, Cockpit, Deck, Field, Hangar, Kitchen, NightSea, Parade, Plane, Port, calendar, cloud, sheep } from "./flight";
import { Card, Lens, Shot, V, add, back, box, cyl, glowTex, hash, kick, lam, lin, mixN, pop, sm } from "./kit";
import type { P2, Pen } from "./look/toon";
import { Office, tone } from "./paris";
import { Cam, Who, hold, sway, talk } from "./people";
import { arm } from "./places";
import { cue, shot } from "./timing";

const DAY = V(-0.55, 0.72, 0.5), DAWN = V(-0.6, 0.4, 0.7), IN = V(-0.4, 0.6, 0.8);
const REST: [ReturnType<typeof arm>, ReturnType<typeof arm>] = [arm([-62, 42], [-60, 80]), arm([62, 42], [60, 80])];
const HIP: [ReturnType<typeof arm>, ReturnType<typeof arm>] = [arm([-62, 40], [-44, 76]), arm([62, 40], [44, 76])];
const warm = () => tone([1.3, 1.16, 0.95], [0.5, 0.42, 0.46]), night = () => tone([1.0, 0.98, 1.05], [0.4, 0.42, 0.6]);
const line = (id: string) => { const t = shot(id); return { ...t, u: (f: number) => f - t.a }; };

/** 1: it lands, a sheep and an officer stare */
class S1 extends Shot {
  t = line("1"); set = new Field(); pl = new Plane(); o = new Who(this, OFFICER38, 41, -0.82, 0, 7.2); sh = new Card(this.root, 520, 420, 1.35); dust = [0, 1, 2].map(() => new Card(this.root, 600, 330, 2));
  constructor() { super("day", DAY, V(0, 0, 0), 45); this.root.add(this.set.root, this.pl.root); this.dust.forEach((c) => c.draw("d", (p) => cloud(p, "#e8dcc0"))); }
  update(f: number, cam: Cam): Lens {
    const u = this.t.u(f), L = cue("1:lands"), k = lin(f, this.t.a - 6, L), h = f < L ? 11 * (1 - k) ** 1.3 : 0.75 * Math.abs(Math.sin((f - L) * 0.24)) * Math.exp(-(f - L) * 0.07), P = this.pl; P.root.position.set(mixN(-5.5, 0.1, sm(f, this.t.a - 30, this.t.b)), h, mixN(-42, -2.6, lin(f, this.t.a, this.t.b))); P.root.rotation.set(0, -1.05, f < L ? 0.07 + 0.05 * Math.sin(u * 0.2) : 0.06 * Math.sin((f - L) * 0.24) * Math.exp(-(f - L) * 0.05)); P.spin(f, true);
    this.look(cam, V(0.05, 1.25, 14 - u * 0.008), V(0, 2.2, 0), 42, kick(f, L, 0.012)); const s = f > cue("1:California"); this.sh.draw(`${Math.floor(f / 5) % 3}|${s}`, (p) => sheep(p, s ? 0 : (Math.floor(f / 5) % 3) - 1, s ? 22 : 0)).put(0.62, 0.5, 8.0, cam, 0.82);
    this.o.do(f, cam, this, { facing: 1, look: 1, expr: s ? "shock" : "neutral", tilt: s ? -5 : 0, arms: s ? [arm([-62, 30], [-54, 62]), arm([64, 14], [40, -18], true)] : REST }); this.dust.forEach((c, i) => { const q = (f - L - i * 3) / 20; c.put(P.root.position.x - 1 + i, 0.4 + 0.8 * q, P.root.position.z + 0.6, cam, q > 0 && q < 1 ? 0.4 + 0.9 * Math.sin(q * 3.1) : 0); }); return { focus: 8, blur: 3 };
  }
}
const deskPaper = (n: number) => (p: Pen) => { p.poly([[14, 14], [586, 14], [586, 746], [14, 746]], "#fbf6e6", 12); p.poly([[130, 270], [440, 250], [500, 300], [440, 340], [150, 330], [90, 230], [120, 220]], "#d9694a", 9); p.poly([[250, 235], [390, 225], [390, 200], [250, 208]], "#f0dfb8", 8); p.ell(415, 372, 26, 26, "#5a4a48", 8); p.stroke([[508, 235], [508, 365]], 14, "#8a5530"); for (let i = 0; i < 4; i++) p.stroke([[80, 470 + i * 62], [i === 3 ? 330 : 520, 470 + i * 62]], 10, "#b8b0a0"); const C: P2[] = [[190, 210], [420, 430], [270, 600]]; for (let i = 0; i < n; i++) { const [x, y] = C[i], r = 105; p.stroke([[x - r, y - r], [x + r, y + r]], 46, "#d5392c"); p.stroke([[x + r, y - r], [x - r, y + r]], 46, "#d5392c"); } };
/** 2: begging, and three times no */
class S2 extends Shot {
  t = line("2"); cut = cue("2:but"); set = new Office("#4a7a8a"); o = new Who(this, INVESTIGATOR, 42, 0.42, 0, -0.55, 1.05); p = new Who(this, PILOT, 40, -0.72, 0, 1.35); pap = new Card(this.root, 600, 760, 1.02); st = new Card(this.root, 300, 420, 0.5);
  constructor() { super("mine", IN, V(0, 1, 0), 9, false); this.root.add(this.set.root); this.st.draw("s", (p) => { p.poly([[110, 30], [190, 30], [180, 250], [120, 250]], "#b8703a", 12); p.ell(150, 60, 62, 48, "#c98a4a", 12); p.poly([[40, 250], [260, 250], [260, 330], [40, 330]], "#8a5530", 12); p.poly([[52, 330], [248, 330], [248, 372], [52, 372]], "#d5392c", 10); }); }
  update(f: number, cam: Cam): Lens {
    const u = this.t.u(f), late = f >= this.cut; warm(); this.p.show(!late); const N = [cue("2:government"), cue("2:look"), cue("2:no")], n = N.filter((x) => f >= x).length;
    if (!late) { this.pap.hide(); this.st.hide(); const b = 5 * Math.sin(u * 0.35); this.look(cam, V(0, 1.55, 6.4 - u * 0.007), V(-0.1, 1.35, 0), 40); this.p.do(f, cam, this, { facing: 1, look: 1, expr: talk(f, this.t.a + 12, this.cut - 6, "pained", "nervous"), tilt: 4 + b * 0.5, arms: [arm([-46, 30], [6, 28 + b], true), arm([50, 34], [16, 28 + b], true)] }); this.o.do(f, cam, this, { facing: -1, look: -1, expr: "stern", arms: [arm([-56, 34], [-12, 44], true), arm([56, 34], [12, 48], true)] }); return { focus: 5.4, blur: 4 }; }
    const i = Math.min(2, n), T = N[i], q = n > 2 ? 1 : lin(f, T - 9, T), up = n > 0 ? sm(f, N[n - 1] + 2, N[n - 1] + 11) : 1, C: P2[] = [[-0.19, 0.29], [0.2, -0.08], [-0.05, -0.37]], a = n > 0 ? C[n - 1] : [0.35, 0.7], h = f > T - 9 && n < 3 ? 1 - q * q : up, w = f > T - 9 && n < 3 ? C[i] : a;
    this.look(cam, V(0, 1.6, 4.5 - (f - this.cut) * 0.004), V(0, 1.4, 0), 40, N.reduce((s, x) => s + kick(f, x, 0.014), 0)); this.pap.draw(`${n}`, deskPaper(n)).put(0, 1.12, 0.95, cam, 1, 0.03); this.st.put(w[0] + 0.25 * h, 1.12 + w[1] + 0.33 + 0.75 * h, 1.1, cam, n === 3 && f > N[2] + 12 ? 0 : 1, -0.25 * h); this.o.at(0, 0.28, -0.55); this.o.do(f, cam, this, { facing: 0, expr: n > 2 ? "smile" : "stern", tilt: 0, arms: REST }); return { focus: 3.5, blur: 6 };
  }
}
/** 3: the plane: cheap, wired, leaking */
class S3 extends Shot {
  t = line("3"); c1 = cue("3:doors"); c2 = cue("3:and"); set = new Hangar(); pl = new Plane(); p = new Who(this, PILOT, 40, -1.55, 0, 2.2); pail = new THREE.Group(); wire = new Card(this.root, 400, 400, 0.74); wheel = new THREE.Group(); splash = new Card(this.root, 300, 200, 0.5);
  constructor() { super("mine", V(-0.5, 0.75, 0.6), V(0, 1, 0), 12, false); this.root.add(this.set.root, this.pl.root, this.pail, this.wheel); this.pl.root.position.set(0.35, 0, 0); this.pl.spin(0, false); add(this.pail, cyl(0.2, 0.28, 0.4, 0, 0, 0, 24), lam({ color: "#8fb0c4" })); add(this.pail, new THREE.TorusGeometry(0.28, 0.025, 8, 28).rotateX(Math.PI / 2).translate(0, 0.4, 0), lam({ color: "#c4cad2" })); add(this.pail, new THREE.CircleGeometry(0.25, 24).rotateX(-Math.PI / 2).translate(0, 0.33, 0), lam({ color: "#f0b93a" }), false); this.pail.position.set(0.95, 0, 0.95); add(this.wheel, new THREE.TorusGeometry(0.2, 0.05, 8, 24), lam({ color: "#e8b23a" })); add(this.wheel, new THREE.CylinderGeometry(0.17, 0.17, 0.05, 20).rotateX(Math.PI / 2), lam({ color: "#f0dfb8" }));
    this.wire.draw("w", (p) => { for (const [a, b, c, e] of [[60, 90, 340, 310], [340, 90, 60, 310], [50, 200, 350, 205]]) p.stroke([[a, b], [200, 200], [c, e]], 30, "#2b2230"); for (const d of [0]) { p.stroke([[50, 200], [350, 205]], 16, "#f0e6b0"); p.stroke([[60, 90 + d], [200, 200 + d * 0.5], [340, 300 + d]], 16, "#f0e6b0"); p.stroke([[340, 90 - d], [200, 205 + d * 0.5], [60, 310 - d]], 16, "#f0e6b0"); } p.ell(200, 202, 30, 26, "#c4cad2", 7); p.stroke([[215, 215], [262, 268], [238, 288], [282, 322]], 8, "#dfe4ea"); }); }
  update(f: number, cam: Cam): Lens {
    const u = this.t.u(f), B = cue("3:bucks"), ph = f < this.c1 ? 0 : f < this.c2 ? 1 : 2; tone([1.32, 1.16, 0.94], [0.5, 0.42, 0.44]); this.p.show(ph === 0); const q = f - B, rat = ph === 1 ? 0.05 * Math.sin(f * 1.3) * (1 - lin(f, cue("3:shut"), cue("3:wire"))) : 0; this.pl.door.rotation.y = -0.03 + rat; this.wheel.position.set(1.9 + 0.022 * Math.max(0, q), q < 0 ? 1.1 : Math.max(0.24, 1.1 - 0.01 * q * q), 1.0); this.wheel.rotation.z = -q * 0.1; this.wheel.visible = ph === 0;
    this.wire.mesh.visible = true; this.wire.mesh.position.set(0.98, 1.2, 0.62); this.wire.mesh.rotation.set(0, 0, rat); 
    const d = ((f - this.c2) % 13) / 13, Y = mixN(0.72, 0.36, d * d); this.set.drip.put(0.95, Y, 0.95, cam, ph === 2 ? 1.1 : 0); const s = d < 0.35 ? d / 0.35 : 1; this.splash.draw(`${Math.round(s * 5)}`, (p) => { if (s < 1) for (const k of [-1, 0, 1]) p.ell(150 + k * 80 * s, 150 - 90 * Math.sin(s * 3.1) * (k ? 0.7 : 1), 13, 15, "#f0b93a", 6); }).put(0.95, 0.52, 1.1, cam, ph === 2 && f > this.c2 + 13 ? 1 : 0);
    if (ph === 0) { this.look(cam, V(0, 1.7, 12.6 - u * 0.012), V(0, 1.9, 0), 40, kick(f, B + 9, 0.006)); this.p.do(f, cam, this, { facing: 1, look: q > 4 ? 1 : 0, expr: q > 4 ? "nervous" : "grin", arms: [arm([-62, 40], [-44, 76]), arm([66, 18], [92, -8])] }); return { focus: 11, blur: 0 }; }
    if (ph === 1) { this.look(cam, V(0.85, 1.35, 4.0 - (f - this.c1) * 0.008), V(0.75, 1.22, 0.5), 40); return { focus: 3.4, blur: 8 }; }
    this.look(cam, V(0.95, 0.95, 3.6 - (f - this.c2) * 0.008), V(0.95, 0.55, 0.9), 40); return { focus: 2.7, blur: 9 };
  }
}
/** 4: a smile too big */
class S4 extends Shot {
  t = line("4"); set = new Airfield(); pl = new Plane(); p = new Who(this, PILOT, 40, -0.62, 0, 0); o = new Who(this, INVESTIGATOR, 42, 0.62, 0, 0);
  constructor() { super("golden", DAWN, V(0, 0, 0), 22); this.root.add(this.set.root, this.pl.root); this.pl.root.position.set(-1.6, 0, -7); this.pl.root.rotation.y = -0.6; this.pl.spin(0, false); }
  update(f: number, cam: Cam): Lens {
    const u = this.t.u(f), A = cue("4:And"), P = cue("4:Perfect"), k = back((f - A + 2) / 9); this.look(cam, V(0, 1.45, 4.9 - u * 0.006), V(0, 1.42, 0), 40);
    this.p.do(f, cam, this, { facing: f > P + 14 ? 0 : 1, look: f > P + 14 ? 0 : 1, expr: talk(f, cue("4:Fine"), A - 4, "laugh", "grin"), tilt: 3, arms: [arm([-62, 40], [-44, 76]), arm([64, mixN(20, 26, Math.sin(u * 0.2))], [82, 6 + 5 * Math.sin(u * 0.25)])] }); this.o.do(f, cam, this, { facing: -1, look: -1, expr: f >= A - 2 ? talk(f, A, P + 14, "laugh", "smile") : "neutral", arms: [arm([-60, 42], [-52, 78]), arm([64, mixN(42, 12, k)], [mixN(58, 72 + 7 * Math.sin(f * 0.5), k), mixN(80, -30, k)])] }); return { focus: 4.8, blur: 10 };
  }
}
/** 5: up, into a cloud, out the wrong side */
class S5 extends Shot {
  t = line("5"); cut = cue("5:vanishes"); set = new Airfield(); pl = new Plane(); big = [0, 1, 2].map(() => new Card(this.root, 600, 330, 10)); arrow = new Card(this.root, 600, 360, 4.6); sm_ = [0, 1, 2, 3, 4].map(() => new Card(this.root, 600, 330, 9));
  constructor() { super("golden", DAWN, V(0, 6, 0), 40); this.root.add(this.set.root, this.pl.root); [...this.big, ...this.sm_].forEach((c) => c.draw("c", (p) => cloud(p, "#fff1dc"))); this.arrow.draw("a", (p) => p.poly([[24, 180], [230, 30], [230, 110], [576, 110], [576, 250], [230, 250], [230, 330]], "#f0c243", 18)); }
  update(f: number, cam: Cam): Lens {
    const u = this.t.u(f), P = this.pl; P.spin(f, true);
    if (f < this.cut) { const k = lin(f, this.t.a, this.cut), y = 5.5 * sm(k, 0.25, 1.3); this.big.forEach((c) => c.hide()); this.arrow.hide(); P.root.position.set(mixN(1.2, -1.4, k), y, mixN(1, -4, k)); P.root.rotation.set(0, Math.PI - 0.25, 0.22 * sm(k, 0.25, 0.6)); this.sm_.forEach((c, i) => c.put(-14 + i * 7, 15 + 4 * hash(i), -45, cam, 0.8)); this.look(cam, V(0, 1.4, 15), V(0, 2.6 + y * 0.35, 0), 42); return { focus: 13, blur: 0 }; }
    const v = f - this.cut, C = cue("5:clouds"), G = cue("5:goes"), Y = 60; this.sm_.forEach((c, i) => c.put(-11 + i * 5.5 + v * 0.006, Y - 9 + 17 * hash(i, 8), -26 - i, cam, 0.7)); this.big.forEach((c, i) => c.put([-1.9, -0.3, -1.1][i], Y + [0.1, 0.0, 0.9][i], [4.4, 4.2, 4.0][i], cam, 0.36 + 0.02 * Math.sin(f * 0.1 + i))); const inn = lin(f, this.cut - 2, C + 2), out = lin(f, G - 2, this.t.b + 8), east = f >= G - 4; P.root.visible = !(f > C + 4 && f < G - 3); P.root.position.set(east ? mixN(-1, 4.6, out) : mixN(6.5, -1.4, inn), Y + (east ? 0.8 * out - 1.2 : -1.2), -1); P.root.rotation.set(east ? 0.35 * Math.sin(out * 3) : 0, east ? 0.12 : Math.PI, 0.05); 
    const w = back((f - this.cut - 5) / 9), sh = f > cue("5:exact") ? 0.12 * Math.sin(f * 0.8) : 0; this.arrow.put(-0.3, Y + 6.0, 0, cam, Math.max(0.01, w), sh); this.look(cam, V(0, Y + 0.6, 17 - v * 0.01), V(0, Y + 1.0, 0), 42); return { focus: 17, blur: 0 };
  }
}
/** 6: wet shoes */
class S6 extends Shot {
  t = line("6"); cut = cue("6:floor"); set = new Cockpit(); p = new Who(this, PILOT, 40, 0, 0.42, -0.35, 1, "#5a3a30");
  constructor() { super("mine", IN, V(0, 1, 0), 6, false); this.root.add(this.set.root); }
  update(f: number, cam: Cam): Lens {
    const u = this.t.u(f), D = cue("6:looks"), late = f >= this.cut - 3; night(); const bob = 0.02 * Math.sin(f * 0.17);
    if (!late) { this.set.pool(0.05, f, cam); const k = sm(f, D - 3, D + 7); this.look(cam, V(0, 1.6 + bob, 3.9 - u * 0.008), V(0, 1.35, 0), 40, 0.015 * Math.sin(f * 0.09)); this.p.at(0, 0.42, -0.35); this.p.c.visible = false; this.p.do(f, cam, this, { mode: "sit", expr: k > 0.5 ? "shock" : "whistle", headTilt: 14 * k, facing: k > 0.5 ? 1 : 0, look: k > 0.5 ? 1 : 0, blink: k > 0.5 ? 0 : undefined, arms: [arm([-56, 30], [-26, 52], true), arm([56, 30], [26, 52], true)] }); return { focus: 4, blur: 4 }; }
    this.set.pool(0.09, f, cam); this.p.at(0.05, 0.02, 0.55); const st = Math.abs(Math.sin(u * 0.22)); this.look(cam, V(0.1, 1.7 + bob, 4.7 - (f - this.cut) * 0.01), V(0.05, 0.78, 0.5), 40, 0.02 * Math.sin(f * 0.09)); this.p.do(f, cam, this, { mode: "stroll", phase: (u / 40) % 1, expr: "nervous", blink: 0, headTilt: 10, arms: [arm([-68, 20], [-84, 4 + 6 * st]), arm([68, 20], [84, 10 - 6 * st])] }); return { focus: 2.9, blur: 5 };
  }
}
/** 7: the red-hot pipe, one spark */
class S7 extends Shot {
  t = line("7"); sea = new NightSea(); pl = new Plane(); sp = Array.from({ length: 16 }, () => new Card(this.root, 64, 64, 0.17)); g = new Card(this.root, 128, 128, 3.2, true, true); bang = new Card(this.root, 900, 900, 5.6);
  constructor() { super("mine", V(-0.4, 0.7, 0.6), V(0, 14, 0), 12, false); this.fog.near = 400; this.fog.far = 900; this.root.add(this.sea.root, this.pl.root); this.pl.heat(); this.sp.forEach((c, i) => c.draw("s", (p) => p.ell(32, 32, 20, 20, i % 2 ? "#ffd24a" : "#ff7a2a", 0))); this.g.draw("g", glowTex("rgba(255,110,40,0.75)")); }
  update(f: number, cam: Cam): Lens {
    const u = this.t.u(f), F = cue("7:firework"), Y = 14 + 0.12 * Math.sin(f * 0.15); night(); this.sea.time(f, cam); this.pl.spin(f, true); this.pl.root.position.set(-0.7, Y, 0); this.pl.root.rotation.set(0, -0.15, 0.03 * Math.sin(f * 0.13)); this.look(cam, V(0, 14.6, 10.2 - u * 0.02), V(0, 15.6, 0), 42, kick(f, F, 0.01)); this.g.put(0.4, Y + 0.6, 1.0, cam, 0.9 + 0.12 * Math.sin(f * 1.1));
    this.sp.forEach((c, i) => { const q = (f * 0.055 + hash(i)) % 1; c.put(-0.2 - 2.8 * q, Y + 0.55 + (hash(i, 2) - 0.55) * 1.1 * q, 0.9, cam, 1 - 0.7 * q); }); const q = back((f - F + 2) / 8);
    if (f >= F - 2) this.bang.draw(`${f}`, (p) => { const col = ["#ff5a4a", "#ffd24a", "#5fd0e6", "#ff8ac0"]; for (let i = 0; i < 16; i++) { const a = (i / 16) * 6.283, L = 330 + 70 * (i % 2), s = lin(f, F - 2, F + 12); p.stroke([[450 + Math.cos(a) * (90 + 120 * s), 450 + Math.sin(a) * (90 + 120 * s)], [450 + Math.cos(a) * L * (0.6 + 0.4 * s), 450 + Math.sin(a) * L * (0.6 + 0.4 * s)]], 22, col[i % 4]); p.ell(450 + Math.cos(a) * (L + 22) * (0.6 + 0.4 * s), 450 + Math.sin(a) * (L + 22) * (0.6 + 0.4 * s), 15, 15, col[(i + 1) % 4], 0); } }).put(0, Y + 2.3, 3.8, cam, Math.max(0.01, q * 0.62)); else this.bang.hide(); return { focus: 10, blur: 0 };
  }
}
/** 8: screwdriver, hole, and out it goes */
class S8 extends Shot {
  t = line("8"); cut = cue("8:and"); set = new Cockpit(); sea = new NightSea(); pl = new Plane(); p = new Who(this, PILOT, 40, 0, 0, 0.35, 1, "#5a3a30"); star = new Card(this.root, 500, 500, 0.9); stream = new Card(this.root, 800, 1100, 8); drops = Array.from({ length: 24 }, () => new Card(this.root, 100, 140, 0.42));
  constructor() { super("mine", IN, V(0, 1, 0), 6, false); this.fog.near = 400; this.fog.far = 900; this.sea.root.position.set(0, 0, 0); this.root.add(this.set.root, this.sea.root, this.pl.root); this.pl.heat(); this.drops.forEach((c) => c.draw("d", (p) => p.poly([[50, 8], [80, 70], [82, 100], [50, 130], [18, 100], [20, 70]], "#f0b93a", 9))); }
  update(f: number, cam: Cam): Lens {
    const u = this.t.u(f), G = cue("8:screwdriver"), S = cue("8:stabs"), late = f >= this.cut; night(); this.set.root.visible = !late; this.sea.root.visible = late; this.pl.root.visible = late; this.p.show(!late); this.sea.clouds.forEach((c) => c.hide()); this.star.hide();
    if (!late) { this.stream.hide(); this.drops.forEach((c) => c.hide()); const g = back((f - G + 6) / 9), d = lin(f, S - 5, S), H = f >= S; this.set.hole.visible = H; this.set.pool(mixN(0.09, 0.03, lin(f, S + 4, this.cut)), f, cam); this.look(cam, V(0, 1.6, 4.4 - u * 0.007), V(0.05, 1.0, 0.2), 40, kick(f, S, 0.018) + 0.012 * Math.sin(f * 0.09)); this.p.at(0, -0.02 - 0.0 * d, 0.35); const hy = mixN(mixN(70, -46, g), 92, d * d); this.p.do(f, cam, this, { expr: H ? "grin" : g > 0.5 ? "stern" : "nervous", facing: 1, look: 1, tilt: 12 * d, headTilt: 8 * d, arms: [arm([-64, 30], [-78, 40]), arm([68, mixN(40, 10, g) + 40 * d], [mixN(56, 74, g), hy], true)], front: g > 0.4 ? hold(1, (p, h, n) => screwdriver(p, h, n)) : undefined }); if (f >= S && f < S + 11) this.star.draw(`${f}`, (p) => pop(p, (f - S) / 11, "#ffd97a")).put(0.42, 0.42, 1.2, cam); return { focus: 4, blur: 3 }; }
    const v = f - this.cut, Y = 15 + 0.15 * Math.sin(f * 0.13); this.sea.time(f, cam, 17); this.pl.spin(f, true); this.pl.root.position.set(0.3, Y, 0); this.pl.root.rotation.set(0, -0.12, 0.03 * Math.sin(f * 0.12)); this.look(cam, V(0, 11.8, 13.5 - v * 0.012), V(0, 12.4, 0), 42); const L = Math.min(1, v / 26), P = (q: number, o: number): P2 => { const w = (7 + 34 * q) * (1 + 0.22 * Math.sin(q * 21 - f * 0.9)); return [735 - 560 * q ** 0.8 + o * w * 0.8 + 9 * Math.sin(q * 13 - f * 0.7) * q, 40 + 1000 * q ** 1.45 + o * w * 0.35]; };
    this.stream.draw(`${f}`, (p) => { const A: P2[] = [], B: P2[] = [], C: P2[] = []; for (let k = 0; k <= 40; k++) { const q = (k / 40) * L; A.push(P(q, 1)); B.unshift(P(q, -1)); if (k > 3 && k < 36) C.push(P(q, -0.3)); } p.poly([...A, ...B], "#f5b631", 9); p.stroke(C, 7, "#ffe48a"); }).put(-2.65, Y - 4.6, 0.3, cam);
    this.drops.forEach((c, i) => { const q = (v * 0.03 + i / 24) % 1, [x, y] = P(q, (hash(i) - 0.5) * 5); c.put(-2.65 + (x - 400) * 0.01, Y - 4.6 + (550 - y) * 0.01, 0.45, cam, q < L * 0.97 && i % 2 ? 0.35 + 0.4 * hash(i, 6) : 0, -0.5 + 0.4 * q); }); return { focus: 13, blur: 0 };
  }
}
/** the landing field with the plane parked, used by 9, 10, 11 */
abstract class InField extends Shot {
  set = new Field(); pl = new Plane(); p = new Who(this, PILOT, 40); o = new Who(this, OFFICER38, 41); sh = new Card(this.root, 520, 420, 1.35);
  constructor() { super("day", DAY, V(0, 0, 0), 22); this.root.add(this.set.root, this.pl.root); this.pl.root.position.set(-0.5, 0, -2.4); this.pl.root.rotation.y = -0.25; this.pl.spin(0, false); }
  baa(f: number, x: number, z: number, cam: Cam, up = 0, s = 1) { this.sh.draw(`${Math.floor(f / 6) % 3}|${up}`, (p) => sheep(p, (Math.floor(f / 6) % 3) - 1, up)).put(x, 0.62 * s, z, cam, s); }
}
/** 9: very casual */
class S9 extends InField {
  t = line("9");
  update(f: number, cam: Cam): Lens {
    const u = this.t.u(f), L = cue("9:lands"), C = cue("9:climbs"), J = cue("9:Just"), W = cue("9:Where"), r = sm(f, this.t.a - 20, L + 10), k = lin(f, C - 3, C + 9), z = sm(f, C + 6, J); this.pl.root.position.set(mixN(-7, -0.5, r), 0.04 * Math.abs(Math.sin(u * 0.6)) * (1 - r), -2.4); this.pl.spin(f, f < L + 14); this.pl.door.rotation.y = -1.7 * sm(f, C - 9, C - 1);
    this.look(cam, V(0, 1.7, mixN(8.4, 5.3, z) - u * 0.002), V(0, mixN(1.75, 1.42, z), 0), 40); this.p.show(f > C - 4); this.p.at(mixN(0.1, -0.55, k), 0.4 * (1 - k) + 1.0 * k * (1 - k), mixN(-1.4, 0, k)); this.o.at(0.72, 0, mixN(-0.1, 0, z)); this.o.do(f, cam, this, { facing: -1, look: -1, expr: f < C ? "neutral" : "stern", arms: HIP }); this.p.do(f, cam, this, { facing: 1, look: f > W + 14 ? 0 : 1, expr: f < J ? "grin" : talk(f, J, this.t.b - 8, "laugh", "smile"), tilt: f > J ? -6 : 0, arms: f > W ? [arm([-66, 34], [-84, 26]), arm([66, 34], [84, 26])] : [arm([-66, 22], [-90, 14]), arm([62, 40], [44, 76])] }); this.sh.hide(); return { focus: 5.6, blur: 6 };
  }
}
/** 10: held a beat too long; then the compass */
class S10 extends InField {
  t = line("10"); cut = cue("10:And");
  update(f: number, cam: Cam): Lens {
    const u = this.t.u(f), S = cue("10:Sir"), late = f >= this.cut; this.p.show(late); this.o.show(!late); this.sh.hide(); this.pl.root.position.x = late ? 0.4 : -1.6;
    if (!late) { this.o.at(0, 0, 0); this.look(cam, V(0, 1.5, 3.5 - u * 0.012), V(0, 1.45, 0), 40); this.o.do(f, cam, this, { tilt: 0, expr: talk(f, S, cue("10:Ireland") + 10, "whistle", "neutral"), blink: f > cue("10:Ireland") + 13 && f < cue("10:Ireland") + 17 ? 1 : 0, look: 0, facing: 0, arms: HIP }); return { focus: 3.3, blur: 12 }; }
    const O = cue("10:Oh"), M = cue("10:compass"), n = f - this.cut; this.p.at(0, 0, 0); this.look(cam, V(0, 1.45, 3.5 - n * 0.01), V(0, 1.38, 0), 40); const shk = f > O ? 7 * Math.sin((f - O) * 0.55) * Math.exp(-(f - O) * 0.02) : 0; this.p.do(f, cam, this, { facing: 0, look: f < M ? 1 : 0, headTilt: shk, tilt: 0, expr: talk(f, O, M + 12, "shock", "nervous"), arms: [arm([-52, 36], [-16 + (Math.floor(f / 4) % 2 ? 0 : 7), 34], true), arm([60, 38], [34, 40], true)], front: (p, m) => { compass(p, m.hands[1], m.u, -1.2 + 0.5 * Math.sin(f * 0.8), 1.15); for (const h of m.hands) p.dot(h[0], h[1], 5.5 * m.u); } }); return { focus: 3.3, blur: 12 };
  }
}
/** 11: nobody believes him, not even the sheep */
class S11 extends InField {
  t = line("11");
  update(f: number, cam: Cam): Lens { const u = this.t.u(f), T = cue("11:story"), l = f > T; this.pl.root.position.set(-0.3, 0, -4.2); this.look(cam, V(0, 1.6, 6.9 - u * 0.012), V(0, 1.35, 0), 40); this.p.at(-0.85, 0, 0.2); this.o.at(0.88, 0, 0); this.p.do(f, cam, this, { facing: l ? 0 : 1, look: l ? 0 : 1, expr: "grin", tilt: sway(f, 1, 3), arms: [arm([-66, 36], [-84, 30]), arm([60, 38], [40, 40], true)], front: hold(1, (p, h, n) => compass(p, h, n, 0.4)) }); this.o.do(f, cam, this, { facing: l ? 0 : -1, look: l ? 0 : -1, expr: l ? "neutral" : "stern", tilt: 0, arms: HIP }); this.baa(f, 0.12, 0.75, cam, l ? 0 : 18, 0.85); return { focus: 6.4, blur: 7 }; }
}
/** kitchen scenes */
abstract class InKitchen extends Shot { set = new Kitchen(); k = new Who(this, COOKIE_KID, 43, 0.42, 0, 0.6, 1, "#8a5a3a"); m = new Who(this, MUM, 44, -0.55, 0, 0, 1, "#8a5a3a"); constructor() { super("mine", IN, V(0, 1, 0), 8, false); this.root.add(this.set.root); } }
class S12 extends InKitchen {
  t = line("12");
  update(f: number, cam: Cam): Lens { const u = this.t.u(f), N = cue("12:no"), k = back((f - N + 5) / 7), w = f > N ? 9 * Math.sin((f - N) * 0.7) : 0; warm(); this.look(cam, V(0, 1.55, 5.4 - u * 0.009), V(0, 1.3, 0), 40); this.m.do(f, cam, this, { facing: 1, look: 1, expr: talk(f, N - 6, N + 14, "whistle", "stern"), arms: [arm([-60, 40], [-42, 76]), arm([64, mixN(40, 12, k)], [mixN(56, 66 + w, k), mixN(78, -26, k)], true)] }); this.k.do(f, cam, this, { facing: -1, look: -1, expr: "nervous", arms: [arm([-50, 26], [-8, 34], true), arm([50, 26], [8, 34], true)] }); return { focus: 5, blur: 6 }; }
}
class S13 extends InKitchen {
  t = line("13");
  update(f: number, cam: Cam): Lens { const u = this.t.u(f), W = cue("13:wanted"), T = cue("13:trouble"), k = back((f - W + 8) / 8), t = sm(f, T - 8, T); warm(); this.look(cam, V(0, 1.45, 4.9 - u * 0.011), V(0, 1.24, 0), 40, kick(f, T, 0.008)); this.k.at(0.24, 0, 0.6); this.m.at(-0.66, 0, 0); this.k.do(f, cam, this, { facing: t > 0.5 ? -1 : 0, look: t > 0.5 ? -1 : 0, expr: t > 0.5 ? "nervous" : talk(f, W - 10, W + 10, "laugh", "grin"), arms: [arm([-54, 40], [-46, 70]), arm([58, mixN(40, 10, k)], [mixN(46, 82, k), mixN(70, 2, k)], true)], front: hold(1, (p, h, n) => cookie(p, [h[0], h[1] - 12 * n], n)) }); this.m.do(f, cam, this, { facing: 1, look: 1, expr: "stern", tilt: 9 * t, arms: HIP }); return { focus: 4.3, blur: 7 }; }
}
/** 14: broccoli; trying not to laugh; the pilot does the same */
class S14 extends InKitchen {
  t = line("14"); c1 = cue("14:you"); c2 = cue("14:but#2"); p = new Who(this, PILOT, 40, 0.42, 0, 0.6, 1, "#8a5a3a"); o = new Who(this, OFFICER38, 41, -0.55, 0, 0.1, 1, "#8a5a3a"); star = new Card(this.root, 500, 500, 1.1);
  update(f: number, cam: Cam): Lens {
    const u = this.t.u(f), B = cue("14:broccoli"), ph = f < this.c1 ? 0 : f < this.c2 ? 1 : 2; warm(); this.star.hide(); this.k.show(ph === 0); this.m.show(ph < 2); this.p.show(ph === 2); this.o.show(ph === 2);
    if (ph === 0) { const g = (f >= B - 1 && f < B + 14) || (f > B - 14 && f < B - 11); this.k.at(-0.08, 0, 0.6); this.m.at(-0.72, 0, -0.5); this.look(cam, V(0.05, 1.3, 3.9 - u * 0.009), V(0.05, 1.12, 0), 40); this.k.do(f, cam, this, { facing: 0, look: 0, expr: talk(f, this.t.a + 8, B + 12, "relief_open", "smile"), blink: 0, arms: [arm([-52, 30], [-14, 20], true), arm([68, 24], [82, 2], true)], front: hold(1, (p, h, n) => (g ? broccoli : cookie)(p, [h[0], h[1] - 14 * n], n, g ? 1.25 : 1.1)) }); this.m.do(f, cam, this, { facing: 1, look: 1, expr: "stern", arms: HIP }); if (f >= B - 1 && f < B + 8) this.star.draw(`${f}`, (p) => pop(p, (f - B + 1) / 9, "#d8f0a0")).put(0.36, 0.95, 0.5, cam); return { focus: 3.3, blur: 9 }; }
    if (ph === 1) { const n = f - this.c1, q = Math.floor(n / 6) % 2; this.m.at(0, 0, 0); this.look(cam, V(0, 1.55, 3.2 - n * 0.008), V(0, 1.45, 0), 40); this.m.do(f, cam, this, { facing: 1, look: 1, tilt: 0.8 * Math.sin(n * 1.5), expr: q ? "smile_closed" : "stern", arms: HIP }); return { focus: 3, blur: 11 }; }
    const n = f - this.c2, T = cue("14:laugh"), l = f > T - 2; this.look(cam, V(0, 1.55, 4.8 - n * 0.01), V(0, 1.38, 0), 40); this.p.at(0.2, 0, 0.6); this.o.at(-0.6, 0, 0.1); this.p.do(f, cam, this, { facing: 0, look: 0, expr: "grin", blink: undefined, arms: [arm([-52, 30], [-14, 20], true), arm([68, 24], [84, 2], true)], front: hold(1, (p, h, m) => compass(p, [h[0], h[1] - 14 * m], m, 0.6 * Math.sin(f * 0.5), 1.05)) }); this.o.do(f, cam, this, { facing: l ? -1 : 1, look: l ? -1 : 1, tilt: (l ? 1.6 : 0.8) * Math.sin(n * 1.6), expr: l ? "laugh" : Math.floor(n / 5) % 2 ? "smile_closed" : "stern", arms: l ? [arm([-50, 26], [-10, 40], true), arm([50, 26], [10, 40], true)] : HIP }); return { focus: 4.4, blur: 8 };
  }
}
/** 15: every rule; then a deck chair */
class S15 extends Shot {
  t = line("15"); cut = cue("15:and"); set = new Office("#4a7a8a"); dk = new Deck(); o = new Who(this, INVESTIGATOR, 42, -0.1, 0, -0.2); p = new Who(this, PILOT_DECK, 45, 0, 0.42, -0.05); cal = new Card(this.root, 600, 500, 1.35); roll: THREE.Mesh; end: THREE.Mesh; ink: THREE.Mesh[] = [];
  constructor() { super("day", DAY, V(0, 0, 0), 14); this.root.add(this.set.root, this.dk.root); this.set.root.position.z = -2; const w = lam({ color: "#fbf6e6", side: THREE.DoubleSide }); this.roll = add(this.root, box(0.42, 0.012, 1, 0, 0, 0.5), w); this.end = add(this.root, new THREE.CylinderGeometry(0.11, 0.11, 0.44, 20).rotateZ(Math.PI / 2), w); for (let i = 0; i < 22; i++) this.ink.push(add(this.root, box(i % 3 === 2 ? 0.2 : 0.32, 0.006, 0.05, i % 3 === 2 ? -0.06 : 0, 0.014, 0), lam({ color: "#8a8496" }), false)); }
  update(f: number, cam: Cam): Lens {
    const u = this.t.u(f), late = f >= this.cut; this.set.root.visible = !late; this.dk.root.visible = late; this.o.show(!late); this.p.show(late); this.p.c.visible = false; const k = lin(f, this.t.a + 4, cue("15:broke") + 8), len = 0.4 + 4.0 * k, z0 = -0.3; this.roll.visible = this.end.visible = !late; this.roll.scale.z = len; this.roll.position.z = z0; this.end.position.set(0, 0.11, z0 + len); this.end.rotation.x = k * 20; this.ink.forEach((m, i) => { m.position.z = z0 + 0.25 + i * 0.18; m.visible = !late && 0.25 + i * 0.18 < len - 0.1; });
    if (!late) { warm(); this.sky!.root.visible = false; this.cal.hide(); this.look(cam, V(0.05, 2.7, 7.0 - u * 0.004), V(0, 1.05, 0.6), 40); this.o.at(0, 0, -0.35); this.o.do(f, cam, this, { facing: 0, look: 0, headTilt: 8, expr: talk(f, this.t.a, this.cut, "whistle", "stern"), arms: [arm([-60, 32], [-36, 46], true), arm([60, 32], [36, 46], true)], front: (p, m) => { const [a, b] = m.hands; p.poly([[a[0], a[1] - 26 * m.u], [b[0], b[1] - 26 * m.u], [b[0] + 6 * m.u, 985], [a[0] - 6 * m.u, 985]], "#fbf6e6", 2.6 * m.u); for (let i = 0; i < 12; i++) p.stroke([[a[0] + 7 * m.u, a[1] + (-14 + i * 11) * m.u], [b[0] - (i % 3 === 2 ? 18 : 7) * m.u, a[1] + (-14 + i * 11) * m.u]], 2.6 * m.u, "#8a8496"); for (const h of m.hands) p.dot(h[0], h[1], 5.5 * m.u); } }); return { focus: 7, blur: 0 }; }
    tone([1.12, 1.08, 1.0], [0.62, 0.64, 0.82]); this.sky!.root.visible = true; const n = f - this.cut, A = cue("15:flying") - 4, d = 13 * lin(f, A, this.t.b - 3); this.dk.water.u.wTime.value = f / 25; this.look(cam, V(0, 1.75, 5.2 - n * 0.006), V(0, 1.55, 0), 40, 0.01 * Math.sin(f * 0.07)); this.cal.draw(`${d.toFixed(1)}`, (p) => calendar(p, d)).put(0, 2.62, -0.5, cam, 1, 0.02 * Math.sin(f * 0.1)); this.p.do(f, cam, this, { mode: "sit", facing: 0, expr: "smile", tilt: 0, arms: [arm([-64, 14], [-40, -18]), arm([64, 14], [62, 20 + 3 * Math.sin(f * 0.2)])] , front: hold(1, (p, h, m) => { p.poly([[h[0] - 11 * m, h[1] - 28 * m], [h[0] + 11 * m, h[1] - 28 * m], [h[0] + 8 * m, h[1] + 2 * m], [h[0] - 8 * m, h[1] + 2 * m]], "#f0b93a", 2.4 * m); p.stroke([[h[0] + 3 * m, h[1] - 24 * m], [h[0] + 9 * m, h[1] - 44 * m]], 3 * m, "#d5392c"); }) }); return { focus: 5, blur: 5 };
  }
}
/** 16: last box, boat home */
class S16 extends Shot {
  t = line("16"); cut = cue("16:day"); port = new Port(); cal = new Card(this.root, 600, 500, 1.5); dk = new Deck(); p = new Who(this, PILOT_DECK, 45, 0, 0, 0.9); star = new Card(this.root, 500, 500, 1.2); smoke = Array.from({ length: 9 }, () => new Card(this.root, 600, 330, 5)); 
  constructor() { super("golden", DAWN, V(0, 4, 0), 34); this.root.add(this.port.root, this.dk.root); this.smoke.forEach((c) => c.draw("c", (p) => cloud(p, "#f3dcc8"))); }
  update(f: number, cam: Cam): Lens {
    const u = this.t.u(f), late = f >= this.cut, O = cue("16:out"); this.port.root.visible = late; this.dk.root.visible = !late; this.p.show(!late); this.star.hide(); this.smoke.forEach((c) => c.hide());
    if (!late) { this.dk.water.u.wTime.value = f / 25; const d = 13 + lin(f, O - 6, O + 3); this.look(cam, V(0, 1.7, 5.2 - u * 0.008), V(0, 1.65, 0), 40); this.cal.draw(`${d.toFixed(2)}`, (p) => calendar(p, d)).put(0, 2.6, -0.2, cam); this.p.do(f, cam, this, { facing: 0, expr: f > O ? "laugh" : "grin", arms: f > O - 4 ? [arm([-68, 6], [-70, -42]), arm([68, 6], [70, -42])] : HIP }); if (f > O + 2 && f < O + 12) this.star.draw(`${f}`, (p) => pop(p, (f - O - 2) / 10, "#ffd97a")).put(0.47, 2.23, 0.1, cam); return { focus: 4.6, blur: 5 }; }
    this.cal.hide(); const v = f - this.cut; this.port.water.u.wTime.value = f / 25; const x = mixN(13, 1.5, lin(f, this.cut - 10, this.t.b + 25) ** 0.75); this.port.ship.position.set(x, 0.12 * Math.sin(f * 0.1), 0); this.port.ship.rotation.y = 0.62; this.smoke.forEach((c, i) => { const q = (v * 0.012 + i / 9) % 1, k = i % 3; c.put(x + [-2, 1.8, 5.4][k] * 0.82 + 5 * q, 13 + 5 * q, -[-2, 1.8, 5.4][k] * 0.58, cam, 0.25 + 0.75 * q); }); this.look(cam, V(-2, 4.5, 48 - v * 0.03), V(0, 8.4, 0), 42); return { focus: 48, blur: 0 };
  }
}
/** 17: parade; the headline is backwards */
class S17 extends Shot {
  t = line("17"); cut = cue("17:and"); set = new Parade(); p = new Who(this, PILOT, 40, 0, 0.78, -1.0); fans: Who[]; bits: Card[] = []; news = new Card(this.root, 900, 1120, 1.36);
  constructor() {
    super("golden", V(-0.35, 0.75, 0.6), V(0, 2, -4), 24); this.root.add(this.set.root); this.p.c.visible = false; this.fans = [RIVALS[1], LADY, BUILDERS[1], RIVALS[0], VICAR, BUILDERS[2]].map((o, i) => new Who(this, o, 50 + i, [-1.72, 1.72, -1.95, 1.95, -2.2, 2.2][i], 0, [-0.3, -0.3, -2, -2, -3.9, -3.9][i])); const col = ["#ff6a5a", "#ffd24a", "#5fd0e6", "#fbf6ea", "#8fd06a", "#ff9ac8"]; for (let i = 0; i < 70; i++) { const c = new Card(this.root, 120, 120, i % 4 ? 0.2 : 0.7); c.draw("b", (p) => (i % 4 ? p.poly([[20, 40], [92, 24], [100, 80], [28, 96]], col[i % 6], 7) : p.stroke([[8, 20], [40, 34], [30, 62], [70, 70], [62, 98], [104, 108]], 9, col[i % 6]))); this.bits.push(c); }
    this.news.draw("n", (p) => { const g = p.g; p.poly([[14, 14], [886, 14], [886, 1106], [14, 1106]], "#fbf6e6", 14); g.save(); g.translate(900, 0); g.scale(-1, 1); g.fillStyle = "#2b2230"; g.textAlign = "center"; g.font = "900 250px Georgia, serif"; g.fillText("WRONG", 450, 270, 820); g.fillText("WAY!", 450, 505, 700); g.restore(); p.stroke([[50, 548], [850, 548]], 9); p.poly([[60, 590], [500, 590], [500, 1050], [60, 1050]], "#cfe3ea", 9); p.poly([[130, 850], [380, 835], [440, 875], [380, 915], [150, 905], [100, 800], [125, 795]], "#d9694a", 8); p.poly([[210, 820], [330, 812], [330, 790], [210, 796]], "#f0dfb8", 7); for (let i = 0; i < 10; i++) p.stroke([[545, 610 + i * 46], [i % 4 === 3 ? 720 : 840, 610 + i * 46]], 12, "#a8a090"); });
  }
  update(f: number, cam: Cam): Lens {
    const u = this.t.u(f), late = f >= this.cut, G = cue("17:headline"); this.bits.forEach((c, i) => { const q = (f * (0.007 + 0.005 * hash(i, 3)) + hash(i)) % 1, z = -5 + 8.2 * hash(i, 5); c.put((hash(i, 2) - 0.5) * 6.5 + 0.35 * Math.sin(f * 0.07 + i), 7.4 - 8 * q, late ? Math.min(z, 0) : z, cam, 1, f * 0.09 * (i % 2 ? 1 : -1) + i); });
    this.fans.forEach((w, i) => { const s = w.x < 0 ? 1 : -1, h = Math.abs(Math.sin(u * 0.25 + i)); w.show(!late || i > 1); w.at(w.x, 0.13 * h, w.z); w.do(f, cam, this, { facing: s as 1, look: s, expr: "laugh", arms: [arm([-66, 6], [-68, -36 + 8 * h]), arm([66, 6], [68, -36 + 8 * h])] }); }); this.set.car.position.y = 0.02 * Math.sin(f * 0.5);
    if (!late) { this.news.hide(); this.look(cam, V(0, 1.7, 9.6 - u * 0.02), V(0, 2.5, 0), 41); this.p.do(f, cam, this, { facing: 0, expr: "laugh", tilt: 4 * Math.sin(u * 0.12), arms: [arm([-66, 10], [-72 + 8 * Math.sin(u * 0.4), -38]), arm([66, 10], [72 + 8 * Math.sin(u * 0.4), -38])] }); return { focus: 9, blur: 3 }; }
    const n = f - this.cut, r = back((f - this.cut - 3) / Math.max(10, G - this.cut - 5), 0.8); this.look(cam, V(0, 2.1, 5.0 - n * 0.006), V(0, 1.75, 0), 40); this.p.at(0, 0.9, -0.95); this.p.do(f, cam, this, { facing: 0, expr: f > cue("17:backwards") ? "grin" : "smile", tilt: 0, headTilt: f > cue("17:backwards") ? 7 : 0, arms: [arm([-66, 14], [-62, 40]), arm([66, 14], [62, 40])] }); this.news.put(0, mixN(-0.6, 1.16, r), 1.0, cam, 1, -0.04 + 0.015 * Math.sin(f * 0.1)); return { focus: 4, blur: 5 };
  }
}
export const SHOTS: Record<string, () => Shot> = { "1": () => new S1(), "2": () => new S2(), "3": () => new S3(), "4": () => new S4(), "5": () => new S5(), "6": () => new S6(), "7": () => new S7(), "8": () => new S8(), "9": () => new S9(), "10": () => new S10(), "11": () => new S11(), "12": () => new S12(), "13": () => new S13(), "14": () => new S14(), "15": () => new S15(), "16": () => new S16(), "17": () => new S17() };
