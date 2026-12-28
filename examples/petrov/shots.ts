// the man who did nothing: every time comes from the voice.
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
const PANEL = () => X.console3(3, "#6a7484");
const wall = (n: number, q = 0) => X.warMap(n, q);
export const SHOTS = tell({
// red alarm room: he sits perfectly still behind a big red button, everybody else shouts
"1 1 opening red": (t) => { t.set(room("#5a4a5a", "#3a3040"), X.counter(3.0, "#5a6474", "#8a94a4", 0.85)).cam(1.8, 6.8, 1.6);
  t.card(wall(5), 3.0, [["", 0, 3.0, -2.3]]); t.card(X.siren, 0.7, [["", -1.25, 3.95, -2.0]]);
  t.who(C.OPERATORS[0], [["", -0.92, -1.0, "shock cheer"]], 0.92); t.who(C.OPERATORS[1], [["", 0.95, -1.0, "pained ears shiver"], ["1:nothing", 0.95, -1.0, "shock up"]], 0.92);
  t.who(C.NIGHTWATCH, [["", 0, -0.55, "neutral low y0.2"]]); t.obj(B([[0.8, 0.12, 0.5, 0, 0, 0, "#3a3a46"], [0.5, 0.16, 0.36, 0, 0.12, 0, "#ff4a3a"]]), [["", 0, 0.95, 0.1]]); },
// quiet night shift: tea, a dark map, a lamp
"2 2 calm cool flash": (t) => { t.set(room("#4a5f78", "#34465a"), PANEL()).cam(1.8, 7.4, 1.7, { to: ["3", 1.75, 6.0, 1.75] });
  t.card(wall(0), 3.0, [["", 0, 3.05, -2.3]]); t.who(C.NIGHTWATCH, [["", 0, -0.7, "neutral hang y0.3"], ["2:bunker", 0, -0.7, "smile_closed y0.3", { ...A(-46, 78, 20, 26), ...held(1, X.mugPic, 0.2) }], ["3", 0, -0.7, "neutral cross lookR y0.3"]]); t.who(C.OPERATORS[2], [["", -0.98, -1.2, "neutral work y0.2"]], 0.9); t.card(X.steam, 0.3, [["2:bunker", 0.3, 1.85, 0.1], ["3", 0.3, 1.85, 0.1, 0]]); },
// the red phone: he lifts it, and far away a whole row of missiles answers
"3 4 tension cool": (t) => { t.set(room("#4a5f78", "#34465a"), PANEL()).cam(1.8, 6.2, 1.7);
  t.card(wall(3, 0.5), 2.2, [["", -0.75, 3.05, -2.3]]); t.card(X.phonePic(), 0.75, [["", 0.55, 1.15, 0.25], ["4:picks", 0.55, 1.15, 0.25, 0]]); t.card(X.phonePic(true), 0.75, [["4:picks", 0.55, 1.15, 0.25]]);
  t.who(C.NIGHTWATCH, [["", 0, -0.7, "stern hang y0.3"], ["4:picks", 0, -0.7, "stern phone y0.3", held(1, X.receiver, 0.32)]]);
  t.cut("5", "red").set(room("#5a3a48", "#3a2430")).cam(1.8, 6.6, 1.8); t.card(live(500, 500, (f) => Math.floor(f / 30) % 2, () => (p) => { p.ell(250, 250, 200, 200, "#5fb0d8", 16); p.poly(curve([[120, 160], [220, 110], [270, 190], [210, 280], [140, 260], [120, 160]]), "#7ab85a", 7); p.poly(curve([[300, 270], [390, 230], [410, 300], [340, 380], [290, 340], [300, 270]]), "#7ab85a", 7); }), 2.3, [["", 0, 2.0, -1.2], ["5:end", 0, 2.0, -1.2, 0.1, 0, 14]]); t.many(X.nuke, 0.55, [[-0.95, 3.0, -0.4], [0.95, 3.1, -0.4], [-0.9, 0.95, -0.2], [0.95, 1.0, -0.2]], "", ""); t.card(X.dustPuff("#ffb05a"), 2.4, [["5:end+5", 0, 2.0, -1.0, 1.3], ["5:everybody", 0, 2.0, -1.0, 0]]); },
// the siren starts, one red dot
"4 6 stop red": (t) => { t.set(room("#5a4a5a", "#3a3040"), PANEL()).cam(1.85, 6.4, 1.8);
  t.card(wall(0), 2.9, [["", 0.1, 3.1, -2.3], ["6:one", 0.1, 3.1, -2.3, 0]]); t.card(wall(1), 2.9, [["6:one", 0.1, 3.1, -2.28, 1, 0, 1]]); t.card(X.siren, 0.75, [["", -1.15, 2.0, -2.0], ["6:siren", -1.15, 2.0, -2.0, 1.25]]);
  t.who(C.NIGHTWATCH, [["", 0.25, -0.7, "neutral lookL y0.3", { ...A(-46, 78, 20, 26), ...held(1, X.mugPic, 0.2) }], ["6:siren", 0.25, -0.7, "shock oops y0.3"], ["7", 0.25, -0.7, "nervous low y0.3"]]); },
// four more dots, one per word, and the whole wall flashes
"5 8 tension red": (t) => { t.set(room("#5a4a5a", "#3a3040")).cam(2.1, 5.6, 2.2, { to: ["9", 2.0, 5.0, 2.2] });
  const W = ["", "8:second", "8:three", "8:four", "8:five"]; W.forEach((w, i) => t.card(wall(i + 1), 2.2, [[w, 0, 2.55, -1.5 + i * 0.03, 1, 0, 1]])); t.who(C.NIGHTWATCH, [["", 0, 0.0, "nervous hang lookL"], ["8:five", 0, 0, "shock oops"], ["9:launch", 0, 0, "shock oops shiver"]], 0.86); t.card(X.siren, 0.55, [["9", -0.8, 3.65, -1.0]]); t.card(X.siren, 0.55, [["9:launch", 0.8, 3.65, -1.0]]); },
// everybody yells at him
"6 10 chase red": (t) => { t.set(room("#5a4a5a", "#3a3040"), PANEL()).cam(1.75, 6.6, 1.65); t.card(wall(5), 2.6, [["", 0, 3.1, -2.3]]);
  t.who(C.OPERATORS[0], [["", -1.6, -0.5, "shock cheer R"], ["10:sir", -0.88, -0.4, "shock talk beg R"]], 0.95); t.who(C.OPERATORS[1], [["", 1.6, -0.5, "shock cheer L"], ["10:sir", 0.88, -0.4, "pained shiver ears L"]], 0.95); t.who(C.NIGHTWATCH, [["", 0, -0.7, "nervous low y0.3"], ["10:what", 0, -0.7, "nervous shake phone y0.3", held(1, X.receiver, 0.32)]]); },
// close: the phone in his hand, the machine is sure, the minutes run
"7 11 tension red": (t) => { t.set(room("#5a4a5a", "#3a3040")).cam(1.75, 5.0, 1.75); t.card(wall(5), 2.4, [["", 0.3, 3.0, -2.3]]);
  t.who(C.NIGHTWATCH, [["", -0.1, 0, "nervous phone shiver", held(1, X.receiver, 0.34)], ["12", -0.1, 0, "nervous lookR phone", held(1, X.receiver, 0.34)], ["13", -0.1, 0, "pained shiver phone", held(1, X.receiver, 0.34)]]);
  t.card(X.tickPic, 0.7, [["12:certain", 0.85, 2.75, 0.2], ["13", 0.85, 2.75, 0.2, 0]]); t.card(live(200, 280, (f) => Math.floor(f / 4) % 40, (k) => (p) => { p.poly([[30, 14], [170, 14], [110, 140], [170, 266], [30, 266], [90, 140]], "#e4f0f4", 11); const q = k / 40; p.poly([[44 + 40 * q, 30 + 70 * q], [156 - 40 * q, 30 + 70 * q], [100, 136]], "#e8b050", 0); p.poly([[100, 256 - 90 * q], [150, 256], [50, 256]], "#e8b050", 0); p.stroke([[20, 14], [180, 14]], 16, "#8a5638"); p.stroke([[20, 266], [180, 266]], 16, "#8a5638"); }), 0.6, [["13:few", -0.6, 2.7, 0.3]]); },
// a robber in a bank with police everywhere takes one five-dollar bill
"8 14 waltz red": (t) => { t.set(room("#5a4a5a", "#3a3040")).cam(1.75, 4.6, 1.8); t.who(C.NIGHTWATCH, [["", 0, 0, "dazed chin"]]);
  t.cut("15", "warm").set(room("#e8d8b0", "#a8784a", [-1.3]), X.counter(1.5, "#8a5638", "#e8c890")).cam(1.8, 7.2, 1.6); t.who(C.CLERK, [["", 0.75, -1.2, "shock up y0.1"], ["17:take", 0.75, -1.2, "dazed shrug y0.1"]], 0.95); t.who(C.CROOK, [["", -0.55, 0.55, "grin R point"], ["16", -0.55, 0.55, "nervous shake hang"], ["17:five", -0.55, 0.55, "smile F", { ...A(-46, 78, 34, 6), ...held(1, X.moneyPic(), 0.22) }]]);
  t.many((i) => i % 2 ? X.siren : X.siren, 0.45, [[-1.65, 2.6, -2.2], [-0.95, 2.6, -2.2], [-1.3, 3.2, -2.2]], "16:every", "16:coming"); t.who(C.COPPERS[0], [["16:cop", 1.45, 0.9, "stern L cross"]], 0.8); },
// five tiny dots on a huge empty map; he shakes his head
"9 18 mystery red": (t) => { t.set(room("#5a4a5a", "#3a3040")).cam(1.95, 7.0, 2.1); t.card(wall(5, 0.12), 3.2, [["", 0, 2.7, -2.2]]); t.who(C.NIGHTWATCH, [["", -0.5, 0.2, "neutral chin"], ["18:dont", -0.5, 0.2, "stern shake shrug"], ["18:with", -0.5, 0.2, "stern hips"]], 0.9); },
// he says it into the phone; then he looks at us: he is guessing
"10 19 stop red": (t) => { t.set(room("#5a4a5a", "#3a3040")).cam(1.75, 5.2, 1.75); t.card(wall(5, 0.3), 2.4, [["", 0, 3.0, -2.3]]); t.who(C.NIGHTWATCH, [["", 0, 0, "stern hang"], ["19:picks", 0, 0, "stern phone", held(1, X.receiver, 0.34)], ["19:its", 0, 0, "stern talk phone", held(1, X.receiver, 0.34)], ["20", 0, 0, "nervous shrug"], ["20:guessing", 0, 0, "nervous beg shiver"]]); },
// everyone frozen while the five dots crawl over the map
"11 21 tension red quiet": (t) => { t.set(room("#5a4a5a", "#3a3040"), PANEL()).cam(1.85, 7.2, 1.8); t.card(live(700, 480, (f) => Math.floor((f - t.q("21")) / 3), (k) => wall(5, Math.min(0.96, 0.3 + k * 0.022)).fn), 3.0, [["", 0, 3.05, -2.3]]); t.who(C.NIGHTWATCH, [["", 0, -0.6, "nervous sit low lookL y0.55"]]); t.who(C.OPERATORS[0], [["", -0.98, -0.8, "nervous beg R y0.1"]], 0.92); t.who(C.OPERATORS[1], [["", 0.98, -0.8, "nervous oops L y0.1"]], 0.92); },
// the dots go out; above the clouds it was only the sun
"12 22 relief red": (t) => { t.set(room("#5a4a5a", "#3a3040"), PANEL()).cam(1.85, 6.6, 1.8); t.card(wall(5, 0.96), 2.8, [["", 0, 3.05, -2.3], ["22:nothing", 0, 3.05, -2.3, 0]]); t.card(wall(0), 2.8, [["22:nothing", 0, 3.05, -2.28, 1, 0, 1]]); t.who(C.NIGHTWATCH, [["", 0, -0.6, "nervous low y0.3"], ["22:happens", 0, -0.6, "relief_open hips y0.3"]]);
  t.cut("22:it", "golden").cam(3, 12, 3.6); t.card(X.shadeGlow("255,230,150"), 12, [["", 0.6, 5.2, -6]], { add: true }); t.card(pic(300, 300, (p) => { rays(0, "#ffe07a")(p); p.ell(150, 150, 74, 74, "#ffd23a", 12); }), 3.6, [["", 0.6, 5.2, -5]], { rock: 0.1 }); t.many(X.cloudy("#fff2d8"), 4.4, [[-2.2, 2.2, 0], [1.7, 1.6, 0.6], [-0.4, 0.5, 1.4], [2.6, 3.0, -1]], "", "", { bob: 0.08 }); t.card(pic(320, 160, (p) => { p.poly([[10, 50], [100, 50], [100, 110], [10, 110]], "#4f7ac0", 9); p.poly([[220, 50], [310, 50], [310, 110], [220, 110]], "#4f7ac0", 9); p.poly([[110, 36], [210, 36], [210, 124], [110, 124]], "#d8dfe8", 10); p.ell(160, 80, 22, 22, "#8ac8e0", 7); }), 1.7, [["", -1.1, 5.6, 1]], { bob: 0.12, rock: 0.05 }); },
// an officer pushes an empty logbook over the desk: no paperwork
"13 23 lazy cool": (t) => { t.set(room("#9aa4a0", "#5a6460", [1.2]), X.counter(2.6, "#8a5a3c", "#c98a5a", 0.85)).cam(1.8, 6.4, 1.6, { to: ["25", 1.75, 5.4, 1.6] }); t.who(C.GENERALS[1], [["", 0.6, -0.75, "stern hips L y0.15"], ["24:told", 0.6, -0.75, "stern talk pointL L y0.15"], ["25:paperwork", 0.6, -0.75, "stern cross L y0.15"]]); t.who(C.NIGHTWATCH, [["", -1.7, 0.7, "neutral"], ["23:called", -0.55, 0.65, "neutral R"], ["24:off", -0.55, 0.65, "nervous R low"], ["25:not", -0.55, 0.65, "dazed F shrug"]], 0.98); t.card(X.pagePic({ lines: 0 }), 0.42, [["25:not", 0.5, 1.2, 0.4], ["25:doing", 0.1, 1.2, 0.5, 1, 0.1, 8]]); },
});
