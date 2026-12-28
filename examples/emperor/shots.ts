// the emperor of america: every time comes from the voice.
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
const zz = pic(160, 160, (p) => { for (const w of [26, 12]) p.stroke([[36, 40], [120, 40], [40, 120], [126, 120]], w, w > 20 ? "#2b2230" : "#bfe0f8"); });
const cards = pic(240, 200, (p) => { for (let i = 0; i < 3; i++) { p.g.save(); p.g.translate(120, 190); p.g.rotate(-0.4 + i * 0.4); p.poly([[-44, -170], [44, -170], [44, -40], [-44, -40]], "#fbf6ea", 9); p.dot(0, -105, 15, i % 2 ? "#2b2230" : "#d5392c"); p.g.restore(); } });
const hat = pic(420, 280, (p) => { p.poly(curve([[250, 150], [280, 40], [330, 16], [330, 80], [290, 170]]), "#d5392c", 10); p.poly(curve([[110, 190], [120, 90], [200, 64], [290, 90], [310, 190]]), "#6a6458", 13); p.poly([[112, 150], [306, 150], [310, 188], [110, 188]], "#35507a", 9); p.poly(curve([[24, 190], [110, 206], [310, 206], [396, 190], [340, 240], [210, 252], [80, 240], [24, 190]]), "#6a6458", 13); });
const N = C.NORTON, R = C.NORTON_RICH, P = C.NORTON_POOR;
const inn = () => room("#c8905a", "#6a3f2c", [-1.2]), hall = () => room("#d8d4c8", "#8a8478", [1.2], "#c8dcec");
const sack = () => pic(260, 280, (p) => { p.poly(curve([[40, 90], [20, 200], [50, 262], [210, 262], [240, 200], [220, 90], [170, 60], [90, 60], [40, 90]]), "#d8b878", 12); p.poly(curve([[86, 70], [80, 20], [130, 34], [180, 20], [174, 70]]), "#c8a058", 9); p.stroke([[84, 72], [176, 72]], 10, "#8a5a34"); for (let i = 0; i < 7; i++) p.ell(90 + (i % 4) * 28, 150 + 26 * Math.floor(i / 4), 11, 6, "#fbf6ea", 4); });
const rice = pic(560, 330, (p) => { p.poly(curve([[14, 316], [90, 190], [200, 80], [280, 34], [370, 90], [470, 200], [546, 316]]), "#fbf6ea", 13); for (let i = 0; i < 46; i++) { const x = 90 + 380 * hash(i), y = 120 + 180 * hash(i, 2); if (Math.abs(x - 280) < (y - 30) * 0.8) p.ell(x, y, 12, 5, "#e8dcc0", 3); } });
const order = X.pagePic({ lines: 4, pic: (p) => p.ell(200, 300, 20, 20, "#c23a3a", 7) });
const news = (fn: (p: Pen) => void) => X.paperPic(fn);
const king = (p: Pen) => { p.ell(170, 230, 54, 54, "#ffd9b8", 9); p.poly([[118, 200], [108, 130], [142, 164], [170, 116], [198, 164], [232, 130], [222, 200]], "#f0c243", 8); p.dot(152, 226, 5); p.dot(188, 226, 5); p.stroke(curve([[140, 252], [170, 244], [200, 252]]), 9, "#6a4530"); };
const salute = (t: Tell, o: typeof C.NORTON, x: number, z: number, w: string, k = 0.95) => t.who(o, [["", x, z, "smile hang"], [w, x, z, "smile salute"]], k);
export const SHOTS = tell({
// golden street: he steps out in the old uniform, chin up, and bows
"1 1 opening golden": (t) => { t.set(new Street()).cam(1.75, 6.4, 1.65); t.who(N, [["", -2.4, 0.2, "smile R"], ["+2", 0, 0.2, "smile R hips"], ["1:made", 0, 0.2, "smile hips"], ["1:emperor", 0, 0.2, "grin wave"]]); t.who(C.LADY, [["", 0.95, -1.2, "neutral L"], ["1:emperor", 0.95, -1.2, "shock L oops"]], 0.9); t.card(X.shadeGlow("255,225,130"), 2.2, [["1:emperor", 0, 2.1, -0.7]], { add: true }); },
// he was rich: top hat, coins
"2 2 calm warm flash": (t) => { t.set(inn(), X.counter(1.8, "#6a3f2c", "#a8683c", 0.85)).cam(1.75, 6.0, 1.6); t.who(R, [["", 0, -0.7, "grin hips y0.2"]]); t.many(X.moneyPic(), 0.55, [[-0.55, 1.1, 0.1], [-0.52, 1.25, 0.12], [-0.57, 1.4, 0.14], [0.55, 1.1, 0.1], [0.52, 1.25, 0.12], [0.57, 1.4, 0.14]]); t.many(X.coinPic, 0.3, [[-0.15, 1.06, 0.3], [0.15, 1.06, 0.3]], "2:rich"); },
// he hugs a mountain of rice
"3 3 stop day": (t) => { t.set(sea("#4a9ab8"), B([[16, 0.4, 5, 0, -0.4, 2.2, "#a8794c"], [16, 0.12, 0.3, 0, -0.02, -0.3, "#c8955a"]])).cam(1.75, 6.4, 1.5); t.card(rice, 2.0, [["3:bet", 0, 0.6, 0.4]]); t.who(R, [["", 0, -0.2, "smile hold y0.1"], ["3:rice", 0, -0.2, "laugh cheer y0.5"]]); },
// behind him ship after ship after ship; he turns round
"4 4 climb day": (t) => { t.set(sea("#4a9ab8"), B([[16, 0.4, 5, 0, -0.4, 2.2, "#a8794c"], [16, 0.12, 0.3, 0, -0.02, -0.3, "#c8955a"]])).cam(1.9, 7.6, 2.0); [["", 1.9, -7, "4:whole", 0.9], ["4:right", 6, -10, "4:after", -1.4], ["4:more", 8, -14, "4:showed", 1.6], ["4:up", 8, -17, "4:full", -2.6]].forEach(([w, x, z, to, x1], i) => t.obj(sailShip(), [[w as string, x as number, 0, z as number, 1], [to as string, x1 as number, 0, z as number, 1, 0, 40]], { bob: 0.05 })); t.who(R, [["", -0.4, 0.3, "grin hips"], ["4:more", -0.4, 0.3, "nervous R"], ["4:rice", -0.4, 0.3, "shock R oops"]]); t.card(sack(), 0.7, [["", 0.55, 0.38, 0.5]]); },
// empty pockets, alone, people pass
"5 5 lazy golden": (t) => { t.set(new Street()).cam(1.7, 6.2, 1.5); t.who(P, [["", 0, 0.1, "dazed shrug"], ["5:alone", 0, 0.1, "nervous low"], ["5:name", 0, 0.1, "dazed hang"]]); t.who(C.CLERKS[1], [["", -2.6, -0.9, "neutral R"], ["5:alone", 2.8, -0.9, "neutral R"]], 0.9); t.who(C.LADY, [["", 2.6, -1.3, "neutral L"], ["5:nobody", -2.8, -1.3, "neutral L"]], 0.9); },
// newspaper office: he lays down a letter like a jewel
"6 6 sneaky warm": (t) => { t.set(inn(), X.counter(2.2, "#6a3f2c", "#a8683c", 0.85)).cam(1.75, 6.2, 1.6); t.who(C.EDITOR, [["", 0.4, -0.75, "neutral L hold y0.2"], ["6:letter", 0.4, -0.75, "dazed L y0.2"], ["7:emperor", 0.4, -0.75, "shock read y0.2"]]); t.who(N, [["", -2.2, 0.75, "smile R"], ["6:walks", -0.6, 0.75, "smile R push"], ["7", -0.6, 0.75, "smile R hips"], ["7:emperor", -0.6, 0.75, "grin hips"]], 0.95); t.card(X.letterPic(), 0.42, [["6:letter", -0.05, 1.12, 0.3], ["7:emperor", 0.35, 1.45, -0.2, 0, 0, 8]]); },
// the editor bites his lip, laughs, prints it
"7 8 full warm": (t) => { t.set(inn(), X.counter(2.2, "#6a3f2c", "#a8683c", 0.85)).cam(1.75, 5.6, 1.65); t.who(C.EDITOR, [["", -0.35, -0.75, "nervous oops y0.2"], ["8:funny", -0.35, -0.75, "laugh belly y0.2 sway"], ["8:prints", -0.35, -0.75, "grin R point y0.2"]]); t.card(news(king), 0.95, [["8:prints", 0.42, 1.65, 0.2]], { rock: 0.02 }); },
// he signs an order; congress sleeps on
"8 9 climb warm": (t) => { t.set(inn(), X.counter(1.9, "#6a3f2c", "#a8683c", 0.85)).cam(1.7, 5.4, 1.5); t.who(N, [["", 0, -0.7, "stern work y0.2"], ["9:fires", 0, -0.7, "stern raise y0.2"]]); t.card(order, 0.45, [["", 0.05, 1.18, 0.25, 1, 0.1]]); t.cut("9:congress#2", "cool").set(hall(), B([[3.4, 0.9, 0.5, 0, 0, 0.1, "#7a4a34"]])).cam(1.7, 6.0, 1.5); [C.OLDPROFS[0], C.INVESTOR, C.OLDPROFS[1]].forEach((o, i) => t.who(o, [["", -0.72 + i * 0.72, -0.7, "smile_closed sway cross"]], 0.95)); t.many(zz, 0.42, [[-0.6, 2.35, -0.4], [0.1, 2.5, -0.4], [0.75, 2.35, -0.4]], "", "", { bob: 0.08 }); },
// he orders the army; the army plays cards
"9 10 climb warm": (t) => { t.set(inn(), X.counter(1.9, "#6a3f2c", "#a8683c", 0.85)).cam(1.7, 5.2, 1.5); t.who(N, [["", 0, -0.7, "stern work y0.2"], ["10:kick", 0, -0.7, "stern talk point y0.2"]]); t.many(order, 0.4, [[-0.5, 1.2, 0.2], [0.5, 1.2, 0.2]]); t.cut("11", "day").set(new Land({ fence: false }), new Tent("#8a9a6a", "#c8d0a0", 3)).cam(1.6, 6.2, 1.3); t.obj(new Table(true, 1.2), [["", 0, 0, -0.1]]); t.who(C.SOLDIER06, [["", -0.68, -0.3, "neutral R", { ...A(-46, 60, 30, 20), ...held(1, cards, 0.26) }]], 0.95); t.who(C.TROOP, [["", 0.68, -0.3, "smile L", { ...A(-30, 20, 46, 60), ...held(0, cards, 0.26) }], ["11:either", 0.68, -0.3, "laugh L", { ...A(-30, 20, 46, 60), ...held(0, cards, 0.26) }]], 0.95); },
// but his city notices: hats go up as he passes
"10 12 full golden": (t) => { t.set(new Street()).cam(1.8, 6.8, 1.65); t.who(N, [["", -0.9, 0.5, "smile R"], ["12:notices", 0, 0.5, "grin wave"]]); t.who(C.BAKER, [["", -0.85, -0.7, "smile R"], ["12:notices", -0.85, -0.7, "grin wave"]], 0.92); t.who(C.LADY, [["", 0.85, -0.7, "smile L"], ["12:notices", 0.85, -0.7, "grin clap"]], 0.92); },
// kid with a toy badge; a grown man's hands go up, smiling
"11 13 waltz day fade8": (t) => { t.set(new Street()).cam(1.65, 6.0, 1.5); t.who(C.PUPILS[1], [["", -0.5, 0.2, "stern R y0.1", { ...A(-46, 78, 66, 0), ...held(1, X.badgePic, 0.24) }], ["14", -0.5, 0.2, "stern hips R y0.1"]], 1.05); t.who(C.MAILMAN, [["", 0.5, 0.1, "neutral L"], ["13:arrest", 0.5, 0.1, "shock L"], ["14", 0.5, 0.1, "dazed chin lookL"], ["15:hands", 0.5, 0.1, "smile L up"], ["15:better", 0.5, 0.1, "grin L up"]]); t.card(X.badgePic, 0.45, [["14:plastic", -0.5, 2.35, 0.2], ["15:hands", -0.5, 2.35, 0.2, 0]], { rock: 0.15 }); },
// a waiter studies the homemade bill, and bows
"12 16 stop warm": (t) => { t.set(room("#b85a4a", "#6a2f34", [1.2], "#2f3a64"), X.counter(1.3, "#fbf6ea", "#fbf6ea", 0.8)).cam(1.7, 5.8, 1.5); t.who(N, [["", -0.55, -0.7, "smile R y0.15", { ...A(-46, 78, 66, 16), ...held(1, X.moneyPic(true), 0.26) }], ["16:take", -0.55, -0.7, "smile hips R y0.15"]]); t.who(C.WAITER, [["", 0.55, -0.7, "neutral L y0.15"], ["16:restaurants", 0.55, -0.7, "neutral L y0.15", { ...A(-30, 14, 46, 78), ...held(0, X.moneyPic(true), 0.26) }], ["16:take", 0.55, -0.7, "smile_closed L beg nod y0.15"]]); t.card(X.soupPic, 0.45, [["16:take", 0, 1.05, 0.2]]); },
// a new guard, a cell door
"13 17 tension cool": (t) => { t.set(room("#5a7090", "#34445e"), X.cell()).cam(1.7, 6.0, 1.6); t.who(N, [["", 0.6, 0.6, "neutral L"], ["17:arrests", -0.22, -0.8, "nervous hold"], ["17:crazy", -0.22, -0.8, "stern hips"]]); t.who(C.COPPERS[0], [["", -0.6, 0.7, "stern R point"], ["17:arrests", 0.62, 0.7, "stern L pointL"], ["17:crazy", 0.62, 0.7, "stern cross"]], 0.95); },
// the whole city is furious
"14 18 chase day": (t) => { t.set(new Street()).cam(1.8, 7.0, 1.7); [C.BAKER, C.LADY, C.WAITER, C.EDITOR, C.GRANNY].forEach((o, i) => t.who(o, [["", -0.85 + (i % 3) * 0.85 + (i > 2 ? 0.42 : 0), i > 2 ? -0.8 : 0.3, "stern talk hop " + ["raise", "raiseL", "up", "raise", "raiseL"][i]]], 0.94)); },
// the headline: clean hands; a row of kings looks away
"15 19 stop warm": (t) => { t.set(inn()).cam(1.8, 5.6, 1.75); t.card(news(king), 1.35, [["", -0.05, 1.8, 0]], { rock: 0.01 }); t.many(X.tickPic, 0.42, [[-0.6, 2.65, 0.3], [0, 2.75, 0.3], [0.55, 2.65, 0.3]], "19:never", "19:country"); t.cut("20").set(room("#8a4a5a", "#4a2a3a"), B([[3.0, 0.2, 0.8, 0, 0, -0.2, "#c23a3a"]])).cam(1.75, 6.2, 1.65); [C.ALPPRINCE, C.WARKING, C.SEAPRINCE].forEach((o, i) => t.who(o, [["", -0.72 + i * 0.72, -0.2, "stern hips y0.2"], ["20:most", -0.72 + i * 0.72, -0.2, ["whistle lookL", "nervous low", "whistle lookR"][i] + " y0.2"]], 0.95)); },
// the chief opens the door himself, hat off
"16 21 relief day": (t) => { const d = X.doorG("#4a5a74", "#d8ccb8"); d.root.position.set(0.35, 0, -1.2); t.set(new Street(), d.root).cam(1.7, 6.0, 1.6); t.run((f) => d.open(lin(f, t.q("21:let") - 4, t.q("21:let") + 10))); t.who(N, [["21:let", 0.35, -1.5, "smile hang"], ["21:go", 0.1, 0.3, "smile hips"]]); t.who(C.COPPERS[1], [["", -0.65, 0.0, "nervous R hold"], ["21:sorry", -0.65, 0.0, "nervous talk R beg nod"]], 0.95); },
// salute, salute, salute down the street
"17 22 full golden": (t) => { t.set(new Street()).cam(1.8, 7.4, 1.7); salute(t, C.COPPERS[0], -0.85, -0.6, "22:policeman"); salute(t, C.COPPERS[1], 0.0, -1.0, "22:salutes"); salute(t, C.COPPERS[2], 0.85, -0.6, "22:walks"); t.who(N, [["", -2.8, 0.7, "smile R"], ["22:day", -0.3, 0.7, "smile R hips"], ["22:salutes", 0.5, 0.7, "smile R wave"]]); },
// a long line with hats held to the chest; an old hat with a feather on a chair
"18 23 relief golden": (t) => { t.set(new Street()).cam(1.8, 8.0, 1.6, { to: ["23:goodbye", 1.4, 5.6, 1.2, 40] }); [C.BAKER, C.LADY, C.WAITER, C.EDITOR].forEach((o, i) => t.who(o, [["", [-1.0, 1.0, -0.62, 0.66][i], [0, 0, -1.6, -1.6][i], "neutral hold " + (i % 2 ? "L" : "R")]], 0.92)); t.obj(X.stool(0.75, "#7a4a34"), [["", 0, 0, 0.3]]); t.card(hat, 0.85, [["", 0, 1.08, 0.35]]); t.card(X.shadeGlow("255,225,140"), 2.4, [["", 0, 1.2, -0.3]], { add: true }); },
});
