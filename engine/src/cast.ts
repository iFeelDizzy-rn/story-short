// The character library: outfits, hats, clothes, faces and hand props on the shared body system (look/toon.ts).
// Look a character up in LIBRARY.md; add new ones here AND to CAST at the bottom.
// All lengths are in u = 1 % of the head width, so everything scales with the character.
import { INK, M, Outfit, P2, Pen, SH_CLOTH, SH_FELT, blobPts, ellPts, mul, rad, rotPts, rrect, shade, taper } from "./look/toon";

// ---------------- hats ----------------
export const hardHat = (col: string, lamp = false) => (p: Pen, m: M) => {
  const { u, HH, H, ow } = m, y = m.crown + 0.15 * HH, cx = 300, R = (q: P2[]) => rotPts(q, H.rot, cx, m.hc);
  const dome = R([...ellPts(cx, y, 53 * u, 47 * u, 180, 360), [cx + 53 * u, y + 3 * u], [cx - 53 * u, y + 3 * u]]);
  p.shadedFill(dome, col, mul(col, SH_FELT), m.light, 53 * u, 0.4); p.poly(dome, null, ow * 0.95);
  for (const s of [-1, 1]) p.stroke(R(ellPts(cx, y, 15 * u, 45 * u, s < 0 ? 185 : 275, s < 0 ? 265 : 355)), 2.2 * u, shade(col, 0.68)); // ridges
  const brim = R([...ellPts(cx + 3 * u * m.facing, y + 2 * u, 58 * u, 8.5 * u, 0, 180), ...ellPts(cx + 3 * u * m.facing, y + 1 * u, 58 * u, 3.5 * u, 180, 360)]);
  p.poly(brim, shade(col, 0.86), ow * 0.9);
  if (lamp) {
    const L = (q: P2[]) => R(q.map(([a, b]) => [cx + a * u, y + b * u] as P2));
    p.poly(L([[-15, -5], [15, -5], [13, -11], [-13, -11]]), "#3b3a45", 2 * u);
    const [lx, ly] = L([[0, -19]])[0];
    p.ell(lx, ly, 12 * u, 12 * u, "#4a4a57", 3 * u); p.ell(lx, ly, 8 * u, 8 * u, "#ffe98a", 1.6 * u);
  }
};
export const strawHat = (p: Pen, m: M) => {
  const { u, HH, H, ow } = m, y = m.crown + 0.1 * HH, cx = 300, R = (q: P2[]) => rotPts(q, H.rot + rad(-3), cx, m.hc), c = "#ecc766";
  const brim = R(ellPts(cx, y + 2 * u, 82 * u, 12.5 * u)); p.shadedFill(brim, c, mul(c, [0.74, 0.66, 0.6]), m.light, 82 * u, 0.3); p.poly(brim, null, ow * 0.9);
  const top = R([...ellPts(cx, y, 41 * u, 38 * u, 180, 360), [cx + 41 * u, y + 2 * u], [cx, y + 7 * u], [cx - 41 * u, y + 2 * u]]);
  p.shadedFill(top, c, mul(c, [0.74, 0.66, 0.6]), m.light, 41 * u, 0.4);
  p.clip(top, () => {
    p.band(R([[cx - 46 * u, y - 7 * u], [cx, y - 2 * u], [cx + 46 * u, y - 7 * u]]), "#b3423a", 9 * u, 1.4 * u);
    for (const k of [-26, -18]) p.stroke(R([[cx - 40 * u, y + k * u], [cx, y + (k + 5) * u], [cx + 40 * u, y + k * u]]), 1.3 * u, "#c29a45");
  });
  p.poly(top, null, ow * 0.9);
};

// ---------------- clothes ----------------
const at = (m: M) => (x: number, y: number): P2 => [m.tcx + x * m.u, m.chin + y * m.u];
export const overalls = (col: string, badge?: string) => (p: Pen, m: M) => {
  const { u } = m, A = at(m), a = m.Ta / u, b = (m.torsoBot - m.chin) / u;
  for (const s of [-1, 1]) p.band([A(s * a * 0.78, -14), A(s * a * 0.5, 42)], col, 9 * u, 1.8 * u);
  const bib = [A(-a * 0.6, 38), A(a * 0.6, 38), A(a * 0.66, 62), A(a * 1.5, 68), A(a * 1.5, b + 10), A(-a * 1.5, b + 10), A(-a * 1.5, 68), A(-a * 0.66, 62)];
  p.gradFill(bib, col, mul(col, SH_CLOTH), m.light); p.poly(bib, null, 2.6 * u);
  p.poly(rrect(...A(-10, 48), ...A(10, 63), 2.5 * u), shade(col, 0.86), 1.8 * u);
  for (const s of [-1, 1]) p.ell(...A(s * a * 0.5, 43), 3.4 * u, 3.4 * u, "#e8d9a0", 1.6 * u);
  if (badge) p.ell(...A(a * 0.36, 55), 3.6 * u, 3.6 * u, badge, 1.4 * u);
};
export const coverall = (trim: string) => (p: Pen, m: M) => {
  const { u } = m, A = at(m), a = m.Ta / u, b = (m.torsoBot - m.chin) / u;
  p.band([A(-a * 1.3, 42), A(a * 1.3, 42)], trim, 9 * u, 1.6 * u);
  p.stroke([A(0, 0), A(0, b)], 1.8 * u);
  for (const s of [-1, 1]) p.poly([A(0, 14), A(s * 20, -2), A(s * 23, 12), A(s * 9, 23)], "#256f66", 2 * u);
};
export const toolBelt = (p: Pen, m: M) => {
  const { u } = m, A = at(m), a = m.Ta / u, b = (m.torsoBot - m.chin) / u, y = b - 21;
  // tools first, so the pouches sit over their handles
  p.band([A(-a * 0.78, y + 8), A(-a * 0.84, y - 13)], "#e2483a", 5.5 * u, 1.5 * u, "round");
  p.band([A(-a * 0.5, y + 8), A(-a * 0.48, y - 10)], "#f2c230", 5 * u, 1.5 * u, "round");
  p.band([A(a * 0.72, y + 8), A(a * 0.76, y - 13)], "#c4cad2", 4.5 * u, 1.5 * u, "round");
  p.band([A(-a * 1.02, y - 1), A(0, y + 3), A(a * 1.02, y - 1)], "#8a5a34", 9 * u, 1.8 * u);
  for (const s of [-1, 1]) p.poly(rrect(...A(s * a * 0.66 - 12, y), ...A(s * a * 0.66 + 12, y + 21), 4 * u), "#a76f40", 2.4 * u);
  p.poly(rrect(...A(-6, y - 3), ...A(6, y + 8), 2 * u), "#e8c45a", 1.8 * u);
};
export const suit = (col: string) => (p: Pen, m: M) => {
  const { u } = m, A = at(m), b = (m.torsoBot - m.chin) / u;
  p.poly([A(-19, -8), A(19, -8), A(0, 52)], "#f7f3e8", 1.6 * u);
  p.poly([A(-5, 4), A(5, 4), A(3.4, 12), A(7, 42), A(0, 51), A(-7, 42), A(-3.4, 12)], "#a8323e", 1.8 * u);
  for (const s of [-1, 1]) p.poly([A(s * 17, -8), A(s * 27, 6), A(s * 21, 20), A(s * 25, 25), A(0, 56), A(s * 6, 36)], shade(col, 1.16), 2 * u);
  p.stroke([A(0, 56), A(1, b)], 2 * u);
  for (const y of [64, 78]) p.ell(...A(6, y), 2.6 * u, 2.6 * u, "#3d2a20", 0);
  p.poly([A(19, 34), A(31, 32), A(29, 26), A(25, 31), A(22, 25)], "#f7f3e8", 1.4 * u);
};
export const waders = (p: Pen, m: M) => {
  const { u } = m, A = at(m), a = m.Ta / u;
  for (const y of [6, 18, 30]) p.stroke([A(-a * 1.3, y), A(0, y + 3), A(a * 1.3, y)], 4.5 * u, "#b9483e"); // striped shirt
  overalls("#5f7d3f")(p, m);
};

// ---------------- faces ----------------
export const walrus = (col: string) => (p: Pen, m: M) => {
  const { u } = m, x = 300 + 8 * u * m.facing, y = m.hc + 13 * u;
  for (const s of [-1, 1]) p.poly([[x, y - 5 * u], [x + s * 11 * u, y - 6 * u], [x + s * 22 * u, y + 0 * u], [x + s * 27 * u, y + 7 * u], [x + s * 17 * u, y + 7 * u], [x + s * 7 * u, y + 5 * u], [x, y + 2 * u]], col, 2.4 * u);
};
export const beard = (p: Pen, m: M) => {
  const { u, H } = m, c = "#efeae0", y = m.hc, a = H.a;
  const pts: P2[] = [[300 - a * 1.0, y - 2 * u], [300 - a * 0.7, y + 9 * u], [300 - a * 0.3, y + 11 * u], [300, y + 8 * u], [300 + a * 0.3, y + 11 * u], [300 + a * 0.7, y + 9 * u], [300 + a * 1.0, y - 2 * u],
    [300 + a * 0.97, y + 26 * u], [300 + a * 0.78, y + 45 * u], [300 + a * 0.5, y + 53 * u], [300 + a * 0.24, y + 64 * u], [300, y + 60 * u], [300 - a * 0.24, y + 65 * u], [300 - a * 0.5, y + 53 * u], [300 - a * 0.78, y + 45 * u], [300 - a * 0.97, y + 26 * u]];
  p.shadedFill(pts, c, mul(c, [0.78, 0.76, 0.84]), m.light, a, 0.45); p.poly(pts, null, m.ow * 0.8);
};
export const ponytail = (p: Pen, m: M) => {
  const { u } = m, c = "#3a2430";
  const t: P2[] = [[300 + 40 * u, m.hc - 18 * u], [300 + 62 * u, m.hc - 10 * u], [300 + 74 * u, m.hc + 14 * u], [300 + 70 * u, m.hc + 44 * u], [300 + 62 * u, m.hc + 58 * u], [300 + 56 * u, m.hc + 34 * u], [300 + 42 * u, m.hc + 12 * u]];
  p.poly(t, c, m.ow * 0.8); p.ell(300 + 51 * u, m.hc - 8 * u, 6 * u, 7 * u, "#f2c230", 2 * u);
};
export const sideHair = (p: Pen, m: M) => { // hair showing under the helmet
  const { u } = m, y = m.crown + 0.17 * m.HH;
  for (const s of [-1, 1]) p.poly([[300 + s * 50 * u, y], [300 + s * 32 * u, y], [300 + s * 37 * u, y + 15 * u], [300 + s * 44 * u, y + 27 * u], [300 + s * 50 * u, y + 20 * u]], "#3a2430", 2 * u);
};
/** side-parted hair with a high hairline, so the brows stay readable */
export const partedHair = (col: string) => (p: Pen, m: M) => {
  const { u, HH } = m, y = m.crown + 0.2 * HH, X = (a: number, b: number): P2 => [300 + a * u, y + b * u], hp = blobPts(300, m.hc, m.H);
  const q = [X(-60, 26), X(-41, 24), X(-38, 6), X(-22, -7), X(4, -3), X(30, 4), X(39, 10), X(42, 26), X(60, 26), X(60, -60), X(-60, -60)];
  p.clip(hp, () => { p.poly(q, col, 2.6 * u); p.stroke([X(-22, -7), X(-12, -16), X(8, -20)], 2 * u, shade(col, 0.62)); p.stroke([X(2, -9), X(20, -8), X(34, -2)], 1.8 * u, shade(col, 0.62)); });
  p.inkRing(hp, m.ow, m.thick);
};
export const glasses = (p: Pen, m: M) => {
  const { u } = m, fx = 300 + 7 * u * m.facing, y = m.hc;
  for (const s of [-1, 1]) { p.ell(fx + s * 14 * u, y, 12.5 * u, 11.5 * u, null, 3 * u); p.stroke([[fx + s * 26.5 * u, y - 2 * u], [300 + s * 47 * u, y - 6 * u]], 2.6 * u); }
  p.arc(fx, y - 1 * u, 3 * u, 3 * u, 200, 340, 2.6 * u);
};

// ---------------- the cast ----------------
export const base = { boots: "#5a3b2a", hat: null, brimmed: true } as const;
export const BOSS: Outfit = { ...base, build: "stout", jacket: "#f3ead6", pants: "#ef7d22", skin: "#f7cfa8", headgear: hardHat("#e0352b"), wear: overalls("#ef7d22"), postFace: walrus("#6b3f22") };
export const CREW: Outfit[] = [
  { ...base, jacket: "#e9e2d2", pants: "#3f74c4", skin: "#a9714b", headgear: hardHat("#f6c62d"), wear: overalls("#3f74c4") },
  { ...base, jacket: "#d9604c", pants: "#3f74c4", skin: "#ffe0bf", headgear: hardHat("#f6c62d"), wear: overalls("#3f74c4"), moustache: "#c9702c" },
  { ...base, jacket: "#9fc0d8", pants: "#3f74c4", skin: "#e2b186", headgear: hardHat("#f6c62d"), wear: overalls("#3f74c4"), preFace: sideHair },
];
export const FISHERMAN: Outfit = { ...base, jacket: "#f1e7d0", pants: "#5f7d3f", boots: "#3f5530", skin: "#f0bd94", headgear: strawHat, wear: waders, preFace: beard };
export const ELECTRICIAN: Outfit = { ...base, jacket: "#2f9a8c", pants: "#2f9a8c", skin: "#d59a6c", headgear: hardHat("#f4f2ec", true), wear: coverall("#f6d24a"), over: toolBelt, behindHead: ponytail, preFace: sideHair };
/** miners: grey overalls, lamp hats */
export const MINERS: Outfit[] = [["#c98d62", "#b9b3a6", "#f0e9da"], ["#ffdcb8", "#a9606a", "#e8c93e"], ["#8a5a3c", "#8fa7a0", "#f0e9da"], ["#f0c49a", "#b99a5e", "#e8c93e"]].map(([skin, jacket, hat], i) => (
  { ...base, skin, jacket, pants: "#68707f", headgear: hardHat(hat, true), wear: overalls("#68707f"), ...(i === 1 ? { moustache: "#5b3a26" } : i === 3 ? { preFace: sideHair } : {}) }));
export const INVESTIGATOR: Outfit = { boots: "#2d2027", jacket: "#8a5f3f", pants: "#6d4a33", skin: "#ffe2c8", hat: null, headgear: partedHair("#55525e"), wear: suit("#8a5f3f"), postFace: glasses };

