// the man who cut his own rope: every time comes from the voice.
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
const plan = X.pagePic({ pic: (p) => { p.poly([[70, 60], [210, 60], [210, 260], [70, 260]], "#cfe0f0", 8); p.stroke([[140, 60], [140, 150]], 8, "#d5392c"); p.poly([[96, 150], [184, 150], [184, 220], [96, 220]], "#f0c243", 8); } });
const rays2 = pic(300, 300, (p) => rays(0)(p));
const topHat = pic(240, 200, (p) => { p.poly(curve([[60, 160], [56, 30], [120, 18], [184, 30], [180, 160]]), "#2f2a38", 11); p.poly([[60, 116], [180, 116], [180, 146], [60, 146]], "#c23a3a", 7); p.poly(curve([[14, 156], [60, 170], [180, 170], [226, 156], [190, 188], [50, 188], [14, 156]]), "#2f2a38", 10); });
const O = C.LIFTMAN, OB = C.LIFTMAN_BARE, CR = [C.VESTMAN, C.BUTCHER, C.HOAXLADY, C.WAGERMAN, C.FISHMONGER];
const hall = () => { const g = new Land({ ground: "#d8c8a8", hill: "#b8c8d8", wood: false, fence: false }).root; const l: Parameters<typeof B>[0] = []; for (let i = 0; i < 9; i++) l.push([0.16, 9, 0.16, -8 + i * 2, 0, -7, "#6a9ab0"]); for (const y of [3, 6, 8.9]) l.push([18, 0.16, 0.16, 0, y, -7, "#6a9ab0"]); g.add(B(l)); return g; };
const shaft = () => room("#8a7a6a", "#5a4a3e"), office = () => room("#a88a68", "#5f4632", [1.2]);
/** crowd seen from behind the lift, faces up */
const crowd = (t: Tell, keys: (i: number) => [string, string][], z = 0.9, k = 0.85) => [-0.78, 0, 0.78].forEach((x, i) => t.who(CR[i], keys(i).map(([w, d]) => [w, x, z, d] as [string, number, number, string]), k));
const noRope = (L: X.LiftRig, on = false) => { L.car.children[L.car.children.length - 1].visible = on; };
const box = X.crate(0.9, 0.7);
export const SHOTS = tell({
// high platform, a man in a top hat, a crowd below, an axe
"1 1 opening day": (t) => { const L = new X.LiftRig(8); t.set(hall(), L).cam(2.4, 10, 3.0); L.at(3.0); t.run(() => L.at(3.0)); t.who(O, [["", -0.25, 0, "smile hips y3.0"], ["1:cut", -0.25, 0, "grin raise y3.0"]], 0.8); t.who(C.VESTMAN, [["", 0.55, 0, "nervous L y3.0"], ["1:cut", 0.55, 0, "stern L y3.0", { ...A(-46, 78, 54, -20), ...held(1, X.axePic, 0.34) }]], 0.75); crowd(t, () => [["", "neutral up"], ["1:rope", "shock oops"]], 1.0, 0.75); },
// nobody will ride; boxes go up alone, workers take the stairs
"2 2 calm warm flash": (t) => { const L = new X.LiftRig(7); t.set(shaft(), L).cam(1.9, 7.6, 1.9); L.root.position.set(0.35, 0, -1); t.run((f) => { L.at(1.6 * lin(f, t.q("3"), t.q("3") + 50)); box.visible = true; box.position.set(0.35, 1.6 * lin(f, t.q("3"), t.q("3") + 50), -1); }); t.set(box); t.who(CR[0], [["", -0.85, 0.4, "neutral R"], ["2:nobody", -0.85, 0.4, "nervous R shake"], ["3", -0.85, 0.4, "smile R point"]], 0.95); t.who(CR[2], [["", -0.3, -0.2, "nervous R cross"], ["3", -0.3, -0.2, "neutral R"]], 0.92); },
// ping: the rope snaps, a crate drops past
"3 4 stop warm": (t) => { const L = new X.LiftRig(7); L.car.visible = false; const b2 = X.crate(0.9, 0.7); t.set(shaft(), L, b2).cam(1.8, 7.0, 1.8); L.root.position.set(0.3, 0, -1); t.run((f) => { const k = lin(f, t.q("4:snaps"), t.q("4:snaps") + 9); L.car.visible = true; b2.position.set(0.3, 3.0 * (1 - k * k) + 0.04, -1); L.at(3.0 * (1 - k * k)); }); t.card(X.dustPuff(), 2.0, [["4:snaps+8", 0.3, 0.4, 0.0], ["4:snaps+20", 0.3, 0.7, 0.0, 0, 0, 14]]); t.who(CR[0], [["", -0.8, 0.5, "neutral up R"], ["4:snaps", -0.8, 0.5, "shock up R"]], 0.95); },
// a whole city with a flat top
"4 5 lazy golden": (t) => { const g = new Land({ ground: "#b8b0a0", hill: "#a8b0b8", wood: false, fence: false }).root; ["#c98a6a", "#d8b088", "#b87a5a", "#c8a078", "#b88a70"].forEach((c, i) => { const b = block(1.7, 4.2, 1.6, c, { cols: 2, rows: 2 }); b.position.set(-3.6 + i * 1.8, 0, -3 - 0.4 * (i % 2)); g.add(b); }); t.set(g).cam(2.0, 10.5, 2.6); t.who(CR[3], [["", -0.5, 0.8, "nervous up"], ["5:buildings", -0.5, 0.8, "dazed shrug"]], 0.85); const fl = pic(560, 60, (p) => { p.g.setLineDash([34, 20]); p.stroke([[14, 30], [546, 30]], 20, "#d5392c"); }); t.card(fl, 3.6, [["5:stop", 0, 4.75, -1.5]]); },
// he has a fix; doors close in his face for a year
"5 6 waltz warm": (t) => { const d = X.doorG("#7a5a44"); d.root.position.set(0.55, 0, -0.9); t.set(office(), d.root).cam(1.7, 5.8, 1.6); t.run((f) => d.open(1 - lin(f, t.q("7:nobodys") - 2, t.q("7:nobodys") + 6))); t.who(OB, [["", -0.45, 0.1, "smile R", { ...A(-46, 78, 56, 0), ...held(1, plan, 0.3) }], ["7", -0.45, 0.1, "smile talk R", { ...A(-46, 78, 60, 0), ...held(1, plan, 0.3) }], ["7:nobodys", -0.45, 0.1, "dazed F", { ...A(-46, 78, 36, 50), ...held(1, plan, 0.3) }]]); t.who(CR[3], [["", 0.75, -1.5, "stern L"], ["7", 0.75, -1.5, "stern L shake"]], 0.95); },
// the biggest fair: a tall frame everybody can see
"6 8 climb day": (t) => { const L = new X.LiftRig(9); t.set(hall(), L).cam(2.0, 9.6, 2.9); t.run((f) => { L.root.scale.y = 0.05 + 0.95 * sm(f, t.q("8:builds"), t.q("8:everybody")); L.at(0.05); }); t.who(OB, [["", 0, 1.2, "smile hips"], ["8:builds", 0, 1.2, "smile work"], ["8:everybody", 0, 1.2, "grin cheer"]], 0.85); t.who(CR[1], [["8:everybody", -0.85, 0.9, "neutral up"]], 0.8); t.who(CR[2], [["8:everybody", 0.85, 0.9, "neutral up"]], 0.8); },
// up he goes, people laugh
"7 9 full day": (t) => { const L = new X.LiftRig(8); t.set(hall(), L).cam(2.2, 9.6, 2.7); const y = (f: number) => 2.9 * sm(f, t.p.a - 6, t.q("9:up") + 24); t.run((f) => L.at(y(f))); const w = t.who(O, [["", 0, 0, "smile hips"]], 0.82); t.run((f) => { w.a.mesh.position.y += y(f); }); crowd(t, () => [["", "neutral up"], ["9:laughing", "laugh sway belly"]], 1.0, 0.78); },
// laughter fades face by face: the axe
"8 10 tension day": (t) => { const L = new X.LiftRig(8); t.set(hall(), L).cam(3.6, 6.0, 4.1); t.run(() => L.at(3.0)); t.who(O, [["", -0.4, 0, "smile hips y3.0"], ["11", -0.4, 0, "smile lookR y3.0"]], 0.9); t.who(C.VESTMAN, [["", 0.45, 0, "neutral y3.0"], ["10:axe", 0.45, 0, "stern y3.0", { ...A(-46, 78, 50, -10), ...held(1, X.axePic, 0.4) }]], 0.9); t.cut("11").set(hall()).cam(1.7, 5.6, 1.6); t.who(CR[2], [["", -0.5, 0, "nervous up"], ["11:going", -0.5, 0, "nervous eyes"]]); t.who(C.PUPILS[2], [["", 0.1, 0.3, "neutral up"], ["11:going", 0.1, 0.3, "grin up"]], 0.95); t.who(CR[1], [["", 0.6, -0.3, "shock oops"]], 0.95); },
// swing, the rope snaps, open mouths, everything drops an inch and holds
"9 12 stop day": (t) => { const L = new X.LiftRig(9); t.set(hall(), L).cam(3.6, 7.0, 4.3); const c = "12:snaps", dr = "13:drops", y = (f: number) => 3.0 - 0.28 * sm(f, t.q(dr) - 2, t.q(dr) + 3) + 0.05 * Math.sin((f - t.q(dr)) * 1.2) * Math.max(0, 1 - Math.abs(f - t.q(dr) - 6) / 12); t.run((f) => { L.at(y(f)); noRope(L, f < t.q(c)); }); const a = t.who(O, [["", -0.4, 0, "smile hips"], ["12:rope", -0.4, 0, "neutral up"], [dr, -0.4, 0, "shock up"], ["14:and", -0.4, 0, "smile hips"], ["14:stops", -0.4, 0, "grin hips"]], 0.88), b = t.who(C.VESTMAN, [["", 0.45, 0, "stern", { ...A(-46, 78, 54, -34), ...held(1, X.axePic, 0.4) }], ["12:does", 0.45, 0, "stern L", { ...A(-46, 78, 66, 10), ...held(1, X.axePic, 0.4, 0, 1.2) }], [dr, 0.45, 0, "shock up"], ["14:stops", 0.45, 0, "dazed F shrug"]], 0.88); t.run((f) => { a.a.mesh.position.y += y(f); b.a.mesh.position.y += y(f); }); t.card(X.ropePic(3), 0.24, [[c, 0.1, 6.4, 0.2, 1, 0], [c + "+2", 0.7, 7.6, 0.2, 1, -1.1, 12]]); t.card(rays2, 1.0, [[c, 0.05, 5.6, 0.25], [c + "+9", 0.05, 5.6, 0.25, 0, 0, 5]]); },
// a frozen crowd, then a clunk and relief
"10 14:and relief day": (t) => { t.set(hall()).cam(1.7, 6.2, 1.6); crowd(t, (i) => [["", "shock " + ["up", "oops", "up"][i]], ["14:stops", ["dazed hang", "relief_open hang", "dazed shrug"][i]]], 0, 0.98); },
// an umbrella held shut with a hand; let go and it bursts open
"11 15 waltz cool fade8": (t) => { t.set(new Street("#b8c0c8")).cam(1.7, 5.6, 1.7); t.s.backdrop("#a8b8c8"); t.who(CR[3], [["", -0.15, 0.1, "neutral R hold"], ["16", -0.15, 0.1, "pained R hold shiver"], ["17:you", -0.15, 0.1, "smile F hold"], ["17:stopping", -0.15, 0.1, "grin raise"]]); t.card(X.umbrella(false), 1.15, [["", 0.22, 1.5, 0.35], ["17:stopping", 0.22, 1.5, 0.35, 0, 0, 2]], { rock: 0.02 }); t.card(X.umbrella(true), 1.6, [["17:stopping", 0.3, 2.45, 0.35, 1, 0, 1]]); },
// cut-open view: the rope holds the big spring shut; cut it, the arms bite the walls
"12 18 stop warm": (t) => { t.s.backdrop("#e8d0a0"); t.cam(1.9, 5.6, 1.9); const c = () => t.q("19:pops"); t.card(live(620, 620, (f) => (f < t.q("19:rope") ? 0 : f < c() ? 1 : Math.min(8, 2 + Math.floor((f - c()) * 1.2))), (k) => X.brakePic(k < 2 ? 0 : (k - 2) / 6, k < 1).fn), 1.75, [["", 0, 1.9, 0]]); t.card(X.shadeGlow("255,150,60"), 1.0, [["19:bites", -0.68, 2.0, 0.2], ["20", -0.68, 2.0, 0.2, 0]], { add: true }); t.card(X.shadeGlow("255,150,60"), 1.0, [["19:bites", 0.68, 2.0, 0.2], ["20", 0.68, 2.0, 0.2, 0]], { add: true }); t.card(X.axePic, 0.7, [["19", 0.75, 3.1, 0.3, 1, 0.3], ["19:rope", 0.15, 2.85, 0.3, 1, -0.7, 6], ["19:spring", 0.9, 3.6, 0.3, 0, 0.3, 8]]); },
// it was only keeping the brake off: he shows the cut end
"13 20 mystery day": (t) => { const L = new X.LiftRig(8); t.set(hall(), L).cam(3.6, 5.6, 4.0); t.run(() => { L.at(2.72); noRope(L); }); t.who(O, [["", -0.05, 0, "smile y2.72", { ...A(-46, 78, 52, 0), ...held(1, X.ropePic(1), 0.45) }], ["21", -0.05, 0, "grin talk y2.72", { ...A(-46, 78, 56, 14), ...held(1, X.ropePic(1), 0.45, 0, 0.4) }]], 0.95); },
// hat off; hands full of orders
"14 22 full day": (t) => { const L = new X.LiftRig(8); t.set(hall(), L).cam(2.6, 8.6, 3.2); t.run(() => { L.at(2.72); noRope(L); }); t.who(O, [["", 0, 0, "smile hips y2.72"], ["22:hat", 0, 0, "smile y-9"]], 0.85); t.who(OB, [["22:hat", 0, 0, "grin wave y2.72"]], 0.85); t.card(topHat, 0.42, [["22:hat", 0.42, 5.0, 0.2]], { rock: 0.12 }); crowd(t, () => [["", "laugh clap"], ["22:orders", "laugh up"]], 1.0, 0.82); t.many(X.pagePic({ lines: 4 }), 0.32, [[-0.95, 2.1, 1.1], [-0.3, 2.35, 1.1], [0.35, 2.2, 1.1], [0.95, 2.35, 1.1], [0, 2.75, 1.0]], "22:orders", "22:in", { rock: 0.1 }); },
// the skyline shoots up floor by floor
"15 23 relief golden": (t) => { const g = new Land({ ground: "#b8b0a0", hill: "#a8b0b8", wood: false, fence: false }).root, bs = ["#c98a6a", "#d8b088", "#8ab0c8", "#c8a078", "#7aa0c0", "#b88a70"].map((c, i) => { const b = block(1.8, 12, 1.6, c, { cols: 2, rows: 6 }); b.position.set(-4.4 + i * 1.8, 0, -4 - (i % 3)); g.add(b); return b; }); t.set(g).cam(2.0, 11, 2.8, { to: ["23:going", 3.2, 19, 5.2, 70] }); t.run((f) => bs.forEach((b, i) => { b.scale.y = 0.35 + (0.65 + 0.5 * hash(i, 6)) * sm(f, t.q("23:start") + i * 5, t.q("24:stopped") + i * 3); })); t.who(O, [["", 0, 1.2, "neutral"], ["23:top", 0, 1.2, "smile hips"], ["23:going", 0, 1.2, "grin up"]], 0.95); },
});
