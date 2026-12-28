// the prank that shut down london: every time comes from the voice.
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
const rap = pic(200, 200, (p) => { for (const a of [-0.9, 0, 0.9]) { const c = Math.cos(a), s = Math.sin(a); p.stroke([[40 + 40 * c, 100 + 60 * s], [40 + 120 * c, 100 + 110 * s]], 24); p.stroke([[42 + 40 * c, 100 + 60 * s], [38 + 118 * c, 100 + 108 * s]], 10, "#ffd23a"); } });
const L1 = C.HOAXLADY, W = C.WAGERMAN, W2 = C.WAGERPAL;
/** front of the house: wall, door that opens, step */
const house = () => { const g = B([[5.6, 6, 0.3, 0, 0, -1.6, "#c8a088"], [6, 0.14, 3, 0, -0.14, 0.2, "#a8a098"], [1.7, 0.16, 0.7, 0.55, 0, -1.2, "#e8dcc8"], [0.9, 1.3, 0.1, -1.0, 2.1, -1.42, "#9fc8dc"], [1.1, 0.12, 0.2, -1.0, 2.0, -1.4, "#f4e6cc"], [0.9, 1.3, 0.1, 0.55, 3.5, -1.42, "#9fc8dc"]]); const d = X.doorG("#3f6a5a"); d.root.position.set(0.55, 0.12, -1.38); add(g, new THREE.BoxGeometry(1.1, 2.3, 0.02).translate(0.55, 1.28, -1.43), glow("#ffd898"), false); g.add(d.root); return { root: g, open: d.open }; };
const str = () => new Street("#d8ccb8"), windowR = () => room("#8a5a6a", "#5a3444"), letters = X.letterPic();
const cake = X.cakePic(3, "#fbeede"), cartC = pic(420, 300, (p) => { p.poly(curve([[60, 130], [110, 60], [200, 30], [300, 50], [370, 130]]), "#2f2a38", 10); p.poly([[40, 126], [390, 126], [360, 216], [70, 216]], "#8a5638", 12); p.stroke([[390, 150], [416, 120]], 14, "#6a4530"); for (const x of [120, 310]) { p.ell(x, 232, 50, 50, "#a87048", 11); p.ell(x, 232, 14, 14, "#4a3430", 5); } });
const line = (t: Tell, L: (typeof L1)[], z: number, d: string, k = 0.92, w: [string, string] | null = null) => L.forEach((o, i) => t.who(o, [["", -0.85 + (1.7 * i) / Math.max(1, L.length - 1), z - 0.25 * (i % 2), d], ...(w ? [[w[0], -0.85 + (1.7 * i) / Math.max(1, L.length - 1), z - 0.25 * (i % 2), w[1]] as [string, number, number, string]] : [])], k));
export const SHOTS = tell({
// blue dawn: a sooty face at the door
"1 1 opening cool": (t) => { const h = house(); t.set(h).cam(1.75, 6.0, 1.65); t.s.backdrop("#8a9ac8"); t.run((f) => h.open(0.7 * lin(f, t.q("1:ladys") - 16, t.q("1:ladys") - 3))); t.who(C.SWEEP, [["", -0.45, -0.3, "smile R push"], ["1:door", -0.45, -0.3, "grin R wave"]]); t.card(rap, 0.4, [["1:knocks", 0.05, 1.9, -0.8], ["1:ladys", 0.05, 1.9, -0.8, 0]]); t.who(L1, [["1:ladys", 0.55, -1.2, "dazed L hold y0.12"], ["2", 0.55, -1.2, "neutral L shake y0.12"]], 0.95); },
// behind him another one, and another one
"2 3 stop cool flash": (t) => { const h = house(); t.set(h).cam(1.8, 7.0, 1.7); t.s.backdrop("#8a9ac8"); h.open(1); t.who(L1, [["", 0.55, -1.2, "stern L pointL y0.12"], ["3:another", 0.55, -1.2, "shock L y0.12"]], 0.95); [["", 0.0, 0.1], ["3:another", -0.45, 0.45], ["3:another#2", -0.85, 0.9]].forEach(([w, x, z], i) => t.who(C.SWEEP, i ? [[w as string, x as number, z as number, "grin R wave"]] : [["", 0, 0.1, "smile R"], ["3:away", 0, 0.1, "dazed R"]], 0.95)); },
// coal carts, then bakers with giant wedding cakes; she stands in her nightgown
"3 4 climb day": (t) => { t.set(str()).cam(1.8, 7.0, 1.7); t.card(cartC, 1.5, [["", -1.5, 0.6, -0.4], ["+4", -0.6, 0.6, -0.4, 1, 0, 24], ["5:cakes", -3.4, 0.6, -0.4, 1, 0, 30]]); t.card(cartC, 1.5, [["4:carts", 3, 0.6, -0.9], ["4:show", 0.7, 0.6, -0.9, 1, 0, 14], ["5:cakes", 3.4, 0.6, -0.9, 1, 0, 30]]); t.who(C.BAKER, [["5", -2.0, 0.6, "grin R"], ["5+1", -0.5, 0.6, "grin R up"]]); t.card(cake, 0.95, [["5", -2.0, 2.72, 0.7], ["5+1", -0.5, 2.72, 0.7, 1, 0, 24]]); t.who(L1, [["6", 0.6, 0.6, "dazed hang"], ["6:nightgown", 0.6, 0.6, "nervous cross"]]); },
// butchers, fishmongers, then a piano
"4 7 chase day": (t) => { t.set(str()).cam(1.9, 7.6, 1.8); line(t, [C.BUTCHER, C.FISHMONGER, C.BUTCHER, C.FISHMONGER], -0.4, "grin up", 0.92, ["7:piano", "shock up"]); t.many((i) => (i % 2 ? X.fishPic() : X.meatPic), 0.5, [[-0.85, 2.6, 0], [-0.28, 2.6, 0], [0.28, 2.6, 0], [0.85, 2.6, 0]], "", "7:fish", { rock: 0.08 }); t.obj(X.pianoG(), [["7:piano", 0, 4.6, 0.9], ["7:piano+1", 0, 0, 0.9, 1, 0, 10]]); t.card(X.dustPuff(), 1.9, [["7:piano+9", 0, 0.3, 1.5], ["7:piano+20", 0, 0.5, 1.5, 0, 0, 10]]); },
// an undertaker checks his paper, then checks her
"5 8 stop day": (t) => { t.set(str()).cam(1.75, 6.0, 1.65); t.card(X.coffinPic, 1.5, [["", 0, 1.0, -0.6]]); t.who(C.UNDERTAKER, [["", -0.62, 0.2, "neutral R hold"], ["9", -0.62, 0.2, "neutral R read", held(1, X.pagePic({ lines: 5 }), 0.2)], ["9:five", -0.62, 0.2, "stern talk R", { ...held(1, X.pagePic({ lines: 5 }), 0.2), ...A(-26, 34, 56, 0) }]]); t.who(L1, [["", 0.62, 0.2, "nervous L"], ["8:im", 0.62, 0.2, "shock talk L up"], ["9", 0.62, 0.2, "stern L hips"], ["9:five", 0.62, 0.2, "dazed F"]]); },
// across the street, two men at a window cannot breathe for laughing
"6 10 waltz warm": (t) => { const g = B([[1.4, 6, 0.3, -1.5, 0, 0.1, "#b87a6a"], [1.4, 6, 0.3, 1.5, 0, 0.1, "#b87a6a"], [1.7, 1.1, 0.3, 0, 0, 0.1, "#b87a6a"], [1.7, 2, 0.3, 0, 3.1, 0.1, "#b87a6a"], [1.9, 0.14, 0.5, 0, 1.0, 0.2, "#f4e6cc"], [0.1, 2.1, 0.36, -0.85, 1.05, 0.12, "#f4e6cc"], [0.1, 2.1, 0.36, 0.85, 1.05, 0.12, "#f4e6cc"], [1.9, 0.12, 0.4, 0, 3.05, 0.14, "#f4e6cc"]]); t.set(windowR(), g).cam(2.0, 5.4, 2.0); t.who(W, [["", -0.36, -0.75, "grin R y0.3"], ["10:laughing", -0.36, -0.75, "laugh sway belly y0.3"]]); t.who(W2, [["", 0.38, -0.8, "smile L y0.3"], ["10:laughing", 0.38, -0.8, "laugh sway oops y0.3"]]); },
// six weeks ago: a finger points at a boring door; a bet
"7 11 sneaky day": (t) => { t.set(str()).cam(1.75, 6.2, 1.65); t.who(W, [["", -0.55, 0.2, "smile chin"], ["11:pointed", -0.55, 0.2, "smile point R"], ["12", -0.55, 0.2, "grin talk R hips"], ["12:famous", -0.55, 0.2, "grin talk raise"]]); t.who(W2, [["", 0.5, 0.2, "neutral L"], ["11:random", 0.5, 0.2, "neutral lookR"], ["12", 0.5, 0.2, "smile L shake"], ["12:address", 0.5, 0.2, "laugh L belly"]]); t.card(X.coinPic, 0.34, [["12:bet", 0, 1.2, 0.5]], { bob: 0.06 }); },
// one pizza at a friend's door: a chuckle
"8 13 waltz night fade8": (t) => { t.s.backdrop("#2a3560", 20); const d = X.doorG("#c2603c"); d.root.position.set(0.5, 0, -0.9); t.set(new Street("#8a94c8"), d.root).cam(1.75, 6.4, 1.65); dusk(t); t.run((f) => d.open(lin(f, t.q("14:house") - 10, t.q("14:house") + 4))); t.who(C.MAILMAN, [["", -0.6, 0.1, "neutral lookR shrug"], ["14:pizza", -0.6, 0.1, "smile R hold"]]); t.card(X.pizzaBox, 0.7, [["14:pizza", -0.45, 1.15, 0.5]]); t.who(C.STUDENT, [["14:house", 0.55, -1.2, "dazed L"], ["14:joke", 0.55, -1.2, "laugh L"]], 0.95); },
// a thousand boxes: silence
"9 15 climb night": (t) => { t.s.backdrop("#2a3560", 20); t.set(new Street("#8a94c8")).cam(1.8, 7.0, 1.75); dusk(t); t.who(C.STUDENT, [["", 0, -0.5, "nervous hang"], ["15:places", 0, -0.5, "shock oops"], ["15:day", 0, -0.5, "shock up"]]); const at: [number, number, number][] = []; for (let r = 0; r < 15; r++) for (const x of [-0.95, -0.35, 0.35, 0.95]) if (Math.abs(x) > 0.5 || r < 7) at.push([x, 0.12 + r * 0.155, 0.3 + 0.2 * hash(r, x)]); t.many(X.pizzaBox, 0.7, at, "15", "15:come"); },
// he wrote letters, thousands of them, up to the ceiling
"10 16 lazy warm fade8": (t) => { t.set(windowR(), X.counter(2.0, "#5a3a2c", "#a8683c", 0.85)).cam(1.8, 6.0, 1.7); t.card(X.shadeGlow(), 3.4, [["", 0.3, 2.0, -1.6]], { add: true }); t.who(W, [["", 0, -0.75, "smile shrug y0.2"], ["16:letters", 0, -0.75, "grin work y0.2"]]); t.card(X.candlePic(0.7), 0.4, [["", 0.62, 1.25, 0.2]]); const at: [number, number, number][] = []; for (let r = 0; r < 10; r++) for (const x of [-0.8, 0.85, -0.5, 0.52]) if (Math.abs(x) > 0.6 || r < 2) at.push([x + 0.06 * hash(r, 7), 1.1 + r * 0.24, -0.1 - 0.05 * r]); t.many(letters, 0.5, at, "16:letters", "16:them"); },
// it keeps going: the banker, a duke
"11 17 climb day": (t) => { t.set(str()).cam(1.8, 7.0, 1.7); line(t, [C.BAKER, C.SWEEP, C.FISHMONGER], -0.9, "dazed lookR", 0.9); t.who(C.INVESTOR, [["", -2.6, 0.5, "smile R"], ["18:bank", -0.55, 0.5, "smile R hips"], ["18:duke", -0.55, 0.5, "dazed R"]]); t.who(C.CAPTAIN, [["18:duke", 1.4, 0.5, "smile L"], ["18:duke+1", 0.6, 0.5, "stern L hips"]]); },
// the mayor arrives, and a fish lands on his wig
"12 19 full day": (t) => { t.set(str()).cam(1.8, 6.2, 1.75); t.who(C.LORDMAYOR, [["", -1.9, 0.3, "smile R"], ["19:mayor", 0, 0.3, "smile hips"], ["19:up", 0, 0.3, "dazed F"]]); t.card(X.fishPic(), 0.6, [["19:mayor", 1.6, 3.0, 0.4], ["19:shows", 0.0, 2.02, 0.45, 1, 0, 9]]); line(t, [C.BUTCHER, C.BAKER], -1.0, "neutral lookR", 0.9, ["19:up", "shock oops"]); },
// police block both ends of the street
"13 20 tension day": (t) => { t.set(str(), B([[3.4, 0.22, 0.1, 0, 0.95, 0.7, "#fbf6ea"], [0.45, 0.24, 0.12, -1.2, 0.94, 0.7, "#d5392c"], [0.45, 0.24, 0.12, -0.3, 0.94, 0.7, "#d5392c"], [0.45, 0.24, 0.12, 0.6, 0.94, 0.7, "#d5392c"], [0.12, 1.2, 0.12, -1.1, 0, 0.7, "#8a5638"], [0.12, 1.2, 0.12, 1.1, 0, 0.7, "#8a5638"]])).cam(1.9, 7.4, 1.75); line(t, [C.BAKER, C.UNDERTAKER, C.SWEEP, C.FISHMONGER, C.BUTCHER], -1.0, "stern hop up", 0.9); t.who(C.COPPERS[0], [["20:police", -0.6, 0.1, "stern raise"]], 0.98); t.who(C.COPPERS[1], [["20:police", 0.6, 0.1, "stern raiseL"], ["20:both", 0.6, 0.1, "whistle hips"]], 0.98); },
// night, empty street, one lost piano; a friend slides over one gold coin
"14 21 relief night fade8": (t) => { t.s.backdrop("#2a3560", 30); const p = X.pianoG(); p.position.set(0.5, 0, -0.4); t.set(new Street("#8a94c8"), p).cam(1.7, 7.2, 1.7); dusk(t); t.card(X.cakePic(1, "#fbeede"), 0.8, [["", -0.6, 0.3, 0.4]]); t.cut("22", "warm").set(windowR(), X.counter(2.4, "#5a3a2c", "#a8683c", 0.85)).cam(1.75, 5.4, 1.6); t.card(X.shadeGlow(), 3, [["", 0, 2.2, -1.6]], { add: true }); t.who(W2, [["", 0.5, -0.75, "neutral L pushL y0.2"], ["22:coin", 0.5, -0.75, "smile L hips y0.2"]]); t.who(W, [["", -0.5, -0.75, "smile R beg y0.2"], ["22:one", -0.5, -0.75, "grin R hold y0.2"], ["22:coin", -0.5, -0.75, "laugh cheer y0.2"]]); t.card(X.coinPic, 0.36, [["22:made", 0.35, 1.15, 0.3], ["22:one", -0.15, 1.15, 0.3, 1, 0, 12]]); t.card(X.shadeGlow("255,225,110"), 1.1, [["22:one", -0.15, 1.2, 0.1]], { add: true }); },
});