// ---------------- props (x, y = the hand that holds it) ----------------
/** rotary drill bit: threaded shank in the fist, steel body, three cones with rows of blunt teeth that meet in the middle */
export const drillBit = (p: Pen, [x, y]: P2, u: number, rot = 0, s = 1) => {
  const R = (q: P2[]) => rotPts(q.map(([a, b]) => [x + a * u * s, y + b * u * s] as P2), rad(rot), x, y);
  p.poly(R([[-6, 14], [6, 14], [9, -11], [-9, -11]]), "#a3adba", 2.4 * u);
  for (const k of [10, 5, 0, -5]) p.stroke(R([[-6.8, k], [6.8, k - 2.5]]), 1.6 * u);
  p.poly(R([[-13, -10], [13, -10], [27, -27], [27, -37], [-27, -37], [-27, -27]]), "#56606e", 2.6 * u);
  p.poly(R([[-9, -14], [-3, -14], [-9, -29], [-19, -29]]), "#8b96a5", 0); // glint on the body
  // a cone: wide toothed heel outside, nose toward the middle, seen from its side
  const cone = (cx: number, cy: number, a: number, w: number, h: number, col: string) => {
    const C = (q: P2[]) => R(rotPts(q.map(([m, n]) => [cx + m, cy + n] as P2), rad(a), cx, cy));
    const tooth = (m: number, n: number, k: number) => p.poly(C([[m - 3 * k, n + 1], [m - 1.7 * k, n - 5 * k], [m + 1.7 * k, n - 5 * k], [m + 3 * k, n + 1]]), "#e3e8ee", 1.7 * u);
    for (let i = 0; i < 5; i++) { const t = i / 4 - 0.5; tooth(t * w * 1.7, -h * (1 - 1.5 * t * t) + 1, 1.15); }
    p.poly(C([[-w, 5], [-w, -h * 0.55], [-w * 0.55, -h * 0.9], [0, -h], [w * 0.55, -h * 0.9], [w, -h * 0.55], [w, 5]]), col, 2.4 * u);
    for (let i = 0; i < 4; i++) tooth((i / 3 - 0.5) * w * 1.35, -h * 0.28, 0.95);
  };
  cone(-19, -36, -24, 13, 17, "#7b8797"); cone(19, -36, 24, 13, 17, "#6b7686"); cone(0, -37, 0, 15, 19, "#919dac");
};
export const pizza = (p: Pen, [x, y]: P2, u: number, r = 30) => {
  const cy = y - r * 0.86 * u;
  p.ell(x, cy, r * u, r * u, "#e6a552", 2.8 * u); p.ell(x, cy, r * 0.83 * u, r * 0.83 * u, "#ffdf78", 1.4 * u);
  for (let i = 0; i < 4; i++) { const a = rad(22 + i * 45); p.stroke([[x - Math.cos(a) * r * 0.8 * u, cy - Math.sin(a) * r * 0.8 * u], [x + Math.cos(a) * r * 0.8 * u, cy + Math.sin(a) * r * 0.8 * u]], 1.1 * u, "#c98a35"); }
  for (const [a, d] of [[0, 0.52], [70, 0.56], [140, 0.5], [215, 0.56], [290, 0.52], [30, 0.12]]) p.ell(x + Math.cos(rad(a)) * d * r * u, cy + Math.sin(rad(a)) * d * r * u, 4.9 * u, 4.9 * u, "#cf4030", 1.3 * u);
};
export const mug = (p: Pen, [x, y]: P2, u: number) => {
  p.arc(x + 11 * u, y - 5 * u, 7 * u, 7 * u, -90, 90, 4 * u);
  p.poly(rrect(x - 11 * u, y - 15 * u, x + 11 * u, y + 7 * u, 3 * u), "#4aa3d8", 2.4 * u); p.ell(x, y - 14 * u, 10 * u, 2.6 * u, "#5b3520", 1.6 * u);
};
export const pole = (p: Pen, [x, y]: P2, u: number, up: number, down: number, col = "#c79a5c") => p.band([[x - 2 * u, y - up * u], [x + 2 * u, y + down * u]], col, 5 * u, 1.7 * u, "round");
export const paddle = (p: Pen, [x, y]: P2, u: number) => {
  p.band([[x, y - 62 * u], [x, y + 30 * u]], "#c79a5c", 4.6 * u, 1.6 * u, "round");
  p.poly(rrect(x - 10 * u, y + 26 * u, x + 10 * u, y + 66 * u, 9 * u), "#c0462f", 2.4 * u);
};
export const rod = (p: Pen, [x, y]: P2, u: number, side = 1) => {
  p.band([[x - side * 7 * u, y + 13 * u], [x + side * 8 * u, y - 15 * u]], "#7a4b2a", 5 * u, 1.6 * u, "round");
  p.stroke([[x + side * 8 * u, y - 15 * u], [x + side * 22 * u, y - 62 * u], [x + side * 37 * u, y - 98 * u]], 3 * u);
  p.stroke([[x + side * 37 * u, y - 98 * u], [x + side * 40 * u, y - 60 * u], [x + side * 39 * u, y - 22 * u]], 1.1 * u);
  p.ell(x + side * 39 * u, y - 18 * u, 4.5 * u, 5 * u, "#e2483a", 1.6 * u);
  p.ell(x + side * 2 * u, y - 5 * u, 5 * u, 5 * u, "#b9c0ca", 1.6 * u);
};
export const clipboard = (p: Pen, [x, y]: P2, u: number, rot = 0) => {
  const R = (q: P2[]) => rotPts(q.map(([a, b]) => [x + a * u, y + b * u] as P2), rad(rot), x, y);
  p.poly(R([[-19, -34], [19, -34], [19, 16], [-19, 16]]), "#a9713f", 2.6 * u); p.poly(R([[-15.5, -28], [15.5, -28], [15.5, 12], [-15.5, 12]]), "#fbf8ee", 1.4 * u);
  for (const k of [-20, -13, -6, 1]) p.stroke(R([[-11, k], [k === 1 ? 2 : 11, k]]), 1.6 * u, "#9aa0ad");
  p.poly(R([[-8, -38], [8, -38], [8, -30], [-8, -30]]), "#b9c0ca", 1.8 * u);
};
export const alarmBox = (p: Pen, x: number, y: number, u: number, ringing = true) => {
  p.poly(rrect(x - 17 * u, y - 20 * u, x + 17 * u, y + 20 * u, 4 * u), "#d5352b", 2.8 * u); p.ell(x, y, 10.5 * u, 10.5 * u, "#f7e04f", 2.2 * u);
  if (ringing) for (const a of [-150, -110, -70, -30, 30, 150]) { const c = Math.cos(rad(a)), s = Math.sin(rad(a)); p.stroke([[x + c * 27 * u, y + s * 29 * u], [x + c * 36 * u, y + s * 39 * u]], 3 * u, "#f2a51f"); }
};
/** the Fisherman's boat, seen from the side, drawn over a seated body */
export const rowBoat = (p: Pen, x: number, y: number, u: number) => {
  const q: P2[] = [[x - 92 * u, y - 22 * u], [x - 60 * u, y - 14 * u], [x + 60 * u, y - 14 * u], [x + 94 * u, y - 26 * u], [x + 78 * u, y + 6 * u], [x + 60 * u, y + 20 * u], [x - 62 * u, y + 20 * u], [x - 80 * u, y + 5 * u]];
  p.poly(q, "#3f8f9f", 4 * u);
  p.stroke([[x - 86 * u, y - 7 * u], [x - 58 * u, y - 1 * u], [x + 60 * u, y - 1 * u], [x + 87 * u, y - 10 * u]], 3 * u, "#f3ead6");
};
export const water = (p: Pen, x: number, y: number, w: number, u: number) => {
  const q: P2[] = []; for (let i = 0; i <= 24; i++) q.push([x - w * u + (i / 12) * w * u, y + 2.4 * u * Math.sin(i * 1.05)]);
  p.poly([...q, [x + w * u, y + 26 * u], [x - w * u, y + 26 * u]], "#2fb0c6", 0); p.stroke(q, 3.2 * u, "#eafafa");
};
export const paper = (p: Pen, x: number, y: number, u: number, rot: number) => {
  const R = (q: P2[]) => rotPts(q.map(([a, b]) => [x + a * u, y + b * u] as P2), rad(rot), x, y);
  p.poly(R([[-13, -16], [0, -14], [13, -17], [13, 14], [0, 17], [-13, 15]]), "#fbf8ee", 2 * u);
  for (const k of [-7, 0, 7]) p.stroke(R([[-8, k], [8, k - 1]]), 1.4 * u, "#9aa0ad");
};
// ---------------- 1920s Paris (Eiffel film) ----------------
/** round bowler hat */
export const bowler = (col: string, band = "#2d2430") => (p: Pen, m: M) => {
  const { u, HH, H, ow } = m, y = m.crown + 0.13 * HH, cx = 300, R = (q: P2[]) => rotPts(q, H.rot, cx, m.hc);
  const dome = R([...ellPts(cx, y, 45 * u, 43 * u, 180, 360), [cx + 45 * u, y + 3 * u], [cx - 45 * u, y + 3 * u]]);
  p.shadedFill(dome, col, mul(col, SH_FELT), m.light, 45 * u, 0.4);
  p.clip(dome, () => p.band(R([[cx - 50 * u, y - 5 * u], [cx, y - 2 * u], [cx + 50 * u, y - 5 * u]]), band, 9 * u, 1.2 * u));
  p.poly(dome, null, ow * 0.95);
  const brim = R([[cx - 64 * u, y - 5 * u], [cx - 56 * u, y - 1 * u], [cx - 30 * u, y + 1 * u], [cx, y + 2 * u], [cx + 30 * u, y + 1 * u], [cx + 56 * u, y - 1 * u], [cx + 64 * u, y - 5 * u], [cx + 60 * u, y + 6 * u], [cx + 34 * u, y + 11 * u], [cx, y + 12 * u], [cx - 34 * u, y + 11 * u], [cx - 60 * u, y + 6 * u]]);
  p.poly(brim, shade(col, 0.88), ow * 0.9);
};
/** elegant felt hat with a dented crown and a wide band */
export const homburg = (col: string, band: string) => (p: Pen, m: M) => {
  const { u, HH, H, ow } = m, y = m.crown + 0.13 * HH, cx = 300, R = (q: P2[]) => rotPts(q.map(([a, b]) => [cx + a * u, y + b * u] as P2), H.rot + rad(-4), cx, m.hc);
  const top = R([[-44, 4], [-46, -16], [-42, -38], [-30, -47], [-14, -46], [0, -39], [14, -46], [30, -47], [42, -38], [46, -16], [44, 4]]);
  p.shadedFill(top, col, mul(col, SH_FELT), m.light, 46 * u, 0.4);
  p.clip(top, () => p.band(R([[-52, -8], [0, -4], [52, -8]]), band, 13 * u, 1.4 * u)); p.poly(top, null, ow * 0.95);
  p.poly(R([[-72, -7], [-56, 0], [-30, 3], [0, 4], [30, 3], [56, 0], [72, -7], [70, 3], [52, 10], [26, 14], [0, 15], [-26, 14], [-52, 10], [-70, 3]]), shade(col, 0.88), ow * 0.9);
};
/** pinstripe suit with a tie and a pocket square */
export const fineSuit = (col: string, tie: string, stripe: string | null = null) => (p: Pen, m: M) => {
  const { u } = m, A = at(m), a = m.Ta / u, b = (m.torsoBot - m.chin) / u;
  if (stripe) for (let x = -a; x <= a; x += 9) p.stroke([A(x, -12), A(x * 1.04, b + 6)], 1.1 * u, stripe);
  p.poly([A(-19, -8), A(19, -8), A(0, 52)], "#fbf8ee", 1.6 * u);
  p.poly([A(-5, 4), A(5, 4), A(3.4, 12), A(7, 42), A(0, 51), A(-7, 42), A(-3.4, 12)], tie, 1.8 * u);
  for (const s of [-1, 1]) p.poly([A(s * 17, -8), A(s * 28, 6), A(s * 22, 20), A(s * 26, 25), A(0, 56), A(s * 6, 36)], shade(col, 1.22), 2 * u);
  p.stroke([A(0, 56), A(1, b)], 2 * u);
  for (const y of [64, 78]) p.ell(...A(6, y), 2.6 * u, 2.6 * u, "#f0c94a", 1 * u);
  p.poly([A(18, 36), A(33, 34), A(31, 26), A(26, 31), A(21, 24)], tie, 1.4 * u);
};
/** thin moustache with curled tips */
export const pencilMoustache = (col: string) => (p: Pen, m: M) => {
  const { u } = m, x = 300 + 8 * u * m.facing, y = m.hc + 13 * u;
  for (const s of [-1, 1]) p.stroke([[x + s * 1.5 * u, y - 2 * u], [x + s * 10 * u, y - 1 * u], [x + s * 19 * u, y + 1 * u], [x + s * 25 * u, y - 5 * u]], 3.4 * u, col);
};
/** big side whiskers */
export const muttonChops = (col: string) => (p: Pen, m: M) => {
  const { u } = m;
  for (const s of [-1, 1]) p.poly([[300 + s * 51 * u, m.hc - 20 * u], [300 + s * 38 * u, m.hc - 20 * u], [300 + s * 37 * u, m.hc + 4 * u], [300 + s * 27 * u, m.hc + 22 * u], [300 + s * 32 * u, m.hc + 33 * u], [300 + s * 45 * u, m.hc + 27 * u], [300 + s * 55 * u, m.hc + 10 * u]], col, 2.4 * u);
};
/** hair rolled up for the night */
export const curlers = (hair: string, roll: string) => (p: Pen, m: M) => {
  const { u, HH } = m, y = m.crown + 0.17 * HH;
  partedHair(hair)(p, m);
  for (const [x, dy, r] of [[-37, 0, -28], [-19, -14, -12], [2, -19, 0], [23, -13, 14], [39, 2, 30]]) {
    const q = rotPts(rrect(300 + (x - 10) * u, y + (dy - 7) * u, 300 + (x + 10) * u, y + (dy + 7) * u, 5 * u), rad(r), 300 + x * u, y + dy * u);
    p.poly(q, roll, 2.4 * u); p.stroke(rotPts([[300 + (x - 5) * u, y + dy * u], [300 + (x + 5) * u, y + dy * u]], rad(r), 300 + x * u, y + dy * u), 1.6 * u, shade(roll, 0.65));
  }
};
export const nightgown = (trim: string) => (p: Pen, m: M) => {
  const { u } = m, A = at(m);
  for (const s of [-1, 1]) p.poly([A(0, 12), A(s * 26, -8), A(s * 31, 8), A(s * 14, 24)], trim, 2 * u);
  for (const y of [32, 46, 60]) p.ell(...A(0, y), 2.8 * u, 2.8 * u, trim, 1.2 * u);
};
export const eyeMask = (p: Pen, m: M) => {
  const { u } = m, y = m.hc - 1 * u;
  p.poly([[300 - 49 * u, y - 13 * u], [300, y - 17 * u], [300 + 49 * u, y - 13 * u], [300 + 49 * u, y + 7 * u], [300 + 22 * u, y + 13 * u], [300, y + 5 * u], [300 - 22 * u, y + 13 * u], [300 - 49 * u, y + 7 * u]], "#2f2a38", 0);
  for (const s of [-1, 1]) { p.ell(300 + s * 15 * u, y - 2 * u, 9 * u, 8 * u, "#ffffff", 1.5 * u); p.dot(300 + s * 15 * u + 3 * u, y - 1 * u, 3.6 * u); }
};
export const stripedShirt = (p: Pen, m: M) => { const { u } = m, A = at(m), a = m.Ta / u; for (let y = 2; y < 100; y += 15) p.stroke([A(-a * 1.3, y), A(0, y + 3), A(a * 1.3, y)], 6 * u, "#2f2a38"); };
/** gold medal on a ribbon */
export const medal = (p: Pen, m: M) => { const { u } = m, A = at(m); p.poly([A(-32, 28), A(-20, 28), A(-22, 44), A(-30, 44)], "#3f74c4", 1.6 * u); p.ell(...A(-26, 50), 8 * u, 8 * u, "#f6cf45", 2 * u); };
/** the con man's moustache, and a finger on the lips when he whistles with his right hand up at the chin */
const conFace = (p: Pen, m: M) => { pencilMoustache("#2b2230")(p, m); const [hx, hy] = m.hands[1], { u } = m; if (m.expr !== "whistle" || hy > m.chin + 26 * u) return; const x = 300 + 9 * u, y = m.hc + 21 * u; p.stroke([[hx, hy], [x + 3 * u, y + 14 * u]], 5.2 * u, "#33235a"); p.stroke([[x + 3 * u, y + 16 * u], [x, y - 13 * u]], 6 * u); p.dot(x + 4 * u, y + 17 * u, 8.5 * u); };
const S20 = { boots: "#2d2027", hat: null, brimmed: true } as const;
export const CONMAN: Outfit = { ...S20, jacket: "#5a4097", pants: "#4a347d", skin: "#fbd9b4", headgear: homburg("#6f6a80", "#2b2438"), wear: fineSuit("#5a4097", "#f0b93a", "#8a72c4"), postFace: conFace, preFace: sideHair };
export const DEALER: Outfit = { ...S20, build: "stout", jacket: "#8b8a45", pants: "#5f5a3a", skin: "#f5bf9a", headgear: bowler("#5b3b2c", "#c9822f"), wear: fineSuit("#8b8a45", "#c8402f"), preFace: muttonChops("#c8682c") };
export const DEALER_NIGHT: Outfit = { ...DEALER, jacket: "#e9eef6", pants: "#e9eef6", headgear: partedHair("#c8682c"), wear: nightgown("#9db7d8") };
export const WIFE: Outfit = { ...S20, brimmed: false, jacket: "#e79bb0", pants: "#e79bb0", skin: "#f8cfae", headgear: curlers("#6b3a2a", "#7fc4c9"), wear: nightgown("#fbe9ee") };
export const RIVALS: Outfit[] = [
  { ...S20, jacket: "#3f6d8c", pants: "#33566f", skin: "#a9714b", headgear: bowler("#3a4456", "#d9dde0"), wear: fineSuit("#3f6d8c", "#e2a03a") },
  { ...S20, jacket: "#a8503f", pants: "#7a3a30", skin: "#ffe0bf", headgear: partedHair("#d9d4c8"), wear: fineSuit("#a8503f", "#2f6f7a"), postFace: glasses },
  { ...S20, jacket: "#4f7d57", pants: "#3c6143", skin: "#e2b186", headgear: homburg("#c9b48a", "#6b4a2e"), wear: fineSuit("#4f7d57", "#e8d9a0"), postFace: walrus("#3a2430") },
  { ...S20, build: "stout", jacket: "#6f6a78", pants: "#55515e", skin: "#c98d62", headgear: bowler("#8b8794", "#a8323e"), wear: fineSuit("#6f6a78", "#a8323e"), moustache: "#3a2430" },
];
export const PERFECT: Outfit = { ...S20, brimmed: false, jacket: "#f4f2ec", pants: "#dfe6f0", skin: "#ffe2c8", headgear: partedHair("#f0c14b"), wear: fineSuit("#f4f2ec", "#3f8fd4"), over: medal };
export const GREEDY: Outfit = { ...S20, brimmed: false, build: "stout", jacket: "#7a5a3c", pants: "#5c4430", skin: "#f0bd94", headgear: partedHair("#4a3a34"), wear: fineSuit("#7a5a3c", "#4e8a4a"), moustache: "#4a3a34" };
export const CROOK: Outfit = { ...S20, brimmed: false, jacket: "#f3ead6", pants: "#3b3a45", skin: "#f3c7a0", headgear: bowler("#3b3a45", "#d5392c"), wear: stripedShirt, postFace: eyeMask };

