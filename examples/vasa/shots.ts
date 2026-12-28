// the warship that lasted twenty minutes: every time comes from the voice.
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
const KG = C.WARKING, AD = C.SHIPADMIRAL, SW = C.SHIPWRIGHT, BH = C.BIGHATS, HB = "#4a9ab8";
const quay = () => B([[16, 0.5, 5, 0, -0.5, 2.6, "#a8794c"], [16, 0.12, 0.3, 0, -0.02, 0.1, "#c8955a"]]);
/** the ship on the water: lean in degrees and sink depth */
const ship = (t: Tell, x: number | ((f: number) => number), z: number, s: number, lean: (f: number) => number = () => 0, sink: (f: number) => number = () => 0) => { const g = X.vasa(); g.scale.setScalar(s); t.set(g); t.run((f) => { g.position.set(typeof x === "number" ? x : x(f), 0.03 * Math.sin(f * 0.1) - sink(f), z); g.rotation.set((lean(f) * Math.PI) / 180, 0, 0); }); return g; };
const deck = () => { const g = B([[14, 0.3, 6, 0, -0.3, 0.6, "#c8955a"], [14, 0.7, 0.2, 0, 0, -2.2, "#a8683c"], [14, 0.14, 0.34, 0, 0.7, -2.2, "#f0c243"]]); cy(g, [[0.28, 0.24, 7, 0, 0, -1.6, "#8a5638"]]); return g; };
const cabin = () => room("#7a5038", "#4a2f24"), studio = () => room("#c8955a", "#7a4a34", [1.2]);
const wat = (t: Tell) => t.card(pic(400, 200, (p) => { p.g.fillStyle = "#5fb0d0"; p.g.fillRect(0, 0, 400, 200); }), 4.4, [["", 0, -0.15, -0.05]]);
const pole = pic(40, 400, (p) => p.band([[20, 8], [20, 392]], "#8a5638", 14, 6));
const book = (i: number) => X.bookPic(["#c23a3a", "#3f6ab0", "#4f9a5a", "#e0a030"][i % 4]);
const pack = pic(220, 260, (p) => { p.stroke(curve([[70, 40], [110, 8], [150, 40]]), 14); p.poly(curve([[30, 80], [60, 36], [160, 36], [190, 80], [200, 240], [20, 240], [30, 80]]), "#3f7ab8", 12); p.poly([[52, 140], [168, 140], [168, 220], [52, 220]], "#5a9ad8", 8); });
const flagS = X.flagPic("#3f6ab0", "#f0c243", "#3f6ab0"), cloudB = pic(360, 300, (p) => { p.g.save(); p.g.scale(0.62, 1); X.cloudy().fn(p); p.g.restore(); p.dot(110, 130, 8); p.dot(150, 130, 8); p.ell(60, 160, 14, 14, "#2b2230", 0); });
export const SHOTS = tell({
// golden ship, flags; it leans, and keeps leaning
"1 1 opening day": (t) => { t.set(sea(HB)).cam(2.4, 13, 2.6); ship(t, 0, -1, 0.72, (f) => 14 * sm(f, t.q("1:sank") - 6, t.q("1:harbor") + 10), (f) => 0.5 * sm(f, t.q("1:day"), t.q("1:harbor") + 10)); t.many(X.cloudy(), 1.8, [[-1.6, 6.4, -8], [1.8, 5.8, -8]], "", "", { bob: 0.05 }); },
// the king wants the scariest ship; cannons; statues
"2 2 calm warm flash": (t) => { t.set(studio(), X.counter(2.0, "#7a4a34", "#c8955a", 0.85)).cam(1.75, 6.0, 1.6); t.who(KG, [["", -0.45, -0.75, "stern R point y0.2"], ["2:scariest", -0.45, -0.75, "grin raise y0.2"]]); t.who(SW, [["", 0.6, -0.75, "neutral L hold y0.2"], ["2:scariest", 0.6, -0.75, "nervous L y0.2"]], 0.96); t.card(X.shipCut(0), 0.95, [["2:ship", 0.05, 3.05, -0.3]]); },
// two rows of gun holes light up, then golden statues
"3 3 climb day": (t) => { t.set(sea(HB)).cam(2.0, 10.5, 2.6, { to: ["4", 2.0, 9.0, 2.4, 40] }); ship(t, 0, -1, 0.8); [0, 1, 2, 3].forEach((i) => t.card(X.statuePic, 0.42, [[["4:hundreds", "4:of", "4:carved", "4:statues"][i], -1.0 + i * 0.66, 1.62, 0.3]])); t.many(X.shadeGlow("255,150,60"), 0.6, [[-0.95, 0.45, 0.1], [-0.35, 0.45, 0.1], [0.25, 0.45, 0.1], [0.85, 0.45, 0.1], [-0.95, 0.85, 0.1], [-0.35, 0.85, 0.1], [0.25, 0.85, 0.1], [0.85, 0.85, 0.1]], "3:two", "3:cannons", { add: true }); },
// letters pile up on the builder's desk
"4 5 chase warm": (t) => { t.set(studio(), X.counter(2.2, "#7a4a34", "#c8955a", 0.85)).cam(1.75, 5.6, 1.6); t.who(SW, [["", 0, -0.75, "neutral work y0.2"], ["5:is", 0, -0.75, "nervous read y0.2"], ["5:is#2", 0, -0.75, "nervous eyes y0.2"], ["6", 0, -0.75, "pained ears y0.2"]]); const at: [number, number, number][] = []; for (let r = 0; r < 8; r++) for (const x of [-0.72, 0.74, -0.25, 0.27]) if (Math.abs(x) > 0.5 || r < 3) at.push([x + 0.06 * hash(r, 3), 1.08 + r * 0.22, 0.25 - 0.04 * r]); t.many(X.letterPic(), 0.46, at, "5:letters", "6:ready"); },
// thirty men run across the deck
"5 7 sneaky golden": (t) => { t.set(sea(HB), deck()).cam(1.9, 7.6, 1.8); t.who(AD, [["", 0, -1.0, "stern hips y0"], ["8:run", 0, -1.0, "stern raise"]]); const M = [...C.SAILORS.slice(0, 3), ...C.PIRATES.slice(0, 2)]; for (let i = 0; i < 6; i++) t.who(M[i % M.length], [["", -0.9 + 0.12 * i, 0.9 - 0.25 * (i % 3), "neutral R"], ["8:run", 3.0 + 0.3 * i, 0.9 - 0.25 * (i % 3), "stern run R"]], 0.88); },
// left, right, left; the whole deck tilts; stop!
"6 9 tension golden": (t) => { const g = deck(); const all = new THREE.Group(); all.add(g); t.set(sea(HB), all).cam(1.9, 7.6, 1.8); const a = (f: number) => 0.02 + 0.13 * lin(f, t.p.a, t.q("10:yells")), r = (f: number) => a(f) * Math.sin((f - t.p.a) * 0.13); const M = C.SAILORS; const ws = [0, 1, 2, 3].map((i) => t.who(M[i % M.length], [["", -0.75 + i * 0.5, 0.7 - 0.3 * (i % 2), "nervous oops"], ["10", -0.75 + i * 0.5, 0.7 - 0.3 * (i % 2), "shock up"]], 0.88)); ws.push(t.who(AD, [["", 0, -0.9, "nervous hang"], ["10:yells", 0, -0.9, "shock talk up"]], 0.98)); t.run((f) => { all.rotation.z = r(f); for (const w of ws) { const m = w.a.mesh; m.position.y += Math.sin(r(f)) * m.position.x; m.rotation.z = r(f); } }); },
// a ring of big hats: eyes go round, all land on the smallest
"7 11 stop warm": (t) => { t.set(cabin()).cam(1.75, 6.2, 1.65); t.card(X.shadeGlow(), 3.2, [["", 0, 2.8, -1.4]], { add: true }); [BH[0], AD, BH[1]].forEach((o, i) => t.who(o, [["", -0.72 + i * 0.72, -0.3, "nervous hold " + ["R", "lookR", "L"][i]], ["11:looks", -0.72 + i * 0.72, -0.3, "nervous " + ["R", "lookL", "L"][i]], ["12", -0.72 + i * 0.72, -0.3, "whistle " + ["lookL", "up", "lookR"][i]], ["12:tells", -0.72 + i * 0.72, -0.3, "stern " + ["low", "low", "low"][i]]], 0.96)); t.who(SW, [["12:one", 0.2, 0.8, "neutral up"], ["12:tells", 0.2, 0.8, "shock shake"]], 0.72); },
// so what is wrong with it
"8 13 mystery day": (t) => { t.set(sea(HB), quay()).cam(1.8, 7.2, 1.8); ship(t, 0.9, -6, 0.8); t.who(SW, [["", -0.3, 0.4, "dazed chin R"]]); },
// books low in the bag: fine; tied on the head: one finger
"9 14 waltz day fade8": (t) => { t.set(new Street()).cam(1.7, 6.2, 1.6); t.who(C.STUDENT, [["", 0, 0.1, "smile hips"], ["15:fine", 0, 0.1, "grin raise"], ["16", 0, 0.1, "nervous up"], ["16:push", 0, 0.1, "shock up"], ["16:floor", 0.1, 0.1, "dazed sit y0.05"]]); t.card(pack, 0.75, [["", 0.62, 0.5, 0.4], ["16", 0.62, 0.5, 0.4, 0, 0, 5]]); [0, 1, 2].forEach((i) => t.card(book(i), 0.5, [["15:heavy", 0.62, 0.3 + i * 0.17, 0.5], ["16", 0.62, 0.3 + i * 0.17, 0.5, 0, 0, 4]])); for (let i = 0; i < 6; i++) t.card(book(i), 0.55, [["16:tie", 0, 2.12 + i * 0.185, 0.15], ["16:push", 0.3 + 0.1 * i, 2.0 + i * 0.17, 0.3, 1, -0.3, 6], ["16:floor", 0.45 + 0.08 * (i % 3), 0.12 + 0.16 * Math.floor(i / 2), 0.7, 1, -0.2 + 0.1 * i, 8]]); t.who(C.PUPILS[2], [["16:head", -0.75, 0.3, "smile R"], ["16:push", -0.75, 0.3, "grin R push"], ["16:floor", -0.75, 0.3, "shock R oops"]], 0.95); },
// cut-open ship: the top half glows red
"10 17 tension day": (t) => { t.s.backdrop("#a8d8ec"); t.cam(1.9, 5.8, 1.9); wat(t); t.card(live(640, 640, (f) => Math.round(10 * lin(f, t.q("17:weight"), t.q("17:weight") + 12)) + 100 * Math.round(8 * lin(f, t.q("18:push"), t.q("18:once") + 4)), (k) => X.shipCut((k % 100) / 10, -0.05 * Math.floor(k / 100)).fn), 2.4, [["", 0, 1.9, 0]]); t.card(cloudB, 0.75, [["18", 0.75, 3.2, 0.3], ["18:push", 0.65, 3.1, 0.3, 1.1, 0, 5]], { bob: 0.03 }); t.card(pic(420, 400, gust), 0.6, [["18:push", 0.2, 3.0, 0.4]]); },
// it sails; the whole city waves
"11 19 full day": (t) => { t.set(sea(HB), quay()).cam(2.0, 9.4, 2.3); ship(t, (f) => 1.0 - 0.012 * (f - t.p.a), -5, 0.85); [C.LADY, C.BAKER, C.GRANNY, C.PUPILS[0]].forEach((o, i) => t.who(o, [["", -1.05 + i * 0.7, 1.0 + 0.2 * (i % 2), "laugh cheer"], ["19:whole", -1.05 + i * 0.7, 1.0 + 0.2 * (i % 2), "grin wave"]], 0.9)); t.many(flagS, 0.5, [[-1.2, 2.55, 0.9], [1.3, 2.5, 0.9]]); },
// a little puff; it leans; the gun holes dip under
"12 20 stop day": (t) => { t.set(sea(HB)).cam(2.0, 10.4, 2.1); ship(t, 0, -1, 0.8, (f) => 24 * sm(f, t.q("20:leans"), t.q("21")), (f) => 0.55 * sm(f, t.q("20:water"), t.q("21:less"))); t.card(cloudB, 0.8, [["", 1.5, 4.6, 0.4], ["20:puff", 0.95, 4.5, 0.4, 1, 0, 8]], { bob: 0.04 }); t.card(pic(420, 400, gust), 0.6, [["20:puff", 0.3, 4.3, 0.4], ["20:leans", -0.4, 4.2, 0.4, 0, 0, 14]]); t.many(X.splash, 0.6, [[-1.1, 0.25, 0.7], [-0.4, 0.25, 0.7], [0.3, 0.25, 0.7], [1.0, 0.25, 0.7]], "20:water", "20:cannons"); },
// only the flag; hats held to the chest on the quay
"13 21 lazy golden quiet": (t) => { t.set(sea(HB), quay()).cam(1.9, 8.4, 2.0); t.card(pole, 0.26, [["", 0.3, 1.3, -4]]); t.card(flagS, 0.8, [["", 0.7, 2.25, -3.95]]); [AD, SW, C.GRANNY].forEach((o, i) => t.who(o, [["", -0.95 + i * 0.75, 1.0, "nervous low"], ["21:mile", -0.95 + i * 0.75, 1.0, "neutral lookR hold"]], 0.92)); },
// the big trial: a row of shrugs; only God knows
"14 22 stop warm": (t) => { t.set(room("#8a6048", "#4a3028", [-1.2]), X.counter(1.7, "#4a3028", "#8a6048", 1.0)).cam(1.85, 6.8, 1.75); t.who(C.JUDGE, [["", 0, -0.9, "stern talk hold y0.55"], ["22:blame", 0, -0.9, "stern point y0.55"], ["23", 0, -0.9, "dazed y0.55"], ["23:god", 0, -0.9, "dazed up y0.55"]]); [BH[0], BH[2]].forEach((o, i) => t.who(o, [["", i ? 0.8 : -0.8, 0.75, "nervous " + (i ? "L" : "R")], ["22:blame", i ? 0.8 : -0.8, 0.75, i ? "nervous L pointL" : "nervous R point"], ["23:only", i ? 0.8 : -0.8, 0.75, "dazed shrug"]], 0.92)); t.card(X.shadeGlow("255,240,190"), 2.6, [["23:god", 0, 4.2, -1.8]], { add: true }); },
// today: dry, huge, silent; tiny visitors
"15 24 relief warm fade8": (t) => { t.s.backdrop("#3a2e34"); t.set(B([[40, 0.2, 20, 0, -0.2, 0, "#5a4a48"], [4.2, 0.35, 1.0, 0, 0, -1.4, "#4a3c3c"], [0.3, 0.9, 0.9, -1.4, 0.2, -1.4, "#6a5650"], [0.3, 0.9, 0.9, 1.2, 0.2, -1.4, "#6a5650"]])).cam(2.0, 12, 3.0); const g = X.vasa(); g.scale.setScalar(0.85); t.set(g); t.run(() => g.position.set(0, 0.85, -1.6)); t.card(X.shadeGlow("255,225,160"), 7, [["", 0, 3.6, -3]], { add: true }); [C.TEACHER, C.PUPILS[1], C.STUDENT].forEach((o, i) => t.who(o, [["", -0.9 + i * 0.75, 1.0, "neutral up"], ["25:steady", -0.9 + i * 0.75, 1.0, ["smile hips", "grin point", "smile up"][i]]], 0.62)); },
});
