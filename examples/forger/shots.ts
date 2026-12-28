// the forger who had to prove it: every time comes from the voice.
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
const face = pic(240, 280, (p) => { p.poly([[12, 12], [228, 12], [228, 268], [12, 268]], "#fbf6ea", 11); p.ell(120, 120, 62, 66, "#ffd9b8", 10); p.poly(curve([[60, 104], [70, 50], [130, 40], [178, 60], [182, 104], [150, 76], [60, 104]]), "#a8a4a0", 8); p.dot(98, 122, 6); p.dot(142, 122, 6); p.stroke([[96, 150], [144, 150]], 8, "#a8a4a0"); p.poly(curve([[40, 256], [70, 200], [170, 200], [200, 256]]), "#8a94b8", 9); });
const bowl = X.bowlOf((p) => { p.ell(210, 130, 170, 44, "#5f9ac8", 9); p.ell(150, 126, 40, 18, "#fbf6ea", 5); });
const rollpin = pic(460, 100, (p) => { p.band([[20, 50], [440, 50]], "#8a5638", 20, 8); p.poly([[90, 16], [370, 16], [370, 84], [90, 84]], "#e8c090", 11); });
const sig = pic(300, 200, (p) => { p.poly([[12, 12], [288, 12], [288, 188], [12, 188]], "#fdf6e4", 10); p.stroke(curve([[50, 120], [90, 50], [100, 130], [140, 80], [160, 130], [200, 90], [250, 120]]), 9, "#3f5ab0"); });
const V1 = C.VERFAKER, court = () => room("#8a6040", "#4f3426", [1.2]), studio = (w: number[] = [-1.2]) => room("#d8ccb8", "#8a7a68", w);
const brush = pic(70, 300, (p) => { p.band([[35, 110], [35, 290]], "#c98a4a", 17, 8); p.poly([[20, 78], [50, 78], [48, 116], [22, 116]], "#b8c0cc", 7); p.poly(curve([[18, 80], [22, 30], [35, 8], [48, 30], [52, 80]]), "#d5392c", 7); });
const pal = pic(300, 220, (p) => { p.poly(curve([[20, 120], [60, 30], [180, 16], [280, 70], [270, 150], [190, 160], [180, 200], [90, 206], [20, 120]]), "#c98a4a", 12); ["#d5392c", "#f0c243", "#3f6ab0", "#4f9a5a", "#fbf6ea"].forEach((c, i) => p.dot(80 + i * 42, 76 + 26 * Math.sin(i), 17, c)); });
const truck = () => pic(620, 340, (p) => { p.poly([[210, 40], [600, 40], [600, 250], [210, 250]], "#6a7a5a", 13); p.poly([[60, 130], [150, 90], [210, 90], [210, 250], [40, 250], [40, 170]], "#7f8f6a", 13); p.poly([[84, 134], [150, 108], [190, 108], [190, 160], [78, 160]], "#a8d8ec", 8); for (const x of [120, 460, 540]) { p.ell(x, 262, 46, 46, "#2f2a38", 9); p.ell(x, 262, 18, 18, "#b8c0cc", 6); } for (let i = 0; i < 3; i++) { p.poly([[236 + i * 120, 64], [326 + i * 120, 64], [326 + i * 120, 180], [236 + i * 120, 180]], "#e0b040", 8); p.poly([[250 + i * 120, 78], [312 + i * 120, 78], [312 + i * 120, 166], [250 + i * 120, 166]], ["#5fa8c8", "#8ac060", "#d8906a"][i], 5); } });
const guards = [C.GUARD, C.NIGHTWATCH];
export const SHOTS = tell({
// courtroom: he holds up a brush like the key to his cell
"1 1 opening warm": (t) => { t.set(court(), B([[2.0, 1.0, 0.2, 0, 0, 0.3, "#6a4530"]])).cam(1.8, 6.0, 1.7); t.who(V1, [["", 0, -0.4, "nervous hold y0.15"], ["1:criminal", 0, -0.4, "smile y0.15", { ...A(-46, 78, 56, -30), ...held(1, brush, 0.36) }]]); t.who(C.GUARD, [["", -0.72, -1.1, "stern R"], ["1:criminal", -0.72, -1.1, "dazed R"]], 0.95); t.who(C.JUDGE, [["", 0.75, -1.2, "stern L y0.4"], ["1:executed", 0.75, -1.2, "stern L pointL y0.4"]], 0.92); },
// a dark mine: crates open, a golden frame
"2 2 calm cool flash": (t) => { t.set(room("#4a5468", "#2f3648")).cam(1.75, 6.4, 1.5); t.obj(X.crate(1.5, 0.9), [["", 0, 0, 0.3]]); t.who(C.INVESTIGATOR, [["", -0.75, -0.5, "neutral R low"], ["2:priceless", -0.75, -0.5, "shock R up"]]); t.who(C.GUARD, [["", 0.75, -0.5, "neutral L"], ["2:priceless", 0.75, -0.5, "whistle L"]], 0.95); t.card(X.paintingPic(1, true), 0.95, [["", 0, 0.6, -0.3], ["2:find", 0, 2.75, -0.9, 1, 0, 24]]); t.card(X.shadeGlow("255,210,110"), 3.0, [["2:find", 0, 2.6, -1.6]], { add: true }); },
// a string of notes leads to one door
"3 3 sneaky warm": (t) => { t.set(room("#a89070", "#5a4634")).cam(1.8, 5.8, 1.8); const at: [number, number, number][] = [[-0.6, 2.9, -1.5], [0.05, 2.4, -1.5], [-0.45, 1.9, -1.5]]; t.many(X.pagePic({ lines: 4 }), 0.42, at, "", "3:back"); t.card(face, 0.55, [["3:man", 0.6, 1.9, -1.45]]); const st = pic(500, 420, (p) => p.stroke([[20, 20], [240, 170], [70, 330], [460, 330]], 9, "#d5392c")); t.card(st, 1.45, [["3:trace", 0, 2.35, -1.4]]); t.who(C.INVESTIGATOR, [["", -0.1, 0.4, "neutral chin"], ["3:man", -0.1, 0.4, "stern R point"]], 0.85); },
// boots on his stairs; hands out
"4 4 stop cool": (t) => { const d = X.doorG("#7a5a44"); d.root.position.set(-0.3, 0, -1.3); t.set(studio([1.2]), d.root, X.easel()).cam(1.7, 6.2, 1.55); d.open(1); t.p.shown[2].position.set(0.9, 0, -1.2); t.who(V1, [["", 0.6, 0.2, "neutral L", { ...A(-50, 20, 46, 78), ...held(0, brush, 0.3) }], ["4:arrest", 0.6, 0.2, "shock L up"]]); guards.forEach((o, i) => t.who(o, [["", -0.3, -1.5, "stern"], [i ? "4:they" : "+2", i ? -0.75 : -0.15, i ? 0.4 : 0.1, "stern R point"]], 0.95)); },
// treason: the judge lifts one heavy finger; the room goes grey
"5 5 tension cool": (t) => { t.set(room("#5a6478", "#343c50"), X.counter(1.9, "#3f4658", "#5a6478", 1.0)).cam(1.7, 6.6, 1.75); t.who(C.JUDGE, [["", 0, -0.9, "stern read y0.55"], ["6:death", 0, -0.9, "stern hold y0.55"]]); t.who(V1, [["", -0.55, 0.75, "nervous lookR"], ["6:death", -0.55, 0.75, "shock hang shiver"]], 0.95); t.card(X.paintingPic(1, true), 0.75, [["", 0.62, 2.7, -1.6]]); },
// it is a fake, I painted it
"6 7 stop warm": (t) => { t.set(room("#7a6a5a", "#4a3a34"), X.counter(1.9, "#5a4438", "#8a6a50", 0.85)).cam(1.7, 5.0, 1.6); t.card(X.shadeGlow("255,235,180"), 2.6, [["", 0, 2.6, -1.2]], { add: true }); t.who(V1, [["", 0, -0.65, "stern shake y0.2"], ["7:its#2", 0, -0.65, "nervous talk shrug y0.2"], ["7:i", 0, -0.65, "smile y0.2", { ...A(-46, 78, 54, -14), ...held(1, brush, 0.32) }]]); },
// three experts: impossible; then one after another they look at the wall behind them
"7 8 stop cool": (t) => { t.set(room("#8a94a4", "#4a5464")).cam(1.8, 6.2, 1.75); t.many(X.paintingPic(1, true), 0.68, [[-0.85, 2.75, -2.0], [0, 2.75, -2.0], [0.85, 2.75, -2.0]]); C.ARTEXPERTS.forEach((o, i) => t.who(o, [["", -0.72 + i * 0.72, 0, i === 1 ? "stern talk raise" : "stern cross"], ["10", -0.72 + i * 0.72, 0, "shock hang"], [["10:painted", "10:few", "10:others"][i], -0.72 + i * 0.72, 0, ["nervous lookR up", "pained shiver oops", "nervous lookL up"][i]]], 0.95)); },
// he paints with a wink: three hundred years
"8 11 mystery warm fade8": (t) => { t.set(studio(), X.easel()).cam(1.75, 5.8, 1.6); t.p.shown[1].position.set(0.45, 0, -0.5); t.card(live(420, 500, (f) => Math.min(8, Math.max(2, Math.floor((f - t.p.a) / 8))), (k) => X.paintingPic(k / 8).fn), 0.95, [["", 0.45, 1.6, -0.3]]); t.who(V1, [["", -0.45, 0.1, "neutral R", { ...A(-46, 78, 64, 0), ...held(1, brush, 0.32) }], ["11:hundred", -0.45, 0.1, "smile F", { ...A(-46, 78, 50, -20), ...held(1, brush, 0.32) }]]); },
// a cooking show: mix, bake, roll, rub
"9 12 climb warm": (t) => { t.set(room("#e8b888", "#a85a3c"), X.ovenG(), X.counter(1.6, "#a85a3c", "#f4e6cc", 0.85)).cam(1.7, 6.0, 1.55); t.p.shown[1].position.set(0.75, 0, -1.4); t.p.shown[2].position.set(-0.1, 0, 0.15); const pt = (c: boolean) => X.paintingPic(1, c); t.who(V1, [["", -0.4, -0.65, "smile work y0.2"], ["12:baked", -0.4, -0.65, "smile R point y0.2"], ["12:rolled", -0.4, -0.65, "stern low y0.2"], ["12:rubbed", -0.4, -0.65, "grin work y0.2"]]); t.card(bowl, 0.6, [["", -0.2, 1.15, 0.35], ["12:baked", -0.2, 1.15, 0.35, 0]]); t.card(pt(false), 0.55, [["12:baked", 0.62, 0.72, -0.75]]); t.card(X.steam, 0.5, [["12:oven", 0.62, 1.75, -0.7]]); t.card(pt(false), 0.62, [["12:rolled", 0.22, 1.24, 0.45], ["12:crack", 0.22, 1.24, 0.45, 0, 0, 2]]); t.card(pt(true), 0.62, [["12:crack", 0.22, 1.24, 0.45, 1, 0, 1]]); const pin = t.card(rollpin, 0.75, [["12:rolled", 0.22, 1.3, 0.6], ["12:rubbed", -1.8, 1.5, 0.6, 1, 0, 8]]); t.run((f) => { if (f < t.q("12:rubbed") - 3) pin.mesh.position.y += 0.16 * Math.sin(f * 0.35); }); },
// so how do you prove it
"10 13 mystery cool": (t) => { t.set(room("#5a6478", "#343c50"), X.cell()).cam(1.7, 5.4, 1.55); t.who(V1, [["", -0.22, -0.7, "dazed chin"], ["13:liar", -0.22, -0.7, "dazed hold"]]); },
// kid at the kitchen table; dad slides over a pen
"11 14 waltz warm fade8": (t) => { t.set(room("#f0d0a0", "#a8683c", [1.2], "#2f3a64"), X.counter(2.4, "#a8683c", "#e8c090", 0.8)).cam(1.65, 5.6, 1.5); t.who(C.PUPILS[0], [["", -0.5, -0.72, "grin R y0.35 hips"], ["14:signature", -0.5, -0.72, "grin R talk point y0.35"], ["16", -0.5, -0.72, "nervous lookR hold y0.35"]], 1.05); t.who(C.DAD, [["", 0.55, -0.75, "neutral L y0.2"], ["15", 0.55, -0.75, "smile L shake cross y0.2"], ["16", 0.55, -0.75, "smile L pushL y0.2"]]); t.card(sig, 0.5, [["14:signature", -0.1, 1.0, 0.3]]); t.card(X.penPic, 0.42, [["16", 0.4, 1.15, 0.35, 1, 0.8], ["16:pen", -0.12, 1.15, 0.35, 1, 0.8, 10]]); },
// a guard slides over a palette; the door shuts
"12 17 stop cool": (t) => { t.set(studio(), X.counter(2.4, "#8a7a68", "#d8ccb8", 0.8)).cam(1.7, 5.8, 1.55); t.who(V1, [["", -0.5, -0.72, "neutral lookR hold y0.2"], ["17:lock", -0.5, -0.72, "stern y0.2", { ...A(-46, 78, 50, 6), ...held(1, brush, 0.3) }]]); t.who(C.GUARD, [["", 0.55, -0.72, "stern L pushL y0.2"], ["17:lock", 0.55, -0.72, "stern L cross y0.2"]]); t.card(pal, 0.6, [["", 0.5, 1.12, 0.3], ["17:paint", -0.1, 1.12, 0.3, 1, 0, 10]]); },
// months at the easel: the picture grows, guards and reporters lean in
"13 18 climb warm": (t) => { t.set(studio([1.2]), X.easel()).cam(1.8, 6.4, 1.65); t.p.shown[1].position.set(0, 0, -0.6); t.card(live(420, 500, (f) => Math.min(8, Math.floor((8.4 * (f - t.p.a)) / (t.q("20:shows") - t.p.a))), (k) => X.paintingPic(k / 8, k > 7).fn), 1.1, [["", 0, 1.65, -0.4]]); t.who(V1, [["", -0.55, 0.3, "stern R", { ...A(-46, 78, 60, 0), ...held(1, brush, 0.32) }], ["20", -0.55, 0.3, "smile R", { ...A(-46, 78, 66, -10), ...held(1, brush, 0.32) }], ["20:week", -0.55, 0.3, "grin F hips"]]); t.who(C.GUARD, [["19", 0.8, -1.4, "stern L"], ["19:reporters", 0.75, -0.9, "neutral L"], ["20:shows", 0.72, -0.5, "shock L oops"]], 0.95); t.who(C.REPORTER, [["19:reporters", 0.75, 0.7, "neutral L work"], ["20:shows", 0.75, 0.7, "shock L up"]], 0.88); t.card(X.shadeGlow("255,225,150"), 3, [["20:perfect", 0, 1.65, -1.6]], { add: true }); },
// court: no treason, one year; he shrugs
"14 21 relief warm": (t) => { t.set(court(), X.counter(1.9, "#4f3426", "#8a6040", 1.0)).cam(1.8, 6.6, 1.75); t.who(C.JUDGE, [["", 0, -0.9, "dazed shake y0.55"], ["22", 0, -0.9, "stern talk raise y0.55"]]); t.who(V1, [["", -0.5, 0.75, "relief_open"], ["22:forgery", -0.5, 0.75, "smile shrug"]], 0.95); },
// crowd cheers outside
"15 23 full day": (t) => { t.set(new Street()).cam(1.9, 7.0, 1.75).card(X.confetti, 5.5, [["", 0, 3, 1.5]]); t.who(V1, [["", 0, 0.4, "grin wave"], ["24:conned", 0, 0.4, "smile shrug"]]); [C.BAKER, C.LADY, C.REPORTER].forEach((o, i) => t.who(o, [["", [-0.85, 0.85, 0.35][i], [-0.4, -0.4, -1.3][i], "laugh cheer"]], 0.92)); },
// trucks full of real paintings drive home
"16 25 relief golden": (t) => { t.set(new Land({ road: "#b8a088", fence: false })).cam(1.8, 7.4, 1.7); [0, 1, 2].forEach((i) => t.card(truck(), 2.3, [["", 2.8 + i * 2.7, 0.75, -0.6], ["+1", -2.6 + i * 2.5, 0.75, -0.6, 1, 0, 110]], { bob: 0.02 })); t.who(V1, [["", -0.6, 1.0, "neutral R"], ["25:real", -0.6, 1.0, "smile shrug"]], 0.88); },
});
