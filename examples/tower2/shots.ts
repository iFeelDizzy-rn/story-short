// the tower they fixed by digging: every time comes from the voice.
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
const W = C.TOWERMEN, GD = C.TOWERGUARD, sq = () => new Land({ ground: "#a8c868", hill: "#c8b878", wood: false, fence: false });
const ST = [C.WAITER, C.LADY];
/** the tower: lean in degrees over time */
const tow = (t: Tell, x: number, z: number, s: number, lean: (f: number) => number) => { const g = X.pisa(); g.scale.setScalar(s); g.position.set(x, 0, z); t.set(g); t.run((f) => { g.rotation.z = (-lean(f) * Math.PI) / 180; }); return g; };
const lead = pic(180, 90, (p) => { p.poly([[10, 26], [40, 10], [170, 10], [170, 62], [142, 80], [10, 80]], "#7a8498", 10); p.stroke([[12, 28], [142, 28]], 6); p.stroke([[142, 28], [168, 12]], 6); });
const shovel = pic(120, 420, (p) => { p.band([[60, 30], [60, 290]], "#a87048", 16, 8); p.stroke([[30, 24], [90, 24]], 20); p.stroke([[30, 24], [90, 24]], 9, "#a87048"); p.poly(curve([[20, 280], [100, 280], [98, 350], [60, 408], [22, 350], [20, 280]]), "#8a94a4", 10); });
const nap = pic(160, 90, (p) => { p.poly([[14, 30], [146, 20], [150, 60], [10, 74]], "#fbf6ea", 9); p.stroke([[20, 52], [144, 42]], 5, "#c8c0b0"); }), saw = pic(320, 140, (p) => { p.poly([[90, 40], [310, 60], [310, 80], [90, 110]], "#d8e0e8", 9); for (let i = 0; i < 9; i++) p.stroke([[100 + i * 22, 108 - i * 3], [110 + i * 22, 118 - i * 3]], 5); p.poly(curve([[14, 40], [94, 30], [94, 116], [20, 112], [14, 40]]), "#a86a40", 10); });
const bucket = pic(200, 200, (p) => { p.stroke(curve([[34, 70], [100, 6], [166, 70]]), 9); p.ell(100, 70, 74, 26, "#a87440", 10); p.poly([[26, 70], [174, 70], [152, 186], [48, 186]], "#8a94a4", 11); });
const ice = pic(300, 160, (p) => { p.poly(curve([[14, 120], [60, 70], [150, 50], [240, 72], [286, 120], [150, 146], [14, 120]]), "#c8ecfa", 9); for (const x of [80, 150, 220]) { p.stroke([[x - 14, 92], [x + 14, 116]], 6, "#fff"); p.stroke([[x + 14, 92], [x - 14, 116]], 6, "#fff"); } });
const gg = (a: (f: number) => number) => live(320, 220, (f) => Math.round(a(f)), (k) => X.gauge(k).fn);
const lamp = (t: Tell) => t.s.backdrop("#2a3560", 30);
const mir = (fn: (p: Pen) => void) => (p: Pen) => { p.g.save(); p.g.translate(700, 0); p.g.scale(-1, 1); fn(p); p.g.restore(); };
const dirt = (t: Tell) => t.card(pic(400, 200, (p) => { p.g.fillStyle = "#c8955a"; p.g.fillRect(0, 0, 400, 200); }), 4.4, [["", 0, -0.2, -0.05]]);
const signP = pic(260, 220, (p) => { p.band([[130, 120], [130, 214]], "#8a5638", 18, 8); p.poly([[14, 14], [246, 14], [246, 126], [14, 126]], "#fbf6ea", 11); for (const s of [1, -1]) p.stroke([[130 - s * 40, 36], [130 + s * 40, 104]], 20, "#d5392c"); });
export const SHOTS = tell({
// the leaning tower above one man with a shovel
"1 1 opening day": (t) => { t.set(sq()).cam(1.6, 13, 4.2); tow(t, -0.5, -3, 0.85, (f) => 7 + 0.7 * Math.sin(f * 0.09)); t.who(W[0], [["", 0.65, 1.4, "neutral lookL up", { ...A(-46, 78, 52, 30), ...held(1, shovel, 0.36, 40) }], ["1:dug", 0.65, 1.4, "dazed lookR", { ...A(-46, 78, 52, 30), ...held(1, shovel, 0.36, 40) }], ["1:hole", 0.65, 1.4, "nervous", { ...A(-46, 78, 40, 50), ...held(1, shovel, 0.36, 40) }]], 1.0); },
// centuries go past, a tiny bit more each time
"2 2 calm golden flash": (t) => { t.set(sq()).cam(2.0, 14, 4.2); tow(t, -0.35, -2, 0.9, (f) => 2.5 + 5 * lin(f, t.p.a, t.q("3:more"))); [[C.VICAR, "", -0.75], [C.LADY, "2:eight", 0.85], [C.CAPTAIN, "3", 1.1]].forEach(([o, w, x], i) => t.who(o as typeof C.VICAR, [[w as string, x as number, 1.6, "neutral up " + (i ? "L" : "R")]], 0.95)); },
// a guard turns the sign and backs away
"3 4 stop day": (t) => { t.set(sq()).cam(1.8, 8.4, 2.3); tow(t, 0.3, -5, 0.9, () => 7.5); t.card(signP, 0.9, [["4:lock", 0.55, 0.42, 0.8]]); t.who(GD, [["", 0.0, 0.5, "stern up"], ["4:lock", 0.0, 0.5, "stern R point"], ["4:send", -0.55, 0.5, "nervous F raise"]]); ST.forEach((o, i) => t.who(o, [["", i ? 0.95 : -0.95, -0.3, "neutral up"], ["4:send", i ? 3 : -3, -0.3, "nervous"]], 0.92)); },
// lead bricks pile up on the other side
"4 5 climb day": (t) => { t.set(sq()).cam(1.8, 9.4, 2.5); tow(t, 0.35, -2.5, 0.8, () => 7.5); const at: [number, number, number][] = []; for (let r = 0; r < 6; r++) for (let c = 0; c < 4 - (r > 3 ? 1 : 0); c++) at.push([-1.15 + c * 0.4 + 0.1 * (r % 2), 0.16 + r * 0.25, -0.6 + 0.01 * r]); t.many(lead, 0.52, at, "5:stack", "5:side"); t.who(W[1], [["", 0.55, 0.8, "stern L pointL"], ["5:down", 0.55, 0.8, "smile hips"], ["6:ugly", 0.55, 0.8, "dazed L chin"]], 0.95); t.who(W[2], [["", -0.4, 0.9, "smile up"], ["6", -0.4, 0.9, "smile R hips"], ["6:ugly", -0.4, 0.9, "nervous shrug"]], 0.92); },
// frost creeps over the ground
"5 7 mystery night": (t) => { lamp(t); t.set(new Land({ ground: "#6a80a0", hill: "#3f4a78", wood: false, fence: false })).cam(1.8, 8.6, 2.2); tow(t, 0.3, -3.4, 0.8, () => 7.5); t.many(ice, 0.95, [[-0.9, 0.22, 0], [0, 0.22, -0.4], [0.9, 0.22, 0], [-0.4, 0.22, 0.7], [0.5, 0.22, 0.7]], "7:freeze", "7:cables"); t.who(W[3], [["", -0.6, 0.4, "neutral hold"], ["7:freeze", -0.6, 0.4, "nervous shiver cross"]], 0.95); t.who(W[1], [["", 0.65, 0.4, "neutral L raise"], ["7:cables", 0.65, 0.4, "smile L"]], 0.95); },
// the needle twitches; everyone stops
"6 8 tension night": (t) => { lamp(t); t.set(new Land({ ground: "#6a80a0", hill: "#3f4a78", wood: false, fence: false })).cam(1.8, 6.4, 2.0); t.card(gg((f) => 42 * lin(f, t.q("8:starts"), t.q("8:way") + 6) + 3 * Math.sin(f * 0.9)), 1.35, [["", 0, 2.95, -0.5]]); [W[0], W[1], W[3]].forEach((o, i) => t.who(o, [["", -0.7 + i * 0.7, 0, "neutral up"], ["8:move", -0.7 + i * 0.7, 0, "nervous up"], ["8:wrong", -0.7 + i * 0.7, 0, "shock " + ["oops", "up", "oops"][i]]], 0.95)); },
// what if we take some dirt out? every hard hat turns
"7 9 stop night": (t) => { lamp(t); t.set(new Land({ ground: "#6a80a0", hill: "#3f4a78", wood: false, fence: false })).cam(1.75, 6.2, 1.65); t.card(X.shadeGlow("255,225,150"), 3.4, [["", 0.5, 2.0, -1.4]], { add: true }); t.who(W[0], [["", 0.62, 0, "neutral chin"], ["9:what", 0.62, 0, "smile talk L raise"], ["10", 0.62, 0, "smile L hips"], ["11", 0.62, 0, "grin talk L nod"]]); [W[1], W[2]].forEach((o, i) => t.who(o, [["", -0.7 + i * 0.62, -0.1 - 0.5 * i, "nervous low"], ["9:dirt", -0.7 + i * 0.62, -0.1 - 0.5 * i, "dazed R"], ["10", -0.7 + i * 0.62, -0.1 - 0.5 * i, (i ? "shock R oops" : "shock talk R shrug")], ["11", -0.7 + i * 0.62, -0.1 - 0.5 * i, "dazed F " + (i ? "chin" : "hang")]], 0.96)); },
// a wobbly restaurant table: napkin under the short leg, or shave the long one
"8 12 waltz warm fade8": (t) => { t.set(room("#c8705a", "#7a3f3a", [-1.2])).cam(1.6, 5.8, 1.25); const T = new Table(false, 1.5); T.root.position.set(0.05, 0, 0); t.set(T); t.run((f) => { const k = lin(f, t.q("14:napkin"), t.q("14:napkin") + 6); T.root.rotation.z = (0.07 + 0.025 * Math.sin(f * 0.25)) * (1 - k); }); t.card(X.soupPic, 0.42, [["", 0, 1.08, 0.2]], { rock: 0.03 }); t.who(C.WAITER, [["", 0.6, -0.85, "nervous L beg y0.1"], ["14", 0.6, -0.85, "smile L low y0.1"], ["15", 0.6, -0.85, "dazed L y0.1"]]); t.who(W[0], [["", -0.55, -0.85, "dazed R hold y0.1"], ["14:napkin", -0.55, -0.85, "smile R y0.1"], ["15", -0.55, -0.85, "grin R y0.1", { ...A(-46, 78, 60, 20), ...held(1, saw, 0.3) }]]); t.card(nap, 0.3, [["14:napkin", -0.55, 0.08, 0.95], ["15:shave", -0.55, 0.08, 0.95, 0]]); t.card(saw, 0.42, [["15:shave", 0.5, 0.35, 0.9]], { rock: 0.12 }); },
// cut-open ground: leave the low side, lower the high side
"9 16 stop warm": (t) => { t.s.backdrop("#a8d8ec"); t.cam(1.9, 5.6, 1.9); dirt(t); t.card(live(700, 640, (f) => Math.round(10 * lin(f, t.q("17:lower"), t.q("17:side"))), (k) => X.digPic(0, 0.12 - 0.004 * k).fn), 2.4, [["", 0, 1.9, 0]]); const ar = (up: boolean) => pic(160, 220, (p) => { const q: P2[] = [[52, 206], [108, 206], [108, 96], [150, 96], [80, 14], [10, 96], [52, 96]]; p.poly(up ? q : q.map(([x, y]) => [x, 220 - y] as P2), up ? "#d5392c" : "#7ac860", 11); }); t.card(ar(true), 0.34, [["16:lift", 0.72, 1.75, 0.2], ["17", 0.72, 1.75, 0.2, 0]]); t.card(X.zipX, 0.32, [["16:low", 0.72, 1.75, 0.3], ["17", 0.72, 1.75, 0.3, 0]]); t.card(ar(false), 0.42, [["17:lower", -0.72, 1.85, 0.2]], { bob: 0.05 }); },
// long thin holes, a bucket at a time, for years
"10 18 climb day": (t) => { t.s.backdrop("#a8d8ec"); t.cam(1.9, 5.8, 1.9); dirt(t); t.card(live(700, 640, (f) => Math.round(10 * Math.abs(Math.sin((f - t.p.a) * 0.045))), (k) => mir(X.digPic(k / 10, -0.085).fn)), 2.4, [["", 0, 1.9, 0]]); t.cut("18:bucket").set(sq()).cam(1.8, 7.0, 1.75); tow(t, 0.4, -5, 0.8, () => 7.0); t.who(W[2], [["", -0.55, 0.5, "neutral R", { ...A(-46, 78, 34, 60), ...held(1, bucket, 0.32, 50) }], ["19", -0.55, 0.5, "dazed R", { ...A(-46, 78, 34, 60), ...held(1, bucket, 0.32, 50) }]], 0.98); t.many(bucket, 0.36, [[0.25, 0.2, 0.5], [0.6, 0.2, 0.5], [0.95, 0.2, 0.5], [0.42, 0.52, 0.45], [0.78, 0.52, 0.45], [0.6, 0.84, 0.4]], "18:two", "19:years"); },
// everybody watches the needle: too much and it is over
"11 20 tension cool": (t) => { t.set(room("#4a5a6a", "#33404c")).cam(1.8, 6.2, 1.95); t.card(X.shadeGlow("255,235,170"), 3, [["", 0, 2.9, -1.6]], { add: true }); t.card(gg((f) => 44 + 4 * Math.sin(f * 0.8)), 1.3, [["", 0, 2.9, -0.6]]); [W[0], W[1], W[2]].forEach((o, i) => t.who(o, [["", -0.7 + i * 0.7, 0, "nervous up"], ["20:end", -0.7 + i * 0.7, 0, "pained shiver " + ["oops", "eyes", "ears"][i]]], 0.95)); },
// it stands back up; a hand goes up: stop
"12 21 full golden": (t) => { t.set(sq()).cam(1.9, 12, 3.7); tow(t, -0.45, -2.2, 0.85, (f) => 8 - 3.2 * sm(f, t.p.a, t.q("21:inches"))); t.who(W[1], [["", 0.95, 1.2, "smile up L"], ["21:inches", 0.95, 1.2, "laugh cheer"], ["22:stop", 0.95, 1.2, "grin hips L"]], 0.95); t.who(W[0], [["", 0.15, 1.4, "neutral up"], ["22:stop", 0.15, 1.4, "stern raise"], ["22:purpose", 0.15, 1.4, "smile raise"]], 0.98); },
// tourists all pretend to hold it up
"13 23 relief day": (t) => { t.set(sq()).cam(1.8, 10, 3.0); tow(t, 0.35, -5, 0.85, () => 5); [C.LADY, C.STUDENT, C.VESTMAN, C.TEACHER].forEach((o, i) => t.who(o, [["", [-1.05, -0.35, 0.35, 1.05][i], [0.9, 0.2, 1.1, 0.3][i], "grin R push"], ["23:picture", [-1.05, -0.35, 0.35, 1.05][i], [0.9, 0.2, 1.1, 0.3][i], ["laugh R push", "smile R up", "laugh R up", "grin R push"][i] + " sway"]], 0.92)); },
});
