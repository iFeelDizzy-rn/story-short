// the map that found a killer: every time comes from the voice.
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
const rap = pic(200, 200, (p) => { for (const a of [-0.9, 0, 0.9]) { const c = Math.cos(a), s = Math.sin(a); p.stroke([[40 + 40 * c, 100 + 60 * s], [40 + 120 * c, 100 + 110 * s]], 24); p.stroke([[42 + 40 * c, 100 + 60 * s], [38 + 118 * c, 100 + 108 * s]], 10, "#ffd23a"); } });
const ribbon = pic(180, 200, (p) => { p.poly(curve([[90, 70], [30, 30], [20, 90], [90, 70]]), "#2f2a38", 8); p.poly(curve([[90, 70], [150, 30], [160, 90], [90, 70]]), "#2f2a38", 8); p.poly([[82, 72], [50, 180], [78, 170], [92, 80]], "#2f2a38", 7); p.poly([[90, 72], [104, 170], [132, 180], [100, 76]], "#2f2a38", 7); p.dot(90, 70, 14, "#4a4458"); });
const lunch = pic(300, 200, (p) => { p.poly([[30, 70], [270, 70], [270, 186], [30, 186]], "#5fa8d8", 11); p.stroke(curve([[110, 70], [120, 34], [180, 34], [190, 70]]), 13); p.dot(150, 128, 20, "#f0c243"); });
const S = C.MAPDOC, fogS = () => new Street("#a8b4a8"), pmp = (x: number, z: number, hd = true) => { const q = new X.PumpG(); q.root.position.set(x, 0, z); q.h.visible = hd; return q; };
const nightS = (t: Tell) => { t.s.backdrop("#2a3560", 20); return new Street("#8a94b8"); };
const mist = (c: string) => pic(256, 256, (p) => { const g = p.g.createRadialGradient(128, 128, 0, 128, 128, 128); g.addColorStop(0, `rgba(${c},0.3)`); g.addColorStop(0.5, `rgba(${c},0.2)`); g.addColorStop(1, `rgba(${c},0)`); p.g.fillStyle = g; p.g.fillRect(0, 0, 256, 256); });
const fog = (t: Tell, y = 1.0, z = 1.0, c = "") => t.many(mist(c || "206,220,204"), 3.2, [[-1.1, y - 0.3, z], [1.0, y, z - 0.2]], "", "", { bob: 0.1, soft: true });
const pail = pic(180, 170, (p) => { p.stroke(curve([[34, 60], [90, 6], [146, 60]]), 9); p.poly([[24, 56], [156, 56], [138, 158], [42, 158]], "#8a94a4", 11); });
const flower = pic(140, 160, (p) => { p.stroke([[70, 90], [70, 154]], 12, "#4f9a4a"); for (let i = 0; i < 6; i++) p.ell(70 + 28 * Math.cos(i * 1.05), 56 + 28 * Math.sin(i * 1.05), 18, 18, "#f0a8c0", 7); p.dot(70, 56, 15, "#f0c243"); });
const study = () => room("#5a4a48", "#3a2e34"), brew = () => room("#b8743a", "#6a3f28", [1.2]), officeR = () => room("#8a8a80", "#55554f", [1.2], "#b8c4b8");
const F3 = C.FOGDOCS;
export const SHOTS = tell({
// night street, one lamp; he walks away with an iron handle; people with buckets watch
"1 1 opening night": (t) => { const p = pmp(0.15, -0.2); const lp = X.lampPost(); lp.position.set(-0.95, 0, -1.6); t.set(nightS(t), p.root, lp).cam(1.7, 6.8, 1.65); dusk(t); t.run((f) => { p.h.visible = f < t.q("1:taking"); }); t.card(X.shadeGlow("255,220,140"), 2.4, [["", -0.95, 3.5, -1.5]], { add: true }); t.who(S, [["", -0.6, 0.3, "stern R push"], ["1:taking", -0.6, 0.3, "stern", { ...A(-46, 78, 54, -10), ...held(1, X.handlePic, 0.36) }]]); t.who(C.LADY, [["", 0.85, 0.3, "neutral L", { ...held(0, pail, 0.26), ...A(-34, 60, 40, 74) }], ["1:handle", 0.85, 0.3, "shock L", { ...held(0, pail, 0.26), ...A(-34, 60, 40, 74) }]], 0.95); },
// fog in the street; dark ribbons on door after door
"2 2 lazy cool flash": (t) => { t.s.backdrop("#a8b8b0"); t.set(fogS()).cam(1.8, 7.4, 1.8); t.who(S, [["", -0.8, 0.4, "neutral R"], ["2:people", 0.1, 0.4, "nervous lookR hold"], ["3", 0.1, 0.4, "nervous low"]]); fog(t); t.many(ribbon, 0.5, [[-1.0, 1.95, -2.4], [0.05, 1.95, -2.4], [1.05, 1.95, -2.4], [-0.5, 2.9, -2.4], [0.6, 2.9, -2.4]], "2:dying", "3:days"); },
// doctors with flowers under their noses
"3 4 stop cool": (t) => { t.s.backdrop("#a8b8b0"); t.set(fogS()).cam(1.8, 6.6, 1.7); F3.forEach((o, i) => t.who(o, [["", -0.75 + i * 0.75, 0, "stern talk nod"], ["4:smell", -0.75 + i * 0.75, 0, "pained", { ...A(-46, 78, 14, -2), ...held(1, flower, 0.24) }]], 0.95)); fog(t, 0.8, 1.2, "190,220,150"); },
// he folds his arms: no
"4 5 mystery cool": (t) => { t.s.backdrop("#a8b8b0"); t.set(fogS()).cam(1.75, 5.2, 1.65); t.who(S, [["", 0, 0, "stern chin"], ["5:believe", 0, 0, "stern shake cross"]]); fog(t, 0.9, 0.9); },
// knock, knock, knock; then a candle and a map
"5 6 climb cool": (t) => { const d = X.doorG("#4f6a5a"); d.root.position.set(0.5, 0, -0.9); t.s.backdrop("#a8b8b0"); t.set(fogS(), d.root).cam(1.75, 5.8, 1.6); t.who(S, [["", -0.4, -0.1, "neutral R push"], ["6:every", -0.4, -0.1, "neutral R hold"]]); t.card(rap, 0.4, [["6:knocks", 0.05, 1.85, 0.1], ["6:every", 0.05, 1.85, 0.1, 0]]); t.run((f) => d.open(0.6 * lin(f, t.q("6:every"), t.q("6:door") + 6))); t.who(C.GRANNY, [["6:every", 0.6, -1.4, "neutral L"]], 0.92); t.cut("6:draws", "warm").set(study(), X.counter(2.4, "#4a3430", "#8a6248", 0.8)).cam(1.75, 5.6, 1.6); t.card(X.shadeGlow(), 3.4, [["", -0.4, 2.0, -1.4]], { add: true }); t.who(S, [["", 0, -0.75, "neutral work y0.2"]]); t.card(X.streetMap(0), 1.0, [["", 0.15, 1.3, 0.1]]); t.card(X.candlePic(0.7), 0.42, [["", -0.62, 1.32, 0.25]]); },
// marks stack up on the paper, and crowd round one spot
"6 7 mystery warm": (t) => { t.set(study()).cam(1.9, 5.8, 1.9, { to: ["8:spot", 2.0, 4.4, 2.05, 40] }); t.card(live(620, 620, (f) => Math.min(20, Math.max(0, Math.floor((20 * (f - t.q("7:every"))) / (t.q("8:spot") - t.q("7:every"))))), (k) => X.streetMap(k * 2, false).fn), 1.9, [["", 0, 2.1, -0.6], ["8:spot", 0, 2.1, -0.6, 0]]); t.card(X.streetMap(40, true), 1.9, [["8:spot", 0, 2.1, -0.6, 1, 0, 1]]); t.card(X.penPic, 0.5, [["", 0.5, 1.7, -0.3, 1, 0.5], ["7:mark", -0.2, 2.2, -0.3, 1, 0.5, 12], ["8:marks", 0.3, 2.5, -0.3, 1, 0.5, 12], ["8:one", 1.6, 1.0, -0.3, 1, 0.5, 14]], { rock: 0.1 }); t.card(X.shadeGlow("255,220,120"), 0.9, [["8:pump", 0, 2.1, -0.4]], { add: true }); },
// next door: a brewery full of cheerful healthy men
"7 9 waltz warm": (t) => { t.set(brew(), X.counter(2.8, "#6a3f28", "#c98a4a", 0.85)).cam(1.75, 6.4, 1.6); C.BREWERS.forEach((o, i) => t.who(o, [["", -0.72 + i * 0.72, -0.75, "laugh y0.2 sway", { ...A(-46, 78, 48, -6), ...held(1, X.mugPic, 0.22) }], ["9:not", -0.72 + i * 0.72, -0.75, "grin y0.2 sway", { ...A(-46, 78, 34, 20), ...held(1, X.mugPic, 0.22) }]], 0.95)); const b = G(); for (const x of [-0.9, 0.9]) cy(b, [[0.45, 0.45, 1.0, x, 2.0, -2.2, "#a8683c"], [0.47, 0.47, 0.1, x, 2.2, -2.2, "#5a4a44"], [0.47, 0.47, 0.1, x, 2.7, -2.2, "#5a4a44"]]); t.set(b); },
// he cannot work it out
"8 10 mystery warm": (t) => { t.set(study(), X.counter(2.4, "#4a3430", "#8a6248", 0.8)).cam(1.7, 5.0, 1.55); t.who(S, [["", 0, -0.75, "dazed chin y0.2"], ["10:why", 0, -0.75, "nervous eyes y0.2"]]); t.card(X.shadeGlow(), 3, [["", -0.4, 2.0, -1.4]], { add: true }); t.card(X.candlePic(0.5), 0.42, [["", -0.55, 1.32, 0.25]]); },
// do you drink from the pump? they laugh and lift their mugs
"9 11 stop warm": (t) => { t.set(brew()).cam(1.75, 6.0, 1.6); t.who(S, [["", -0.65, 0.1, "neutral talk R hold"], ["11:laugh", -0.65, 0.1, "dazed R hold"], ["12:beer", -0.65, 0.1, "shock R up"]]); C.BREWERS.slice(0, 2).forEach((o, i) => t.who(o, [["", 0.15 + i * 0.6, 0 - 0.3 * i, "neutral L", { ...A(-46, 78, 34, 20), ...held(1, X.mugPic, 0.24) }], ["11:laugh", 0.15 + i * 0.6, 0 - 0.3 * i, "laugh L sway belly"], ["12", 0.15 + i * 0.6, 0 - 0.3 * i, "laugh talk L", { ...A(-46, 78, 50, -20), ...held(1, X.mugPic, 0.24) }]], 0.98)); },
// a class: green faces everywhere, one cheerful table
"10 13 waltz day fade8": (t) => { t.p.lt = "warm"; t.set(room("#f0e0b0", "#7ab0a8", [-1.2]), B([[1.35, 0.1, 0.8, -0.62, 0.8, -0.2, "#c98a5a"], [1.2, 0.8, 0.1, -0.62, 0, -0.2, "#a86a40"], [1.0, 0.1, 0.8, 0.68, 0.8, 0.5, "#c98a5a"], [0.9, 0.8, 0.1, 0.68, 0, 0.5, "#a86a40"]])).cam(1.7, 6.8, 1.5); C.PATIENTS.slice(0, 2).forEach((o, i) => t.who(o, [["", -0.9 + i * 0.55, -0.8, (i ? "dazed" : "pained") + " belly y0.15"]], 0.8)); t.who(C.PUPILS[2], [["", 0.42, -0.1, "neutral y0.3"], ["13:except", 0.42, -0.1, "grin y0.3 sway"]], 1.0); t.who(C.PUPILS[1], [["", 0.86, -0.2, "smile y0.3"], ["13:except", 0.86, -0.2, "laugh y0.3 sway"]], 1.0); t.card(lunch, 0.42, [["13:table", 0.62, 1.05, 0.75]]); t.card(X.shadeGlow("255,240,150"), 2.2, [["15", 0.64, 1.3, -1.2]], { add: true }); t.card(X.soupPic, 0.34, [["", -0.62, 1.0, 0.1], ["14:ate", -0.62, 1.0, 0.1, 1.2]]); },
// the officials: he unrolls the map; it is in the water
"11 16 stop cool": (t) => { t.set(officeR(), X.counter(2.8, "#4f4a44", "#8a8478", 0.85)).cam(1.8, 6.6, 1.65); F3.forEach((o, i) => t.who(o, [["", -0.72 + i * 0.72, -0.75, "stern hold y0.2"], ["18", -0.72 + i * 0.72, -0.75, ["stern shake", "dazed shrug", "stern lookR"][i] + " y0.2"], ["19", -0.72 + i * 0.72, -0.75, ["dazed chin", "dazed shrug", "dazed eyes"][i] + " y0.2"]], 0.95)); t.card(X.streetMap(40, true), 0.8, [["", -2, 1.25, 0.4], ["16:map", -0.1, 1.25, 0.4, 1, 0, 14]]); t.who(S, [["", -2.2, 0.8, "stern R"], ["16:takes", 0.75, 0.8, "stern L point"], ["17", 0.75, 0.8, "stern talk L pointL"], ["18", 0.75, 0.8, "nervous L hang"]], 0.92); },
// the handle comes off
"12 20 tension cool": (t) => { t.s.backdrop("#a8b8b0"); const p = pmp(0.35, 0); t.set(fogS(), p.root).cam(1.6, 5.4, 1.4); t.run((f) => { p.h.visible = f < t.q("20:handle"); }); t.who(F3[1], [["", -0.45, 0.1, "stern R push shiver"], ["20:handle", -0.45, 0.1, "dazed R", { ...A(-46, 78, 60, 0), ...held(1, X.handlePic, 0.36) }]]); fog(t, 0.6, 1.0); },
// first sunrise over an empty quiet street
"13 21 relief golden": (t) => { const p = pmp(0, -0.4, false); t.set(new Street(), p.root).cam(1.8, 8.4, 1.8); t.card(X.shadeGlow("255,225,150"), 5, [["", 0.5, 3.6, -2]], { add: true }); t.who(S, [["", -0.8, 0.5, "neutral R"], ["21:stops", -0.8, 0.5, "relief R hold"]], 0.95); },
// fog again: squeak, the handle goes back; he watches from across the road
"14 22 lazy cool fade8": (t) => { t.s.backdrop("#a8b8b0"); const p = pmp(0.05, -0.6, false); t.set(fogS(), p.root).cam(1.75, 7.4, 1.7); t.run((f) => { p.h.visible = f >= t.q("22:put"); p.h.rotation.z = f < t.q("22:right") ? 0 : 0.35 * Math.sin((f - t.q("22:right")) * 0.4); }); t.who(F3[0], [["", -0.5, -1.6, "stern R cross"], ["22:wrong", -0.5, -1.6, "stern R shake"]], 0.95); t.who(F3[1], [["", 0.95, -0.4, "neutral L", { ...A(-60, 0, 46, 78), ...held(0, X.handlePic, 0.34) }], ["22:put", 0.95, -0.4, "stern L pushL"]], 0.95); t.who(S, [["", -0.85, 1.0, "dazed R hang"], ["22:back", -0.85, 1.0, "dazed F low"]], 0.95); fog(t, 0.6, 1.5); },
});
