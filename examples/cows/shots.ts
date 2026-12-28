// the cows with eyes on their butts: every time comes from the voice.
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
const F = C.COWMEN, plain = (o = {}) => new Land({ ground: "#e0b860", hill: "#c89a50", wood: false, fence: false, ...o });
const butt = (m: 0 | 1 | 2, col = "#c98a5a", key: (f: number) => number = (f) => Math.floor(f / 7) % 6) => live(360, 460, key, (k) => X.cowButt(m, col, { tail: Math.sin(k * 1.05), shut: m === 2 && k === 5 }).fn);
const L = (o: Parameters<typeof X.lion>[0] = {}) => live(520, 340, (f) => Math.floor(f / 3) % 12, (k) => X.lion({ ...o, step: k * 0.52 }).fn);
const torch = pic(140, 260, X.matchPic().at(1));
const grass = pic(900, 260, (p) => { for (let i = 0; i < 60; i++) { const x = 10 + i * 15, h = 90 + 130 * hash(i); p.poly([[x - 12, 256], [x + 14 * (hash(i, 2) - 0.5), 256 - h], [x + 12, 256]], i % 2 ? "#c89a3a" : "#dcb452", 5); } });
const cols = ["#c98a5a", "#8a5a40", "#e8d8c0", "#a86a48"];
export const SHOTS = tell({
// a lion creeps through the grass toward a cow's behind, which stares at him
"1 1 opening golden": (t) => { t.set(plain()).cam(1.7, 6.4, 1.5); t.card(butt(0), 1.9, [["", 0.35, 1.0, -0.2], ["1:butts", 0.35, 1.0, -0.2, 0, 0, 4]]); t.card(butt(2), 1.9, [["1:butts", 0.35, 1.0, -0.2, 1, 0, 1]]); t.who(F[0], [["", -0.6, -0.1, "stern R push"], ["1:butts", -0.6, -0.1, "smile R push"], ["1:stops", -2.8, -0.1, "smile"]]); t.card(L({ flip: true }), 1.5, [["1:it", -2.4, 0.5, 0.8], ["1:it+1", -0.75, 0.5, 0.8, 1, 0, 26]]); t.card(grass, 3.4, [["", 0, 0.2, 2.35]], { rock: 0.01 }); },
// every evening the cows come home; one place stays empty
"2 2 calm golden flash": (t) => { t.set(plain()).cam(2.2, 8.4, 1.8); t.obj(X.hut(), [["", -1.6, 0, -3.4]]); t.many((i) => X.cowSide(true, cols[i % 4]), 1.6, [[-0.9, 0.62, -0.8], [0.55, 0.62, -0.6], [-0.3, 0.62, 0.7]], "", "", { rock: 0.02 }); t.who(F[0], [["", 0.95, 0.6, "smile L point"], ["2:some", 0.95, 0.6, "nervous L chin"], ["2:dont", 0.95, 0.6, "nervous lookR eyes"]], 0.92); },
// eyes in the dark grass
"3 3 tension night": (t) => { t.s.backdrop("#1c2550", 40); t.set(plain({ ground: "#4a5a80", hill: "#34406a" })).cam(1.5, 6.2, 1.5); t.card(L({ up: true }), 2.0, [["", 0, 0.75, -0.6]]); t.card(grass, 3.4, [["", 0, 0.3, 0.6]], { rock: 0.012 }); },
// farmers with torches go after them; a row of lion pictures gets crossed out
"4 4 chase night": (t) => { t.s.backdrop("#2a3060", 40); t.set(plain({ ground: "#4a5a80", hill: "#34406a" })).cam(1.8, 7.0, 1.7); [F[0], F[1], C.FARMER45].forEach((o, i) => { t.who(o, [["", -2.8 + i * 0.75, 0.3 - 0.3 * i, "stern run R"], ["+2", -0.75 + i * 0.75, 0.3 - 0.3 * i, "stern R raise", { ...A(-46, 78, 58, -20), ...held(1, torch, 0.4) }]], 0.95); }); t.cut("5", "warm").set(room("#a87850", "#6a4430")).cam(1.8, 6.0, 1.9); const fr = pic(300, 300, (p) => { p.poly([[12, 12], [288, 12], [288, 288], [12, 288]], "#8a5638", 12); p.poly([[38, 38], [262, 38], [262, 262], [38, 262]], "#f4e6c4", 7); Q.T(p, 46, 66, 0.4, X.lion({ up: true }).fn); }); const at: [number, number, number][] = [[-0.6, 2.7, -1.9], [0.0, 2.7, -1.9], [0.6, 2.7, -1.9], [-0.6, 2.0, -1.9], [0.0, 2.0, -1.9], [0.6, 2.0, -1.9]]; t.many(fr, 0.56, at); t.many(X.zipX, 0.5, at.slice(0, 5).map(([x, y]) => [x, y, -1.8]), "5:arent", "5:left"); t.who(C.LIONMAN, [["", 0, 0.2, "nervous up"], ["5:left", 0, 0.2, "nervous low"]], 0.8); },
// the scientist behind a bush watches; the lion creeps closer
"5 6 sneaky day": (t) => { t.set(plain()).cam(1.7, 7.0, 1.5); t.who(C.LIONMAN, [["", -0.75, -1.6, "neutral hold y0.1"], ["6:watches", -0.75, -1.6, "neutral eyes lookR y0.1"]], 0.95); t.card(X.antelope(false, true), 1.5, [["", 0.72, 0.78, -0.4]], { rock: 0.01 }); t.card(L({ flip: true }), 1.45, [["6:lion", -2.6, 0.5, 0.7], ["6:lion+1", -1.0, 0.5, 0.7, 1, 0, 30], ["7:closer", -0.75, 0.5, 0.7, 1, 0, 14], ["7:closer#2", -0.45, 0.5, 0.7, 1, 0, 14]]); t.card(grass, 3.6, [["", 0, 0.2, 1.3]], { rock: 0.01 }); },
// the antelope turns its head; the lion freezes, then leaves
"6 8 stop day": (t) => { t.set(plain()).cam(1.6, 6.2, 1.4); t.card(X.antelope(false, true), 1.6, [["", 0.6, 0.82, -0.3], ["8:turns", 0.6, 0.82, -0.3, 0, 0, 2]]); t.card(X.antelope(true, true), 1.6, [["8:turns", 0.6, 0.82, -0.3, 1, 0, 1]]); t.card(X.lion({ flip: true, up: true }), 1.45, [["", -0.45, 0.5, 0.6], ["9", -0.45, 0.5, 0.6, 0, 0, 2]]); t.card(L({ sad: true }), 1.45, [["9", -0.45, 0.5, 0.6, 1, 0, 1], ["9:walks", -3.0, 0.5, 0.6, 1, 0, 40]]); },
// paint a face on your cow; farmer, cow and brush look at each other
"7 10 waltz day": (t) => { t.set(plain({ barn: true })).cam(1.75, 6.6, 1.5); const brush = pic(70, 260, (p) => { p.band([[35, 100], [35, 250]], "#a87048", 16, 8); p.poly(curve([[14, 100], [20, 30], [35, 8], [50, 30], [56, 100]]), "#2b2230", 7); }); t.card(X.cowSide(), 1.9, [["", 0.05, 0.75, -0.7]], { rock: 0.012 }); t.who(C.LIONMAN, [["", -1.9, 0.5, "smile R"], ["10:goes", -0.75, 0.5, "smile R hold"], ["11", -0.75, 0.5, "grin talk R", { ...A(-46, 78, 56, 0), ...held(1, brush, 0.24) }], ["12", -0.75, 0.5, "nervous R", { ...A(-46, 78, 50, 20), ...held(1, brush, 0.24) }], ["13", -0.75, 0.5, "smile talk R", { ...A(-46, 78, 70, 30), ...held(1, brush, 0.24, 0, 1.2) }]]); t.who(F[0], [["", 0.78, 0.5, "neutral L hips"], ["11:face", 0.78, 0.5, "dazed L"], ["12", 0.78, 0.5, "stern talk L point"], ["13", 0.78, 0.5, "dazed lookL chin"]]); },
// why would that work
"8 14 mystery day": (t) => { t.set(plain()).cam(1.6, 5.6, 1.45); t.who(F[1], [["", -0.55, 0, "dazed chin R"]]); t.card(butt(0, "#e8d8c0"), 1.5, [["", 0.45, 0.85, 0]]); },
// hallway: tiptoe behind a friend with hands up; "I can see you"
"9 15 sneaky cool fade8": (t) => { t.set(room("#8a9ab8", "#5a6484", [])).cam(1.7, 5.8, 1.5); t.who(C.PUPILS[3], [["", 0.55, 0, "neutral R phone"], ["16:he", 0.55, 0, "smile_closed R phone talk"], ["17", 0.55, 0, "smile R phone"]], 1.05); t.who(C.PUPILS[0], [["", -1.6, 0.3, "grin R raise"], ["15:sneaking", -0.45, 0.3, "grin R up"], ["16:up", -0.3, 0.3, "laugh R up"], ["16:i", -0.3, 0.3, "shock R up"], ["17", -0.3, 0.3, "dazed hang"], ["17:jump", -0.3, 0.3, "nervous shrug"]], 1.05); },
// same pose, but it is the lion; the painted cow looks back; plan torn up
"10 18 stop golden": (t) => { t.set(plain()).cam(1.6, 6.0, 1.45); t.card(X.lion({ flip: true, up: true }), 1.7, [["", -0.4, 0.62, 0.5], ["19:looking", -0.4, 0.62, 0.5, 0, 0, 2]]); t.card(X.lion({ flip: true, sad: true }), 1.7, [["19:looking", -0.4, 0.56, 0.5, 1, 0, 1]]); t.card(butt(0), 1.7, [["", 0.55, 0.92, -0.5], ["19", 0.55, 0.92, -0.5, 0, 0, 3]]); t.card(butt(2), 1.7, [["19", 0.55, 0.92, -0.5, 1, 0, 1]]); t.card(X.zipX, 0.6, [["19:ruined", -0.45, 2.1, 0.5]]); },
// three groups: nothing, X, eyes
"11 20 climb day": (t) => { t.set(plain(), X.fenceG()).cam(1.9, 7.6, 1.7); t.obj(B([[0.1, 1.2, 3, -0.45, 0, -0.6, "#c08858"], [0.1, 1.2, 3, 0.45, 0, -0.6, "#c08858"]]), [["", 0, 0, 0]]); t.card(butt(0, cols[3]), 1.15, [["20:some", -0.85, 0.7, 0.4]]); t.card(butt(1, cols[2]), 1.15, [["21", 0, 0.7, 0.4]]); t.card(butt(2, cols[0]), 1.15, [["22", 0.85, 0.7, 0.4]]); t.who(C.LIONMAN, [["", -0.4, -1.4, "smile hold y0.55"], ["20:some", -0.4, -1.4, "neutral lookL y0.55"], ["21", -0.4, -1.4, "neutral F y0.55"], ["22", -0.4, -1.4, "grin lookR y0.55"]], 0.9); t.who(F[1], [["", 0.5, -1.5, "smile work y0.55"]], 0.9); },
// marks on a board: fifteen, four, none
"12 23 stop day": (t) => { t.set(plain(), B([[2.2, 2.5, 0.1, 0, 0.8, -0.9, "#8a5638"], [2.0, 2.3, 0.1, 0, 0.9, -0.84, "#3a4a44"], [0.14, 0.9, 0.12, -0.9, 0, -0.9, "#6a4530"], [0.14, 0.9, 0.12, 0.9, 0, -0.9, "#6a4530"]])).cam(1.9, 6.2, 1.8); const r = (y: number, m: 0 | 1 | 2, c: string, w: string) => t.card(butt(m, c), 0.58, [[w, -0.68, y, -0.65]]); r(2.75, 0, cols[3], "23"); t.card(X.tally(15, "#fbf6ea"), 1.1, [["23:fifteen", 0.3, 2.75, -0.7]]); r(2.0, 1, cols[2], "24"); t.card(X.tally(4, "#fbf6ea"), 1.1, [["24:four", 0.3, 2.0, -0.7]]); r(1.25, 2, cols[0], "25"); t.who(C.LIONMAN, [["", 0.85, 0.6, "neutral L"], ["25:zero", 0.85, 0.6, "grin cheer"]], 0.8); t.card(pic(200, 200, (p) => { p.stroke(curve([[100, 30], [160, 60], [170, 130], [100, 172], [30, 130], [40, 60], [100, 30]]), 34); p.stroke(curve([[100, 30], [160, 60], [170, 130], [100, 172], [30, 130], [40, 60], [100, 30]]), 18, "#7affa0"); }), 0.5, [["25:zero", 0.15, 1.25, -0.65]]); },
// the herd walks into the sunset, all the eyes on us
"13 26 relief golden": (t) => { t.set(plain()).cam(1.8, 8.0, 1.7); t.card(X.shadeGlow("255,210,110"), 6, [["", 0.4, 3.0, -5]], { add: true }); const at: [number, number, number][] = [[-1.0, 1.05, -2.6], [0.1, 1.05, -2.8], [1.1, 1.05, -2.5], [-0.5, 0.95, -1.0], [0.65, 0.95, -0.8]]; at.forEach(([x, y, z], i) => t.card(live(360, 460, (f) => Math.floor((f + i * 17) / 6) % 11, (k) => X.cowButt(2, cols[i % 4], { tail: Math.sin(k * 0.57), shut: k === 5 }).fn), 1.6, [["", x, y, z], ["26:eightythree", x, y + 0.05, z - 0.8, 1, 0, 120]], { rock: 0.025 })); t.card(L({ sad: true }), 1.2, [["26:not", 0.75, 0.42, 1.1], ["26:not+2", 2.6, 0.42, 1.1, 1, 0, 60]]); },
});
