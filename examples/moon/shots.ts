// the switch that saved the moon: every time comes from the voice.
import * as THREE from "three";
import * as C from "./cast";
import { V, add, bar, glow, hash, lam, lin, mixN, sm } from "./kit";
import type { P2, Pen } from "./look/toon";
import { RUN } from "./scene";
import * as Q from "./props2";
import * as X from "./props3";
import { B } from "./props3";
import { Truck, block, bx, cy, puff, rays, sea, sheetCard, spark, Shed, sailShip, mobile, dogSit, palm, trolley, Hotel1861 } from "./props";
import { City, Land, OldCar, Room, Stage, Street, Table, Tent, arrow, bubble, coin, curve, desk, gust, redX, stormMap } from "./stages";
import { H } from "./scene";
import { Pic, Tell, held, live, pic, tell } from "./tell";
const G = () => new THREE.Group();
/** hands [left x, y, right x, y] with something held */
const A = (a: number, b: number, c: number, d: number) => ({ arms: H(a, b, c, d) });
const room = (wall: string, trim = "#8a5638", win: number[] = [], pane = "#9fd0ea") => new Room({ wall, trim, win, pane });
const spots = (n: number, x0: number, x1: number, y: number, z: number, dz = 0): [number, number, number][] => Array.from({ length: n }, (_, i) => [n < 2 ? x0 : x0 + ((x1 - x0) * i) / (n - 1), y, z - dz * (i % 2)]);
void [THREE, C, V, add, bar, glow, hash, lam, lin, mixN, sm, Q, X, B, Truck, block, bx, cy, puff, rays, sea, sheetCard, spark, Shed, sailShip, mobile, dogSit, palm, trolley, Hotel1861, City, Land, OldCar, Room, Stage, Street, Table, Tent, arrow, bubble, coin, curve, desk, gust, redX, stormMap, H, held, live, pic, tell, G, A, room, spots];
void (null as unknown as Pic | Tell | P2 | Pen);
/** makes a street behind the people look like night */
const dusk = (t: Tell, z = -2.6, a = 0.6) => t.card(pic(64, 64, (p) => { p.g.fillStyle = `rgba(22,28,86,${a})`; p.g.fillRect(0, 0, 64, 64); }), 16, [["", 0, 4, z]], { soft: true });
void dusk;
const capT = pic(220, 260, (p) => { p.stroke([[110, 60], [110, 8]], 16); p.poly([[110, 50], [196, 210], [24, 210]], "#d8e0e8", 12); p.ell(110, 150, 20, 20, "#5a8ab8", 8); p.poly([[60, 210], [160, 210], [140, 250], [80, 250]], "#ff9a3a", 8); });
const cable = pic(200, 200, (p) => { p.stroke(curve([[100, 6], [130, 60], [70, 130], [100, 194]]), 26); p.stroke(curve([[100, 6], [130, 60], [70, 130], [100, 194]]), 13, "#ffd23a"); });
const boxG = pic(200, 160, (p) => { p.poly([[14, 20], [186, 20], [186, 140], [14, 140]], "#4a6a5a", 11); p.dot(46, 80, 13, "#7affa0"); for (let i = 0; i < 4; i++) p.stroke([[86, 48 + i * 22], [164, 48 + i * 22]], 6, "#a8d8b8"); });
const moonG = () => { const g = B([[80, 0.4, 40, 0, -0.4, -8, "#c4c4cc"]]); const c = (x: number, z: number, r: number, col: string) => add(g, new THREE.CircleGeometry(r, 32).rotateX(-Math.PI / 2).translate(x, 0.02, z), lam({ color: col }), false); c(-1.6, -3, 0.8, "#a4a4b0"); c(1.9, -1.8, 0.55, "#a4a4b0"); c(-0.6, -7, 1.2, "#a4a4b0"); for (let i = 0; i < 5; i++) c(-1.3 + i * 0.3, i % 2 ? 0.75 : 1.0, 0.07, "#8a8a98"); return g; };
const earth = pic(260, 260, (p) => { p.ell(130, 130, 112, 112, "#4a9ad0", 12); p.poly(curve([[70, 70], [130, 50], [150, 100], [100, 140], [60, 120], [70, 70]]), "#6ab05a", 6); p.poly(curve([[140, 150], [200, 140], [190, 200], [140, 196], [140, 150]]), "#6ab05a", 6); p.stroke(curve([[60, 170], [100, 180], [130, 170]]), 10, "#fbf6ea"); });
const AS = C.ASTROS, RK = C.ROOKIE, FB = C.FLIGHTBOSS, CT = C.CONTROLLERS;
const ctl = () => { const r = room("#2f4458", "#22303f"); return r; };
const cons = (n = 3) => X.console3(n, "#6a7a8a");
const cap = (t: Tell, lamps: (f: number) => [number, boolean]) => { const c = X.capsule(); t.set(c.root); t.run((f) => { const [n, g] = lamps(f); c.lamps(n, f, g); }); return c; };
const crew = (t: Tell, k: (i: number) => [string, string][], s = 0.95) => AS.forEach((o, i) => t.who(o, k(i).map(([w, d]) => [w, -0.7 + i * 0.7, i === 1 ? -0.25 : 0, d] as [string, number, number, string]), s));
const seats = () => B([-0.7, 0, 0.7].map((x) => [0.6, 0.5, 0.5, x, 0, -0.2, "#4a5464"] as [number, number, number, number, number, number, string]));
const tubeS = (k: "good" | "bad", g = "#7affa0") => X.screenPic(k, g);
const fire = pic(160, 420, (p) => { p.poly(curve([[24, 10], [136, 10], [130, 140], [80, 410], [30, 140], [24, 10]]), "#ff9a3a", 10); p.poly(curve([[50, 10], [110, 10], [106, 100], [80, 260], [54, 100], [50, 10]]), "#ffe89a", 0); });
const rkt = (t: Tell, s: number, y: (f: number) => number, x = 0) => { const r = X.rocket(); r.scale.setScalar(s); t.set(r); const c = t.card(fire, 0.95 * s, [["", x, 0, 0]]); t.run((f) => { const j = 0.012 * Math.sin(f * 1.9); r.position.set(x + j, y(f), 0); c.mesh.position.set(x + j, y(f) - 1.45 * s, 0.05); }); };
const cup = pic(180, 180, (p) => { p.stroke(curve([[126, 60], [168, 70], [160, 124], [122, 128]]), 22); p.stroke(curve([[126, 60], [168, 70], [160, 124], [122, 128]]), 9, "#fbf6ea"); p.poly([[30, 30], [134, 30], [124, 160], [40, 160]], "#fbf6ea", 11); p.ell(82, 32, 50, 14, "#5a3a2c", 8); });
const panel = pic(560, 420, (p) => { p.poly([[10, 10], [550, 10], [550, 410], [10, 410]], "#6a7688", 12); for (let i = 0; i < 40; i++) { const x = 52 + (i % 8) * 65, y = 50 + Math.floor(i / 8) * 80; p.poly([[x - 16, y - 24], [x + 16, y - 24], [x + 16, y + 24], [x - 16, y + 24]], "#3f4a5a", 6); p.stroke([[x, y], [x, y - 20]], 11, "#d8e0e8"); } });
const sw = (on: boolean) => pic(140, 180, (p) => { p.poly([[20, 14], [120, 14], [120, 166], [20, 166]], "#3f4a5a", 11); p.stroke([[70, 90], [70, on ? 40 : 142]], 30); p.stroke([[70, 90], [70, on ? 40 : 142]], 16, on ? "#7affa0" : "#ffd23a"); });
const tv = (f: boolean) => X.tvPic(f);
const boxP = pic(200, 160, (p) => { p.poly([[14, 20], [186, 20], [186, 140], [14, 140]], "#3a4454", 11); p.dot(46, 80, 13, "#d5392c"); for (let i = 0; i < 4; i++) p.stroke([[86, 48 + i * 22], [164, 48 + i * 22]], 6, "#6a7688"); });
export const SHOTS = tell({
// the rocket climbs into black cloud; a bolt runs down its flame; then again
"1 1 opening storm": (t) => { t.s.backdrop("#4a5474"); t.set(new Land({ ground: "#5a6a5a", hill: "#46546a", wood: false, fence: false })).cam(2.2, 15, 4.2); rkt(t, 0.62, (f) => 1.2 + 3.4 * sm(f, t.p.a - 20, t.p.a + 130)); t.many(X.cloudy("#6a7490"), 4.2, [[-1.6, 8.0, -2], [1.6, 8.4, -1.5], [0, 9.0, -2.4]], "", "", { bob: 0.08 }); for (const w of ["1:lightning", "1:twice"]) { t.card(X.boltPic, 1.7, [[w, 0.35, 4.8, 0.4], [w + "+8", 0.35, 4.8, 0.4, 0, 0, 4]]); t.card(X.shadeGlow("235,240,255"), 9.6, [[w, 0.3, 5, -1], [w + "+7", 0.3, 5, -1, 0, 0, 8]], { add: true }); } },
// three men in the cockpit, shaking
"2 2 calm cool flash": (t) => { cap(t, () => [1, false]); t.set(seats()).cam(1.7, 5.8, 1.7); crew(t, (i) => [["", "neutral sit shiver y0.5"], ["2:flight", ["neutral lookR sit shiver y0.5", "smile sit shiver y0.5", "neutral lookL sit shiver y0.5"][i]]]); },
// one lamp, ten lamps, the whole wall
"3 3 chase cool": (t) => { cap(t, (f) => [Math.round(lin(f, t.p.a - 2, t.q("3:once")) * 24), false]); t.set(seats()).cam(1.8, 5.8, 1.85); crew(t, (i) => [["", "shock sit up y0.5"], ["3:powers", ["nervous lookR sit shiver y0.5", "nervous sit up y0.5", "nervous lookL sit shiver y0.5"][i]]]); t.card(X.shadeGlow("255,80,60"), 4.4, [["3:every", 0, 3.0, -1.1]], { add: true }); },
// garbage on every screen; still climbing
"4 4 tension cool": (t) => { t.s.backdrop("#22303f"); t.cam(1.9, 5.8, 1.9); t.many(tubeS("bad"), 1.0, [[-0.52, 2.7, 0], [0.52, 2.7, 0], [-0.52, 1.8, 0], [0.52, 1.8, 0], [-0.52, 0.9, 0], [0.52, 0.9, 0]]); t.cut("5", "storm"); t.s.backdrop("#4a5474"); t.set(new Land({ ground: "#5a6a5a", hill: "#46546a", wood: false, fence: false })).cam(3.4, 13, 4.6); rkt(t, 0.62, (f) => 2.0 + 0.035 * (f - t.p.a)); t.many(X.cloudy("#6a7490"), 3.4, [[-1.7, 6.6, -2], [1.7, 4.4, -1.5]], "", "", { bob: 0.08 }); },
// mission control: the boss has seconds
"5 6 stop cool": (t) => { t.set(ctl(), cons(2)).cam(1.75, 6.2, 1.65); t.many(tubeS("bad"), 0.8, [[-0.6, 2.8, -1.8], [0.4, 2.8, -1.8]]); t.who(FB, [["", 0, -0.75, "stern hips y0.2"], ["6:seconds", 0, -0.75, "nervous lookL chin y0.2"]]); [CT[0], CT[1]].forEach((o, i) => t.who(o, [["", i ? 0.78 : -0.78, -0.75, "nervous phone y0.1"], ["6:seconds", i ? 0.78 : -0.78, -0.75, "nervous y0.1 " + (i ? "L" : "R")]], 0.9)); },
// if he calls it off, the capsule flies free and the moon is gone
"6 7 mystery night": (t) => { t.s.backdrop("#1c2550", 40); t.cam(2.4, 10, 3.6); const r = X.rocket(); t.obj(r, [["", -0.3, 0.2, 0, 0.62]]); t.card(capT, 0.8, [["7:blow", -0.3, 5.1, 0.4], ["7:free", -0.95, 6.0, 0.4, 1, 0.5, 14]]); const m = pic(260, 260, (p) => { p.ell(130, 130, 116, 116, "#f0ead0", 12); for (const [x, y, q] of [[90, 90, 22], [160, 120, 30], [110, 180, 18]]) p.ell(x, y, q, q, "#d8d0b0", 6); }); t.card(m, 1.2, [["", 0.75, 6.2, -1], ["7:moon", 2.6, 7.6, -1, 0.7, 0, 12]]); },
// he looks at the youngest man in the room
"7 8 sneaky cool": (t) => { t.set(ctl(), cons(3)).cam(1.75, 6.2, 1.65); t.many(tubeS("bad"), 0.8, [[-0.6, 2.8, -1.8], [0.4, 2.8, -1.8]]); t.who(FB, [["", -0.6, -0.75, "stern R y0.2"], ["8:guy", -0.6, -0.75, "stern R point y0.2"]]); t.who(RK, [["", 0.5, -0.75, "neutral hold y0.2"], ["9", 0.5, -0.75, "nervous lookL y0.2"], ["9:twentysix", 0.5, -0.75, "smile shrug y0.2"]], 0.98); },
// he stares at the numbers: I have seen this before
"8 10 mystery cool": (t) => { t.set(ctl(), cons(2)).cam(1.75, 5.2, 1.7); t.card(tubeS("bad"), 1.15, [["", 0.3, 2.75, -0.9]]); t.who(RK, [["", -0.25, -0.75, "neutral lookR y0.2"], ["10:thinks", -0.25, -0.75, "neutral chin lookR y0.2"], ["10:seen", -0.25, -0.75, "shock lookR y0.2"], ["10:before", -0.25, -0.75, "smile raise y0.2"]]); },
// a year ago: an empty office at night, the same numbers, cold coffee
"9 11 lazy warm fade8": (t) => { t.set(room("#5a5468", "#3a3448", [1.2], "#1c2550"), X.counter(2.2, "#4a4458", "#7a7088", 0.8)).cam(1.75, 5.6, 1.6); t.card(X.shadeGlow(), 3.0, [["", -0.4, 1.8, -1.4]], { add: true }); t.card(tubeS("bad"), 0.8, [["", 0.5, 1.2, 0.0]]); t.card(cup, 0.3, [["", -0.68, 1.02, 0.3]]); t.who(RK, [["", -0.2, -0.75, "neutral lookR hold y0.2"], ["12", -0.2, -0.75, "dazed work y0.2"], ["12:find", -0.2, -0.75, "neutral read lookR y0.2"], ["12:why", -0.2, -0.75, "smile lookR raise y0.2"]]); },
// try SCE to aux; what? what?
"10 13 climb cool": (t) => { t.set(ctl(), cons(3)).cam(1.75, 6.0, 1.65); t.many(tubeS("bad"), 0.8, [[-0.6, 2.8, -1.8], [0.4, 2.8, -1.8]]); t.who(RK, [["", 0.7, -0.75, "stern talk L raise y0.2"], ["14", 0.7, -0.75, "stern L nod y0.2"]], 0.96); t.who(FB, [["", 0, -0.75, "neutral R y0.2"], ["14:what", 0, -0.75, "dazed talk R shrug y0.2"], ["15", 0, -0.75, "dazed L point y0.2"]], 0.96); t.who(CT[2], [["", -0.7, -0.75, "neutral phone R y0.2"], ["15:what", -0.7, -0.75, "shock talk phone R y0.2"]], 0.96); },
// up in the cockpit: what is that?
"11 16 stop cool": (t) => { cap(t, () => [20, false]); t.set(seats()).cam(1.75, 5.2, 1.75); t.card(X.shadeGlow("255,80,60"), 3.6, [["", 0, 3.0, -1.1]], { add: true }); crew(t, (i) => [["", "nervous sit phone shiver y0.5"], ["16:whats", i === 1 ? "dazed talk sit shrug shiver y0.5" : i ? "dazed L sit shiver y0.5" : "dazed R sit shiver y0.5"]]); },
// a fuzzy TV in a storm; the box behind it is broken
"12 17 waltz warm fade8": (t) => { t.set(room("#a87858", "#6a4438", [1.2], "#2f3a64"), X.counter(1.7, "#6a4438", "#a8704c", 0.7)).cam(1.65, 5.6, 1.45); t.card(X.shadeGlow("190,220,255"), 2.4, [["", 0.3, 1.6, -1.2]], { add: true }); t.card(tv(true), 1.15, [["", 0.2, 1.35, 0.1]]); t.card(boxP, 0.42, [["", 0.62, 0.95, 0.35], ["18:cable", 0.62, 0.95, 0.35, 1.5, 0, 6]]); t.card(X.zipX, 0.32, [["18:broken", 0.62, 0.95, 0.42]]); t.who(C.DAD, [["", -0.62, 0.7, "dazed R shrug"], ["17:shows", -0.62, 0.7, "neutral R chin"], ["18", -0.62, 0.7, "smile talk R point"]], 0.95); },
// cut-open rocket: engines steady, only one little box blinks red
"13 19 mystery night": (t) => { t.s.backdrop("#1c2550", 40); t.cam(3.0, 10.5, 3.6); rkt(t, 0.72, () => 1.3, -0.25); t.card(boxP, 0.7, [["20", 0.75, 4.4, 0.6]], { bob: 0.04 }); t.card(X.shadeGlow("255,70,60"), 1.6, [["20:box", 0.75, 4.4, 0.3]], { add: true }); t.card(X.tickPic, 0.7, [["19:perfectly", -1.05, 2.6, 0.6], ["20", -1.05, 2.6, 0.6, 0]]); t.card(cable, 1.1, [["21:plugs", 0.75, 3.4, 0.55]]); t.card(boxG, 0.7, [["21:backup", 0.75, 2.4, 0.6]]); },
// one gloved hand finds one switch among hundreds: click
"14 22 tension cool": (t) => { t.s.backdrop("#3a4454"); t.cam(1.8, 5.2, 1.85); t.card(panel, 1.9, [["", 0, 2.3, -0.5]]); t.card(sw(false), 0.42, [["22:where", 0.28, 2.25, -0.4], ["22:click", 0.28, 2.25, -0.4, 0, 0, 1]]); t.card(sw(true), 0.42, [["22:click", 0.28, 2.25, -0.38, 1, 0, 1]]); t.card(X.shadeGlow("130,255,170"), 1.3, [["22:click", 0.28, 2.3, -0.45, 1, 0, 1]], { add: true }); t.who(AS[2], [["", -0.35, 0, "neutral lookR y0"], ["22:remembers", -0.35, 0, "smile R raise y0"], ["22:click", -0.35, 0, "grin raise R y0"]], 0.98); },
// every number comes back: green
"15 23 full cool": (t) => { t.set(ctl(), cons(3)).cam(1.8, 6.4, 1.8); t.many(tubeS("good"), 0.95, [[-0.55, 2.95, -1.8], [0.55, 2.95, -1.8]]); t.card(X.shadeGlow("120,255,170"), 4.4, [["", 0, 2.6, -2]], { add: true }); [FB, RK, CT[2]].forEach((o, i) => t.who(o, [["", -0.72 + i * 0.72, -0.75, "relief_open y0.2"], ["23:number", -0.72 + i * 0.72, -0.75, ["laugh clap R", "grin hips", "laugh cheer"][i] + " y0.2"]], 0.96)); },
// walking on the moon
"16 24 climb night": (t) => { t.s.backdrop("#10142c", 60); t.set(moonG()).cam(1.8, 7.0, 1.8); t.card(earth, 1.1, [["", 0.85, 4.6, -5]]); t.who(AS[0], [["", -1.9, 0.4, "neutral R"], ["24:five", 0.1, 0.4, "grin hop R"], ["24:walking", 0.1, 0.4, "laugh hop wave"]]); t.who(AS[2], [["24:walking", 0.8, -0.6, "smile hop wave"]], 0.9); },
// an empty cup on his desk
"17 25 relief warm fade8": (t) => { t.set(room("#5a5468", "#3a3448", [1.2], "#1c2550"), X.counter(2.2, "#4a4458", "#7a7088", 0.8)).cam(1.75, 5.4, 1.55, { to: ["25:didnt", 1.5, 4.0, 1.25, 40] }); t.card(X.shadeGlow(), 3.0, [["", 0, 1.9, -1.4]], { add: true }); t.card(cup, 0.4, [["", 0.42, 1.08, 0.3]]); t.who(RK, [["", -0.25, -0.75, "neutral read y0.2"], ["25:stayed", -0.25, -0.75, "smile hold y0.2"], ["25:didnt", -0.25, -0.75, "smile lookR hold y0.2"]]); },
});
