// the holes that werent there: every time comes from the voice.
import * as THREE from "three";
import * as C from "./cast";
import { V, add, bar, glow, hash, lam, lin, mixN, sm } from "./kit";
import type { P2, Pen } from "./look/toon";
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
const plate = pic(300, 200, (p) => { p.poly([[14, 60], [250, 30], [286, 140], [40, 176]], "#8a94a4", 12); for (const [x, y] of [[42, 78], [236, 54], [258, 128], [60, 152]]) p.dot(x, y, 9, "#d8e0e8"); });
const trainPic = pic(520, 340, (p) => { p.poly([[210, 70], [470, 70], [470, 240], [210, 240]], "#3f6a9a", 13); p.poly([[60, 140], [210, 140], [210, 240], [60, 240]], "#4a7aaa", 13); p.poly([[90, 60], [140, 60], [134, 140], [96, 140]], "#2f2a38", 10); p.poly([[330, 96], [440, 96], [440, 160], [330, 160]], "#a8d8ec", 8); p.poly([[190, 50], [490, 50], [490, 78], [190, 78]], "#c2503c", 9); for (const x of [110, 200, 320, 420]) { p.ell(x, 258, 40, 40, "#c2503c", 10); p.ell(x, 258, 12, 12, "#f0c243", 5); } p.poly([[60, 240], [14, 290], [60, 290]], "#5a6474", 9); });
const M = C.NUMBERMAN, OF = [C.GENERALS[0], C.EMU_MAJOR, C.GENERALS[1]];
const runway = () => new Land({ ground: "#a8b0a8", hill: "#8a9ab0", wood: false, fence: false });
const mapRoom = () => room("#6a5a4a", "#3f342c");
const ward = () => room("#d8e8e4", "#7aa8a0", [-1.2]);
const plane = (d: number, o: Parameters<typeof X.bomber>[1] = {}) => X.bomber(d, o);
const cast = (arm: boolean) => pic(140, 140, (p) => { p.poly(curve(arm ? [[20, 40], [110, 30], [124, 70], [110, 110], [24, 100], [20, 40]] : [[40, 14], [100, 14], [104, 126], [36, 126], [40, 14]]), "#fbf6ea", 10); for (let i = 0; i < 3; i++) p.stroke(arm ? [[40 + i * 28, 38], [48 + i * 28, 102]] : [[40, 40 + i * 30], [100, 34 + i * 30]], 5, "#b8c8c8"); });
export const SHOTS = tell({
// a bomber full of holes; a small man points at the clean spots
"1 1 opening day": (t) => { t.set(runway()).cam(1.9, 7.6, 2.0); t.card(plane(1), 2.6, [["", 0, 2.4, -1.2]]); t.who(OF[0], [["", -0.75, 0.5, "stern raise"], ["1:else", -0.75, 0.5, "dazed R"]], 0.92); t.who(M, [["", 0.7, 0.5, "neutral lookL hold"], ["1:armor", 0.7, 0.5, "neutral raiseL up"], ["1:else", 0.7, 0.5, "smile talk raiseL"]], 0.92); },
// war: bombers fly in, fewer come out
"2 2 calm storm flash": (t) => { t.s.backdrop("#8a9ab8"); t.set(new Land({ ground: "#8a9a70", hill: "#6a7a8a", wood: false, fence: false })).cam(2.4, 10, 3.8); for (let i = 0; i < 5; i++) t.card(X.sidePlane({}), 1.5, [["", 4 + i * 1.2, 4.8 + 0.9 * (i % 3), -1 - 0.2 * i], ["+1", -1.6 + i * 0.8, 4.8 + 0.9 * (i % 3), -1 - 0.2 * i, 1, 0, 50], ...(i % 2 ? [["2:getting", -2.6 + i * 0.8, 5.0 + 0.9 * (i % 3), -1 - 0.2 * i, 0, 0, 24] as [string, number, number, number, number, number, number]] : [])], { bob: 0.05 }); t.card(X.cloudy("#c8d0dc"), 2.0, [["", -0.8, 4.2, 0.2], ["+1", 0.4, 4.2, 0.2, 1, 0, 150]]); t.card(X.cloudy("#dfe4ec"), 2.4, [["", 1.2, 6.9, 0.1]]); },
// plates bolted on everywhere: too heavy, it cannot lift
"3 3 stop day": (t) => { t.set(runway()).cam(1.8, 7.0, 1.8); t.card(plane(0), 2.3, [["", 0, 2.3, -1.0], ["4", 0, 2.3, -1.0, 0, 0, 2]]); const c = t.card(plane(0, { plates: true }), 2.3, [["4", 0, 2.3, -1.0, 1, 0, 1], ["4:plane", 0, 2.6, -1.0, 1, 0, 8], ["4:fly", 0, 1.75, -1.0, 1, 0.04, 5]]); t.run((f) => { if (f > t.q("4:plane") && f < t.q("4:fly")) c.mesh.position.x += 0.02 * Math.sin(f * 2.1); }); t.card(X.dustPuff(), 1.8, [["4:fly+3", 0, 0.4, 0.2], ["4:fly+16", 0, 0.6, 0.2, 0, 0, 14]]); t.who(C.MINERS[0], [["", -0.75, 0.6, "neutral R"], ["4:fly", -0.75, 0.6, "dazed low"]], 0.9); },
// only a few spots to pick
"4 5 mystery warm": (t) => { t.set(mapRoom(), X.counter(2.2, "#4a3a30", "#7a6450", 0.8)).cam(1.75, 5.8, 1.6); t.who(OF[0], [["", 0, -0.7, "dazed chin y0.2"]]); t.many(plate, 0.42, [[-0.55, 1.12, 0.25], [0, 1.12, 0.25], [0.55, 1.12, 0.25]], "5:only", "5:few"); },
// every plane that lands gets counted, dot after dot on the chart
"5 6 climb warm": (t) => { t.set(mapRoom()).cam(1.85, 6.6, 1.95); t.card(live(760, 640, (f) => Math.min(10, Math.max(0, Math.floor((11 * (f - t.p.a)) / (t.q("7") - t.p.a)))), (k) => plane(k / 10).fn), 2.0, [["", 0, 2.55, -1.6]]); t.obj(B([[2.2, 2.0, 0.06, 0, 1.55, -1.75, "#e8dcc0"]]), [["", 0, 0, 0]]); t.who(C.CLERKS[0], [["", -0.75, 0.3, "neutral up R"], ["6:mark", -0.75, 0.3, "neutral raise R"]], 0.88); t.who(M, [["", 0.75, 0.3, "neutral chin L"], ["7:pattern", 0.75, 0.3, "neutral lookL hold"]], 0.88); },
// wings, body, tail glow; the engines are clean
"6 8 stop warm": (t) => { t.set(mapRoom()).cam(2.0, 6.0, 2.2); t.obj(B([[2.6, 2.3, 0.06, 0, 1.15, -1.0, "#e8dcc0"]]), [["", 0, 0, 0]]); t.card(plane(1), 1.75, [["", 0, 2.3, -0.8], ["9", 0, 2.3, -0.8, 0, 0, 2]]); t.card(plane(1, { mark: true }), 1.75, [["9", 0, 2.3, -0.8, 1, 0, 1]]); t.who(M, [["", 0.68, 0.7, "neutral lookL chin"], ["9:none", 0.68, 0.7, "shock L"]], 0.75); },
// long table of uniforms: armor the wings
"7 10 stop warm": (t) => { t.set(mapRoom(), X.counter(2.8, "#4a3a30", "#7a6450", 0.8)).cam(1.8, 6.2, 1.6); OF.forEach((o, i) => t.who(o, [["", -0.72 + i * 0.72, -0.75, "stern hold y0.2"], ["10:easy", -0.72 + i * 0.72, -0.75, i === 1 ? "grin talk point y0.2" : "smile nod y0.2"]], 0.95)); t.card(plane(1), 0.75, [["", 0, 1.1, 0.35, 1, 0]]); },
// at the end of the table: no, the engines; all heads turn
"8 11 tension warm": (t) => { t.set(mapRoom(), X.counter(2.8, "#4a3a30", "#7a6450", 0.8)).cam(1.75, 5.6, 1.6); t.who(M, [["", 0.5, -0.7, "stern nose y0.2"], ["11:armor", 0.5, -0.7, "stern talk raise y0.2"], ["12:yes", 0.5, -0.7, "stern talk hold nod y0.2"]]); t.who(OF[0], [["", -0.5, -0.75, "shock R y0.2"], ["12", -0.5, -0.75, "dazed R talk shrug y0.2"], ["12:yes", -0.5, -0.75, "shock R hang y0.2"]]); },
// waiting room full of bandages
"9 13 waltz cool fade8": (t) => { t.set(ward(), B([[3.4, 0.5, 0.6, 0, 0, -0.7, "#5a8a84"]])).cam(1.7, 6.4, 1.45); [C.CLERKS[1], C.LADY, C.MAILMAN].forEach((o, i) => { const x = -0.76 + i * 0.76; t.who(o, [["", x, -0.45, "neutral sit y0.5 " + ["hold", "low", "hold"][i]], ["15", x, -0.45, ["neutral lookR", "neutral", "neutral lookL"][i] + " sit y0.5 " + ["hold", "low", "hold"][i]], ["15:train", x, -0.45, "dazed sit y0.5 " + ["hold", "low", "hold"][i]]], 0.95); if (i !== 1) t.card(cast(true), 0.4, [["", x, 1.05, -0.05]]); else t.card(cast(true), 0.36, [["", x, 1.05, -0.05]]); }); },
// trains are safe? the camera stays on one empty chair
"10 15:hit mystery cool": (t) => { t.set(ward(), B([[1.0, 0.5, 0.6, 0.3, 0, -0.6, "#5a8a84"], [1.0, 0.9, 0.12, 0.3, 0.5, -0.9, "#5a8a84"]])).cam(1.7, 5.8, 1.45, { to: ["17", 1.5, 4.9, 1.2, 40] }); t.card(X.shadeGlow("220,240,255"), 2.2, [["", 0.3, 1.2, -1.2]], { add: true }); t.card(trainPic, 0.95, [["15:train", 0, 2.65, -0.9], ["17:those", 0, 2.65, -0.9, 0]], { bob: 0.03 }); t.card(X.zipX, 0.75, [["16:no", 0, 2.65, -0.8], ["17:those", 0, 2.65, -0.8, 0]]); t.who(C.CLERKS[1], [["", -0.65, -0.2, "dazed R hold"], ["16", -0.65, -0.2, "nervous R shake"], ["17", -0.65, -0.2, "neutral lookR low"]], 0.92); },
// the planes that made it home, holes in the wings
"11 18 relief golden fade8": (t) => { t.set(runway()).cam(1.9, 7.6, 2.0); t.card(plane(1), 1.5, [["", -0.75, 2.9, -2.2]]); t.card(plane(1), 1.5, [["", 0.8, 2.9, -2.4]]); t.card(plane(0.8), 2.0, [["", 0, 1.8, -1.2]]); t.who(C.PILOT, [["", -0.72, 0.5, "smile hips"], ["18:home", -0.72, 0.5, "grin wave"]], 0.9); t.who(M, [["", 0.72, 0.5, "neutral lookL"], ["19", 0.72, 0.5, "neutral talk raiseL"]], 0.9); },
// between them the missing ones fade in as pale outlines
"12 20 lazy night": (t) => { t.s.backdrop("#34406e", 30); t.set(new Land({ ground: "#5a6890", hill: "#3f4a78", wood: false, fence: false })).cam(2.0, 7.8, 2.4); t.card(plane(1), 1.5, [["", -0.75, 1.5, -1]]); t.many(plane(0, { ghost: true, eng: true }), 1.5, [[0.75, 1.6, -1.1], [0, 3.0, -1.6], [-0.9, 4.2, -2], [0.9, 4.3, -2]], "20:hit", "20:here", { bob: 0.05 }); t.who(M, [["", 0.1, 0.9, "neutral low"], ["20:arent", 0.1, 0.9, "nervous up"]], 0.85); },
// officers look at the chart full of dots; it does not matter
"13 21 stop warm": (t) => { t.set(mapRoom()).cam(1.9, 6.4, 2.0); t.obj(B([[2.4, 2.1, 0.06, 0, 1.5, -1.6, "#e8dcc0"]]), [["", 0, 0, 0]]); t.card(plane(1), 1.7, [["", 0, 2.55, -1.4]]); t.who(OF[0], [["", -0.65, 0.4, "dazed up"], ["21:doesnt", -0.65, 0.4, "nervous oops"]], 0.88); t.who(OF[2], [["", 0.65, 0.4, "dazed chin"], ["21:doesnt", 0.65, 0.4, "shock up"]], 0.88); },
// every dot fades; only the two empty circles glow
"14 22 relief night": (t) => { t.s.backdrop("#161c34"); t.cam(2.0, 6.0, 2.0); t.card(X.shadeGlow("150,190,255"), 4.6, [["", 0, 2.0, -1.6]], { add: true }); t.card(live(760, 640, (f) => Math.max(0, 8 - Math.floor((8 * (f - t.p.a)) / Math.max(1, t.q("22:part") - t.p.a))), (k) => plane(k / 8, k ? {} : { ghost: true }).fn), 1.85, [["", 0, 2.0, 0]]); t.card(plane(0, { only: true, mark: true }), 1.85, [["22:part", 0, 2.0, 0.1]]); },
});
