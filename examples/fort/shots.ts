// the country the size of a house: every time comes from the voice.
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
/** knock marks */
const rap = pic(200, 200, (p) => { for (const a of [-0.9, 0, 0.9]) { const c = Math.cos(a), s = Math.sin(a); p.stroke([[40 + 40 * c, 100 + 60 * s], [40 + 120 * c, 100 + 110 * s]], 24); p.stroke([[42 + 40 * c, 100 + 60 * s], [38 + 118 * c, 100 + 108 * s]], 10, "#ffd23a"); } });
const P = C.SEADAD, K1 = C.SEAPRINCE, Q1 = C.SEAPRINCESS, S1 = C.SEASON;
const flag = X.flagPic("#d5392c", "#fbf6ea", "#2b2230");
const farSea = () => sea("#4a9ab8");
const court = () => room("#a8794c", "#5a3a28", [-1.2]);
const living = () => room("#e8b888", "#a85a3c", [1.2]);
const blanket = (o = 0) => pic(620, 460, (p) => { for (const x of [80, 540]) { p.band([[x, 60], [x, 440]], "#8a5638", 20, 9); p.band([[x + (x < 300 ? -44 : 44), 260], [x + (x < 300 ? -44 : 44), 440]], "#8a5638", 18, 8); } p.poly(curve([[50, 60], [180, 84], [310, 104], [440, 84], [570, 60], [590, 400], [430, 420], [400 + o, 180], [310, 150], [220 - o, 180], [190, 420], [30, 400], [50, 60]]), "#5a8ac8", 12); for (const [x, y] of [[110, 150], [130, 290], [510, 150], [490, 290], [310, 124]]) p.dot(x, y, 13, "#ffe08a"); });
export const SHOTS = tell({
// two legs in the waves, a tiny house, a family waving, the flag goes up
"1 1 opening day": (t) => { t.set(farSea()).cam(2.2, 14.5, 3.0); t.obj(X.seaFort(), [["", 0, 0, 0, 0.62]]); t.who(P, [["", -0.8, 0.8, "smile wave y3.13"], ["1:country", -0.8, 0.8, "laugh cheer y3.13"]], 0.62); t.who(Q1, [["", -0.2, 0.8, "smile hips y3.13"], ["1:country", -0.2, 0.8, "grin wave y3.13"]], 0.62); t.who(S1, [["", -1.35, 0.8, "neutral hips y3.13"]], 0.6); t.obj(B([[0.08, 2.4, 0.08, 0, 0, 0, "#5a4a44"]]), [["", 0.3, 3.13, 0.6]]); t.card(flag, 0.8, [["", 0.72, 3.6, 0.6], ["1:country", 0.72, 5.15, 0.6, 1, 0, 14]]); },
// alone in the sea, gulls, nobody wants it
"2 2 calm day flash": (t) => { t.set(farSea()).cam(1.8, 18, 2.6, { to: ["3", 2.2, 14.5, 2.6, 50] }); t.obj(X.seaFort(), [["", 0, 0, 0, 0.62]]); for (let i = 0; i < 4; i++) t.card(live(200, 90, (f) => Math.floor(f / 5) % 2, (k) => (p) => { const q = curve([[14, 40 + 20 * k], [60, 24], [100, 56], [140, 24], [186, 40 + 20 * k]]); p.stroke(q, 20); p.stroke(q, 9, "#fbf6ea"); }), 0.7, [["", -2.2 + i * 1.4, 5.2 + 0.6 * (i % 2), 1], ["2", -1.6 + i * 1.2, 5.4 + 0.6 * (i % 2), 1, 1, 0, 160]], { bob: 0.2 }); },
// climbs the rope, then flag, crown, crown
"3 4 climb day": (t) => { t.set(farSea()).cam(2.6, 7.6, 2.6); t.obj(B([[4, 14, 1.4, 1.9, -1, -1, "#b8b0a4"], [4.1, 0.5, 1.5, 1.9, 0.1, -1, "#7a8a7a"]]), [["", 0, 0, 0]]); t.card(X.ropePic(7), 0.3, [["", -0.35, 3.6, 0]]); t.who(P, [["", -0.35, 0.2, "pained up y0.4"], ["+2", -0.35, 0.22, "pained up shiver y2.2"]]); t.cut("4:flag").set(farSea(), new X.FortDeck()).cam(1.8, 6.6, 1.7); t.who(P, [["", -0.6, 0.2, "smile R"], ["4:prince", -0.6, 0.2, "smile y-9"]]); t.who(K1, [["4:prince", -0.6, 0.2, "grin hips"], ["4:wife", -0.6, 0.2, "smile R point"]]); t.who(Q1, [["", 0.62, 0.2, "smile hold"], ["4:princess", 0.62, 0.2, "grin sway"]]); t.card(flag, 0.9, [["", 0.05, 2.75, -0.8]]); t.card(X.shadeGlow("255,230,130"), 1.8, [["4:prince", -0.6, 2.2, -0.3], ["4:wife", 0.62, 2.2, -0.3]], { add: true }); },
// people on the shore laugh
"4 5 stop day": (t) => { t.set(sea("#4a9ab8", 1.4)).cam(1.8, 6.8, 1.7); [C.FISHERMAN, C.LADY, C.MAILMAN].forEach((o, i) => t.who(o, [["", -0.8 + i * 0.8, 0.4, "laugh sway " + ["belly", "oops", "point"][i]]], 0.98)); },
// a boat with workmen comes close; a warning puff; they turn round
"5 6 tension day": (t) => { t.set(farSea()).cam(2.2, 11, 2.6); t.obj(X.seaFort(), [["", 2.0, 0, -2.5, 0.75]]); t.who(S1, [["", 0.35, -1.5, "stern hips L y3.75"], ["6:fires", 0.35, -1.5, "stern pointL L y3.75"]], 0.7); t.obj(Q.boat(), [["", -3.2, 0, 1.2, 0.8], ["+2", -0.9, 0, 1.2, 0.8, 0, 50], ["6:shot+8", -3.6, 0, 1.4, 0.8, 0, 50]], { bob: 0.06 }); t.card(X.dustPuff("#fbf6ea"), 0.9, [["6:fires", -0.35, 4.7, -1.2, 0.6], ["6:warning", -0.6, 5.1, -1.2, 1.3, 0, 20], ["6:shot+6", -0.6, 5.4, -1.2, 0, 0, 12]]); t.card(X.splash, 1.1, [["6:warning", 0.55, 0.4, 1.0], ["6:warning+16", 0.55, 0.2, 1.0, 0, 0, 10]]); },
// court: father and son in the dock; the judge measures the map twice and puts the ruler down
"6 7 stop warm fade8": (t) => { t.set(court(), X.counter(1.7, "#5a3a28", "#8a5638", 1.0)).cam(1.9, 7.0, 1.75); t.who(C.JUDGE, [["", 0, -0.9, "stern hold y0.5"], ["8:says", 0, -0.9, "stern talk y0.5"], ["8:do", 0, -0.9, "dazed shrug y0.5"], ["9:not", 0, -0.9, "dazed shake y0.5"]]); t.who(P, [["", -0.8, 0.5, "nervous R"], ["9:country", -0.8, 0.5, "grin F"]], 0.92); t.who(S1, [["", 0.8, 0.5, "nervous L"], ["9:country", 0.8, 0.5, "laugh cheer"]], 0.92); const m = pic(420, 300, (p) => { p.poly([[14, 14], [406, 14], [406, 286], [14, 286]], "#5fa8c8", 11); p.poly(curve([[14, 14], [150, 14], [170, 90], [120, 160], [150, 286], [14, 286]]), "#8ac060", 9); p.g.setLineDash([16, 12]); p.stroke([[236, 20], [236, 280]], 8, "#d5392c"); p.g.setLineDash([]); p.dot(320, 150, 14, "#2b2230"); }); t.card(m, 0.95, [["", 0, 2.95, -0.9]]); const r = pic(300, 60, (p) => { p.poly([[8, 10], [292, 10], [292, 50], [8, 50]], "#f0c860", 8); for (let i = 1; i < 10; i++) p.stroke([[8 + i * 28, 12], [8 + i * 28, 28]], 5); }); t.card(r, 0.45, [["", -0.2, 2.95, -0.85], ["8", 0.1, 2.95, -0.85, 1, 0, 12], ["8:anything", 0.15, 2.95, -0.85, 1, 0.3, 8], ["9", 0.35, 1.18, -0.1, 1, 0.1, 10]]); },
// so can you do that? he shrugs at us from the deck
"7 10 mystery day": (t) => { t.set(farSea(), new X.FortDeck()).cam(1.75, 5.4, 1.65); t.who(K1, [["", -0.35, 0.2, "smile shrug"], ["10:do", -0.35, 0.2, "grin shrug sway"]]); },
// blanket over two chairs: my castle
"8 11 waltz warm fade8": (t) => { t.set(living()).cam(1.5, 5.6, 1.3); t.card(blanket(), 2.0, [["11:blanket", 0, 0.76, 0.1]]); t.who(C.PUPILS[2], [["", -0.1, 0.35, "grin hips"], ["11:over", -0.1, -0.35, "smile low y0.42"], ["11:castle", -0.1, -0.35, "grin cheer y0.42"]], 1.0); t.card(X.crownPic(true), 0.42, [["11:castle", -0.1, 2.38, -0.3]], { bob: 0.02 }); t.card(X.zipX, 0.5, [["12:not", 0.62, 2.1, 0.3], ["12:castle", 0.62, 2.1, 0.3, 0]]); },
// mum's hand stops, then knocks on the chair
"9 13 stop warm": (t) => { t.set(living()).cam(1.6, 5.8, 1.45); t.card(blanket(30), 1.7, [["", 0.28, 0.68, 0.0]]); t.who(C.PUPILS[2], [["", 0.28, 0.25, "stern sit low"], ["13:now", 0.28, 0.25, "grin sit"]], 0.8); t.card(X.crownPic(true), 0.34, [["", 0.28, 1.4, 0.3]]); t.who(C.MUM, [["", -1.4, 0.45, "neutral R"], ["13:if", -0.72, 0.45, "smile R chin"], ["13:knocks", -0.72, 0.45, "smile R push"], ["13:now", -0.72, 0.45, "smile R beg"]]); t.card(rap, 0.4, [["13:knocks", -0.24, 1.3, 0.6], ["13:she", -0.24, 1.3, 0.6, 0]]); },
// the same knock on a steel hatch at sea
"10 14 full day": (t) => { const D = new X.FortDeck(); t.set(farSea(), D).cam(1.8, 6.0, 1.65, { x: 0.5, tx: 0.45 }); t.who(C.MAILMAN, [["", 0.35, -0.7, "neutral R push"], ["14:have", 0.35, -0.7, "smile R push shiver"], ["14:knock", 0.35, -0.7, "smile R beg"]]); t.card(rap, 0.42, [["14:have", 1.0, 1.8, -1.4], ["14:knock+8", 1.0, 1.8, -1.4, 0]]); t.card(flag, 0.8, [["", -0.62, 3.1, -1.6]]); },
// the prince flies off with a suitcase; hired men land
"11 15 sneaky day": (t) => { t.set(farSea(), new X.FortDeck()).cam(2.0, 8.0, 2.1); t.who(K1, [["", -0.5, 0.4, "smile wave"], ["15:trip", -3.0, 0.4, "smile"]]); const h = X.heli(), r = X.rotor(); r.position.set(-0.2, 2.5, 0); h.add(r); t.run((f) => { r.rotation.y = f * 0.9; }); t.obj(h, [["15:minister", 4.6, 4.2, -3.4, 0.62], ["15:minister+2", 0.2, 3.3, -3.4, 0.62, 0, 26]], { bob: 0.05 }); t.who(C.CONMAN, [["15:minister", -0.75, 0.6, "smile R point"], ["15:hired", -0.75, 0.6, "smile F hips"]], 0.95); C.MERCS.slice(0, 2).forEach((o, i) => t.who(o, [["15:sends", 0.1 + i * 0.7, 0.4, "stern y1.6 hang"], ["15:hired", 0.1 + i * 0.7, 0.4, "stern cross"]], 0.95)); },
// the son locked in a cupboard with a map: one dot
"12 16 tension cool": (t) => { t.set(room("#6a7a84", "#3f4c56"), X.cell()).cam(1.7, 5.8, 1.6); t.who(S1, [["", -0.25, -0.9, "shock up"], ["16:lock", -0.25, -0.9, "stern hold"], ["17", -0.25, -0.9, "dazed shrug"]]); t.who(C.MERCS[1], [["", 0.72, 0.5, "smile L hips"], ["17", 0.72, 0.5, "grin F cross"]], 0.95); t.card(pic(300, 220, (p) => { p.poly([[12, 12], [288, 12], [288, 208], [12, 208]], "#5fa8c8", 11); p.dot(150, 110, 13, "#d5392c"); }), 0.72, [["17:whole", -0.62, 2.75, -1.0]]); },
// storm: he breaks out, the flag goes back up, invaders behind bars
"13 18 chase storm": (t) => { t.set(farSea(), new X.FortDeck()).cam(1.9, 7.2, 1.8); t.s.backdrop("#4a5a74"); t.who(S1, [["", 2.8, 0.4, "stern run L"], ["+2", 0.1, 0.4, "stern run L raise"], ["18:takes", 0.1, 0.4, "laugh cheer"]]); C.MERCS.slice(0, 2).forEach((o, i) => t.who(o, [["", -0.4 - i * 0.6, 0.2, "shock oops R"], ["18:takes", -3.4 - i, 0.2, "shock run"]], 0.92)); t.card(flag, 0.9, [["18:takes", 0.5, 1.4, -0.6], ["18:back", 0.5, 3.0, -0.6, 1, 0, 14]]); t.cut("18:throws", "cool").set(room("#6a7a84", "#3f4c56"), X.cell()).cam(1.7, 6.2, 1.6); C.MERCS.forEach((o, i) => t.who(o, [["", [-0.68, -0.22, 0.68][i], -1.0, ["dazed", "pained", "nervous"][i] + " hold"]], 0.95)); t.who(S1, [["19", 0.6, 0.6, "grin hips"]], 0.95); t.card(X.keyPic, 0.32, [["19", 0.18, 1.25, 0.9]], { rock: 0.4 }); },
// one of them shows a passport
"14 20 stop cool": (t) => { t.set(room("#6a7a84", "#3f4c56"), X.cell()).cam(1.7, 4.8, 1.55); t.who(C.MERCS[0], [["", -0.22, -0.7, "nervous hold"], ["20:has", -0.22, -0.7, "smile", { ...A(-46, 78, 48, 0), ...held(1, X.passport, 0.3) }]]); },
// the diplomat is lowered on a rope, turning slowly, briefcase in hand
"15 21 climb day": (t) => { t.set(farSea(), new X.FortDeck()).cam(2.4, 8.2, 2.4); for (const d of [0, 3.0]) t.card(X.ropePic(6), 0.24, [["", -0.35, 6.4 + d, -0.02], ["+2", -0.35, 3.5 + d, -0.02, 1, 0, 26]]); t.who(C.DIPLOMAT, [["", -0.35, 0, "nervous up y6.6"], ["21:real", -0.35, 0.02, "nervous up shiver y2.4"], ["21:rusty", -0.35, 0.04, "dazed up shiver y1.0"], ["21:ask", -0.35, 0.06, "dazed hold y0"]]); t.who(S1, [["", 0.85, 0.3, "neutral L"], ["21:rusty", 0.85, 0.3, "laugh L point"]], 0.95); const bag = pic(220, 170, (p) => { p.stroke(curve([[80, 40], [90, 14], [130, 14], [140, 40]]), 13); p.poly([[14, 40], [206, 40], [206, 156], [14, 156]], "#7a4a2c", 11); p.dot(110, 96, 9, "#f0c243"); }); t.card(bag, 0.4, [["", -0.78, 7.3, 0.1], ["21:real", -0.78, 3.1, 0.1, 1, 0, 24], ["21:rusty", -0.78, 1.7, 0.1, 1, 0, 24], ["21:ask", -0.78, 0.35, 0.2, 1, 0, 14]]); },
// knock: the hatch opens, warm light, crown and a huge smile
"16 22 relief day": (t) => { const D = new X.FortDeck(); t.set(farSea(), D).cam(1.8, 6.2, 1.6, { x: 0.6, tx: 0.55 }); t.run((f) => D.door(1.4 * lin(f, t.q("22:happier"), t.q("22:happier") + 16))); t.who(C.DIPLOMAT, [["", 0.0, -0.4, "nervous push R"], ["22:happier", -0.15, -0.2, "neutral R beg"], ["22:knocked", -0.15, -0.2, "smile R hold"]]); t.who(K1, [["22:happier+4", 1.4, -1.1, "grin hips"], ["22:somebody", 1.4, -1.1, "laugh L wave"]], 0.95); t.card(rap, 0.36, [["", 0.62, 1.85, -1.4], ["22:couldnt", 0.62, 1.85, -1.4, 0]]); },
});
