// the carrot that hid a secret: every time comes from the voice.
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
const dark = (t: Tell) => t.s.backdrop("#1c2550", 40);
const roofs = () => { const g = new Land({ ground: "#4a5680", hill: "#2f3a64", wood: false, fence: false }).root; for (let i = 0; i < 9; i++) g.add(B([[1.5, 1.4 + 1.6 * hash(i, 4), 1.4, -6 + i * 1.5, 0, -5 - (i % 2), ["#3a4678", "#44508a", "#344070"][i % 3]], [0.4, 0.5, 0.4, -6.3 + i * 1.5, 1.4 + 1.6 * hash(i, 4), -5 - (i % 2), "#2c3660"]])); return g; };
const kitchen = (win: number[] = [1.1]) => room("#f0d0a0", "#a8683c", win);
const wn = () => room("#f0d0a0", "#a8683c", [0.9], "#26305c");
const press = [C.REPORTER, C.EDITOR, C.CLERKS[0]];
const jam = X.jarPic("#f0802a"), juice = X.glassPic("#f0802a"), cake = X.cakePic(2, "#f0a050");
/** round searchlight beam from the ground */
const beam = pic(300, 900, (p) => { const g = p.g.createLinearGradient(0, 900, 0, 0); g.addColorStop(0, "rgba(255,250,210,.75)"); g.addColorStop(1, "rgba(255,250,210,0)"); p.g.fillStyle = g; p.g.beginPath(); p.g.moveTo(130, 900); p.g.lineTo(170, 900); p.g.lineTo(290, 0); p.g.lineTo(10, 0); p.g.fill(); });
const boom = pic(300, 300, (p) => { const q: P2[] = []; for (let i = 0; i < 20; i++) { const a = i * 0.314, r = i % 2 ? 78 : 136; q.push([150 + r * Math.cos(a), 150 + r * Math.sin(a)]); } p.poly(q, "#ff9a3a", 10); p.ell(150, 150, 52, 52, "#ffe08a", 0); });
const nosh = X.carrot;
export const SHOTS = tell({
// mum points at a plate of carrots; an officer points at the very same plate
"1 1 opening warm": (t) => { t.set(kitchen(), X.counter(2.6, "#a8683c", "#e8c090", 0.8)).cam(1.7, 5.8, 1.5); t.who(C.MUM, [["", -0.6, -0.75, "smile talk R point y0.2"]]); t.who(C.PUPILS[0], [["", 0.62, -0.75, "neutral L y0.35"], ["1:see", 0.62, -0.75, "pained lookL y0.35"]], 1.05); t.card(X.carrotPlate, 0.85, [["", 0.05, 1.08, 0.2]]); t.cut("1:lie", "cool").set(room("#6a7484", "#3a4454"), X.counter(2.6, "#4a5464", "#8a94a4", 0.8)).cam(1.7, 5.8, 1.5); t.who(C.SPOKESMAN, [["", -0.45, -0.75, "stern talk point R y0.2"], ["1:world", -0.45, -0.75, "smile point F y0.2"]]); t.card(X.carrotPlate, 0.85, [["", 0.25, 1.08, 0.2]]); },
// dark city, searchlights sweep, bombers pass far above
"2 2 calm night flash": (t) => { dark(t); t.set(roofs()).cam(2.6, 11, 4.2); for (const [x, a, d] of [[-1.0, 0.3, 0.05], [1.0, -0.25, 0.04]]) { const c = t.card(beam, 6, [["", x, 3.6, -3]], { add: true }); t.run((f) => { const r = a * Math.sin(f * d); c.mesh.rotation.z = r; c.mesh.position.x = x - 3 * Math.sin(r); }); } for (let i = 0; i < 3; i++) t.card(X.sidePlane({ col: "#3a4468", night: true }), 1.1, [["2:bombers", 2.6 + i * 0.9, 6.2 + 0.5 * (i % 2), -2], ["2:bombers+1", -1.6 + i * 1.1, 6.2 + 0.5 * (i % 2), -2, 1, 0, 90]]); },
// a pilot in the dark cockpit cannot see his own hand
"3 3 stop night": (t) => { dark(t); t.cam(1.75, 4.8, 1.6); t.obj(B([[3.4, 0.9, 0.5, 0, 0, 0.3, "#2f3a4a"], [0.09, 2.6, 0.09, -0.8, 0.9, 0, "#4a5464"], [0.09, 2.6, 0.09, 0.8, 0.9, 0, "#4a5464"], [1.7, 0.09, 0.09, 0, 3.0, 0, "#4a5464"]]), [["", 0, 0, 0]]); t.who(C.PILOT, [["", 0, -0.6, "nervous lookL eyes y0.25"], ["3:pilots", 0, -0.6, "dazed lookR eyes y0.25"], ["3:find", 0, -0.6, "nervous shrug y0.25"]]); },
// flash after flash; the same grinning pilot
"4 4 chase night": (t) => { dark(t); t.set(roofs()).cam(3.4, 10, 4.4); t.card(X.sidePlane({ col: "#6a7fa8", night: true }), 1.8, [["", 2.6, 4.4, -1], ["4:one", 0.6, 4.4, -1, 1, 0, 26], ["5:another", -0.1, 4.6, -1, 1, 0, 60]], { bob: 0.08, rock: 0.02 }); for (const [w, x, y] of [["4:shooting", -1.1, 5.6], ["5:one", 0.9, 6.3], ["5:another", -0.7, 6.9]] as [string, number, number][]) { t.card(boom, 1.3, [[w, x, y, -2.4], [w + "+14", x, y, -2.4, 0, 0, 8]]); t.card(X.shadeGlow("255,190,90"), 3.6, [[w, x, y, -2.6], [w + "+14", x, y, -2.6, 0, 0, 12]], { add: true }); } },
// press room: every hand up
"5 6 mystery warm": (t) => { t.set(room("#8a7058", "#4a3a34"), X.counter(1.3, "#5a4438", "#8a6a50", 0.95)).cam(1.9, 6.8, 1.7); t.who(C.SPOKESMAN, [["", 0, -1.0, "stern hold y0.6"], ["7:he", 0, -1.0, "nervous hold lookL y0.6"]]); press.forEach((o, i) => t.who(o, [["", -0.8 + i * 0.8, 0.55, "neutral raise"], ["7", -0.8 + i * 0.8, 0.55, (i === 1 ? "shock talk" : "neutral talk") + " raise"]], 0.92)); },
// he lifts one carrot; total silence; one pencil starts
"6 8 stop warm": (t) => { t.set(room("#8a7058", "#4a3a34"), X.counter(1.4, "#5a4438", "#8a6a50", 0.85)).cam(1.8, 5.2, 1.65); t.who(C.SPOKESMAN, [["", 0, -0.7, "stern hold y0.15"], ["8:carrots", 0, -0.7, "stern y0.15", { ...A(-46, 78, 56, -20), ...held(1, nosh, 0.3, 0, 0.5) }], ["9", 0, -0.7, "smile talk y0.15", { ...A(-46, 78, 56, -20), ...held(1, nosh, 0.3, 0, 0.5) }]]); t.who(C.REPORTER, [["8:carrots#2", -0.75, 0.5, "dazed R chin"], ["9:eats", -0.75, 0.5, "neutral R work"]], 0.85); t.who(C.EDITOR, [["8:carrots#2", 0.75, 0.5, "shock L"], ["9:lot", 0.75, 0.5, "dazed L work"]], 0.85); },
// cockpit: he lifts a cloth, green screen with a blinking dot
"7 10 sneaky night": (t) => { dark(t); t.cam(1.75, 4.6, 1.5); t.obj(B([[3.4, 0.75, 0.5, 0, 0, 0.3, "#2f3a4a"], [0.09, 2.6, 0.09, -0.8, 0.75, 0, "#4a5464"], [0.09, 2.6, 0.09, 0.8, 0.75, 0, "#4a5464"]]), [["", 0, 0, 0]]); t.who(C.NIGHTACE, [["", -0.1, -0.6, "smile_closed hold y0.25"], ["11", -0.1, -0.6, "smile lookL y0.25"], ["11:secret", -0.1, -0.6, "smile nose lookR y0.25"], ["12", -0.1, -0.6, "grin pointL y0.25"], ["12:darkness", -0.1, -0.6, "grin y0.25", { ...A(-40, 70, 20, 6), ...held(1, nosh, 0.24, 0, 0.8) }]]); t.card(X.radarPic, 0.62, [["12", 0.38, 1.12, 0.62]]); t.card(X.shadeGlow("120,255,170"), 1.7, [["12", 0.38, 1.2, -0.9]], { add: true }); t.card(pic(340, 300, (p) => p.poly(curve([[30, 40], [170, 20], [310, 40], [320, 250], [250, 270], [180, 250], [110, 275], [20, 250], [30, 40]]), "#a85a4a", 12)), 0.8, [["", 0.38, 1.14, 0.7], ["12", 0.38, 0.2, 0.75, 1, 0.5, 9]]); },
// kid with crumbs all over his face, the jar open behind him
"8 13 waltz warm fade8": (t) => { t.set(kitchen([-1.1]), X.counter(3.0, "#a8683c", "#e8c090", 0.8)).cam(1.6, 4.9, 1.45); t.card(X.jarPic("#c98a4a"), 0.75, [["", 0.66, 1.25, 0.1]]); t.who(C.COOKIE_KID, [["", -0.15, 0.8, "smile lookR y0.2"], ["14", -0.15, 0.8, "nervous y0.2"], ["15", -0.15, 0.8, "nervous talk shrug y0.2"], ["15:looking", -0.15, 0.8, "nervous lookL oops y0.2"]], 1.1); },
// mum narrows her eyes; the cracker; she shrugs and walks past the jar
"9 16 sneaky warm": (t) => { t.set(kitchen([-1.1]), X.counter(3.0, "#a8683c", "#e8c090", 0.8)).cam(1.7, 5.8, 1.5); t.card(X.jarPic("#c98a4a"), 0.75, [["", 0.1, 1.25, 0.1]]); t.who(C.COOKIE_KID, [["", 0.62, 0.8, "smile L y0.15", { ...A(-58, -6, 46, 78), ...held(0, X.crackerPic, 0.24) }], ["16:stop", 0.62, 0.8, "whistle lookR y0.15"]], 1.05); t.who(C.MUM, [["", -0.6, 0.8, "stern hips R"], ["16:cracker", -0.6, 0.8, "neutral chin R"], ["16:stop", -0.6, 0.8, "smile shrug F"], ["16:stop+14", -2.4, 0.8, "smile"]]); },
// the officer winks: a boring reason
"10 17 lazy cool": (t) => { t.set(room("#6a7484", "#3a4454"), X.counter(2.4, "#4a5464", "#8a94a4", 0.8)).cam(1.7, 5.4, 1.55); t.who(C.SPOKESMAN, [["", -0.1, -0.7, "smile nose y0.2"], ["18", -0.1, -0.7, "smile talk y0.2", { ...A(-46, 78, 56, -10), ...held(1, nosh, 0.28, 0, 0.4) }]]); t.card(X.shadeGlow("120,255,170"), 1.4, [["17:nothing", -0.62, 1.2, -1.4]], { add: true }); t.card(X.radarPic, 0.55, [["", -0.62, 1.2, 0.1], ["18:boring", -0.62, 0.3, -0.1, 1, 0, 8]]); },
// blackout: people bump into lamp posts with carrots in hand
"11 19 chase night fade8": (t) => { dark(t); t.set(new City(true), X.lampPost()).cam(1.9, 7.2, 1.7); t.who(C.CLERKS[1], [["", -2.4, 0.5, "neutral R", { ...held(1, nosh, 0.24, 0, 0.6), ...A(-40, 70, 50, 10) }], ["+1", -0.7, 0.5, "smile R", { ...held(1, nosh, 0.24, 0, 0.6), ...A(-40, 70, 50, 10) }], ["20:walking", -0.42, 0.5, "smile R", { ...held(1, nosh, 0.24, 0, 0.6), ...A(-40, 70, 50, 10) }], ["20:blackouts", -0.42, 0.5, "dazed oops R"]]); t.who(C.LADY, [["", 2.6, 0.9, "neutral L"], ["20:blackouts", 0.72, 0.9, "smile L", { ...held(0, nosh, 0.24, 0, -0.6), ...A(-50, 10, 40, 70) }], ["20:eating", 0.72, 0.9, "grin L sway", { ...held(0, nosh, 0.24, 0, -0.6), ...A(-34, -10, 40, 70) }]]); },
// cake, jam, juice; a man regrets the juice
"12 20:carrot stop warm": (t) => { t.set(kitchen([]), X.counter(3.0, "#a8683c", "#e8c090", 0.85)).cam(1.6, 5.2, 1.5); t.who(C.VESTMAN, [["", 0, -0.7, "smile hold y0.2"], ["21:juice", 0, -0.7, "nervous y0.2", { ...A(-46, 78, 14, 8), ...held(1, juice, 0.26) }], ["21:juice+16", 0, -0.7, "pained y0.2 shiver", { ...A(-16, 60, 40, 30), ...held(1, X.glassPic("#f0802a", 0.4), 0.26) }]]); t.card(cake, 0.85, [["", -0.55, 1.35, 0.25]]); t.card(jam, 0.62, [["21", 0.58, 1.25, 0.3]]); },
// war ends: paper flags, the cloth comes off the box
"13 22 full golden": (t) => { t.set(new Street()).cam(1.9, 7.0, 1.7).card(X.confetti, 5.5, [["", 0, 3, 1.4]]); t.who(C.NIGHTACE, [["", -0.6, 0.3, "laugh cheer"], ["22:the#2", -0.6, 0.3, "smile R hips"]]); t.who(C.SPOKESMAN, [["", 0.65, 0.3, "grin clap"], ["22:the#2", 0.65, 0.3, "smile shrug"]]); t.obj(X.crate(0.8, 0.8), [["22:the#2", 0.02, 0, 0.6]]); t.card(X.radarPic, 0.6, [["22:comes", 0.02, 1.12, 0.7]]); },
// today: the first plate again; the kid looks at the carrot, then at us; a plane blinks past
"14 23 relief warm fade8": (t) => { const k = wn(); t.set(k, X.counter(2.6, "#a8683c", "#e8c090", 0.8)).cam(1.7, 5.6, 1.55); t.card(X.sidePlane({ col: "#5a6aa0", night: true }), 0.5, [["", 1.6, 2.9, -2.3], ["23:table", 0.72, 3.0, -2.3, 1, 0, 110]]); t.who(C.MUM, [["", -0.65, -0.75, "smile R hips y0.2"], ["23:eat", -0.65, -0.75, "smile talk R point y0.2"]]); t.who(C.PUPILS[0], [["", 0.5, -0.75, "neutral L y0.35"], ["23:eat", 0.5, -0.75, "neutral lookL y0.35", { ...A(-46, 60, 44, 0), ...held(1, nosh, 0.26, 0, 0.5) }], ["24:eyes", 0.5, -0.75, "stern F y0.35", { ...A(-46, 60, 44, 0), ...held(1, nosh, 0.26, 0, 0.5) }]], 1.05); t.card(X.carrotPlate, 0.85, [["", 0.05, 1.08, 0.2]]); },
});
