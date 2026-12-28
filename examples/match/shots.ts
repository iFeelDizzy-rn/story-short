// the man who fought fire with a match: every time comes from the voice.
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
const mt = pic(140, 260, X.matchPic().at(1)), mo = pic(140, 260, X.matchPic(false).at(9)), gs = pic(420, 400, gust);
const lighter = pic(120, 200, (p) => { p.poly([[24, 70], [96, 70], [96, 188], [24, 188]], "#3f6ab0", 10); p.poly([[34, 40], [86, 40], [86, 70], [34, 70]], "#b8c0cc", 8); });
const slope = () => { const g = G(); add(g, new THREE.PlaneGeometry(300, 120).rotateX(-Math.PI / 2).translate(0, -3, -20), lam({ color: "#c8a048" }), false); add(g, new THREE.BoxGeometry(40, 10, 12).translate(0, -5, 0).rotateZ(0.4).translate(0.2, 2.25, -4.6), lam({ color: "#dcbc60" })); return g; };
const field = pic(700, 1000, (p) => { p.poly([[0, 0], [700, 0], [700, 1000], [0, 1000]], "#e0bc58", 0); for (let i = 0; i < 220; i++) { const x = 700 * hash(i), y = 1000 * hash(i, 2); p.stroke([[x, y], [x + 8, y - 20]], 5, i % 2 ? "#c89a3a" : "#ecd070"); } });
const hole = pic(500, 460, (p) => { const q: P2[] = []; for (let i = 0; i < 22; i++) { const a = i * 0.2856, r = 1 - 0.1 * hash(i, 5); q.push([250 + 230 * r * Math.cos(a), 230 + 205 * r * Math.sin(a)]); } p.poly(curve([...q, q[0]]), "#3a3236", 10); for (let i = 0; i < 40; i++) p.dot(90 + 320 * hash(i), 80 + 300 * hash(i, 2), 5, "#5a5054"); });
const ring = pic(500, 460, (p) => { p.g.strokeStyle = "#ffe08a"; p.g.lineWidth = 12; p.g.beginPath(); p.g.ellipse(250, 230, 236, 214, 0, 0, 6.3); p.g.stroke(); });
const D = C.FIREBOSS, CW = C.FIRECREW, hill = () => X.peaks("#d8b050", "#c8a048", "#dcbc60");
const fl = live(200, 300, (f) => Math.floor(f / 3) % 6, (k) => (p) => { const w = (i: number) => 10 * Math.sin(k * 1.05 + i); p.poly(curve([[100, 290], [44, 274], [20, 214], [38, 150], [62 + w(1), 104], [74, 132], [96 + w(2), 24], [122, 84], [140 + w(3), 150], [156, 128], [182, 206], [160, 272], [100, 290]]), "#f0702a", 7); p.poly(curve([[100, 284], [64, 262], [56, 216], [84 + w(4), 138], [116, 180], [142, 222], [134, 266], [100, 284]]), "#ffd24a", 0); });
/** a wall of fire: n tongues, height k, optional gap round x 0 */
const wall = (t: Tell, z: number, size: number, n = 9, gap = 0, y = 0, w = "", keyTo: [string, number] | null = null) => { for (let i = 0; i < n; i++) { const x = (-n / 2 + 0.5 + i) * size * 0.42, s = 0.8 + 0.5 * hash(i, 3); if (Math.abs(x) < gap) continue; t.card(fl, size * s, [[w, x, y + size * s * 0.7, z - 0.1 * (i % 3)], ...(keyTo ? [[keyTo[0], x, y + keyTo[1] + size * s * 0.7, z - 0.1 * (i % 3), 1, 0, 60] as [string, number, number, number, number, number, number]] : [])]); } t.card(X.shadeGlow("255,120,40"), size * 5, [[w, 0, y + size, z - 0.6]], { add: true }); };
const black = (r: number) => { const g = G(); add(g, new THREE.CircleGeometry(r, 48).rotateX(-Math.PI / 2).translate(0, 0.02, 0), lam({ color: "#3a3236" }), false); return g; };
const smoke = (t: Tell, y: number, z: number) => t.many(X.cloudy("#8a7a78"), 3.4, [[-1.6, y, z], [1.4, y + 0.6, z - 0.3], [0, y + 1.4, z - 0.6]], "", "", { bob: 0.12 });
const fsky = (t: Tell) => t.s.backdrop("#e8925a");
export const SHOTS = tell({
// a wall of flame behind; in front one man strikes one tiny match
"1 1 opening golden": (t) => { fsky(t); t.set(hill()).cam(1.7, 6.6, 1.8); wall(t, -5, 2.4); smoke(t, 6.2, -6); t.who(D, [["", -0.6, 0.2, "nervous run R"], ["1:stopped", 0, 0.2, "stern hang"], ["1:lit", 0, 0.2, "stern", { ...A(-46, 78, 52, -4), ...held(1, mt, 0.3) }]], 1, (f) => (f < t.q("1:stopped") - 3 ? RUN(f, 1) : {})); t.card(X.shadeGlow("255,200,90"), 1.0, [["1:lit", 0.45, 1.55, 0.4]], { add: true }); },
// the crew on the slope; the wind turns
"2 2 calm day flash": (t) => { t.set(hill()).cam(2.0, 7.6, 1.9); t.who(D, [["", 0, 0.7, "neutral hips"], ["2:wind", 0, 0.7, "nervous lookL up"]], 0.98); CW.slice(0, 3).forEach((o, i) => t.who(o, [["", -0.85 + i * 0.85, -0.6, "neutral hold"], ["2:wind", -0.85 + i * 0.85, -0.6, "nervous lookL"]], 0.92)); t.card(gs, 0.9, [["2:wind", -2, 3.3, 0], ["2:wind+1", 1.6, 3.5, 0, 1, 0, 50]]); },
// they climb, the fire climbs faster
"3 3 chase golden": (t) => { fsky(t); t.set(slope()).cam(2.6, 10.5, 3.2); const P = [[-0.9, 1.9], [-0.1, 2.5], [0.7, 3.1], [1.3, 3.6]]; [D, ...CW.slice(0, 3)].forEach((o, i) => t.who(o, [["", P[i][0] - 1.3, 0, `nervous march R y${(P[i][1] - 0.95).toFixed(2)}`], ["+1", P[i][0], 0, `pained march R y${P[i][1].toFixed(2)}`], ["3:tops", P[i][0], 0, `nervous march R y${P[i][1].toFixed(2)}`]], 0.7)); for (let i = 0; i < 7; i++) { const x = -3.4 + i * 0.42; t.card(fl, 1.5, [["", x - 1.4, 0.9 + (x - 1.4) * 0.42 + 1.0, 0.7 - 0.1 * i], ["3:climbing", x + 0.3, 0.9 + (x + 0.3) * 0.42 + 1.3, 0.7 - 0.1 * i, 1.15, 0, 70]]); } smoke(t, 7.2, -4); },
// he looks back, looks up, and stops
"4 4 tension golden": (t) => { fsky(t); t.set(hill()).cam(1.7, 5.0, 1.65); wall(t, -5, 2.2); t.who(D, [["", 0, 0, "nervous lookL chin"], ["4:math", 0, 0, "nervous lookR chin"], ["4:stops", 0, 0, "stern hang"]]); },
// match, spark, the grass in front burns in a small ring
"5 5 stop golden": (t) => { fsky(t); t.set(hill()).cam(1.6, 6.2, 1.4); wall(t, -6, 2.2); t.who(D, [["", -0.45, 0, "stern R", { ...A(-46, 78, 56, 0), ...held(1, mt, 0.3) }], ["5:sets", -0.45, 0, "stern R", { ...A(-46, 78, 60, 60), ...held(1, mt, 0.3, 0, 1.2) }], ["5:grass", -0.45, 0, "stern R hang"]]); [[0.35, 0.5], [0.7, 0.6], [0.55, 0.9], [0.95, 0.3], [0.2, 0.95]].forEach(([x, z], i) => t.card(fl, 0.5 + 0.1 * (i % 2), [[["5:sets", "5:fire", "5:grass", "5:right", "5:front"][i], x, 0.36, z]])); },
// sooty faces, wide eyes; he waves them in; they run past on both sides
"6 6 stop golden": (t) => { fsky(t); t.set(hill()).cam(1.8, 7.0, 1.6); wall(t, -5, 2.2); for (let i = 0; i < 6; i++) t.card(fl, 0.5, [["", -0.9 + i * 0.36, 0.34, 1.3]]); t.who(D, [["", 0, 0.5, "stern hang"], ["7", 0, 0.5, "stern talk wave"], ["7:up", 0, 0.5, "shock talk cheer"]]); CW.slice(0, 2).forEach((o, i) => t.who(o, [["", i ? 0.8 : -0.8, -0.4, "shock " + (i ? "L" : "R") + " oops"], ["7", i ? 0.8 : -0.8, -0.4, "nervous " + (i ? "L" : "R") + " hang"]], 0.92)); },
// one of them shouts and runs; the others stream past
"7 8 chase golden": (t) => { fsky(t); t.set(hill()).cam(1.8, 7.0, 1.6); wall(t, -5, 2.4); t.who(D, [["", 0, -0.5, "nervous R beg"], ["9", 0, -0.5, "nervous lookR raise"], ["9:past", 0, -0.5, "nervous hang"]]); t.who(CW[0], [["", -0.65, 0.6, "stern talk R raise"], ["8:getting", 3.0, 0.7, "stern run R"]]); t.who(CW[1], [["", -2.6, 0.9, "nervous run R"], ["9", 3.2, 1.0, "nervous run R"]], 0.95); t.who(CW[2], [["", -3.0, 0.2, "nervous run R"], ["9:run", 3.2, 0.3, "nervous run R"]], 0.95); },
// a quiet dark table; a burned down candle; a lighter clicks and nothing happens
"8 10 waltz warm fade8": (t) => { t.set(room("#5a4438", "#3a2a28"), X.counter(2.4, "#5a3a2c", "#8a6248", 0.8)).cam(1.6, 5.2, 1.35); t.who(C.TEACHER, [["", -0.45, -0.75, "neutral chin R y0.15"], ["12", -0.45, -0.75, "neutral R y0.15", { ...A(-46, 78, 60, 20), ...held(1, lighter, 0.26) }], ["13", -0.45, -0.75, "dazed R y0.15", { ...A(-46, 78, 60, 20), ...held(1, lighter, 0.26) }]]); t.card(X.candlePic(0.9, true), 0.75, [["", 0.42, 1.62, 0.25], ["11:already", 0.42, 1.62, 0.25, 0, 0, 3]]); t.card(X.candlePic(0.04, false), 0.75, [["11:already", 0.42, 1.62, 0.25, 1, 0, 1]]); t.card(X.shadeGlow(), 2.0, [["", 0.42, 1.8, -1.3], ["11:already", 0.42, 1.8, -1.3, 0]], { add: true }); t.card(fl, 0.2, [["12:lighter", 0.13, 1.75, 0.3], ["13", 0.13, 1.75, 0.3, 0]]); },
// from above: a black hole in a yellow field, the big fire comes
"9 14 stop day": (t) => { t.s.backdrop("#dcb452"); t.cam(2.0, 7.0, 2.0); t.card(field, 4.6, [["", 0, 2.0, -0.6]]); t.card(hole, 2.0, [["", 0, 1.6, -0.3, 0.25], ["14:already", 0, 1.6, -0.3, 1, 0, 40]]); for (let i = 0; i < 9; i++) t.card(fl, 0.9, [["", -1.5 + i * 0.37, 5.6, 0], ["14:cant", -1.5 + i * 0.37, 4.6 - 0.1 * (i % 2), 0, 1, 0, 60], ["15", -1.5 + i * 0.37, 3.35 + (Math.abs(i - 4) > 2 ? -0.9 : 0), 0, 1, 0, 50]]); t.card(ring, 2.3, [["16:hole", 0, 1.6, -0.2]]); },
// he walks into the black, lies face down and holds on
"10 17 tension golden": (t) => { fsky(t); t.set(hill(), black(2.6)).cam(1.7, 6.8, 1.6); wall(t, -5, 2.6); t.who(D, [["", -0.6, 0.4, "stern R"], ["17:walks", 0, 0.4, "stern R"], ["17:face", 0, 0.4, "pained rot-88 y0.44 eyes"], ["17:holds", 0, 0.4, "pained rot-88 y0.44 ears"]]); },
// everything orange, then white
"11 18 stop golden quiet": (t) => { fsky(t); t.set(hill(), black(2.2)).cam(1.7, 7.2, 1.7); wall(t, -2.4, 2.8); wall(t, -1.2, 2.2, 11); t.who(D, [["", 0, 0.4, "pained rot-88 y0.44 ears"]]); t.card(X.shadeGlow("255,150,60"), 12, [["18:hits", 0, 2, 1.6]], { add: true }); },
// the flames split and pass on both sides
"12 19 stop golden": (t) => { fsky(t); t.set(hill(), black(2.2)).cam(1.9, 8.4, 1.8); wall(t, -1.6, 1.9, 13, 1.1); for (const s of [-1, 1]) for (let i = 0; i < 4; i++) t.card(fl, 1.4, [["", s * (1.25 + 0.12 * i), 1.0, -1.2 + i * 0.7]]); t.who(D, [["", 0, 0.4, "pained rot-88 y0.44 ears"]]); },
// grey silence; he stands up alone
"13 20 mystery cool fade8": (t) => { t.s.backdrop("#b8b4b8"); t.set(X.peaks("#8a8488", "#7a7478", "#968e90")).cam(1.8, 7.4, 1.7).card(X.flakes("90,84,88"), 5, [["", 0, 2, 1.2]], { soft: true }); t.who(D, [["", 0, 0.3, "pained rot-88 y0.44 ears"], ["20:stands", 0, 0.3, "nervous low y0"]]); },
// he looks over the empty hill; hat to his chest
"14 21 lazy cool": (t) => { t.s.backdrop("#c4c0c4"); t.set(X.peaks("#8a8488", "#7a7478", "#968e90")).cam(2.2, 11, 2.4); t.card(X.shadeGlow("255,245,220"), 5, [["", 0.4, 4.6, -3]], { add: true }); t.who(D, [["", 0, 0.3, "nervous lookL hang"], ["21:made", 0, 0.3, "nervous low"]], 0.95); },
// one burned match in his hand
"15 22 relief cool": (t) => { t.s.backdrop("#c4c0c4"); t.set(X.peaks("#8a8488", "#7a7478", "#968e90")).cam(1.75, 5.2, 1.65); t.card(X.shadeGlow("255,245,220"), 4, [["", 0.4, 3.0, -2]], { add: true }); t.who(D, [["", 0, 0, "neutral low"], ["23", 0, 0, "neutral", { ...A(-46, 78, 40, 6), ...held(1, mo, 0.3) }], ["23:hill", 0, 0, "neutral up lookR", { ...A(-46, 78, 30, 50), ...held(1, mo, 0.3) }]]); },
});
