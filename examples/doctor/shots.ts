// the doctor who drank the disease: every time comes from the voice.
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
const bx1 = (w: number, h: number, d: number) => new THREE.BoxGeometry(w, h, d).translate(0, h / 2, 0);
const bin = () => { const g = G(); add(g, new THREE.CylinderGeometry(0.3, 0.23, 0.62, 16, 1, true).translate(0, 0.31, 0), lam({ color: "#8a94a4", side: THREE.DoubleSide })); return g; };
const boltPic2 = pic(220, 260, (p) => p.poly([[130, 10], [30, 150], [96, 150], [70, 250], [190, 104], [120, 104]], "#ffd23a", 12));
const chili = pic(260, 260, (p) => { p.poly(curve([[70, 60], [130, 56], [170, 110], [236, 220], [130, 200], [66, 130], [70, 60]]), "#d5392c", 12); p.stroke(curve([[96, 60], [90, 34], [110, 16]]), 26); p.stroke(curve([[96, 60], [90, 34], [110, 16]]), 12, "#4f9a4a"); });
const bubb = live(260, 220, (f) => Math.floor(f / 4) % 8, (k) => (p) => { for (let i = 0; i < 6; i++) p.ell(40 + i * 36, 190 - ((k * 24 + i * 50) % 170), 14 + 5 * (i % 3), 14 + 5 * (i % 3), "#b8e84a", 7); });
const cloudG = pic(300, 200, (p) => puff("#b8d84a")(p));
const pills = pic(320, 240, (p) => { p.poly([[14, 14], [306, 14], [306, 226], [14, 226]], "#d8e0e8", 12); for (let i = 0; i < 8; i++) p.ell(56 + (i % 4) * 70, 74 + 92 * Math.floor(i / 4), 26, 30, i % 2 ? "#fbf6ea" : "#e0604a", 7); });
const D = C.ULCERDOC, lab = (w: number[] = [-1.2]) => room("#9fc0c0", "#4f7a80", w), ward = () => room("#c8dcd4", "#6a9a90", [1.2]);
const bench = (w = 2.6) => X.counter(w, "#5a8088", "#e8f0f0", 0.85), brew = X.glassPic("#c8b878", 0.85, true), clean = X.glassPic("#bfe4f0", 0.8, true);
const bug = (n = 3) => live(200, 90, (f) => Math.floor(f / n) % 9, X.bugPic), paper = X.pagePic({ lines: 6 });
const scope = pic(260, 330, (p) => { p.poly([[30, 290], [230, 290], [230, 320], [30, 320]], "#4a5464", 9); p.stroke(curve([[190, 290], [220, 190], [170, 110]]), 34); p.stroke(curve([[190, 290], [220, 190], [170, 110]]), 18, "#8a94a4"); p.g.save(); p.g.translate(130, 120); p.g.rotate(0.35); p.poly([[-24, -100], [24, -100], [24, 80], [-24, 80]], "#d8e0e8", 10); p.poly([[-32, -112], [32, -112], [32, -84], [-32, -84]], "#4a5464", 8); p.g.restore(); p.poly([[60, 232], [180, 232], [180, 250], [60, 250]], "#8a94a4", 8); });
export const SHOTS = tell({
// close: a cloudy glass; sniff, wince, a toast
"1 1 opening cool": (t) => { t.set(lab(), bench()).cam(1.7, 4.9, 1.6); t.who(D, [["", 0, -0.65, "nervous y0.2", { ...A(-46, 78, 26, 16), ...held(1, brew, 0.34) }], ["1:so", 0, -0.65, "pained y0.2 shiver", { ...A(-46, 78, 18, 0), ...held(1, brew, 0.34) }], ["1:glass", 0, -0.65, "grin y0.2", { ...A(-46, 78, 54, -28), ...held(1, brew, 0.34) }]]); t.card(bug(), 0.3, [["1:bacteria", -0.55, 2.2, -0.6]], { bob: 0.06 }); t.card(bug(), 0.24, [["1:bacteria", 0.1, 2.75, -0.7]], { bob: 0.06 }); },
// waiting room: everyone holds the stomach; the doctors nod
"2 2 calm cool flash": (t) => { t.set(ward(), B([[3.4, 0.5, 0.6, 0, 0, -0.7, "#4f7a80"]])).cam(1.8, 6.8, 1.6); C.PATIENTS.forEach((o, i) => t.who(o, [["", -0.72 + i * 0.72, -0.45, ["pained", "dazed", "nervous"][i] + " sit belly y0.5"]], 0.95)); t.who(C.OLDPROFS[0], [["2:every", 0.1, -1.6, "stern nod lookL y0.75"]], 0.95); },
// it's stress, it's spicy food
"3 3 stop cool": (t) => { t.set(ward()).cam(1.7, 5.6, 1.7); t.who(C.OLDPROFS[0], [["", 0, 0, "stern talk raise"], ["3:its#2", 0, 0, "stern talk raiseL"]]); t.card(boltPic2, 0.6, [["3:stress", 0.6, 2.45, 0.1]], { rock: 0.1 }); t.card(chili, 0.62, [["3:spicy", -0.6, 2.45, 0.1]], { rock: 0.1 }); },
// tiny bowls of soup, forever
"4 4 lazy cool": (t) => { t.set(ward(), X.counter(3.0, "#6a9a90", "#e8f0e8", 0.75)).cam(1.7, 6.0, 1.45); C.PATIENTS.slice(0, 2).forEach((o, i) => { const x = i ? 0.45 : -0.45; t.who(o, [["", x, -0.7, "dazed hold y0.15"], ["4:eat", x, -0.7, "dazed low y0.15"], ["4:sick", x, -0.7, "pained belly y0.15"]]); t.card(X.soupPic, 0.5, [["", x, 1.0, 0.1]]); t.card(X.steam, 0.2, [["4:boring", x, 1.18, 0.2]]); }); },
// microscope: the same little spiral again and again
"5 5 mystery cool": (t) => { t.set(lab([]), bench()).cam(1.7, 5.0, 1.6); t.who(D, [["", -0.25, -0.65, "neutral hold y0.2"], ["5:same", -0.25, -0.65, "shock y0.2 lookR"], ["6", -0.25, -0.65, "smile chin y0.2"], ["6:infection", -0.25, -0.65, "grin raise y0.2"]]); t.card(scope, 0.8, [["", 0.5, 1.35, 0.15]]); t.card(X.microView, 1.05, [["5:same", 0.32, 2.65, -0.2]]); },
// the paper slides across the big table, straight into the bin
"6 7 sneaky warm": (t) => { t.set(room("#8a6a54", "#4a342c"), X.counter(2.8, "#5a3a2c", "#a87048", 0.85)).cam(1.8, 6.6, 1.6); [C.OLDPROFS[0], C.CLERKS[0], C.OLDPROFS[1]].forEach((o, i) => t.who(o, [["", -0.72 + i * 0.72, -0.75, "neutral hold y0.2"], ["7:big", -0.72 + i * 0.72, -0.75, "stern read lookL y0.2"], ["8:worst", -0.72 + i * 0.72, -0.75, ["stern cross", "dazed nose", "stern pointL"][i] + " y0.2"]], 0.95)); t.card(paper, 0.55, [["", -2.0, 1.2, 0.2], ["7:sends", -0.2, 1.2, 0.2, 1, 0.1, 12], ["8:rank", 0.45, 1.3, 0.35, 1, 0.3, 10], ["8:worst", 0.62, 0.75, 0.95, 0.7, 1.4, 9], ["8:papers", 0.62, 0.35, 0.95, 0, 1.4, 6]]); t.obj(bin(), [["", 0.62, 0, 1.0]]); },
// experts, arms crossed: it is full of acid
"7 9 stop warm": (t) => { t.set(room("#8a6a54", "#4a342c")).cam(1.8, 6.2, 1.7); [C.OLDPROFS[0], C.OLDPROFS[1]].forEach((o, i) => t.who(o, [["", i ? 0.65 : -0.65, 0, i ? "stern cross L" : "stern talk point R"], ["10", i ? 0.65 : -0.65, 0, i ? "stern talk pointL L" : "stern cross R"]])); t.card(X.ulcerPic, 0.85, [["9:stomach", 0, 2.55, -0.4]], { bob: 0.03 }); t.card(bubb, 0.6, [["10:acid", 0, 2.5, -0.35]], { rock: 0.08 }); },
// barn: a row of piglets, extremely happy
"8 11 waltz day": (t) => { t.set(new Land({ barn: true, fence: false })).cam(1.5, 6.2, 1.3); t.who(D, [["", 0, -0.5, "smile hold"], ["12", 0, -0.5, "nervous hold"], ["12:fine", 0, -0.5, "dazed shrug"]]); [-0.62, 0.04, 0.68].forEach((x, i) => { const c = t.card(X.piglet(), 0.8, [["", x, 0.36, 0.7]]); t.run((f) => { if (f > t.q("12")) c.mesh.position.y += 0.22 * Math.abs(Math.sin(f * 0.22 + i)); }); }); },
// a hallway, one locked door, everybody argues
"9 13 mystery cool fade8": (t) => { const d = X.doorG("#c2703c"); d.root.position.set(0, 0, -1.4); t.set(room("#6a7a94", "#3f4a64"), d.root).cam(1.7, 6.6, 1.55); t.who(D, [["", -0.7, 0.3, "dazed shrug"], ["14", -0.7, 0.3, "neutral R chin"], ["16", -0.7, 0.3, "neutral R hips"]]); t.who(C.OLDPROFS[0], [["15", 0.7, 0.3, "stern talk L shake"], ["16", 0.7, 0.3, "stern talk L point"]]); t.who(C.OLDPROFS[1], [["15:doesnt", 0.15, -0.4, "stern cross"], ["16:argue", 0.15, -0.4, "stern talk R pointL"]], 0.92); },
// he just walks up and puts the key in: light
"10 17 full warm": (t) => { const d = X.doorG("#c2703c"); d.root.position.set(0.3, 0, -1.0); const gl = new THREE.Group(); add(gl, bx1(1.2, 2.4, 0.05), glow("#fff0b0"), false); gl.position.set(0.3, 0, -1.2); t.set(room("#6a7a94", "#3f4a64"), d.root, gl).cam(1.7, 5.6, 1.5); t.run((f) => d.open(lin(f, t.q("17:in"), t.q("17:in") + 12))); t.who(D, [["", -1.6, 0, "smile R"], ["17:walk", -0.45, -0.2, "smile R push"], ["17:in", -0.45, -0.2, "grin R up"]]); t.card(X.keyPic, 0.36, [["17:walk", 0.35, 1.3, 0.0], ["17:put", 0.6, 1.15, -0.5, 0.8, 0, 8], ["17:in", 0.6, 1.15, -0.5, 0]]); t.card(X.shadeGlow("255,240,170"), 3.6, [["17:in+4", 0.3, 1.4, -0.95]], { add: true }); },
// not a patient; he looks down at his own belly
"11 18 stop cool": (t) => { t.set(lab(), bench(1.5)).cam(1.75, 5.8, 1.6); t.who(C.PATIENTS[0], [["", 0.6, 0.8, "nervous L belly"], ["18:give", 0.6, 0.8, "shock L"], ["19", 0.6, 0.8, "neutral L"]]); t.who(D, [["", -0.45, 0.8, "neutral R", { ...A(-46, 78, 50, 10), ...held(1, brew, 0.28) }], ["18:give", -0.45, 0.8, "nervous shake", { ...A(-46, 78, 24, 24), ...held(1, brew, 0.28) }], ["19:one", -0.45, 0.8, "nervous low"], ["19:stomach", -0.45, 0.8, "dazed belly"]]); },
// he drinks it
"12 20 tension cool": (t) => { t.set(lab(), bench()).cam(1.7, 4.7, 1.6); t.who(D, [["", 0, -0.65, "stern y0.2", { ...A(-46, 78, 40, 10), ...held(1, brew, 0.34) }], ["20:drinks", 0, -0.65, "smile_closed y0.2", { headTilt: -14, ...A(-46, 78, 12, -4), ...held(1, X.glassPic("#c8b878", 0.4, true), 0.34, 0, -0.9) }], ["20:it", 0, -0.65, "pained shiver y0.2", { ...A(-46, 78, 44, 14), ...held(1, X.glassPic("#c8b878", 0.05), 0.34) }]]); },
// green breath; his wife talks through the window; he beams
"13 21 stop warm": (t) => { t.set(room("#d8c8a0", "#8a7a4a")).cam(1.7, 6.0, 1.55); t.who(D, [["", -0.5, 0.1, "pained belly"], ["21:breaths", -0.5, 0.1, "smile talk R"], ["22", -0.5, 0.1, "laugh cheer"]]); t.card(cloudG, 0.75, [["21:breaths", 0.0, 1.95, 0.4], ["21:wife", 0.25, 2.1, 0.4, 1.4, 0, 24], ["22:been", 0.25, 2.4, 0.4, 0, 0, 14]], { bob: 0.05 }); t.who(C.DOCWIFE, [["", 0.55, 0, "neutral L"], ["21:so", 0.55, 0, "shock L"], ["21:wife", 0.75, -0.6, "pained L nose"], ["22", 0.75, -0.6, "dazed L nose"]]); },
// the screen lights up with little spirals
"14 23 full cool": (t) => { t.set(ward(), bench(2.4)).cam(1.8, 5.8, 1.75); t.card(live(620, 460, (f) => (f > t.q("23:there") ? 1 + (Math.floor(f / 3) % 9) : 0), (k) => (p) => { p.poly([[12, 12], [608, 12], [608, 448], [12, 448]], "#3a4454", 13); p.poly([[44, 44], [576, 44], [576, 416], [44, 416]], k ? "#fbd8c8" : "#5a6a7a", 7); if (k) for (const [x, y] of [[80, 80], [330, 110], [170, 210], [380, 260], [90, 310]]) Q.T(p, x, y, 0.95, X.bugPic(k + x)); }), 1.7, [["", 0, 2.7, -0.9]]); t.who(D, [["", -0.55, 0.85, "nervous up"], ["23:there", -0.55, 0.85, "laugh cheer"]], 0.9); t.who(C.OLDPROFS[0], [["", 0.62, 0.85, "stern cross L"], ["23:there", 0.62, 0.85, "shock oops"]], 0.9); },
// patients pour the soup away; a packet of pills
"15 24 climb golden": (t) => { t.set(ward()).cam(1.8, 6.4, 1.6); C.PATIENTS.forEach((o, i) => t.who(o, [["", -0.72 + i * 0.72, 0, "smile", { ...A(-46, 78, 30, 26), ...held(1, X.soupPic, 0.26) }], ["24:life", -0.72 + i * 0.72, 0, "grin", { ...A(-46, 78, 52, 60), ...held(1, X.soupPic, 0.26, 0, 1.9) }], ["25", -0.72 + i * 0.72, 0, "laugh cheer"]], 0.95)); t.card(pills, 0.75, [["25", 0, 2.75, 0.1]], { rock: 0.06 }); },
// a medal, a clean glass; he sniffs it out of habit
"16 26 relief golden": (t) => { t.set(room("#c88a4a", "#7a3a34", [-1.2, 1.2])).cam(1.75, 5.6, 1.65); t.card(X.shadeGlow("255,220,130"), 4, [["", 0, 2.4, -1.6]], { add: true }); t.who(D, [["", 0, 0, "grin hips"], ["26:gave", 0, 0, "laugh cheer"], ["27", 0, 0, "smile", { ...A(-46, 78, 44, 10), ...held(1, clean, 0.3) }], ["27:much", 0, 0, "nervous", { ...A(-46, 78, 16, -4), ...held(1, clean, 0.3) }], ["27:drink", 0, 0, "grin", { ...A(-46, 78, 54, -24), ...held(1, clean, 0.3) }]]); t.card(X.medalPic, 0.34, [["26:nobel", 0, 1.0, 0.3]]); t.card(X.confetti, 4.6, [["26:nobel", 0, 2.6, 1.0]]); },
});