// props for the same film
/** open newspaper; pic draws the picture in a 40 x 46 u box round (0, 0) */
export const newspaper = (p: Pen, x: number, y: number, u: number, s = 1, pic = true, rot = 0) => {
  const R = (q: P2[]) => rotPts(q.map(([a, b]) => [x + a * u * s, y + b * u * s] as P2), rad(rot), x, y);
  p.poly(R([[-60, -40], [0, -34], [60, -40], [60, 38], [0, 44], [-60, 38]]), "#f3ecd9", 2.8 * u);
  p.stroke(R([[0, -34], [0, 44]]), 2 * u, "#8d8577");
  p.stroke(R([[-52, -30], [-8, -26]]), 5 * u, "#4a4550");
  for (let k = 0; k < 7; k++) p.stroke(R([[-52, -18 + k * 7.5], [-8, -14 + k * 7.5]]), 1.7 * u, "#a39b8c");
  if (pic) {
    p.poly(R([[8, -26], [53, -30], [53, 18], [8, 22]]), "#cfe0ea", 1.8 * u);
    p.poly(R([[15, 18], [24, -2], [28.5, -26], [33, -2], [44, 16], [36, 17], [29.5, 6], [23, 17]]), "#c8622c", 1.6 * u);
    for (const [a, b] of [[20, 13], [27, -6], [39, 12], [30, -14]]) p.ell(...R([[a, b]])[0], 2.4 * u * s, 2 * u * s, "#7d3216", 0);
  } else for (let k = 0; k < 7; k++) p.stroke(R([[8, -20 + k * 7.5], [52, -24 + k * 7.5]]), 1.7 * u, "#a39b8c");
  if (pic) for (const k of [27, 33]) p.stroke(R([[8, k], [52, k - 4]]), 1.7 * u, "#a39b8c");
};
/** important looking paper with a ribbon and a red wax seal (seal falls by drop u) */
export const decree = (p: Pen, [x, y]: P2, u: number, rot = 0, drop = 0) => {
  const R = (q: P2[]) => rotPts(q.map(([a, b]) => [x + a * u, y + b * u] as P2), rad(rot), x, y);
  p.poly(R([[-22, -54], [22, -54], [22, 6], [-22, 6]]), "#fbf5df", 2.6 * u); p.poly(R([[-18, -50], [18, -50], [18, 2], [-18, 2]]), null, 1.2 * u);
  p.stroke(R([[-10, -44], [10, -44]]), 3.4 * u, "#4a4550"); for (const k of [-35, -28, -21, -14]) p.stroke(R([[-13, k], [13, k]]), 1.5 * u, "#a39b8c");
  const [sx, sy] = R([[10, -6]])[0]; p.ell(sx, sy + drop * u, 7.5 * u, 7.5 * u, "#d5352b", 2 * u); p.ell(sx, sy + drop * u, 3.5 * u, 3.5 * u, "#a8241c", 0);
};
/** a stack of banknotes with a paper band */
export const cash = (p: Pen, [x, y]: P2, u: number, n = 3, s = 1) => {
  for (let i = 0; i < n; i++) { const q = y - i * 8 * u * s; p.poly([[x - 25 * u * s, q], [x + 25 * u * s, q], [x + 25 * u * s, q - 9 * u * s], [x - 25 * u * s, q - 9 * u * s]], i % 2 ? "#7fb56a" : "#94c67c", 2 * u); p.poly([[x - 6 * u * s, q], [x + 6 * u * s, q], [x + 6 * u * s, q - 9 * u * s], [x - 6 * u * s, q - 9 * u * s]], "#f6e6b0", 1.4 * u); }
};
export const envelope = (p: Pen, [x, y]: P2, u: number, rot = 0) => {
  const R = (q: P2[]) => rotPts(q.map(([a, b]) => [x + a * u, y + b * u] as P2), rad(rot), x, y);
  p.poly(R([[-16, -16], [16, -16], [16, -30], [-16, -30]]), "#94c67c", 1.8 * u); p.poly(R([[-22, -22], [22, -22], [22, 8], [-22, 8]]), "#e9cf9c", 2.4 * u); p.stroke(R([[-22, -22], [0, -5], [22, -22]]), 2 * u);
};
/** travelling case with a purple sleeve sticking out */
export const suitcase = (p: Pen, [x, y]: P2, u: number) => {
  p.arc(x, y + 4 * u, 9 * u, 7 * u, 180, 360, 4 * u); p.poly([[x + 24 * u, y + 24 * u], [x + 46 * u, y + 30 * u], [x + 44 * u, y + 42 * u], [x + 24 * u, y + 35 * u]], "#5a4097", 2.2 * u); p.poly([[x + 44 * u, y + 29 * u], [x + 49 * u, y + 30.5 * u], [x + 47 * u, y + 43 * u], [x + 42 * u, y + 42 * u]], "#fbf8ee", 1.6 * u);
  p.poly(rrect(x - 32 * u, y + 5 * u, x + 32 * u, y + 50 * u, 5 * u), "#b5713a", 2.8 * u); for (const s of [-1, 1]) p.poly(rrect(x + s * 18 * u - 3 * u, y + 5 * u, x + s * 18 * u + 3 * u, y + 50 * u, 1 * u), "#7d4a26", 1.4 * u);
};
// ---------------- Winchester 1906 (diver film) ----------------
/** tall silk hat */
export const topHat = (col: string, band: string) => (p: Pen, m: M) => {
  const { u, HH, H, ow } = m, y = m.crown + 0.13 * HH, cx = 300, R = (q: P2[]) => rotPts(q.map(([a, b]) => [cx + a * u, y + b * u] as P2), H.rot, cx, m.hc);
  const top = R([[-40, 4], [-38, -30], [-43, -62], [0, -66], [43, -62], [38, -30], [40, 4]]); p.shadedFill(top, col, mul(col, SH_FELT), m.light, 46 * u, 0.4);
  p.clip(top, () => p.band(R([[-50, -7], [0, -4], [50, -7]]), band, 12 * u, 1.4 * u)); p.poly(top, null, ow * 0.95);
  p.poly(R([[-62, -6], [-40, 2], [0, 5], [40, 2], [62, -6], [58, 6], [30, 12], [0, 13], [-30, 12], [-58, 6]]), shade(col, 0.88), ow * 0.9);
};
/** workman's flat cap */
export const flatCap = (col: string) => (p: Pen, m: M) => {
  const { u, HH, H, ow } = m, y = m.crown + 0.15 * HH, cx = 300, R = (q: P2[]) => rotPts(q.map(([a, b]) => [cx + a * u, y + b * u] as P2), H.rot, cx, m.hc);
  const top = R([[-50, 4], [-58, -10], [-48, -27], [-16, -36], [22, -34], [50, -22], [57, -6], [50, 4], [0, 8]]); p.shadedFill(top, col, mul(col, SH_CLOTH), m.light, 54 * u, 0.4); p.poly(top, null, ow * 0.9);
  p.stroke(R([[-4, -34], [-8, -16], [-6, 4]]), 1.8 * u, shade(col, 0.65)); p.stroke(R([[14, -34], [24, -16], [26, 2]]), 1.8 * u, shade(col, 0.65));
  p.poly(R([[-46, 1], [0, 5], [46, 1], [52, 9], [26, 17], [0, 19], [-26, 17], [-52, 9]]), shade(col, 0.82), ow * 0.8);
};
/** shirt with braces */
export const braces = (col: string) => (p: Pen, m: M) => { const { u } = m, A = at(m), a = m.Ta / u, b = (m.torsoBot - m.chin) / u; p.stroke([A(0, 6), A(0, b - 22)], 1.6 * u); for (const s of [-1, 1]) p.band([A(s * a * 0.62, -14), A(s * a * 0.5, b - 18)], col, 8 * u, 1.8 * u); p.gradFill([A(-a * 1.5, b - 20), A(a * 1.5, b - 20), A(a * 1.5, b + 12), A(-a * 1.5, b + 12)], "#6b5a4a", mul("#6b5a4a", SH_CLOTH), m.light); p.stroke([A(-a * 1.4, b - 20), A(a * 1.4, b - 20)], 2.4 * u); };
export const cassock = (p: Pen, m: M) => { const { u } = m, A = at(m), b = (m.torsoBot - m.chin) / u; p.poly([A(-14, -8), A(14, -8), A(11, 8), A(-11, 8)], "#fbf8ee", 1.8 * u); for (let y = 20; y < b; y += 13) p.dot(...A(0, y), 2.4 * u, "#6d6a7d"); };
/** big bonnet with a flower, for Sunday best */
export const sundayHat = (col: string, flower: string) => (p: Pen, m: M) => {
  const { u, HH, H, ow } = m, y = m.crown + 0.12 * HH, cx = 300, R = (q: P2[]) => rotPts(q.map(([a, b]) => [cx + a * u, y + b * u] as P2), H.rot, cx, m.hc);
  p.poly(R([[-72, 2], [-40, -8], [0, -11], [40, -8], [72, 2], [44, 13], [0, 17], [-44, 13]]), col, ow * 0.9); const t = R([...ellPts(0, -3, 38, 30, 180, 360).map(([a, b]) => [a, b] as P2), [38, 0], [0, 6], [-38, 0]]); p.shadedFill(t, col, mul(col, SH_CLOTH), m.light, 40 * u, 0.4); p.poly(t, null, ow * 0.9);
  for (const [a, b] of [[20, -10], [31, -4], [22, 1]]) { const [x, q] = R([[a, b]])[0]; p.ell(x, q, 8 * u, 8 * u, flower, 2 * u); p.ell(x, q, 3 * u, 3 * u, "#fbe9a0", 0); }
};
/** straight thick moustache */
export const broomMoustache = (col: string) => (p: Pen, m: M) => { const { u } = m, x = 300 + 8 * u * m.facing, y = m.hc + 12 * u; p.poly([[x - 6 * u, y - 6 * u], [x + 6 * u, y - 6 * u], [x + 21 * u, y + 1 * u], [x + 23 * u, y + 7 * u], [x, y + 5 * u], [x - 23 * u, y + 7 * u], [x - 21 * u, y + 1 * u]], col, 2.2 * u); };
const RIM = "#8f5a1e";
/** brass diving helmet; the face shows in the round window. lit = false: dark glass */
export const divingHelmet = (brass = "#e0a03a", glass = "#dff0ec") => (p: Pen, m: M) => {
  const { u, ow } = m, cx = 300, cy = m.hc - 4 * u, rim = brass === "#e0a03a" ? RIM : shade(brass, 0.6);
  p.poly(rrect(cx - 9 * u, cy - 74 * u, cx + 9 * u, cy - 58 * u, 3 * u), shade(brass, 0.85), ow * 0.8);
  for (const s of [-1, 1]) { p.ell(cx + s * 60 * u, cy + 2 * u, 9 * u, 15 * u, shade(brass, 0.8), ow * 0.8); }
  const ball = ellPts(cx, cy, 60 * u, 61 * u); p.shadedFill(ball, brass, mul(brass, [0.66, 0.56, 0.5]), m.light, 60 * u, 0.4); p.poly(ball, null, ow);
  p.poly(rrect(cx - 52 * u, cy + 46 * u, cx + 52 * u, cy + 62 * u, 7 * u), shade(brass, 0.92), ow * 0.8); for (const x of [-38, -19, 0, 19, 38]) p.ell(cx + x * u, cy + 54 * u, 3.4 * u, 3.4 * u, rim, 1.2 * u);
  p.ell(cx, cy + 3 * u, 45 * u, 43 * u, rim, ow * 0.8); for (let i = 0; i < 10; i++) { const a = rad(i * 36 + 18); p.ell(cx + Math.cos(a) * 41 * u, cy + 3 * u + Math.sin(a) * 39.5 * u, 2.4 * u, 2.4 * u, "#f6cf6a", 0); }
  p.ell(cx, cy + 3 * u, 36.5 * u, 35.5 * u, glass, 2.4 * u);
};
const glint = (p: Pen, m: M) => { const { u } = m; p.stroke(ellPts(300, m.hc - 1 * u, 31 * u, 30 * u, 200, 245), 4 * u, "#ffffff"); };
/** canvas suit, brass collar with bolts, chest weight on straps */
export const diveSuit = (col = "#cfa86c", brass = "#e0a03a") => (p: Pen, m: M) => {
  const { u } = m, A = at(m), a = m.Ta / u; for (const y of [58, 74]) p.stroke([A(-a * 1.2, y), A(0, y + 4), A(a * 1.2, y)], 1.6 * u, shade(col, 0.62));
  for (const s of [-1, 1]) p.band([A(s * a * 0.55, 10), A(s * 11, 46)], shade(col, 0.55), 5 * u, 1.4 * u); p.poly([A(-14, 42), A(14, 42), A(20, 60), A(0, 70), A(-20, 60)], "#8b929e", 2.6 * u); p.stroke([A(-9, 49), A(9, 49)], 1.8 * u, "#5f6672");
  p.poly([A(-a * 1.1, -14), A(a * 1.1, -14), A(a * 0.86, 13), A(a * 0.4, 25), A(-a * 0.4, 25), A(-a * 0.86, 13)], brass, 2.6 * u); for (const [x, y] of [[-30, 10], [-15, 18], [0, 20], [15, 18], [30, 10]]) p.ell(...A(x, y), 3 * u, 3 * u, shade(brass, 0.6), 1.2 * u);
};
const S06 = { boots: "#2d2027", hat: null, brimmed: true } as const;
const DSKIN = "#e8b083", DSUIT = { boots: "#5b626e", hat: null, jacket: "#cfa86c", pants: "#b58f56", skin: DSKIN, wear: diveSuit() } as const;
/** the hero with his helmet on / off */
export const DIVER: Outfit = { ...DSUIT, brimmed: false, headgear: divingHelmet("#e0a03a", DSKIN), postFace: (p, m) => { broomMoustache("#2b2230")(p, m); glint(p, m); } };
export const DIVER_BARE: Outfit = { ...DSUIT, brimmed: false, headgear: partedHair("#2b2230"), postFace: broomMoustache("#2b2230") };
export const ENGINEER: Outfit = { ...S06, jacket: "#5d6b86", pants: "#48546c", skin: "#ffdcc0", headgear: topHat("#39364a", "#8c3040"), wear: fineSuit("#5d6b86", "#8c3040"), preFace: muttonChops("#f1ede4"), postFace: glasses };
const BZ = "#7fa08a", BD = "#567463";
/** bronze statue: the diver's suit, the Engineer's head */
export const STATUE: Outfit = { boots: BD, hat: null, brimmed: true, jacket: BZ, pants: BD, skin: BZ, headgear: topHat(BD, "#466052"), wear: diveSuit(BZ, "#91b39b"), preFace: muttonChops("#a9c6b1"), postFace: glasses };
export const VICAR: Outfit = { ...S06, brimmed: false, jacket: "#3d3a4c", pants: "#3d3a4c", skin: "#ffe2c8", headgear: partedHair("#cfc8ba"), wear: cassock };
export const BUILDERS: Outfit[] = [
  { ...S06, boots: "#5a3b2a", jacket: "#e9e2d2", pants: "#6b5a4a", skin: "#f0bd94", headgear: flatCap("#8a7a5c"), wear: braces("#a8402f"), moustache: "#8a5a34" },
  { ...S06, boots: "#5a3b2a", build: "stout", jacket: "#8fb0c4", pants: "#6b5a4a", skin: "#ffdcb8", headgear: flatCap("#5f6f86"), wear: braces("#4a3a2c"), postFace: walrus("#c9702c") },
  { ...S06, boots: "#5a3b2a", jacket: "#c9785a", pants: "#6b5a4a", skin: "#a9714b", headgear: flatCap("#4f5a4a"), wear: braces("#e8c45a") },
];
export const LADY: Outfit = { ...S06, brimmed: false, dress: "#4f9aa0", jacket: "#5fb0b4", pants: "#4f9aa0", skin: "#f8cfae", preFace: sideHair, headgear: sundayHat("#f4e6c0", "#e0607a"), wear: nightgown("#fbf3e2") };
/** the diver's family, years later */
export const FAMILY: Outfit[] = [
  { ...S06, brimmed: false, dress: "#c8506a", jacket: "#d9607a", pants: "#c8506a", skin: DSKIN, preFace: sideHair, headgear: sundayHat("#fbf3e2", "#5f8fd0"), wear: nightgown("#fbe9ee") },
  { ...S06, brimmed: false, jacket: "#4f7fa6", pants: "#3f6688", skin: DSKIN, headgear: partedHair("#2b2230"), wear: fineSuit("#4f7fa6", "#f0b93a"), postFace: broomMoustache("#2b2230") },
  { ...S06, brimmed: false, build: "kid", jacket: "#e8b23a", pants: "#4a5f8a", skin: DSKIN, headgear: partedHair("#2b2230") },
];
// props for the same film
/** burlap sack held in front, ears at the corners, tied neck */
export const bag = (p: Pen, [x, y]: P2, u: number, s = 1) => { const R = (q: P2[]) => q.map(([a, b]) => [x + a * u * s, y + b * u * s] as P2); p.poly(R([[-7, -22], [-19, -37], [-7, -33], [0, -40], [8, -33], [19, -36], [7, -22]]), "#e6c98f", 2.8 * u); const b = R([[-8, -23], [8, -23], [30, -17], [43, -4], [46, 10], [40, 23], [22, 29], [-22, 29], [-40, 23], [-46, 10], [-43, -4], [-30, -17]]); p.poly(b, "#f3dcab", 3.4 * u); p.stroke(R([[-9, -23], [0, -21], [9, -23]]), 5.5 * u, "#c23a44"); p.stroke(R([[9, -22], [18, -14], [15, -8]]), 3 * u, "#c23a44"); for (const [a, c] of [[-28, 2], [-6, 12], [14, 0], [-18, 20], [22, 16]]) p.stroke(R([[a, c], [a + 9, c + 1]]), 1.8 * u, "#b8935a"); };
export const shovel = (p: Pen, [x, y]: P2, u: number, rot = 0) => { const R = (q: P2[]) => rotPts(q.map(([a, b]) => [x + a * u, y + b * u] as P2), rad(rot), x, y); p.band(R([[0, -34], [0, 40]]), "#c79a5c", 5 * u, 1.6 * u, "round"); p.band(R([[-9, -36], [9, -36]]), "#8a5a34", 5 * u, 1.6 * u, "round"); p.poly(R([[-13, 36], [13, 36], [13, 58], [0, 70], [-13, 58]]), "#9aa3b0", 2.4 * u); };
export const bucket = (p: Pen, [x, y]: P2, u: number, rot = 0) => { const R = (q: P2[]) => rotPts(q.map(([a, b]) => [x + a * u, y + b * u] as P2), rad(rot), x, y); p.stroke(R([[-14, 3], [0, -8], [14, 3]]), 2.4 * u); p.poly(R([[-16, 2], [16, 2], [12, 28], [-12, 28]]), "#8fb0c4", 2.6 * u); p.stroke(R([[-14, 12], [14, 12]]), 1.6 * u, "#5f7f94"); };
export const trowel = (p: Pen, [x, y]: P2, u: number) => { p.band([[x, y + 8 * u], [x, y - 10 * u]], "#8a5a34", 6 * u, 1.6 * u, "round"); p.poly([[x - 11 * u, y - 14 * u], [x + 11 * u, y - 14 * u], [x, y - 42 * u]], "#c4cad2", 2.2 * u); };
/** rolled building plan */
export const planRoll = (p: Pen, [x, y]: P2, u: number, rot = -20) => { const R = (q: P2[]) => rotPts(q.map(([a, b]) => [x + a * u, y + b * u] as P2), rad(rot), x, y); p.poly(R([[-34, -7], [34, -7], [34, 7], [-34, 7]]), "#f4eeda", 2.4 * u); p.ell(...R([[34, 0]])[0], 4 * u, 7 * u, "#d8cdb0", 2 * u); p.stroke(R([[-6, -7], [-6, 7]]), 3 * u, "#a8323e"); };
// ---------------- 1938 (wrong-way pilot film) ----------------
/** leather flying cap with goggles pushed up */
export const flyingCap = (col: string) => (p: Pen, m: M) => {
  const { u, H, ow } = m, cx = 300, cy = m.hc, R = (q: P2[]) => rotPts(q.map(([a, b]) => [cx + a * u, cy + b * u] as P2), H.rot, cx, cy);
  const cap = R([...ellPts(0, -2, 51, 51, 172, 368).map(([a, b]) => [a, b] as P2), [47, 24], [38, 30], [36, 8], [31, -16], [0, -23], [-31, -16], [-36, 8], [-38, 30], [-47, 24]]);
  p.shadedFill(cap, col, mul(col, SH_CLOTH), m.light, 52 * u, 0.4); p.poly(cap, null, ow * 0.95); p.stroke(R([[0, -52], [0, -24]]), 2 * u, shade(col, 0.6));
  p.band(R([[-49, -24], [0, -33], [49, -24]]), "#3a3038", 8 * u, 1.4 * u);
  for (const s of [-1, 1]) { const [x, y] = R([[s * 18, -33]])[0]; p.ell(x, y, 16 * u, 13 * u, "#d8b04a", 2.8 * u); p.ell(x, y, 11.5 * u, 8.5 * u, "#a8dbe6", 1.6 * u); p.stroke([[x - 5 * u, y + 2 * u], [x + 1 * u, y - 4 * u]], 2.4 * u, "#ffffff"); }
};
/** leather jacket, zip, fleece collar, cream scarf */
export const flightJacket = (col: string) => (p: Pen, m: M) => { const { u } = m, A = at(m), a = m.Ta / u, b = (m.torsoBot - m.chin) / u; p.stroke([A(3, 14), A(3, b)], 2.6 * u); for (let y = 22; y < b - 4; y += 8) p.stroke([A(0, y), A(6, y)], 1.6 * u, "#e0c070"); for (const s of [-1, 1]) p.stroke([A(s * a * 0.78, 52), A(s * a * 0.36, 58)], 2.2 * u, shade(col, 0.55)); p.poly([A(-a * 1.05, -12), A(a * 1.05, -12), A(a * 0.8, 14), A(12, 20), A(0, 8), A(-12, 20), A(-a * 0.8, 14)], "#f2e2c0", 2.6 * u); p.poly([A(-13, -10), A(13, -10), A(8, 10), A(-8, 10)], "#fbf8ee", 2 * u); };
/** officer's cap with a shiny peak */
export const peakedCap = (col: string, band: string) => (p: Pen, m: M) => {
  const { u, HH, H, ow } = m, y = m.crown + 0.14 * HH, cx = 300, R = (q: P2[]) => rotPts(q.map(([a, b]) => [cx + a * u, y + b * u] as P2), H.rot, cx, m.hc);
  const top = R([[-44, 0], [-62, -20], [-54, -32], [0, -44], [54, -32], [62, -20], [44, 0]]); p.shadedFill(top, col, mul(col, SH_CLOTH), m.light, 56 * u, 0.4); p.poly(top, null, ow * 0.95);
  p.poly(R([[-45, -8], [0, -13], [45, -8], [45, 6], [0, 2], [-45, 6]]), band, ow * 0.7); const [x, q] = R([[0, -16]])[0]; p.ell(x, q, 7 * u, 8 * u, "#f0c243", 2 * u); p.poly(R([[-44, 4], [0, 0], [44, 4], [36, 16], [0, 21], [-36, 16]]), "#2b2733", ow * 0.8);
};
/** uniform: belt, strap, buttons */
export const uniform = (col: string) => (p: Pen, m: M) => { const { u } = m, A = at(m), a = m.Ta / u, b = (m.torsoBot - m.chin) / u; p.poly([A(-14, -8), A(14, -8), A(0, 16)], "#fbf8ee", 1.8 * u); p.poly([A(-4, -4), A(4, -4), A(5, 18), A(0, 24), A(-5, 18)], shade(col, 0.6), 1.6 * u); p.band([A(-a * 0.9, 0), A(a * 0.8, b - 24)], "#8a5530", 6 * u, 1.4 * u); p.band([A(-a * 1.3, b - 20), A(a * 1.3, b - 20)], "#8a5530", 10 * u, 1.6 * u); p.poly(rrect(...A(-7, b - 26), ...A(7, b - 14), 2 * u), "#f0c243", 1.8 * u); for (const y of [30, 44]) p.ell(...A(7, y), 2.6 * u, 2.6 * u, "#f0c243", 1.2 * u); };
export const messyHair = (col: string) => (p: Pen, m: M) => { const { u, H, ow } = m, cx = 300, cy = m.hc, R = (q: P2[]) => rotPts(q.map(([a, b]) => [cx + a * u, cy + b * u] as P2), H.rot, cx, cy); p.poly(R([[-46, 2], [-52, -22], [-44, -36], [-42, -54], [-24, -50], [-12, -66], [2, -52], [20, -64], [28, -48], [46, -46], [44, -30], [53, -16], [46, 2], [38, -16], [24, -26], [12, -18], [0, -28], [-14, -18], [-28, -27], [-39, -14]]), col, ow * 0.9); };
export const bun = (col: string) => (p: Pen, m: M) => { const { u, H, ow } = m, cx = 300, cy = m.hc, R = (q: P2[]) => rotPts(q.map(([a, b]) => [cx + a * u, cy + b * u] as P2), H.rot, cx, cy), [x, y] = R([[0, -58]])[0]; p.ell(x, y, 19 * u, 17 * u, col, ow * 0.9); p.poly(R([...ellPts(0, 0, 49, 49, 178, 362).map(([a, b]) => [a, b] as P2), [38, -14], [6, -34], [-38, -14]]), col, ow * 0.9); };
export const apron = (p: Pen, m: M) => { const { u } = m, A = at(m), a = m.Ta / u, b = (m.torsoBot - m.chin) / u; for (const s of [-1, 1]) p.band([A(s * 14, -8), A(s * 15, 24)], "#fbf8ee", 5 * u, 1.4 * u); p.poly([A(-17, 20), A(17, 20), A(20, 44), A(a * 0.95, 56), A(a * 1.15, b + 80), A(-a * 1.15, b + 80), A(-a * 0.95, 56), A(-20, 44)], "#fbf8ee", 2.4 * u); };
const crumbs = (p: Pen, m: M) => { for (const [a, b] of [[-15, 13], [-9, 23], [15, 14], [9, 24], [0, 28]]) p.ell(300 + (a + 6 * m.facing) * m.u, m.hc + b * m.u, 4 * m.u, 3.2 * m.u, "#a8672f", 1.2 * m.u); };
export const PILOT: Outfit = { ...S06, brimmed: false, boots: "#5a3522", jacket: "#a5633a", pants: "#d3b27c", skin: "#ffd6b0", headgear: flyingCap("#7d4a2a"), wear: flightJacket("#a5633a") };
export const PILOT_DECK: Outfit = { ...PILOT, headgear: messyHair("#5a3522"), jacket: "#f4e9cf", wear: undefined, postFace: (p, m) => { const { u } = m, x = 300 + 6 * u * m.facing, y = m.hc - 3 * u; p.stroke([[x - 44 * u, y - 4 * u], [x + 40 * u, y - 4 * u]], 3 * u); for (const s of [-1, 1]) p.poly(rrect(x + s * 17 * u - 14 * u, y - 9 * u, x + s * 17 * u + 14 * u, y + 11 * u, 7 * u), "#2b2733", 2.4 * u); } };
export const OFFICER38: Outfit = { ...S06, brimmed: true, boots: "#4a3020", jacket: "#5f8a52", pants: "#4f7345", skin: "#ffd9c4", headgear: peakedCap("#5f8a52", "#3f5f3a"), wear: uniform("#5f8a52"), postFace: walrus("#c9602c") };
export const COOKIE_KID: Outfit = { ...S06, brimmed: false, build: "kid", jacket: "#4fa3c9", pants: "#c94f4a", skin: "#ffd9b8", headgear: messyHair("#d9782f"), postFace: crumbs };
export const MUM: Outfit = { ...S06, brimmed: false, dress: "#5fa88a", jacket: "#5fa88a", pants: "#5fa88a", skin: "#ffd9b8", headgear: bun("#b8602a"), wear: apron };
export const cookie = (p: Pen, [x, y]: P2, u: number, s = 1) => { p.ell(x, y, 21 * u * s, 20 * u * s, "#d99a50", 2.8 * u); for (const [a, b] of [[-9, -7], [5, -10], [11, 3], [-2, 3], [-10, 9], [6, 12]]) p.ell(x + a * u * s, y + b * u * s, 3.3 * u * s, 3 * u * s, "#5a3522", 0); };
export const broccoli = (p: Pen, [x, y]: P2, u: number, s = 1) => { const q = u * s; p.poly([[x - 7 * q, y - 2 * q], [x + 7 * q, y - 2 * q], [x + 6 * q, y + 24 * q], [x - 6 * q, y + 24 * q]], "#a9cf6a", 2.6 * u); for (const [a, b, r] of [[-16, -6, 12], [16, -6, 12], [-9, -18, 13], [9, -18, 13], [0, -8, 13]]) p.ell(x + a * q, y + b * q, r * q, r * q, "#4f9a3f", 2.6 * u); };
export const compass = (p: Pen, [x, y]: P2, u: number, needle = 0, s = 1) => { const q = u * s; p.ell(x, y - 25 * q, 6 * q, 6 * q, "#e0a03a", 2.2 * u); p.ell(x, y, 23 * q, 23 * q, "#e0a03a", 2.8 * u); p.ell(x, y, 17 * q, 17 * q, "#fbf8ee", 1.8 * u); for (const [k, c] of [[0, "#d5392c"], [Math.PI, "#3a4a6a"]] as const) { const a = needle + k; p.poly([[x + Math.cos(a) * 14 * q, y + Math.sin(a) * 14 * q], [x + Math.cos(a + 1.57) * 4 * q, y + Math.sin(a + 1.57) * 4 * q], [x + Math.cos(a - 1.57) * 4 * q, y + Math.sin(a - 1.57) * 4 * q]], c, 1.2 * u); } };
export const screwdriver = (p: Pen, [x, y]: P2, u: number, up = false) => { const s = up ? -1 : 1; p.band([[x, y + s * 6 * u], [x, y + s * 46 * u]], "#c4cad2", 5 * u, 1.6 * u); p.poly(rrect(x - 7 * u, y - 16 * u, x + 7 * u, y + 14 * u, 5 * u), "#e8b23a", 2.6 * u); };
export { INK, taper };

