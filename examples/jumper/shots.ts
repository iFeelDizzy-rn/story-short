// the boy who jumped backwards: every time comes from the voice.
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
const J = C.FLOPPER, F = C.LEAPERS, field = () => [X.track("#d08a5a")] as const;
/** someone flying over the bar: d = turn in degrees while in the air */
const BAR = (h = 1.7) => X.jumpRig(h);
const rope = (n: number): Pic => pic(700, 600, (p) => { const q = curve([[90, 560 - n], [96, 330], [120, 170], [230, 96], [350, 80], [470, 96], [580, 170], [604, 330], [610, 560 - n]]); p.stroke(q, 40); p.stroke(q, 24, "#d8b070"); for (let i = 2; i < q.length - 2; i += 2) p.stroke([[q[i][0] - 8, q[i][1] - 6], [q[i][0] + 8, q[i][1] + 6]], 5, "#a87840"); });
export const SHOTS = tell({
// from under the bar: he sails over upside down, looking very relaxed
"1 1 opening day": (t) => { t.set(...field(), X.stands(), BAR(2.5)).cam(1.3, 7.4, 2.1); t.who(J, [["", -2.8, 0.4, "smile hang run R"], ["1:kid", -1.1, 0.4, "smile hang run R"], ["1:bad", 0.2, 0.3, "relief y3.1 rot100", { arms: H(-60, 80, 60, 80) }], ["1:started", 0.2, 0.3, "smile_closed y3.1 rot112"], ["1:backwards", 0.2, 0.3, "grin y3.1 rot124"]], 0.95); t.who(C.COACH, [["", -0.95, 1.2, "neutral R"], ["1:high", -0.95, 1.2, "shock oops R"]], 0.9); },
// everybody else: a row of jumpers roll over face down
"2 2 calm day flash": (t) => { t.set(...field(), BAR(1.9), X.mat()).cam(1.7, 8.0, 1.7); F.forEach((o, i) => { const a = i * 22; t.who(o, [["", -3.2 - i * 0.5, 0.35, "stern run R"], [`+${4 + a}`, -1.0, 0.35, "stern run R"], [`+${16 + a}`, 0.9, 0.2, "stern y2.05 rot-92"], [`+${28 + a}`, 2.8, 0.2, "grin y0.4 rot-92"]], 0.9); }); t.who(C.COACH, [["", -1.15, 1.3, "smile R"], ["3", -1.15, 1.3, "grin F hips"], ["3:teaches", -1.15, 1.3, "smile nod cross"]], 0.88); },
// he tries it: the bar hangs round his neck
"3 4 stop day": (t) => { t.set(...field(), X.mat()).cam(1.7, 6.0, 1.5); t.who(J, [["", 0, 0.2, "dazed sit y0.3"], ["5", 0, 0.2, "nervous sit shrug y0.3"], ["5:foot", 0, 0.2, "pained sit low y0.3"]]); t.obj(B([[2.3, 0.08, 0.08, 0, 0, 0, "#e0352b"]]), [["", 0, 0.98, 0.35, 1, 0.12]]); t.who(C.STUDENT, [["", 0.95, -0.8, "laugh L oops"]], 0.9); },
// a little more backwards each time: three jumps
"4 6 climb golden": (t) => { t.set(...field(), BAR(1.5), X.mat()).cam(1.7, 7.2, 1.6); t.who(J, [["", -2.4, 0.4, "neutral run R"], ["6:starts", -0.9, 0.4, "neutral hang run R"], ["7:first", 0.2, 0.2, "nervous y1.2 rot18"], ["7:little+10", -2.6, 0.4, "neutral y0"], ["8-6", -0.9, 0.4, "neutral run R"], ["8:little", 0.1, 0.2, "smile y1.5 rot52"]], 0.95); },
// head first, on his back, looking at the sky
"5 9 full golden": (t) => { t.set(...field(), BAR(1.9), X.mat()).cam(1.5, 7.0, 2.0); t.who(J, [["", -2.4, 0.4, "neutral run R"], ["9:goes", -0.8, 0.4, "neutral hang run R"], ["9:over", 0.1, 0.2, "relief y2.5 rot82"], ["9:back", 0.15, 0.2, "smile_closed y2.5 rot96"], ["9:sky", 0.2, 0.2, "smile y2.5 rot100"]], 0.95); t.card(X.cloudy(), 1.8, [["", -1.0, 4.2, -5]], { bob: 0.05 }); },
// people laugh; a newspaper spins in with a lazy jumper
"6 10 chase day": (t) => { t.set(...field(), X.stands()).cam(1.7, 6.8, 1.6); [C.STUDENT, C.CLERKS[1], C.LEAPERS[1]].forEach((o, i) => t.who(o, [["", -0.85 + i * 0.85, -0.3, "laugh sway " + ["belly", "point", "oops"][i]]], 0.95)); t.card(X.paperPic((p) => { p.poly([[60, 230], [280, 230], [280, 262], [60, 262]], "#7fb8dc", 7); p.ell(100, 200, 25, 25, "#ffd9b8", 7); p.poly(curve([[120, 190], [220, 184], [250, 214], [130, 222], [120, 190]]), "#fbf6ea", 7); p.stroke([[88, 198], [98, 198]], 4); p.stroke([[106, 198], [114, 198]], 4); p.stroke([[60, 150], [280, 150]], 7, "#e0352b"); }), 1.75, [["10:one", 0, 1.8, 1.2, 1, 0], ["10:one+1", 0, 1.8, 1.2, 1, -6.33, 14]]); },
// the coach hides behind his clipboard
"7 11 stop day": (t) => { t.set(...field(), X.mat()).cam(1.75, 5.8, 1.65); const cb = X.pagePic({ lines: 7, col: "#f0e0b8" }); t.who(C.COACH, [["", -0.55, 0.2, "pained R", { ...A(-20, 10, 20, 10), ...held(1, cb, 0.28, -10) }], ["11:please", -0.55, 0.2, "pained talk R beg"]]); t.who(J, [["", 0.6, 0.2, "grin L hips"], ["11:stop", 0.6, 0.2, "smile L shrug"]]); },
// why? a rope slides over a fence
"8 12 waltz day fade8": (t) => { t.set(new Land({ fence: false }), X.fenceG()).cam(1.6, 6.0, 1.25); t.who(J, [["", 0, -0.9, "dazed chin"], ["13", 0, -0.9, "neutral low lookL"]], 0.95); t.card(live(700, 600, (f) => Math.max(0, Math.min(20, Math.floor((f - t.q("13:pulling")) / 2))), (k) => rope(240 - 12 * k).fn), 1.7, [["13:rope", 0, 0.82, 0.35]]); },
// only the middle is on top; the ends glow because they hang low
"9 14 waltz day": (t) => { t.set(new Land({ fence: false }), X.fenceG()).cam(1.5, 5.4, 1.15); t.card(rope(0), 1.7, [["", 0, 0.82, 0.35]]); const d = pic(200, 260, (p) => { p.poly([[66, 14], [134, 14], [134, 140], [186, 140], [100, 246], [14, 140], [66, 140]], "#ffd23a", 12); }); t.card(d, 0.34, [["14:middles", 0, 2.1, 0.5], ["14:both", 0, 2.1, 0.5, 0]], { bob: 0.05 }); t.card(d, 0.34, [["14:both", -0.6, 1.0, 0.7]], { bob: 0.06 }); t.card(d, 0.34, [["14:both", 0.6, 1.0, 0.7]], { bob: 0.06 }); },
// same shape: his body bends over the bar, a glowing dot passes under it
"10 16 mystery golden fade8": (t) => { t.set(...field()).cam(1.7, 6.2, 1.7); t.obj(BAR(1.75), [["", 0, 0, 0.1]]); const man = (k: number) => (p: Pen) => { const q = curve([[110, 430], [150, 300], [250, 190], [380, 160], [500, 200], [590, 330], [640, 470]]); const T = q.slice(8, 26), l = q.slice(24); p.stroke(l, 30); p.stroke(l, 15, "#d8602c"); p.poly(curve([[618, 450], [672, 470], [664, 500], [620, 490], [618, 450]]), "#f4e9cf", 9); p.stroke(T, 108); p.stroke(T, 84, "#fbf6ea"); p.stroke(q.slice(15, 19), 84, "#d8602c"); p.ell(142, 350, 66, 66, "#ffd9b8", 12); p.poly(curve([[84, 372], [70, 420], [110, 404], [130, 440], [160, 406], [196, 416], [200, 372], [150, 396], [84, 372]]), "#b8823a", 9); p.stroke([[118, 336], [134, 336]], 6); p.stroke([[160, 330], [176, 328]], 6); p.stroke(curve([[134, 312], [148, 304], [164, 310]]), 6); p.stroke(curve([[250, 200], [214, 270], [230, 350]]), 15); void k; }; t.card(pic(720, 560, man(0)), 2.4, [["", -0.5, 1.45, 0.25], ["16:over", 0.0, 1.62, 0.25, 1, 0, 40], ["17", 0.15, 1.6, 0.25, 1, 0.05, 50]]); t.card(X.shadeGlow("255,240,120"), 0.9, [["17:weight", -0.3, 1.45, 0.5], ["17:weight+2", 0.35, 1.45, 0.5, 1, 0, 24]], { add: true }); t.card(pic(100, 100, (p) => p.ell(50, 50, 32, 32, "#ffe06a", 10)), 0.26, [["17:weight", -0.3, 1.45, 0.52], ["17:weight+2", 0.35, 1.45, 0.52, 1, 0, 24]]); },
// the Olympic stadium at night, full of people
"11 18 climb night": (t) => { t.s.backdrop("#24305c", 30); t.set(X.stands(true), X.track("#a8583c")).cam(3.2, 14, 3.4, { to: ["18:thousand", 1.9, 7.4, 1.8, 40] }); t.who(J, [["", -2.0, 0.4, "neutral R"], ["18:walks", 0, 0.4, "nervous R"], ["18:thousand", 0, 0.4, "nervous hang lookL"], ["18:two", 0, 0.4, "pained low"]], 0.95); t.card(X.zipX, 0.55, [["18:two", -0.35, 2.75, 0.5]]); t.card(X.zipX, 0.55, [["18:misses", 0.35, 2.75, 0.5]]); },
// one jump left, the bar is very high
"12 19 tension night": (t) => { t.s.backdrop("#24305c", 30); t.set(X.stands(true), X.track("#a8583c"), BAR(3.1)).cam(1.6, 9.4, 2.2); t.who(J, [["", -0.75, 1.0, "nervous sway hang R"], ["19:higher", -0.75, 1.0, "nervous shiver low R"], ["19:games", -0.75, 1.0, "stern R hold"]], 0.95); },
// over he goes, gold medal
"13 20 full night": (t) => { t.s.backdrop("#24305c", 30); t.set(X.stands(true), X.track("#a8583c"), BAR(2.5), X.mat()).cam(1.7, 8.4, 2.1); t.who(J, [["", -2.4, 0.4, "stern run R"], ["20:goes-6", -0.8, 0.4, "stern run R"], ["20:over", 0.1, 0.2, "relief y3.05 rot96"], ["20:backwards+6", 0.2, 0.2, "relief y3.05 rot104"], ["20:wins", 0, 1.0, "laugh cheer y0"]], 0.95); t.card(X.medalPic, 0.42, [["20:gold", 0, 1.05, 1.15]]); t.card(X.confetti, 5, [["20:gold", 0, 3, 1.8]]); },
// four years later: one after another, all backwards
"14 21 chase day fade8": (t) => { t.set(...field(), X.stands(), BAR(1.9), X.mat()).cam(1.7, 7.8, 1.8); [...F, ...F].forEach((o, i) => { const a = i * 13; t.who(o, [["", -3.4, 0.35, "neutral run R"], [`+${2 + a}`, -0.9, 0.35, "neutral run R"], [`+${15 + a}`, 0.1, 0.2, "relief y2.45 rot95"], [`+${27 + a}`, 3.0, 0.2, "grin y0.7 rot100"]], 0.88); }); },
// today: one man does it the old way, everybody stares
"15 22 relief day": (t) => { t.set(...field(), X.mat(), BAR(1.45)).cam(1.7, 7.0, 1.5); t.who(C.OLDPROFS[1], [["", 0, 0.35, "stern hips"], ["22:jump", 0, 0.35, "stern y1.0 rot-80"], ["22:youre", 0, 0.35, "dazed y0 shrug"]], 0.92); F.slice(0, 2).forEach((o, i) => t.who(o, [["", i ? 1.0 : -1.0, 0.8, "neutral " + (i ? "L" : "R")], ["22:old", i ? 1.0 : -1.0, 0.8, "shock " + (i ? "L" : "R")], ["22:weird", i ? 1.0 : -1.0, 0.8, "dazed chin " + (i ? "L" : "R")]], 0.9)); },
});