// ---------------- five-film batch: 1978 tower, 1904 race, 1869 giant, 1902 rats, 1906 captain ----------------
const hd = (m: M) => (q: P2[]) => rotPts(q.map(([a, b]) => [300 + a * m.u, m.hc + b * m.u] as P2), m.H.rot, 300, m.hc);
/** shirt with collar and tie */
export const shirtTie = (tie: string) => (p: Pen, m: M) => { const { u } = m, A = at(m), b = (m.torsoBot - m.chin) / u; p.poly([A(-15, -8), A(0, 9), A(-9, 16), A(-19, 0)], "#ffffff", 1.6 * u); p.poly([A(15, -8), A(0, 9), A(9, 16), A(19, 0)], "#ffffff", 1.6 * u); p.poly([A(-5, 8), A(5, 8), A(7, b * 0.62), A(0, b * 0.72), A(-7, b * 0.62)], tie, 1.8 * u); };
/** open waistcoat or work vest, two reflective stripes if bright */
export const vest = (col: string, stripe: string | null = null) => (p: Pen, m: M) => { const { u } = m, A = at(m), a = m.Ta / u, b = (m.torsoBot - m.chin) / u; for (const s of [-1, 1]) { p.poly([A(s * 14, -10), A(s * a * 1.4, -10), A(s * a * 1.4, b - 6), A(s * 5, b - 6), A(s * 7, 26)], col, 2.2 * u); if (stripe) for (const y of [b * 0.42, b * 0.68]) p.stroke([A(s * 9, y), A(s * a * 1.3, y)], 6 * u, stripe); } };
export const satchel = (col: string) => (p: Pen, m: M) => { const { u } = m, A = at(m), a = m.Ta / u, b = (m.torsoBot - m.chin) / u; p.band([A(-a * 0.8, -4), A(a * 0.85, b - 26)], col, 6 * u, 1.5 * u); p.poly([A(a * 0.35, b - 36), A(a * 1.25, b - 36), A(a * 1.25, b - 4), A(a * 0.35, b - 4)], col, 2.4 * u); p.stroke([A(a * 0.35, b - 24), A(a * 1.25, b - 24)], 2 * u); };
/** welder's mask over the whole face; open = pushed up on the forehead */
export const weldMask = (open = false) => (p: Pen, m: M) => { const { u, ow } = m, R = hd(m), d = open ? -46 : 0; p.poly(R([[-44, -40 + d * 0.6], [-30, -52 + d * 0.6], [30, -52 + d * 0.6], [44, -40 + d * 0.6], [42, 20 + d], [22, 44 + d], [-22, 44 + d], [-42, 20 + d]]), "#5a6474", ow * 0.95); p.poly(R([[-26, -16 + d], [26, -16 + d], [26, 6 + d], [-26, 6 + d]]), "#23303c", 2.4 * u); p.stroke(R([[-20, 1 + d], [-8, -11 + d]]), 3 * u, "#8fd0dc"); };
/** running shirt with a coloured band across */
export const singlet = (band: string) => (p: Pen, m: M) => { const { u } = m, A = at(m), a = m.Ta / u; p.stroke([A(-14, -8), A(0, 7), A(14, -8)], 2.4 * u); p.band([A(-a * 1.3, 30), A(a * 1.3, 30)], band, 13 * u, 1.6 * u); };
/** round brass-badge postman's cap */
export const postCap = (col: string) => (p: Pen, m: M) => { const { u, ow } = m, R = hd(m), f = 6 * m.facing; p.poly(R([[-46, -26], [-45, -54], [-30, -60], [30, -60], [45, -54], [46, -26]]), col, ow * 0.9); p.poly(R([[-44, -27], [44, -27], [50 + f, -18], [f, -13], [-50 + f, -18]]), "#2f2a38", ow * 0.8); p.ell(...R([[f, -42]])[0], 7 * u, 7 * u, "#f0c243", 2 * u); };
export const boater = (band: string) => (p: Pen, m: M) => { const { ow } = m, R = hd(m); p.poly(R([[-37, -34], [-36, -58], [36, -58], [37, -34]]), "#f0d58a", ow * 0.9); p.poly(R([[-37, -34], [-36.5, -45], [36.5, -45], [37, -34]]), band, ow * 0.6); p.poly(R(ellPts(0, -33, 66, 7) as P2[]), "#f0d58a", ow * 0.9); };
/** judge's or preacher's black gown with white bands */
export const gown = (p: Pen, m: M) => { const { u } = m, A = at(m), b = (m.torsoBot - m.chin) / u; for (const s of [-1, 1]) { p.poly([A(s * 1, -4), A(s * 11, -4), A(s * 13, 24), A(s * 3, 24)], "#fbf8ee", 1.8 * u); p.stroke([A(s * 24, 4), A(s * 27, b - 4)], 2 * u, "#6d6a7d"); } };
export const goatee = (col: string) => (p: Pen, m: M) => { const { u } = m, x = 300 + 7 * u * m.facing, y = m.hc; p.poly([[x - 9 * u, y + 32 * u], [x + 9 * u, y + 32 * u], [x + 6 * u, y + 47 * u], [x, y + 56 * u], [x - 6 * u, y + 47 * u]], col, 2.2 * u); for (const s of [-1, 1]) p.poly([[x, y + 8 * u], [x + s * 18 * u, y + 13 * u], [x + s * 24 * u, y + 8 * u], [x + s * 10 * u, y + 5 * u]], col, 1.8 * u); };
/** moustache with ends turned up to the eyes */
export const kaiserMoustache = (col: string) => (p: Pen, m: M) => { const { u } = m, x = 300 + 8 * u * m.facing, y = m.hc + 10 * u; for (const s of [-1, 1]) p.poly([[x, y - 3 * u], [x + s * 15 * u, y], [x + s * 25 * u, y - 18 * u], [x + s * 30 * u, y - 16 * u], [x + s * 24 * u, y + 8 * u], [x + s * 9 * u, y + 9 * u], [x, y + 4 * u]], col, 2 * u); };
/** cone hat of palm leaf, as worn by farmers in Vietnam */
export const coneHat = (p: Pen, m: M) => { const { u, ow } = m, R = hd(m), c = "#e8cf8f"; const q = R([[-74, -12], [0, -74], [74, -12], [40, -5], [0, -3], [-40, -5]]); p.shadedFill(q, c, mul(c, [0.74, 0.66, 0.6]), m.light, 74 * u, 0.3); p.poly(q, null, ow * 0.9); for (const a of [-0.55, 0, 0.55]) p.stroke(R([[a * 14, -60], [a * 66, -10]]), 1.8 * u, "#b8975a"); };
export const pithHelmet = (p: Pen, m: M) => { const { u, ow } = m, R = hd(m), c = "#f6efdc"; p.poly(R([...(ellPts(0, -24, 48, 40, 180, 360) as P2[]), [66, -14], [50, -8], [0, -14], [-50, -8], [-66, -14]]), c, ow * 0.9); p.stroke(R([[-48, -25], [0, -30], [48, -25]]), 6 * u, "#c9a04a"); p.ell(...R([[0, -65]])[0], 5 * u, 4 * u, c, 2 * u); };
/** dark helmet with a brass spike and front plate */
export const spikeHelmet = (col: string) => (p: Pen, m: M) => { const { u, ow } = m, R = hd(m), f = 6 * m.facing; p.poly(R([[-4, -62], [4, -62], [0, -92]]), "#f0c243", ow * 0.6); p.poly(R([...(ellPts(0, -20, 50, 44, 180, 360) as P2[]), [52, -14], [f + 30, -8], [f - 30, -8], [-52, -14]]), col, ow * 0.95); p.poly(R([[f - 13, -46], [f, -52], [f + 13, -46], [f + 9, -26], [f, -20], [f - 9, -26]]), "#f0c243", ow * 0.6); p.stroke(R([[-49, -18], [0, -13], [49, -18]]), 4 * u, "#f0c243"); };
/** buttoned army coat: red collar, brass buttons, belt */
export const armyCoat = (col: string, collar = "#c23a3a", shoulder = false) => (p: Pen, m: M) => { const { u } = m, A = at(m), a = m.Ta / u, b = (m.torsoBot - m.chin) / u; p.poly([A(-22, -10), A(22, -10), A(20, 6), A(-20, 6)], collar, 2 * u); p.stroke([A(0, 6), A(0, b)], 1.8 * u, shade(col, 0.55)); for (const y of [16, 30, 44, 58]) if (y < b - 24) p.ell(...A(7, y), 3 * u, 3 * u, "#f0c243", 1.2 * u); p.band([A(-a * 1.3, b - 18), A(a * 1.3, b - 18)], "#3a3038", 9 * u, 1.4 * u); p.poly(rrect(...A(-7, b - 24), ...A(7, b - 12), 2 * u), "#f0c243", 1.8 * u); if (shoulder) for (const s of [-1, 1]) p.poly([A(s * 24, -2), A(s * a * 1.02, 0), A(s * a * 1.05, 9), A(s * 26, 8)], "#f0c243", 1.8 * u); };
const eyebrowsUp = (col: string) => (p: Pen, m: M) => { for (const s of [-1, 1]) p.stroke([[300 + (s * 10 + 6 * m.facing) * m.u, m.hc - 20 * m.u], [300 + (s * 26 + 6 * m.facing) * m.u, m.hc - 24 * m.u]], 5 * m.u, col); };
const both = (...h: ((p: Pen, m: M) => void)[]) => (p: Pen, m: M) => h.forEach((x) => x(p, m));
const TAN = "#ffdcc0", VN = "#e8b88a";
// 1978
export const BRIDGEMAN: Outfit = { ...S06, brimmed: false, jacket: "#e6edf4", pants: "#5a6478", skin: TAN, preFace: sideHair, headgear: partedHair("#b8b4b0"), wear: shirtTie("#8c3040"), postFace: glasses };
export const STUDENT: Outfit = { ...S06, brimmed: false, jacket: "#e0903a", pants: "#4a6a9a", skin: "#e8b48a", headgear: messyHair("#3a2a26"), wear: satchel("#7d4a2a") };
export const WELDER: Outfit = { ...S06, brimmed: false, boots: "#4a3426", jacket: "#4a6f9a", pants: "#3f5f86", skin: TAN, headgear: weldMask(true), wear: apron };
export const WELDER_ON: Outfit = { ...WELDER, headgear: undefined, postFace: weldMask(false) };
export const CLERKS: Outfit[] = [{ ...S06, brimmed: false, jacket: "#7a5a8a", pants: "#4a3f5a", skin: "#f0c49a", headgear: messyHair("#6a3f2a"), wear: fineSuit("#7a5a8a", "#e8b23a") }, { ...S06, brimmed: false, dress: "#d9694a", jacket: "#d9694a", pants: "#d9694a", skin: "#9a6640", headgear: bun("#2d2027") }];
export const REPORTER: Outfit = { ...S06, jacket: "#c9a86a", pants: "#6b5a4a", skin: "#ffd9b8", headgear: homburg("#a5804a", "#4a3426"), wear: fineSuit("#c9a86a", "#3f74c4") };
// 1904
export const CHEAT: Outfit = { ...S06, brimmed: false, boots: "#f4e9cf", jacket: "#fbf6ea", pants: "#3f5f9a", skin: "#ffd2a8", headgear: partedHair("#7a3f22"), wear: singlet("#3f74c4") };
export const MAILMAN: Outfit = { ...S06, brimmed: true, boots: "#6b3a22", jacket: "#5f93c4", pants: "#d8c9a0", skin: "#d9a06a", headgear: postCap("#3f6688"), wear: shirtTie("#2f2a38"), postFace: broomMoustache("#2b2230") };
export const WINNER: Outfit = { ...S06, brimmed: false, boots: "#f4e9cf", jacket: "#fbf6ea", pants: "#c23a3a", skin: "#f8dfc4", headgear: messyHair("#4a3a34"), wear: singlet("#c23a3a") };
export const DOGRUNNER: Outfit = { ...S06, brimmed: false, boots: "#8a5638", jacket: "#f0b93a", pants: "#4f8a5a", skin: "#7d4e30", headgear: partedHair("#1f1a20"), wear: singlet("#4f8a5a") };
export const ORGANIZER: Outfit = { ...S06, build: "stout", jacket: "#f0e6cc", pants: "#d8caa6", skin: "#ffc9a4", headgear: boater("#c23a3a"), wear: fineSuit("#f0e6cc", "#4f8a5a"), postFace: walrus("#6a4a34") };
export const TRAINERS: Outfit[] = [{ ...S06, jacket: "#fbf3e2", pants: "#6b5a4a", skin: TAN, headgear: flatCap("#6f8a5a"), wear: braces("#4f8a5a"), postFace: pencilMoustache("#4a3426") }, { ...S06, build: "stout", jacket: "#e4ecf2", pants: "#4a5a72", skin: "#f0bd94", headgear: flatCap("#8a5f3f"), wear: braces("#c23a3a") }];
// 1869
export const HOAXER: Outfit = { ...S06, jacket: "#4a5a4a", pants: "#3a4638", skin: TAN, headgear: homburg("#2f3a34", "#8a5f3f"), wear: fineSuit("#4a5a4a", "#c9802c"), postFace: goatee("#2f2630") };
export const COUSIN: Outfit = { ...S06, boots: "#5a3b2a", jacket: "#c96a4a", pants: "#4f7fa6", skin: "#f0bd94", headgear: strawHat, wear: overalls("#4f7fa6"), postFace: broomMoustache("#b8803a") };
export const SHOWMAN: Outfit = { ...S06, build: "stout", jacket: "#b8303a", pants: "#f0e6cc", skin: "#ffd0b0", preFace: sideHair, headgear: topHat("#2f2a38", "#f0c243"), wear: fineSuit("#b8303a", "#f0c243") };
export const JUDGE: Outfit = { ...S06, brimmed: false, jacket: "#3a3644", pants: "#3a3644", skin: "#ffd9c4", preFace: muttonChops("#f1ede4"), headgear: partedHair("#f1ede4"), wear: gown, postFace: both(glasses, eyebrowsUp("#f1ede4")) };
export const SELLERS: Outfit[] = [{ ...S06, jacket: "#b8975a", pants: "#6b5a4a", skin: "#f0bd94", headgear: flatCap("#5a4a40"), wear: fineSuit("#b8975a", "#4f8a5a") }, { ...S06, jacket: "#4f6f8a", pants: "#3a4a5a", skin: "#c98a5c", headgear: bowler("#3a3446"), wear: fineSuit("#4f6f8a", "#e8b23a"), postFace: pencilMoustache("#2b2230") }];
const ST = "#b9b3a8";
/** stone giant: no clothes, one colour, cracks on the chest; use size k 1.5 or more */
export const GIANT: Outfit = { boots: ST, hat: null, brimmed: false, jacket: ST, pants: ST, skin: "#c4beb2", headgear: (p, m) => { const R = hd(m); p.stroke(R([[-30, -34], [-22, -26], [-26, -16]]), 2.4 * m.u, "#7f7a72"); }, wear: (p, m) => { const A = at(m); p.stroke([A(-16, 8), A(-6, 20), A(-12, 34), A(2, 48)], 2.6 * m.u, "#7f7a72"); p.stroke([A(14, 24), A(22, 34)], 2.2 * m.u, "#7f7a72"); p.dot(...A(0, 62), 3 * m.u, "#7f7a72"); } };
// 1902
export const GOVERNOR: Outfit = { ...S06, build: "stout", boots: "#6b4a30", jacket: "#fbf6ea", pants: "#f0e6cc", skin: "#ffc9a4", headgear: pithHelmet, wear: fineSuit("#fbf6ea", "#3f74c4"), postFace: walrus("#8a5a34") };
export const CLERK: Outfit = { ...S06, brimmed: false, jacket: "#a9c0a0", pants: "#6b7a5a", skin: "#ffe2c8", headgear: partedHair("#a8602c"), wear: shirtTie("#4a5a72"), postFace: glasses };
export const HUNTERS: Outfit[] = [{ ...S06, boots: "#8a5f3f", jacket: "#8a5a44", pants: "#5a4a48", skin: VN, headgear: coneHat }, { ...S06, boots: "#8a5f3f", jacket: "#4f7a72", pants: "#3f4f58", skin: "#d9a273", headgear: coneHat, postFace: pencilMoustache("#2b2230") }];
// 1906
export const SHOEMAKER: Outfit = { ...S06, brimmed: false, jacket: "#a89a84", pants: "#6b5a4a", skin: "#f8dfc4", preFace: sideHair, wear: braces("#6a4a34"), postFace: broomMoustache("#cfc8ba") };
export const CAPTAIN: Outfit = { ...S06, jacket: "#5f7288", pants: "#4a5a6e", skin: "#f8dfc4", preFace: sideHair, headgear: peakedCap("#5f7288", "#c23a3a"), wear: armyCoat("#5f7288", "#c23a3a", true), postFace: broomMoustache("#cfc8ba") };
export const SOLDIER06: Outfit = { ...S06, jacket: "#3f5f9a", pants: "#4a4a58", skin: "#ffd2b0", headgear: spikeHelmet("#2f2a38"), wear: armyCoat("#3f5f9a") };
export const MAYOR: Outfit = { ...S06, brimmed: false, build: "stout", jacket: "#5a4a58", pants: "#4a3f4a", skin: "#ffc9b0", preFace: sideHair, wear: both(fineSuit("#5a4a58", "#4f8a5a"), (p, m) => { const A = at(m); p.stroke([A(-26, 2), A(-14, 34), A(0, 44), A(14, 34), A(26, 2)], 5 * m.u, "#f0c243"); p.ell(...A(0, 50), 9 * m.u, 9 * m.u, "#f0c243", 2 * m.u); }), postFace: walrus("#8a8088") };
export const VESTMAN: Outfit = { ...S06, brimmed: false, jacket: "#7d8a9a", pants: "#4a5a72", skin: "#c98a5c", headgear: hardHat("#fbf6ea"), wear: vest("#f4e02c", "#dfe8ee") };
export const GUARD: Outfit = { ...S06, build: "stout", jacket: "#2f3f5a", pants: "#2a3246", skin: "#ffd9b8", headgear: peakedCap("#2f3f5a", "#1f2a3a"), wear: shirtTie("#1f2a3a") };
export const WARDEN: Outfit = { ...S06, build: "stout", jacket: "#4f5a4a", pants: "#3f463a", skin: "#ffc4a4", headgear: peakedCap("#4f5a4a", "#2f3a2f"), wear: uniform("#4f5a4a"), postFace: walrus("#4a3a34") };
export const EMPEROR: Outfit = { ...S06, jacket: "#fbf3e2", pants: "#e0d8c4", skin: "#ffd2b0", headgear: spikeHelmet("#c9ccd4"), wear: both(armyCoat("#fbf3e2", "#c23a3a", true), medal), postFace: kaiserMoustache("#8a5a34") };

// ---------------- the register: every reusable character by name (npm run sheet draws them all) ----------------
// ---------------- ten-film batch: baboon, hotel, jet, fool, chair, lottery, shed, ship, spy, emu ----------------
type HK = (p: Pen, m: M) => void;
const T10 = { boots: "#3a2a2c", hat: null, brimmed: false } as const;
/** face marks in head units (u) around the head centre; f = shift with the look direction */
const fc = (m: M, f = 7) => (x: number, y: number): P2 => [300 + (x + f * m.facing) * m.u, m.hc + y * m.u];
export const BABOON_FUR = "#94785a";
const babFur: HK = (p, m) => { const R = hd(m), q: P2[] = []; for (let i = 0; i < 26; i++) { const a = (i / 26) * 6.283, r = i % 2 ? 1 : 1.14; q.push([Math.cos(a) * 61 * r, -3 + Math.sin(a) * 53 * r]); } p.poly(R(q), "#7f654a", m.ow * 0.9); for (const s of [-1, 1]) p.poly(R(ellPts(s * 52, -4, 13, 15) as P2[]), "#c99a78", m.ow * 0.7); };
const babTop: HK = (p, m) => { const R = hd(m); p.poly(R([[-47, -8], [-49, -30], [-36, -48], [-16, -58], [0, -52], [16, -58], [36, -48], [49, -30], [47, -8], [30, -25], [10, -21], [0, -14], [-10, -21], [-30, -25]]), BABOON_FUR, m.ow * 0.8); };
const babFace: HK = (p, m) => { const F = fc(m, 10), u = m.u, e = m.expr, open = /laugh|shock|open|relief/.test(e); p.poly([F(-14, -4), F(14, -4), F(23, 20), F(25, 40), F(14, 54), F(-14, 54), F(-25, 40), F(-23, 20)], "#d9b08c", 3.4 * u); for (const s of [-1, 1]) p.stroke([F(s * 13, 4), F(s * 17, 20)], 3 * u, "#8fa8c0"); p.ell(...F(0, 29), 15 * u, 8 * u, "#4a3434", 2 * u); p.stroke([F(-30, -21), F(0, -17), F(30, -21)], 7 * u, "#6a5038"); for (const s of [-1, 1]) if (/laugh|closed|pained|dazed/.test(e)) p.stroke([F(s * 13, -8), F(s * 19, -12), F(s * 25, -8)], 3.4 * u); else { p.ell(...F(s * 19, -9), (e === "shock" ? 10 : 7.5) * u, (e === "shock" ? 11 : 7.5) * u, "#ffd98a", 2.4 * u); p.dot(...F(s * 19, -9), 3.6 * u); } if (open) p.ell(...F(0, 44), 13 * u, 7 * u, "#a83a3e", 2.4 * u); else p.stroke([F(-14, 43), F(-5, e === "stern" || e === "nervous" ? 43 : 48), F(5, e === "stern" || e === "nervous" ? 43 : 48), F(14, 43)], 3 * u); };
export const JACK: Outfit = { ...T10, build: "stout", boots: "#4a3834", jacket: BABOON_FUR, pants: BABOON_FUR, skin: "#c99a78", behindHead: babFur, headgear: babTop, wear: (p, m) => { const A = at(m); p.ell(...A(0, 42), 20 * m.u, 28 * m.u, "#c4a684", 0); }, postFace: babFace };
/** the baboon in his railway cap and neckerchief */
export const JACK_CAP: Outfit = { ...JACK, headgear: both(babTop, postCap("#3f5f94")), over: (p, m) => { const A = at(m); p.poly([A(-24, -2), A(24, -2), A(0, 20)], "#d5392c", 2.4 * m.u); } };
export const SIGNALMAN: Outfit = { ...T10, boots: "#8a5a34", jacket: "#f4ead6", pants: "#c08a50", skin: "#f3bd94", headgear: peakedCap("#3f5f94", "#2a3a5a"), wear: vest("#3f5f94"), postFace: both(broomMoustache("#8a4f2a"), (p, m) => { const F = fc(m); p.poly([F(-20, 40), F(20, 40), F(12, 52), F(-12, 52)], "#8a4f2a", 2 * m.u); }) };
export const monocle: HK = (p, m) => { const F = fc(m); p.ell(...F(16, -6), 15 * m.u, 15 * m.u, null as unknown as string, 3 * m.u); p.stroke([F(30, 0), F(38, 22), F(34, 46)], 1.8 * m.u, "#c9a040"); };
export const FANCY: Outfit = { ...T10, build: "stout", jacket: "#7a4a94", pants: "#4a3a5a", skin: "#ffcfb0", headgear: topHat("#4a3a5a", "#e8b23a"), wear: fineSuit("#7a4a94", "#e8b23a"), postFace: both(broomMoustache("#cfc4b8"), monocle) };
export const BOSSES: Outfit[] = [["#4a4a5c", "#d5392c", "#cfc8ba"], ["#35506e", "#e8b23a", "#4a3426"], ["#6a4636", "#4f8a5a", "#a8602c"]].map(([a, b, c], i) => ({ ...T10, build: i === 1 ? "stout" : "adult", jacket: a, pants: "#3a3440", skin: ["#ffd2b0", "#f0bd94", "#ffc9a4"][i], headgear: topHat("#2f2a38", b), wear: fineSuit(a, b), postFace: i === 2 ? both(glasses, broomMoustache(c)) : i ? walrus(c) : broomMoustache(c) }) as Outfit);
/** plain check pattern over a suit */
const checks = (c: string): HK => (p, m) => { const A = at(m); for (const s of [-1, 1]) for (let i = 0; i < 4; i++) p.stroke([A(s * 25, 22 + i * 14), A(s * 35, 22 + i * 14)], 2.4 * m.u, c); };
export const TEAMAN: Outfit = { ...T10, jacket: "#d9a53a", pants: "#7a5a34", skin: "#ffd2b0", headgear: bowler("#6a4a30"), wear: both(fineSuit("#d9a53a", "#3f8a8a"), checks("#a8701f")), postFace: both(pencilMoustache("#5a3a24"), (p, m) => { const F = fc(m); p.poly([F(-5, 36), F(5, 36), F(0, 48)], "#5a3a24", 1.6 * m.u); }) };
export const PLANNER: Outfit = { ...T10, jacket: "#2f8a86", pants: "#3a4a52", skin: "#e8b48a", preFace: sideHair, headgear: topHat("#2f4a50", "#e8b23a"), wear: fineSuit("#2f8a86", "#e8702c"), postFace: glasses };
export const PARTNER: Outfit = { ...T10, build: "stout", jacket: "#a84a3a", pants: "#4a3a3a", skin: "#ffc9a4", headgear: bowler("#4a3034"), wear: fineSuit("#a84a3a", "#e8d8a0"), postFace: walrus("#c9742c") };
export const tam = (col: string): HK => (p, m) => { const R = hd(m); p.poly(R([[-60, -34], [-52, -56], [-10, -64], [40, -58], [58, -38], [44, -30], [-44, -30]]), col, m.ow * 0.9); p.poly(R([[-44, -34], [44, -34], [44, -26], [-44, -26]]), "#f4ead6", m.ow * 0.6); p.poly(R(ellPts(-6, -68, 9, 9) as P2[]), "#d5392c", m.ow * 0.7); };
export const SCOT: Outfit = { ...T10, build: "stout", jacket: "#3f7a5a", pants: "#ffd2b0", skin: "#ffc4a4", preFace: beard, headgear: tam("#3f7a5a"), wear: (p, m) => { const A = at(m), b = (m.torsoBot - m.chin) / m.u; p.poly([A(-40, b - 24), A(40, b - 24), A(44, b + 6), A(-44, b + 6)], "#c23a3a", 3 * m.u); for (const x of [-24, -8, 8, 24]) p.stroke([A(x, b - 22), A(x, b + 4)], 3 * m.u, "#2f5a44"); } };
const wings: HK = (p, m) => { const A = at(m); for (const s of [-1, 1]) p.band([A(s * 20, 0), A(s * 36, 6)], "#2a3a5a", 9 * m.u, 1.6 * m.u); p.poly([A(-17, 26), A(-5, 26), A(-11, 31)], "#f0c243", 1.2 * m.u); };
export const JETCAPT: Outfit = { ...T10, jacket: "#f6f8fc", pants: "#2f3f5f", skin: "#ffcfa8", headgear: peakedCap("#2f3f5f", "#f0c243"), wear: both(shirtTie("#2a3a5a"), wings), postFace: pencilMoustache("#7a5030") };
export const COPILOT: Outfit = { ...T10, jacket: "#f6f8fc", pants: "#2f3f5f", skin: "#a86e48", headgear: partedHair("#2a2028"), wear: both(shirtTie("#2a3a5a"), wings) };
export const DAD: Outfit = { ...T10, jacket: "#4f9a6a", pants: "#4a5a7a", skin: "#ffd2b0", headgear: partedHair("#8a5230"), wear: shirtTie("#f0c243"), postFace: glasses };
export const tricorn = (col: string, trim: string): HK => (p, m) => { const R = hd(m); p.poly(R([[-40, -34], [-34, -60], [0, -68], [34, -60], [40, -34]]), col, m.ow * 0.9); p.poly(R([[-68, -46], [-30, -40], [0, -28], [30, -40], [68, -46], [44, -22], [0, -14], [-44, -22]]), col, m.ow * 0.9); p.stroke(R([[-64, -43], [-32, -34], [0, -23], [32, -34], [64, -43]]), 3.4 * m.u, trim); };
/** white powdered wig with side rolls */
export const powder = (col = "#f2eee6"): HK => (p, m) => { const R = hd(m); p.poly(R([[-46, 4], [-52, -20], [-42, -50], [-16, -64], [16, -64], [42, -50], [52, -20], [46, 4], [40, -20], [18, -32], [-18, -32], [-40, -20]]), col, m.ow * 0.9); for (const s of [-1, 1]) for (const y of [-6, 14]) p.poly(R(ellPts(s * 51, y, 12, 10) as P2[]), col, m.ow * 0.8); };
const cravat: HK = (p, m) => { const A = at(m); p.poly([A(-12, -6), A(12, -6), A(15, 16), A(0, 26), A(-15, 16)], "#fffdf4", 2 * m.u); p.stroke([A(-6, 4), A(-7, 16)], 1.6 * m.u); p.stroke([A(5, 4), A(6, 17)], 1.6 * m.u); };
export const DEXTER: Outfit = { ...T10, build: "stout", boots: "#2d2027", jacket: "#3f9a5a", pants: "#f4e6c0", skin: "#ffc4a0", preFace: muttonChops("#e8a040"), headgear: tricorn("#8a3a5a", "#f0c243"), wear: both(fineSuit("#3f9a5a", "#f0c243"), cravat, medal) };
export const WIGS: Outfit[] = [["#4a4f8a", "#ffd9c4"], ["#8a3a44", "#f7c9b0"], ["#5a6a78", "#ffd2b8"]].map(([a, b], i) => ({ ...T10, build: i === 1 ? "stout" : "adult", jacket: a, pants: "#e8dcc0", skin: b, headgear: powder(), wear: both(fineSuit(a, "#f4ead6"), cravat), postFace: i === 2 ? glasses : undefined }) as Outfit);
export const TRADERS: Outfit[] = [{ ...T10, jacket: "#fbf3e2", pants: "#4f8aa8", skin: "#7a4a30", headgear: strawHat, wear: vest("#e07a3a") }, { ...T10, jacket: "#f0b84a", pants: "#6a5a8a", skin: "#8f5a3a", headgear: flatCap("#c94a3a"), postFace: pencilMoustache("#2a2028") }];
export const trucker = (col: string, front = "#fbf6ea"): HK => (p, m) => { const R = hd(m), f = m.facing; p.poly(R([[-46, -22], [-44, -46], [-26, -61], [26, -61], [44, -46], [46, -22]]), col, m.ow * 0.9); p.poly(R([[-24 + 8 * f, -24], [-22 + 8 * f, -56], [22 + 8 * f, -56], [24 + 8 * f, -24]]), front, m.ow * 0.6); p.poly(R([[-34 + 16 * f, -26], [34 + 16 * f, -26], [44 + 20 * f, -14], [-44 + 20 * f, -14]]), col, m.ow * 0.8); };
export const LARRY: Outfit = { ...T10, boots: "#c08a50", jacket: "#e8563a", pants: "#4f78a8", skin: "#ffcaa0", preFace: sideHair, headgear: trucker("#2f6fae"), wear: (p, m) => { const A = at(m); for (const y of [20, 42, 64]) p.band([A(-46, y), A(46, y)], "#f4d9a0", 5 * m.u, 0); p.poly([A(-13, -8), A(13, -8), A(0, 12)], "#ffffff", 1.6 * m.u); }, postFace: broomMoustache("#7a4a2a") };
export const NEIGHBOR: Outfit = { ...T10, build: "stout", boots: "#6b4a30", jacket: "#3fa8a0", pants: "#e8d8b0", skin: "#f0bd94", preFace: sideHair, wear: (p, m) => { const A = at(m); [[-24, 20], [20, 14], [-8, 40], [26, 44], [-28, 58], [8, 66]].forEach(([x, y]) => { for (let i = 0; i < 5; i++) p.ell(...A(x + 5 * Math.cos(i * 1.257), y + 5 * Math.sin(i * 1.257)), 3.6 * m.u, 3.6 * m.u, "#fff3c0", 0); p.dot(...A(x, y), 2.6 * m.u, "#e8702c"); }); }, postFace: glasses };
export const curly = (col: string): HK => (p, m) => { const R = hd(m); for (const [x, y, r] of [[-46, -8, 13], [-44, -28, 15], [-28, -46, 16], [-6, -54, 17], [18, -51, 16], [37, -36, 15], [47, -14, 13]]) p.poly(R(ellPts(x, y, r, r) as P2[]), col, m.ow * 0.8); for (const [x, y, r] of [[-34, -34, 13], [-10, -42, 15], [14, -40, 15], [32, -30, 12]]) p.poly(R(ellPts(x, y, r, r) as P2[]), col, 0); };
export const MATHMAN: Outfit = { ...T10, jacket: "#5a8a4a", pants: "#7a6a54", skin: "#ffd2b4", headgear: curly("#b8b0a8"), wear: both(vest("#5a8a4a"), shirtTie("#e8702c")), postFace: glasses };
export const cigar: HK = (p, m) => { const F = fc(m); p.band([F(8, 28), F(36, 33)], "#8a5230", 8 * m.u, 2 * m.u); p.dot(...F(38, 33.5), 4 * m.u, "#ff8a3a"); };
export const INVESTOR: Outfit = { ...T10, build: "stout", jacket: "#5a4a7a", pants: "#3a3450", skin: "#ffc4a0", preFace: sideHair, wear: fineSuit("#5a4a7a", "#d5392c", "#8a7aae"), postFace: walrus("#d8d0c8") };
export const GRANNY: Outfit = { ...T10, dress: "#a87ac4", jacket: "#a87ac4", pants: "#a87ac4", skin: "#ffd9c4", headgear: bun("#d8d4d0"), postFace: glasses };
export const FAKER: Outfit = { ...T10, boots: "#f4f0e8", jacket: "#e87a9a", pants: "#3f4f74", skin: "#ffd2b0", headgear: messyHair("#c9782c"), wear: (p, m) => { const A = at(m), u = m.u; p.stroke([A(-24, -4), A(-10, 12), A(10, 12), A(24, -4)], 7 * u, "#c25a7c"); for (const s of [-1, 1]) p.stroke([A(s * 8, 12), A(s * 9, 32)], 2.6 * u, "#fbf6ea"); p.poly([A(-20, 50), A(20, 50), A(26, 70), A(-26, 70)], "#d9688a", 2 * u); } };
/** any outfit with a cloth tied over the eyes */
export const blindfold = (o: Outfit, col = "#2f3a5a"): Outfit => ({ ...o, postFace: (p, m) => { const R = hd(m); p.poly(R([[-49, -16], [49, -16], [48, 6], [-48, 6]]), col, m.ow * 0.8); p.poly(R([[46, -10], [66, -20], [64, -4], [70, 8], [48, 2]]), col, m.ow * 0.7); } });
export const sailorCap: HK = (p, m) => { const R = hd(m); p.poly(R([[-44, -30], [-54, -50], [-30, -60], [30, -60], [54, -50], [44, -30]]), "#ffffff", m.ow * 0.9); p.poly(R([[-44, -36], [44, -36], [45, -24], [-45, -24]]), "#2f4a7a", m.ow * 0.8); };
const collar: HK = (p, m) => { const A = at(m); p.poly([A(-32, -8), A(32, -8), A(24, 14), A(0, 30), A(-24, 14)], "#2f5a94", 2 * m.u); p.poly([A(-10, -8), A(10, -8), A(0, 14)], "#ffffff", 1.4 * m.u); p.poly([A(-7, 24), A(7, 24), A(0, 44)], "#d5392c", 1.6 * m.u); };
export const SAILORS: Outfit[] = ["#ffd2b0", "#c98a5c", "#ffc4a0"].map((s, i) => ({ ...T10, jacket: "#f6f8fc", pants: "#f0f2f6", skin: s, headgear: sailorCap, wear: collar, postFace: i === 1 ? broomMoustache("#2d2027") : undefined, preFace: i === 2 ? sideHair : undefined, build: i === 2 ? "stout" : "adult" }) as Outfit);
export const SKIPPER: Outfit = { ...T10, jacket: "#2f4a74", pants: "#2a3a5a", skin: "#ffd0b0", preFace: beard, headgear: peakedCap("#fbfbf6", "#2f4a74"), wear: armyCoat("#2f4a74", "#f0c243", true) };
export const SPY: Outfit = { ...T10, jacket: "#b8925a", pants: "#5a4a3a", skin: "#f0bd94", preFace: sideHair, headgear: homburg("#8a5f34", "#3a2a24"), wear: fineSuit("#b8925a", "#c23a3a"), postFace: glasses };
export const BRITISH: Outfit = { ...T10, jacket: "#9a8a54", pants: "#7a6c44", skin: "#ffcaa8", headgear: peakedCap("#9a8a54", "#c23a3a"), wear: uniform("#9a8a54"), postFace: walrus("#c9742c") };
/** plain grey uniform, no symbols */
export const GREYMAN: Outfit = { ...T10, jacket: "#8a929c", pants: "#6a727c", skin: "#ffd9c4", headgear: peakedCap("#7a828c", "#4a525c"), wear: armyCoat("#8a929c", "#4a525c"), postFace: monocle };
export const slouch = (col: string, side = 1): HK => (p, m) => { const R = hd(m); p.poly(R([[-38, -32], [-34, -58], [-10, -66], [10, -60], [34, -64], [40, -32]]), col, m.ow * 0.9); p.poly(R([[-38, -40], [39, -40], [40, -31], [-38, -31]]), "#5a4630", m.ow * 0.6); p.poly(R(side > 0 ? [[-72, -34], [-40, -28], [40, -28], [52, -56], [60, -54], [54, -22], [0, -18], [-60, -22]] : [[72, -34], [40, -28], [-40, -28], [-52, -56], [-60, -54], [-54, -22], [0, -18], [60, -22]]), col, m.ow * 0.9); };
export const EMU_MAJOR: Outfit = { ...T10, jacket: "#b09a5a", pants: "#8a7a4a", skin: "#ffbf98", headgear: peakedCap("#b09a5a", "#c23a3a"), wear: both(uniform("#b09a5a"), wings), postFace: broomMoustache("#d8d0c4") };
export const GUNNERS: Outfit[] = [0, 1].map((i) => ({ ...T10, build: i ? "stout" : "adult", jacket: "#b8a468", pants: "#94824e", skin: i ? "#f0b48a" : "#ffcaa4", headgear: slouch("#a8935a", i ? -1 : 1), wear: uniform("#b8a468"), postFace: i ? broomMoustache("#a8602c") : undefined }) as Outfit);
export const WHEATMAN: Outfit = { ...T10, jacket: "#4f86b8", pants: "#a87a4a", skin: "#e8a87a", headgear: slouch("#8a5f3f", -1), wear: braces("#5a3a24"), postFace: broomMoustache("#d8c8a0") };
// ---------------- second ten-film batch: hostage, cupid, gold, bridge, chicken, pigeon, pudding, sweden, prank, ghost ----------------
/** short fringe combed forward, Roman style */
export const romanHair = (col: string): HK => (p, m) => { const R = hd(m); p.poly(R([[-49, -4], [-52, -30], [-36, -52], [0, -60], [36, -52], [52, -30], [49, -4], [40, -22], [30, -16], [20, -26], [8, -18], [-4, -27], [-16, -18], [-28, -26], [-40, -18]]), col, m.ow * 0.9); };
const toga = (band: string): HK => (p, m) => { const A = at(m), b = (m.torsoBot - m.chin) / m.u; p.poly([A(-46, -4), A(-20, -8), A(46, b - 18), A(46, b + 4), A(24, b + 4)], "#ffffff", 3 * m.u); p.stroke([A(-40, 4), A(34, b + 2)], 7 * m.u, band); for (const x of [-26, -8]) p.stroke([A(x, 44), A(x + 6, b)], 2.4 * m.u, "#d8cdb8"); p.ell(...A(-30, 0), 6 * m.u, 6 * m.u, "#f0c243", 2 * m.u); };
export const CAESAR: Outfit = { ...T10, boots: "#a8703c", jacket: "#fdf8ec", pants: "#f3c39c", skin: "#f3c39c", headgear: romanHair("#5a3826"), wear: toga("#a8325a") };
export const ROMAN: Outfit = { ...T10, boots: "#a8703c", jacket: "#e8d8b4", pants: "#eab48a", skin: "#eab48a", headgear: romanHair("#2f2430"), wear: toga("#4f7a9a") };
export const bandana = (col: string): HK => (p, m) => { const R = hd(m); p.poly(R([[40, -30], [66, -26], [60, -14], [70, -4], [44, -16]]), col, m.ow * 0.8); p.poly(R([[-49, -18], [-46, -44], [-22, -60], [16, -60], [44, -44], [49, -18], [0, -28]]), col, m.ow * 0.9); for (const [x, y] of [[-24, -42], [0, -48], [24, -42]]) p.dot(...(R([[x, y]])[0]), 3.6 * m.u, "#fbf6ea"); };
const patch: HK = (p, m) => { const F = fc(m); p.stroke([F(-46, -26), F(44, 0)], 3 * m.u); p.ell(...F(18, -4), 13 * m.u, 12 * m.u, "#2d2430", 0); };
const earring: HK = (p, m) => { const R = hd(m); p.ell(...(R([[-50, 16]])[0]), 6 * m.u, 6 * m.u, "#f0c243", 2.4 * m.u); };
const sashBelt = (col: string): HK => (p, m) => { const A = at(m); p.poly([A(-48, 56), A(48, 56), A(48, 72), A(-48, 72)], col, 2.4 * m.u); };
export const PIRATES: Outfit[] = [
  { ...T10, jacket: "#fbf6ea", pants: "#5a4a6a", skin: "#e8a878", headgear: bandana("#d5392c"), wear: both(stripedShirt, sashBelt("#e8a03a")), postFace: both(patch, pencilMoustache("#2d2430")) },
  { ...T10, build: "stout", jacket: "#4f8a6a", pants: "#7a5a3a", skin: "#a86c44", headgear: bandana("#3f7ac4"), wear: sashBelt("#d5392c"), postFace: both(earring, broomMoustache("#2d2430")) },
  { ...T10, jacket: "#e8a03a", pants: "#4a5a72", skin: "#ffcaa0", headgear: bandana("#4f9a5a"), wear: sashBelt("#7a4a9a"), postFace: earring },
] as Outfit[];
export const PIRATE_CAP: Outfit = { ...T10, build: "stout", jacket: "#7a2f3a", pants: "#4a3a34", skin: "#e8a070", preFace: beard, headgear: bandana("#2f2a38"), wear: both(vest("#7a2f3a", null), sashBelt("#f0c243")), postFace: earring };
export const beret = (col: string, feather?: string): HK => (p, m) => { const R = hd(m); if (feather) p.poly(R([[30, -56], [66, -96], [74, -70], [44, -46]]), feather, m.ow * 0.7); p.poly(R([[-50, -28], [-62, -46], [-40, -64], [10, -68], [56, -56], [60, -38], [48, -26], [0, -34]]), col, m.ow * 0.9); };
const doublet = (trim: string): HK => (p, m) => { const A = at(m), b = (m.torsoBot - m.chin) / m.u; p.stroke([A(0, 0), A(0, b)], 9 * m.u, trim); p.poly([A(-22, -8), A(22, -8), A(0, 14)], "#fbf6ea", 2 * m.u); for (let y = 22; y < b - 4; y += 13) p.dot(...A(0, y), 2.6 * m.u); };
export const SCULPTOR: Outfit = { ...T10, jacket: "#c8a06a", pants: "#6a5a7a", skin: "#ffd0ac", headgear: messyHair("#3f2a24"), wear: apron };
export const ARTFRIEND: Outfit = { ...T10, jacket: "#3f8a6a", pants: "#c2503f", skin: "#ffcfae", preFace: sideHair, headgear: beret("#2f6a54", "#f0c243"), wear: doublet("#f0c243") };
export const ARTDEALER: Outfit = { ...T10, jacket: "#7a4a9a", pants: "#3f3454", skin: "#f0bd94", preFace: sideHair, headgear: beret("#e0953a"), wear: doublet("#e0953a"), postFace: goatee("#2f2430") };
export const CARDINAL: Outfit = { ...T10, build: "stout", dress: "#c4282e", jacket: "#d5392c", pants: "#c4282e", skin: "#ffd2b8", preFace: sideHair, headgear: (p, m) => { const R = hd(m); p.poly(R([[-34, -44], [-36, -66], [-12, -78], [0, -70], [12, -78], [36, -66], [34, -44], [0, -50]]), "#d5392c", m.ow * 0.9); }, wear: (p, m) => { const A = at(m); p.poly([A(-46, -8), A(46, -8), A(52, 26), A(0, 38), A(-52, 26)], "#fbf6ea", 2.6 * m.u); p.stroke([A(-14, -4), A(0, 34), A(14, -4)], 3.4 * m.u, "#f0c243"); p.poly([A(-5, 34), A(5, 34), A(5, 54), A(-5, 54)], "#f0c243", 2 * m.u); } };
export const bowTie = (col: string): HK => (p, m) => { const A = at(m); p.poly([A(-15, -4), A(0, 3), A(15, -4), A(15, 13), A(0, 6), A(-15, 13)], col, 2.2 * m.u); };
const labCoat = (tie: string): HK => (p, m) => { const A = at(m), b = (m.torsoBot - m.chin) / m.u; p.poly([A(-15, -8), A(15, -8), A(0, 40)], "#bcd8ea", 2 * m.u); p.stroke([A(0, 40), A(0, b)], 2.6 * m.u); p.poly([A(16, 44), A(34, 44), A(34, 62), A(16, 62)], "#e4e8ee", 1.8 * m.u); bowTie(tie)(p, m); };
export const CHEMIST: Outfit = { ...T10, jacket: "#fbfbf8", pants: "#5a6474", skin: "#ffd0ac", preFace: sideHair, wear: labCoat("#c23a3a"), postFace: both(glasses, broomMoustache("#6a4a34")) };
export const LABBOSS: Outfit = { ...T10, jacket: "#6f5a48", pants: "#4f4238", skin: "#ffd6bc", headgear: partedHair("#8a7f78"), wear: fineSuit("#6f5a48", "#3f6a8a") };
export const OLDPROFS: Outfit[] = [{ ...T10, jacket: "#4f6a8a", pants: "#3f5068", skin: "#ffd9c4", preFace: beard, wear: fineSuit("#4f6a8a", "#e0953a"), postFace: glasses }, { ...T10, build: "stout", jacket: "#7a8a5a", pants: "#5a6444", skin: "#ffd0b4", headgear: partedHair("#e8e2da"), wear: fineSuit("#7a8a5a", "#c23a3a"), postFace: walrus("#e8e2da") }];
export const potHelmet = (col: string): HK => (p, m) => { const R = hd(m); p.poly(R([[-58, -20], [-50, -46], [-26, -66], [26, -66], [50, -46], [58, -20], [0, -27]]), col, m.ow); p.stroke(R([[-50, -31], [0, -37], [50, -31]]), 3 * m.u, "#4a4a48"); };
/** grey soldier, no symbols */
export const TROOP: Outfit = { ...T10, jacket: "#8a929c", pants: "#6a727c", skin: "#ffd0b4", headgear: potHelmet("#6f7884"), wear: armyCoat("#8a929c", "#5a626c") };
export const cowboyHat = (col: string): HK => (p, m) => { const R = hd(m); p.poly(R([[-36, -36], [-32, -76], [-10, -84], [0, -76], [10, -84], [32, -76], [36, -36]]), col, m.ow * 0.9); p.poly(R([[-37, -46], [37, -46], [38, -35], [-38, -35]]), "#7a4a2a", m.ow * 0.6); p.poly(R([[-82, -50], [-44, -36], [44, -36], [82, -50], [62, -24], [0, -18], [-62, -24]]), col, m.ow * 0.9); };
export const TYCOON: Outfit = { ...T10, boots: "#8a4a2a", jacket: "#e0c49a", pants: "#c9a87a", skin: "#ffbf94", preFace: sideHair, headgear: cowboyHat("#f4e6c8"), wear: fineSuit("#e0c49a", "#c23a3a") };
export const FARMER45: Outfit = { ...T10, jacket: "#d5584a", pants: "#4a74a8", skin: "#f3b88c", headgear: strawHat, wear: overalls("#4a74a8"), postFace: pencilMoustache("#8a5a34") };
export const BIRDPROF: Outfit = { ...T10, jacket: "#a8703c", pants: "#5a4a3a", skin: "#ffd2b0", headgear: partedHair("#6a4630"), wear: both(fineSuit("#a8703c", "#fbf6ea"), bowTie("#3f8a8a")), postFace: glasses };
export const GENERALS: Outfit[] = [["#7a8250", "#ffcaa4"], ["#6f7848", "#f0b48a"], ["#848c5a", "#ffd2b8"]].map(([a, b], i) => ({ ...T10, build: i === 1 ? "stout" : "adult", jacket: a, pants: "#5a603c", skin: b, headgear: peakedCap(a, "#f0c243"), wear: both(uniform(a), wings), postFace: [walrus("#8a8078"), broomMoustache("#d8d4cc"), undefined][i], preFace: i === 2 ? sideHair : undefined }) as Outfit);
export const GI: Outfit[] = ["#ffcaa4", "#a86c44", "#ffd6bc", "#f0b48a"].map((s, i) => ({ ...T10, build: i === 3 ? "stout" : "adult", jacket: "#8a9058", pants: "#747a48", skin: s, headgear: potHelmet("#6f7844"), wear: uniform("#8a9058") }) as Outfit);
const paintScarf = (col: string): HK => (p, m) => { const A = at(m); p.poly([A(-26, -8), A(26, -8), A(24, 10), A(-24, 10)], col, 2.4 * m.u); p.poly([A(8, 8), A(24, 6), A(28, 44), A(12, 46)], col, 2.4 * m.u); for (const [x, y, c] of [[-22, 34, "#3f9ac4"], [-10, 52, "#e8b23a"], [-30, 58, "#d5392c"]] as [number, number, string][]) p.ell(...A(x, y), 5 * m.u, 4 * m.u, c, 0); };
export const ARTISTS: Outfit[] = [{ ...T10, jacket: "#8a9058", pants: "#747a48", skin: "#ffd2b0", preFace: sideHair, headgear: beret("#c2404a"), wear: paintScarf("#e8a03a"), postFace: pencilMoustache("#4a3028") }, { ...T10, jacket: "#8a9058", pants: "#747a48", skin: "#c98d62", headgear: beret("#3f6ab0"), wear: paintScarf("#d5584a"), postFace: glasses }, { ...T10, build: "stout", jacket: "#8a9058", pants: "#747a48", skin: "#ffc8a4", headgear: curly("#c8702c"), wear: paintScarf("#4f9aa0") }] as Outfit[];
export const PUDDINGMAN: Outfit = { ...T10, boots: "#f4f0e8", jacket: "#f0b83a", pants: "#4a6a9a", skin: "#ffcfa8", headgear: partedHair("#5a3a28"), wear: shirtTie("#3f7ac4"), postFace: glasses };
export const CASHIER: Outfit = { ...T10, jacket: "#fbf6ea", pants: "#4a5a72", skin: "#c98a5c", preFace: ponytail, headgear: partedHair("#2f2430"), wear: overalls("#c2404a") };
export const SVEN: Outfit = { ...T10, jacket: "#3f6ab0", pants: "#2f4a7a", skin: "#ffdcc4", headgear: partedHair("#f0c860"), wear: fineSuit("#3f6ab0", "#f0c243") };
export const PRANKLAWYER: Outfit = { ...T10, build: "stout", jacket: "#3f3a52", pants: "#5a5468", skin: "#ffc8b0", preFace: muttonChops("#e4ded6"), headgear: topHat("#3a3448", "#c23a3a"), wear: both(fineSuit("#3f3a52", "#fbf6ea"), bowTie("#c23a3a")), postFace: monocle };
/** army deserter of the bar: a listening man */
export const LISTENER: Outfit = { ...T10, jacket: "#5a6a5a", pants: "#4a4a4a", skin: "#ffd0b4", headgear: homburg("#4a5a4a", "#2d2430"), wear: fineSuit("#5a6a5a", "#2f3a3a"), postFace: goatee("#3a2a24") };
// ---------------- third batch: twenty films ----------------
const T20 = { boots: "#3a2c28", hat: null, brimmed: false } as const;
const ringPts = (x: number, y: number, r: number, a = 0, b = 360, n = 40): P2[] => Array.from({ length: n + 1 }, (_, i) => { const t = ((a + ((b - a) * i) / n) * Math.PI) / 180; return [x + r * Math.cos(t), y + r * Math.sin(t)] as P2; });
export const bicorne = (col: string, trim = "#f0c243") => (p: Pen, m: M) => { const { ow } = m, R = hd(m); p.poly(R([[-74, -22], [-50, -52], [0, -76], [50, -52], [74, -22], [34, -30], [0, -34], [-34, -30]]), col, ow); p.stroke(R([[-62, -30], [-40, -52], [0, -70], [40, -52], [62, -30]]), 2.6 * m.u, trim); p.ell(...(R([[0, -52]])[0]), 7 * m.u, 7 * m.u, trim, 1.6 * m.u); };
export const crown = (col = "#f0c243") => (p: Pen, m: M) => { const { ow } = m, R = hd(m); p.poly(R([[-36, -30], [-42, -66], [-20, -48], [0, -74], [20, -48], [42, -66], [36, -30]]), col, ow); for (const x of [-20, 0, 20]) p.dot(...(R([[x, -38]])[0]), 3.4 * m.u, "#d5392c"); };
export const feather = (hat: (p: Pen, m: M) => void, col: string) => (p: Pen, m: M) => { const R = hd(m); p.poly(R([[26, -40], [38, -84], [58, -92], [56, -64], [36, -38]]), col, 2.6 * m.u); p.stroke(R([[31, -44], [52, -84]]), 1.6 * m.u); hat(p, m); };
export const helmetRing = (p: Pen, m: M) => { const { u } = m, q = ringPts(300, m.hc - 6 * u, 60 * u); p.stroke(q, 17 * u); p.stroke(q, 11 * u, "#f4f6fa"); p.stroke(ringPts(300, m.hc - 6 * u, 48 * u, 200, 250), 4 * u, "#ffffff"); };
export const commsCap = (p: Pen, m: M) => { const { ow, u } = m, R = hd(m); p.poly(R([[-44, 8], [-48, -20], [-34, -52], [0, -62], [34, -52], [48, -20], [44, 8], [34, 4], [32, -22], [0, -30], [-32, -22], [-34, 4]]), "#fbfbf8", ow); p.stroke(R([[0, -60], [0, -32]]), 5 * u, "#6a5a4a"); };
export const headset = (p: Pen, m: M) => { const { u } = m, R = hd(m); p.stroke(R(ringPts(0, -8, 46, 190, 350)), 6 * u); p.stroke(R(ringPts(0, -8, 46, 190, 350)), 3 * u, "#5a6474"); p.poly(R([[-52, -14], [-40, -14], [-40, 14], [-52, 14]]), "#3a3a46", 2 * u); p.stroke(R([[-46, 12], [-34, 26], [-16, 26]]), 3 * u); };
export const woodFace = (p: Pen, m: M) => { const { u } = m, R = hd(m); for (const x of [-15, 15]) p.stroke(R([[x, 14], [x * 0.9, 34]]), 2 * u, "#7a4a28"); p.stroke(R([[-34, -14], [-22, -10], [-34, -4]]), 1.6 * u, "#9a6236"); };
export const domeCap = (col: string, band: string) => (p: Pen, m: M) => { const { ow } = m, R = hd(m); p.poly(R([[-42, -24], [-40, -50], [-24, -72], [0, -80], [24, -72], [40, -50], [42, -24]]), col, ow); p.poly(R([[-46, -20], [-45, -36], [45, -36], [46, -20]]), band, ow * 0.8); p.ell(...(R([[0, -29]])[0]), 7 * m.u, 7 * m.u, "#f0c243", 1.6 * m.u); };
export const headScarf = (col: string) => (p: Pen, m: M) => { const { ow } = m, R = hd(m); p.poly(R([[-44, -10], [-44, -40], [-22, -62], [10, -64], [40, -44], [45, -12], [30, -30], [-26, -32]]), col, ow); p.ell(...(R([[-40, -40]])[0]), 9 * m.u, 9 * m.u, col, ow * 0.7); };
export const iceBeard = (p: Pen, m: M) => { const { u } = m, x = 300 + 6 * u * m.facing, y = m.hc; p.poly([[x - 36 * u, y + 8 * u], [x - 16 * u, y + 14 * u], [x + 16 * u, y + 14 * u], [x + 36 * u, y + 8 * u], [x + 30 * u, y + 42 * u], [x + 18 * u, y + 36 * u], [x + 8 * u, y + 52 * u], [x - 4 * u, y + 38 * u], [x - 16 * u, y + 50 * u], [x - 28 * u, y + 36 * u]], "#e6f4fc", 2.4 * u); p.stroke([[x - 8 * u, y + 26 * u], [x + 8 * u, y + 26 * u]], 2.6 * u); };
export const ruff = (p: Pen, m: M) => { const { u } = m, A = at(m); for (const x of [-30, -15, 0, 15, 30]) p.ell(...A(x, 2), 11 * u, 9 * u, "#fbfbf8", 2 * u); };
export const smock = (p: Pen, m: M) => { const { u } = m, A = at(m); p.poly([A(-12, -8), A(0, 12), A(12, -8)], "#d8e0e8", 1.8 * u); for (const [x, y, c] of [[-18, 30, "#c23a3a"], [14, 44, "#3f6ab0"], [-6, 62, "#e8c040"], [22, 22, "#4f9a5a"]] as [number, number, string][]) p.dot(...A(x, y), 4.5 * u, c); };
export const sweater = (col: string) => (p: Pen, m: M) => { const { u } = m, A = at(m); p.band([A(-17, -4), A(0, 2), A(17, -4)], col, 8 * u, 1.8 * u, "round"); for (const y of [30, 38]) p.stroke([A(-24, y), A(24, y)], 2 * u, col); };
export const suitSpace = (p: Pen, m: M) => { const { u } = m, A = at(m); p.band([A(-22, -3), A(0, 3), A(22, -3)], "#b9c2cc", 8 * u, 1.8 * u, "round"); p.ell(...A(-13, 26), 6 * u, 6 * u, "#d5392c", 1.8 * u); p.ell(...A(13, 26), 6 * u, 6 * u, "#3f74c4", 1.8 * u); p.poly([A(-14, 42), A(14, 42), A(14, 58), A(-14, 58)], "#c9d0d8", 1.8 * u); };
const P3 = (o: Partial<Outfit>): Outfit => ({ ...T20, jacket: "#888", pants: "#555", skin: "#ffd2b0", ...o }) as Outfit;
export const LIECHT: Outfit[] = [["#ffd2b0", undefined], ["#f0bd94", broomMoustache("#6a3f2a")], ["#ffdcc0", undefined], ["#f5c49a", walrus("#c8803a")]].map(([s, m]) => P3({ jacket: "#4f6f9a", pants: "#8a94a4", skin: s as string, headgear: peakedCap("#35507a", "#c23a3a"), wear: armyCoat("#4f6f9a", "#c23a3a"), postFace: m as Outfit["postFace"] }));
export const EXTRA81: Outfit = P3({ jacket: "#f4f0e4", pants: "#6f8fc0", skin: "#eab68a", headgear: feather(homburg("#4f6a4a", "#2f4030"), "#f4f0e4"), wear: armyCoat("#f4f0e4", "#4f7a5a"), postFace: kaiserMoustache("#3a2620") });
export const ALPPRINCE: Outfit = P3({ jacket: "#8a2f4a", pants: "#f0e6cc", skin: "#ffdcc0", headgear: crown(), wear: armyCoat("#8a2f4a", "#f0c243", true), postFace: muttonChops("#8a5a34") });
export const TEACHER: Outfit = P3({ dress: "#8a6ab0", jacket: "#8a6ab0", pants: "#8a6ab0", skin: "#c98d62", headgear: bun("#2f2420"), postFace: glasses });
export const PUPILS: Outfit[] = [["#d5584a", "#6a3f2a", "#ffd9b8"], ["#e8c040", "#2f2420", "#b87a50"], ["#5fa86a", "#c8702c", "#ffe2c8"], ["#d5584a", "#2f2420", "#e0a878"]].map(([a, h, s]) => P3({ build: "kid", jacket: a, pants: "#4a5a7a", skin: s, headgear: messyHair(h) }));
export const EXTRAKID: Outfit = P3({ build: "kid", jacket: "#3f5fa8", pants: "#c9b28a", skin: "#f0bd94", headgear: postCap("#3f5fa8"), wear: shirtTie("#f0c243") });
export const FLOPPER: Outfit = P3({ boots: "#f4e9cf", jacket: "#fbf6ea", pants: "#d8602c", skin: "#ffd9b8", headgear: messyHair("#b8823a"), wear: singlet("#d8602c") });
export const LEAPERS: Outfit[] = [["#3f6ab0", "#2f2420", "#8a5a3c"], ["#c23a3a", "#e0b050", "#ffdcc0"], ["#4f9a5a", "#4a2f24", "#e0a878"]].map(([a, h, s]) => P3({ boots: "#f4e9cf", jacket: "#fbf6ea", pants: a, skin: s, headgear: partedHair(h), wear: singlet(a) }));
export const COACH: Outfit = P3({ build: "stout", jacket: "#4f7fa6", pants: "#6a6a74", skin: "#f5bf9a", headgear: postCap("#d8602c"), wear: vest("#4f7fa6", "#fbf6ea"), postFace: broomMoustache("#6a4a34") });
export const RADARMAN: Outfit = P3({ build: "stout", jacket: "#e6edf4", pants: "#8a6a4a", skin: "#ffcfae", preFace: sideHair, wear: shirtTie("#3f8a6a"), postFace: glasses });
export const RADARPAL: Outfit = P3({ jacket: "#c2704a", pants: "#4a5670", skin: "#c98d62", headgear: messyHair("#2f2420"), wear: sweater("#e8b080") });
export const RADARBOY: Outfit = P3({ build: "kid", jacket: "#e6edf4", pants: "#8a6a4a", skin: "#ffcfae", headgear: messyHair("#6a4a34"), postFace: glasses });
export const NIGHTACE: Outfit = P3({ boots: "#5a3b2a", jacket: "#5f7896", pants: "#4f6684", skin: "#ffdcc0", headgear: flyingCap("#7a4a30"), wear: flightJacket("#8a5638"), postFace: pencilMoustache("#c8803a") });
export const SPOKESMAN: Outfit = P3({ jacket: "#4a5268", pants: "#3f465a", skin: "#ffd9c4", headgear: partedHair("#a8a4a0"), wear: fineSuit("#4a5268", "#8a3040", "#6a7288"), postFace: pencilMoustache("#8a8480") });
export const SEADAD: Outfit = P3({ jacket: "#2f4f7a", pants: "#6a5a4a", skin: "#f0b48a", headgear: messyHair("#c9c4bc"), wear: sweater("#5f86b8") });
export const SEAPRINCE: Outfit = { ...SEADAD, preFace: undefined, headgear: (p, m) => { messyHair("#c9c4bc")(p, m); crown()(p, m); } };
export const SEAPRINCESS: Outfit = P3({ dress: "#c25a8a", jacket: "#c25a8a", pants: "#c25a8a", skin: "#ffd9b8", headgear: (p, m) => { bun("#e8c070")(p, m); crown("#d8dfe8")(p, m); } });
export const SEASON: Outfit = P3({ jacket: "#d5742c", pants: "#3f5070", skin: "#f5c49a", headgear: messyHair("#7a4a28"), wear: vest("#d5742c", "#fbe6a0") });
export const MERCS: Outfit[] = ["#ffd2b0", "#e8b080", "#f0bd94"].map((s, i) => P3({ build: i === 1 ? "stout" : "adult", jacket: "#3a4048", pants: "#2f343c", skin: s, headgear: headScarf(["#5a6470", "#7a3a3a", "#4a5a44"][i]), wear: vest("#4a525c", null), postFace: i === 1 ? walrus("#5a3f2a") : goatee("#4a3a30") }));
export const DIPLOMAT: Outfit = P3({ jacket: "#5a5f74", pants: "#4a4f64", skin: "#ffe2c8", headgear: homburg("#4a4f64", "#2b2438"), wear: fineSuit("#5a5f74", "#e0b040"), postFace: glasses });
export const COWMEN: Outfit[] = [P3({ boots: "#6b4a30", jacket: "#e8b040", pants: "#6a5a4a", skin: "#6b4228", headgear: slouch("#a8784a") }), P3({ boots: "#6b4a30", dress: "#c2485a", jacket: "#c2485a", pants: "#c2485a", skin: "#7d4e30", headgear: headScarf("#f0c243") })];
export const LIONMAN: Outfit = P3({ boots: "#6b4a30", jacket: "#b8a878", pants: "#8f8058", skin: "#ffcfa8", headgear: slouch("#7f8a5a"), wear: vest("#9a8a58", null), postFace: goatee("#b8682c") });
export const ULCERDOC: Outfit = P3({ jacket: "#fbfbf8", pants: "#5a7a9a", skin: "#ffcfa8", headgear: messyHair("#8a5a34"), wear: (p, m) => { shirtTie("#e07a2c")(p, m); }, postFace: glasses });
export const DOCWIFE: Outfit = P3({ dress: "#e0a040", jacket: "#e0a040", pants: "#e0a040", skin: "#ffdcc0", headgear: bun("#4a2f24") });
export const NORTON: Outfit = P3({ jacket: "#3f5fa0", pants: "#34508a", skin: "#f5c09a", preFace: muttonChops("#6a4a38"), headgear: feather(homburg("#8a7a6a", "#3f5fa0"), "#d5392c"), wear: armyCoat("#3f5fa0", "#f0c243", true), postFace: goatee("#6a4a38") });
export const NORTON_RICH: Outfit = { ...NORTON, jacket: "#7a5a3c", pants: "#5a4a3c", headgear: topHat("#3a3644", "#8a5f3f"), wear: fineSuit("#7a5a3c", "#c23a3a") };
export const NORTON_POOR: Outfit = { ...NORTON_RICH, jacket: "#8a8074", pants: "#6a6258", headgear: messyHair("#6a4a38"), wear: undefined };
export const EDITOR: Outfit = P3({ jacket: "#fbf3e2", pants: "#5a4a5a", skin: "#ffd0ac", preFace: sideHair, headgear: (p, m) => { const R = hd(m); p.poly(R([[-44, -14], [-40, -34], [40, -34], [44, -14], [62, -6], [-62, -6]]), "#5f9a6a", m.ow); }, wear: vest("#6a5a4a", null) });
export const COPPERS: Outfit[] = ["#ffd2b0", "#e8b080", "#ffdcc0"].map((s, i) => P3({ build: i === 1 ? "stout" : "adult", jacket: "#34508a", pants: "#2f4470", skin: s, headgear: peakedCap("#2f4470", "#e0b040"), wear: uniform("#34508a"), postFace: [walrus("#7a4a28"), muttonChops("#8a8480"), broomMoustache("#3a2a24")][i] }));
export const VERFAKER: Outfit = P3({ jacket: "#8f97b0", pants: "#4a4a5a", skin: "#f8d4b4", preFace: sideHair, headgear: partedHair("#b0aaa4"), wear: smock, postFace: pencilMoustache("#8a8480") });
export const ARTEXPERTS: Outfit[] = [P3({ jacket: "#6a3f4a", pants: "#4a2f38", skin: "#ffdcc8", preFace: beard, wear: fineSuit("#6a3f4a", "#e0b040"), postFace: glasses }), P3({ build: "stout", jacket: "#3f5a5a", pants: "#2f4444", skin: "#ffc9a4", headgear: partedHair("#5a3a28"), wear: fineSuit("#3f5a5a", "#c23a3a"), postFace: monocle }), P3({ jacket: "#7a6a4a", pants: "#5a4c38", skin: "#f0c49a", preFace: sideHair, wear: fineSuit("#7a6a4a", "#3f6ab0"), postFace: walrus("#8a8480") })];
export const NUMBERMAN: Outfit = P3({ jacket: "#8a6a9a", pants: "#4a4458", skin: "#ffdcc0", headgear: curly("#4a3428"), wear: fineSuit("#8a6a9a", "#e0b040"), postFace: glasses });
export const LIFTMAN: Outfit = P3({ jacket: "#3a3644", pants: "#4a4458", skin: "#ffd0ac", preFace: beard, headgear: topHat("#2f2a38", "#c23a3a"), wear: fineSuit("#3a3644", "#c23a3a") });
export const LIFTMAN_BARE: Outfit = { ...LIFTMAN, headgear: partedHair("#e8e4dc") };
export const NIGHTWATCH: Outfit = P3({ jacket: "#6f8458", pants: "#566a44", skin: "#ffd9c0", headgear: partedHair("#6a4a34"), wear: armyCoat("#6f8458", "#c23a3a") });
export const OPERATORS: Outfit[] = [["#ffd2b0", "#3a2a24"], ["#f0bd94", "#c8803a"], ["#ffe2c8", "#8a8480"]].map(([s, h]) => P3({ jacket: "#8a9a72", pants: "#5a6a48", skin: s, headgear: (p, m) => { messyHair(h)(p, m); headset(p, m); }, wear: uniform("#8a9a72") }));
export const FIREBOSS: Outfit = P3({ boots: "#5a3b2a", jacket: "#b84a34", pants: "#5a6a7a", skin: "#f0b48a", headgear: slouch("#a8845a"), wear: braces("#3a3040") });
export const FIRECREW: Outfit[] = [["#6a8ab0", "#6a3f2a", "#ffd2b0"], ["#c9a85a", "#2f2420", "#e8b080"], ["#7a9a6a", "#d8a040", "#ffdcc0"], ["#8a7a9a", "#4a2f24", "#f0bd94"]].map(([a, h, s]) => P3({ boots: "#5a3b2a", jacket: a, pants: "#6a6458", skin: s, headgear: messyHair(h), wear: satchel("#8a6a3c") }));
export const MAPDOC: Outfit = P3({ jacket: "#3f5a7a", pants: "#4a4a5a", skin: "#ffdcc0", preFace: muttonChops("#5a3a28"), headgear: partedHair("#5a3a28"), wear: fineSuit("#3f5a7a", "#8a3040") });
export const FOGDOCS: Outfit[] = [P3({ jacket: "#3a3644", pants: "#3a3644", skin: "#ffd9c4", headgear: topHat("#2f2a38", "#5a5468"), wear: fineSuit("#3a3644", "#8a8a9a"), postFace: muttonChops("#a8a4a0") }), P3({ build: "stout", jacket: "#5a4a3c", pants: "#4a3c34", skin: "#ffc9a4", headgear: topHat("#4a3c34", "#8a5f3f"), wear: fineSuit("#5a4a3c", "#4f8a5a"), postFace: walrus("#6a4a34") }), P3({ jacket: "#4a5a5a", pants: "#3a4646", skin: "#f0c49a", headgear: topHat("#3a4646", "#c9c4bc"), wear: fineSuit("#4a5a5a", "#c2a040"), postFace: monocle })];
export const BREWERS: Outfit[] = [["#ffc9a4", "#c8702c"], ["#f0b48a", "#5a3a28"], ["#ffd2b0", "#e0b050"]].map(([s, h], i) => P3({ build: i === 1 ? "adult" : "stout", jacket: ["#c9604a", "#e0c890", "#6a9a8a"][i], pants: "#5a4a3c", skin: s, headgear: i === 2 ? flatCap("#6a5a4a") : messyHair(h), wear: apron, postFace: walrus(h) }));
export const SWEEP: Outfit = P3({ jacket: "#3f3a44", pants: "#35303a", skin: "#f2d0b4", headgear: topHat("#2f2a34", "#4a4452"), wear: braces("#5a5460"), postFace: (p, m) => { const R = hd(m); for (const [x, y, r] of [[-24, 14, 6], [24, 20, 5]]) p.dot(...(R([[x, y]])[0]), r * m.u, "#8a7a78"); } });
export const HOAXLADY: Outfit = P3({ dress: "#f0e2ec", jacket: "#f0e2ec", pants: "#f0e2ec", skin: "#ffdcc8", headgear: (p, m) => { const { ow } = m, R = hd(m); p.poly(R([[-50, -4], [-54, -34], [-32, -64], [0, -72], [32, -64], [54, -34], [50, -4], [34, -26], [0, -34], [-34, -26]]), "#fbfbf8", ow); p.ell(...(R([[0, -40]])[0]), 8 * m.u, 6 * m.u, "#e08aa8", 1.8 * m.u); }, wear: nightgown("#e08aa8") });
export const WAGERMAN: Outfit = P3({ jacket: "#b8404a", pants: "#e0d0b0", skin: "#ffd9b8", headgear: curly("#3a2620"), preFace: muttonChops("#3a2620"), wear: fineSuit("#b8404a", "#fbfbf8") });
export const WAGERPAL: Outfit = P3({ build: "stout", jacket: "#4a7a8a", pants: "#d8c8a0", skin: "#ffc9a8", headgear: curly("#c8803a"), wear: fineSuit("#4a7a8a", "#fbfbf8") });
export const BUTCHER: Outfit = P3({ build: "stout", jacket: "#fbf6ea", pants: "#5a4a5a", skin: "#ffb898", headgear: boater("#c23a3a"), wear: apron, postFace: walrus("#8a4a28") });
export const FISHMONGER: Outfit = P3({ jacket: "#4f7a9a", pants: "#3f5f7a", skin: "#f0bd94", headgear: flatCap("#3f5068"), wear: apron, postFace: muttonChops("#a87a4a") });
export const UNDERTAKER: Outfit = P3({ jacket: "#2f2a38", pants: "#2f2a38", skin: "#e8dcd0", headgear: topHat("#25202e", "#6a6478"), wear: fineSuit("#2f2a38", "#5a5468") });
export const BAKER: Outfit = P3({ build: "stout", jacket: "#fbfbf8", pants: "#c9d0d8", skin: "#ffd0b0", headgear: (p, m) => { const { ow } = m, R = hd(m); p.poly(R([[-34, -28], [-52, -62], [-28, -86], [0, -78], [28, -86], [52, -62], [34, -28]]), "#fbfbf8", ow); }, wear: apron });
export const LORDMAYOR: Outfit = P3({ build: "stout", jacket: "#c23a3a", pants: "#8a2a34", skin: "#ffc9b0", headgear: (p, m) => { muttonChops("#f4f0e8")(p, m); curly("#f4f0e8")(p, m); }, wear: medal });
export const CHESSBOT: Outfit = P3({ boots: "#8a5a34", jacket: "#3f7a7a", pants: "#3f7a7a", skin: "#d59a5c", headgear: domeCap("#b8404a", "#f4ecd8"), wear: both(gownTrim(), woodHands()), postFace: woodFace });
export const LITTLEGENERAL: Outfit = P3({ jacket: "#4a5a8a", pants: "#fbf6ea", skin: "#ffdcc0", headgear: bicorne("#2f2a38"), wear: armyCoat("#4a5a8a", "#fbf6ea", true) });
export const BOXINVENTOR: Outfit = P3({ jacket: "#8a5a7a", pants: "#e0d0b0", skin: "#ffd9c0", headgear: powder(), wear: fineSuit("#8a5a7a", "#fbfbf8") });
export const BOXMASTER: Outfit = P3({ jacket: "#fbf3e2", pants: "#6a5a4a", skin: "#f5c49a", headgear: messyHair("#4a2f24"), wear: braces("#8a5638"), postFace: goatee("#4a2f24") });
export const MARINES: Outfit[] = [GI[0], GI[1], GI[2], GI[3]].map((o) => ({ ...o, jacket: "#8a8a68", pants: "#6f7050", wear: both(uniform("#8a8a68"), scarfOf("#c9b88a")) }) as Outfit);
export const ICEMARINE: Outfit = { ...MARINES[0], postFace: iceBeard };
export const SUPPLYMAN: Outfit = P3({ jacket: "#c9b88a", pants: "#a89868", skin: "#ffdcc0", headgear: (p, m) => { partedHair("#c8803a")(p, m); headset(p, m); }, wear: uniform("#c9b88a") });
export const VETS: Outfit[] = [P3({ jacket: "#3f5a7a", pants: "#3a4a60", skin: "#ffd0b0", preFace: sideHair, wear: both(fineSuit("#3f5a7a", "#c23a3a"), medal), postFace: glasses }), P3({ jacket: "#6a5a4a", pants: "#5a4a3c", skin: "#a86c44", headgear: partedHair("#e8e4dc"), wear: both(fineSuit("#6a5a4a", "#e0b040"), medal) }), P3({ build: "stout", jacket: "#5a6a5a", pants: "#4a584a", skin: "#ffcaa8", preFace: sideHair, wear: both(fineSuit("#5a6a5a", "#3f6ab0"), medal), postFace: walrus("#e8e4dc") })];
export const ASTROS: Outfit[] = ["#ffd2b0", "#f0bd94", "#ffdcc0"].map((s) => P3({ boots: "#c9d0d8", jacket: "#f4f6fa", pants: "#e6eaf0", skin: s, headgear: commsCap, wear: suitSpace, postFace: helmetRing }));
export const ROOKIE: Outfit = P3({ jacket: "#e6edf4", pants: "#5a6478", skin: "#ffdcc0", headgear: (p, m) => { partedHair("#5a3a28")(p, m); headset(p, m); }, wear: shirtTie("#3f7ab0") });
export const FLIGHTBOSS: Outfit = P3({ build: "stout", jacket: "#e6edf4", pants: "#4a4a5a", skin: "#ffcfae", headgear: (p, m) => { partedHair("#c9a060")(p, m); headset(p, m); }, wear: both(shirtTie("#8a3040"), vest("#d8c8a0", null)) });
export const CONTROLLERS: Outfit[] = [["#f0bd94", "#2f2420", "#c23a3a"], ["#a86c44", "#2f2420", "#e0a030"], ["#ffdcc0", "#d8a040", "#4f8a5a"]].map(([s, h, t]) => P3({ jacket: "#f4ecd8", pants: "#5a5a68", skin: s, headgear: (p, m) => { partedHair(h)(p, m); headset(p, m); }, wear: shirtTie(t), postFace: h === "#2f2420" ? glasses : undefined }));
export const TOWERMEN: Outfit[] = [P3({ jacket: "#5f86b8", pants: "#5a5a68", skin: "#eab68a", headgear: hardHat("#fbf6ea"), wear: shirtTie("#c23a3a"), postFace: glasses }), P3({ build: "stout", jacket: "#8a6a9a", pants: "#4a4458", skin: "#f0bd94", headgear: hardHat("#f0c243"), wear: vest("#e8a030", "#fbf6ea"), postFace: walrus("#4a3a30") }), P3({ jacket: "#6a9a7a", pants: "#5a5a4a", skin: "#e0a878", headgear: hardHat("#e0602c"), wear: vest("#e8a030", "#fbf6ea"), postFace: broomMoustache("#2f2420") }), P3({ jacket: "#c9a86a", pants: "#6a5a4a", skin: "#ffd2b0", headgear: hardHat("#5f9ac8"), wear: shirtTie("#3f5a7a") })];
export const TOWERGUARD: Outfit = P3({ jacket: "#3f5f8a", pants: "#c23a3a", skin: "#eab68a", headgear: peakedCap("#2f4a70", "#c23a3a"), wear: uniform("#3f5f8a"), postFace: broomMoustache("#2f2420") });
export const WAITER: Outfit = P3({ jacket: "#fbfbf8", pants: "#3a3644", skin: "#e8b080", headgear: partedHair("#2f2420"), wear: both(vest("#3a3644", null), bowTie("#c23a3a")), postFace: pencilMoustache("#2f2420") });
export const SHIPADMIRAL: Outfit = P3({ build: "stout", jacket: "#3a4a7a", pants: "#c9a86a", skin: "#ffc9a4", preFace: beard, headgear: feather(homburg("#2f3a5a", "#f0c243"), "#fbf6ea"), wear: both(armyCoat("#3a4a7a", "#f0c243"), ruff) });
export const WARKING: Outfit = P3({ jacket: "#c98a30", pants: "#5a3f5a", skin: "#ffdcc0", headgear: crown(), wear: both(armyCoat("#c98a30", "#5a3f5a"), ruff), postFace: both(goatee("#d8a040"), kaiserMoustache("#d8a040")) });
export const SHIPWRIGHT: Outfit = P3({ jacket: "#8a6a4a", pants: "#5a5a4a", skin: "#f0bd94", headgear: flatCap("#5a4a40"), wear: apron, postFace: walrus("#b8682c") });
export const BIGHATS: Outfit[] = [["#6a3f4a", "#ffd2b0", "#c23a3a"], ["#4a6a5a", "#ffc9a4", "#f0c243"], ["#5a5a7a", "#f0bd94", "#fbf6ea"]].map(([a, s, f], i) => P3({ build: i === 1 ? "stout" : "adult", jacket: a, pants: "#4a3f3a", skin: s, headgear: feather(homburg("#3a3040", f), f), wear: both(armyCoat(a, "#f0c243"), ruff), postFace: [goatee("#4a2f24"), walrus("#8a8480"), kaiserMoustache("#c8702c")][i] }));
export const PATIENTS: Outfit[] = [P3({ jacket: "#a8c8b8", pants: "#7a8a8a", skin: "#e8dcb0", preFace: sideHair }), P3({ dress: "#d8a8b8", jacket: "#d8a8b8", pants: "#d8a8b8", skin: "#e0dcb4", headgear: bun("#8a5a3c") }), P3({ build: "stout", jacket: "#b8b0d0", pants: "#6a6a84", skin: "#dcd8a8", headgear: partedHair("#4a3428"), postFace: walrus("#4a3428") })];
function scarfOf(col: string) { return (p: Pen, m: M) => { const { u } = m, A = at(m); p.band([A(-20, -4), A(0, 4), A(20, -4)], col, 11 * u, 2 * u, "round"); }; }
function gownTrim() { return (p: Pen, m: M) => { const { u } = m, A = at(m); p.poly([A(-10, -8), A(10, -8), A(12, 78), A(-12, 78)], "#f4ecd8", 2 * u); for (const y of [12, 30, 48, 66]) p.dot(...A(0, y), 3.4 * u, "#c98a30"); }; }
function woodHands() { return (p: Pen, m: M) => { const { u } = m, A = at(m); p.stroke([A(-18, 6), A(-10, 6)], 2 * u, "#c98a30"); p.stroke([A(10, 6), A(18, 6)], 2 * u, "#c98a30"); }; }
export const CAST: Record<string, Outfit> = {
  boss: BOSS, crew1: CREW[0], crew2: CREW[1], crew3: CREW[2], fisherman: FISHERMAN, electrician: ELECTRICIAN, investigator: INVESTIGATOR,
  miner1: MINERS[0], miner2: MINERS[1], miner3: MINERS[2], miner4: MINERS[3],
  conman: CONMAN, dealer: DEALER, dealer_night: DEALER_NIGHT, wife: WIFE, rival1: RIVALS[0], rival2: RIVALS[1], rival3: RIVALS[2], rival4: RIVALS[3], perfect: PERFECT, greedy: GREEDY, crook: CROOK,
  diver: DIVER, diver_bare: DIVER_BARE, engineer: ENGINEER, statue: STATUE, vicar: VICAR, builder1: BUILDERS[0], builder2: BUILDERS[1], builder3: BUILDERS[2], lady: LADY, daughter: FAMILY[0], son: FAMILY[1], grandkid: FAMILY[2],
  pilot: PILOT, pilot_deck: PILOT_DECK, officer38: OFFICER38, cookie_kid: COOKIE_KID, mum: MUM,
  bridgeman: BRIDGEMAN, student: STUDENT, welder: WELDER, welder_on: WELDER_ON, clerk1: CLERKS[0], clerk2: CLERKS[1], reporter: REPORTER,
  cheat: CHEAT, mailman: MAILMAN, winner: WINNER, dogrunner: DOGRUNNER, organizer: ORGANIZER, trainer1: TRAINERS[0], trainer2: TRAINERS[1],
  hoaxer: HOAXER, cousin: COUSIN, showman: SHOWMAN, judge: JUDGE, seller1: SELLERS[0], seller2: SELLERS[1], giant: GIANT,
  governor: GOVERNOR, clerk: CLERK, hunter1: HUNTERS[0], hunter2: HUNTERS[1],
  shoemaker: SHOEMAKER, captain: CAPTAIN, soldier06: SOLDIER06, mayor: MAYOR, vestman: VESTMAN, guard: GUARD, warden: WARDEN, emperor: EMPEROR,
  jack: JACK, jack_cap: JACK_CAP, signalman: SIGNALMAN, fancy: FANCY, bosses1: BOSSES[0], bosses2: BOSSES[1], bosses3: BOSSES[2], teaman: TEAMAN, planner: PLANNER, partner: PARTNER, scot: SCOT, jetcapt: JETCAPT, copilot: COPILOT, dad: DAD, dexter: DEXTER, wigs1: WIGS[0], wigs2: WIGS[1], wigs3: WIGS[2], traders1: TRADERS[0], traders2: TRADERS[1], larry: LARRY, neighbor: NEIGHBOR, mathman: MATHMAN, investor: INVESTOR, granny: GRANNY, faker: FAKER, sailors1: SAILORS[0], sailors2: SAILORS[1], sailors3: SAILORS[2], skipper: SKIPPER, spy: SPY, british: BRITISH, greyman: GREYMAN, emu_major: EMU_MAJOR, gunners1: GUNNERS[0], gunners2: GUNNERS[1], wheatman: WHEATMAN,
  caesar: CAESAR, roman: ROMAN, pirates1: PIRATES[0], pirates2: PIRATES[1], pirates3: PIRATES[2], pirate_cap: PIRATE_CAP, sculptor: SCULPTOR, artfriend: ARTFRIEND, artdealer: ARTDEALER, cardinal: CARDINAL, chemist: CHEMIST, labboss: LABBOSS, oldprofs1: OLDPROFS[0], oldprofs2: OLDPROFS[1], troop: TROOP, tycoon: TYCOON, farmer45: FARMER45, birdprof: BIRDPROF, generals1: GENERALS[0], generals2: GENERALS[1], generals3: GENERALS[2], gi1: GI[0], gi2: GI[1], gi3: GI[2], gi4: GI[3], artists1: ARTISTS[0], artists2: ARTISTS[1], artists3: ARTISTS[2], puddingman: PUDDINGMAN, cashier: CASHIER, sven: SVEN, pranklawyer: PRANKLAWYER, listener: LISTENER,
  liecht1: LIECHT[0], liecht2: LIECHT[1], liecht3: LIECHT[2], liecht4: LIECHT[3], extra81: EXTRA81, alpprince: ALPPRINCE, teacher: TEACHER, pupils1: PUPILS[0], pupils2: PUPILS[1], pupils3: PUPILS[2], pupils4: PUPILS[3], extrakid: EXTRAKID, flopper: FLOPPER, leapers1: LEAPERS[0], leapers2: LEAPERS[1], leapers3: LEAPERS[2], coach: COACH, radarman: RADARMAN, radarpal: RADARPAL, radarboy: RADARBOY, nightace: NIGHTACE, spokesman: SPOKESMAN, seadad: SEADAD, seaprince: SEAPRINCE, seaprincess: SEAPRINCESS, season: SEASON, mercs1: MERCS[0], mercs2: MERCS[1], mercs3: MERCS[2], diplomat: DIPLOMAT, cowmen1: COWMEN[0], cowmen2: COWMEN[1], lionman: LIONMAN, ulcerdoc: ULCERDOC, docwife: DOCWIFE, norton: NORTON, norton_rich: NORTON_RICH, norton_poor: NORTON_POOR, editor: EDITOR, coppers1: COPPERS[0], coppers2: COPPERS[1], coppers3: COPPERS[2], verfaker: VERFAKER, artexperts1: ARTEXPERTS[0], artexperts2: ARTEXPERTS[1], artexperts3: ARTEXPERTS[2], numberman: NUMBERMAN, liftman: LIFTMAN, liftman_bare: LIFTMAN_BARE, nightwatch: NIGHTWATCH, operators1: OPERATORS[0], operators2: OPERATORS[1], operators3: OPERATORS[2], fireboss: FIREBOSS, firecrew1: FIRECREW[0], firecrew2: FIRECREW[1], firecrew3: FIRECREW[2], firecrew4: FIRECREW[3], mapdoc: MAPDOC, fogdocs1: FOGDOCS[0], fogdocs2: FOGDOCS[1], fogdocs3: FOGDOCS[2], brewers1: BREWERS[0], brewers2: BREWERS[1], brewers3: BREWERS[2], sweep: SWEEP, hoaxlady: HOAXLADY, wagerman: WAGERMAN, wagerpal: WAGERPAL, butcher: BUTCHER, fishmonger: FISHMONGER, undertaker: UNDERTAKER, baker: BAKER, lordmayor: LORDMAYOR, chessbot: CHESSBOT, littlegeneral: LITTLEGENERAL, boxinventor: BOXINVENTOR, boxmaster: BOXMASTER, marines1: MARINES[0], marines2: MARINES[1], marines3: MARINES[2], marines4: MARINES[3], icemarine: ICEMARINE, supplyman: SUPPLYMAN, vets1: VETS[0], vets2: VETS[1], vets3: VETS[2], astros1: ASTROS[0], astros2: ASTROS[1], astros3: ASTROS[2], rookie: ROOKIE, flightboss: FLIGHTBOSS, controllers1: CONTROLLERS[0], controllers2: CONTROLLERS[1], controllers3: CONTROLLERS[2], towermen1: TOWERMEN[0], towermen2: TOWERMEN[1], towermen3: TOWERMEN[2], towermen4: TOWERMEN[3], towerguard: TOWERGUARD, waiter: WAITER, shipadmiral: SHIPADMIRAL, warking: WARKING, shipwright: SHIPWRIGHT, bighats1: BIGHATS[0], bighats2: BIGHATS[1], bighats3: BIGHATS[2], patients1: PATIENTS[0], patients2: PATIENTS[1], patients3: PATIENTS[2],
};
