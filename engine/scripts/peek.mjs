// Test stills on one sheet. usage: node scripts/peek.mjs <outDir> <scale> <shot:frame,frame ...>   or: ... <outDir> 1 cast
// Frames are film frames, or a+n / b-n counted from the shot's start / end, or a cue such as 7:alarm written shot@7:alarm
import fs from "node:fs";
import path from "node:path";
import { openBrowser, renderStill, selectComposition } from "@remotion/renderer";
import { browser, film, makeBundle } from "./common.mjs";
const [out, scale, ...jobs] = process.argv.slice(2), F = film(), clean = (s) => s.toLowerCase().replace(/[^a-z0-9]/g, "");
const frameOf = (id, t) => {
  const s = F.shots.find((q) => q.id === id); if (!s) throw new Error(`no shot ${id}`); const m = /^([ab])([+-]\d+)?$/.exec(t);
  return m ? s[m[1]] + Number(m[2] ?? (m[1] === "b" ? -1 : 0)) : Number(t);
};
const list = jobs.flatMap((j) => {
  if (j === "cast") return [{ comp: "CastSheet", f: 0, name: "cast" }];
  if (j.includes("@")) { const [id, c] = j.split("@"), [l, w] = c.split(":"), hit = F.words.find((q) => q[0] === Number(l) && (!w || clean(q[1]) === clean(w))); if (!hit) throw new Error(`"${c}" is not in the script`); return [{ comp: "Film", id, f: hit[2] }]; }
  const [id, fs_] = j.split(":"); return fs_.split(",").map((t) => ({ comp: "Film", id, f: frameOf(id, t) }));
}).map((j) => ({ ...j, name: j.name ?? `p${String(j.f).padStart(4, "0")}_${j.id}` }));
fs.mkdirSync(out, { recursive: true }); for (const n of fs.readdirSync(out)) if (/^p\d{4}_.*\.png$/.test(n)) fs.unlinkSync(path.join(out, n)); // stills of the last peek
const serveUrl = await makeBundle(".bundle"), puppeteerInstance = await openBrowser("chrome", browser), seen = new Set(); let bad = 0;
const onBrowserLog = (l) => { const t = l.text.slice(0, 500); if (l.type === "error" && !seen.has(t)) { seen.add(t); bad++; console.log("[error]", t); } }, todo = [...list];
const work = async () => { for (let j; (j = todo.shift()); ) {
  const common = { serveUrl, inputProps: { id: j.id ?? F.shots[0].id }, puppeteerInstance, onBrowserLog, ...browser, logLevel: "error" }, composition = await selectComposition({ id: j.comp, ...common });
  await renderStill({ composition, frame: j.f, output: path.resolve(out, j.name + ".png"), scale: Number(scale), timeoutInMilliseconds: 90000, ...common });
} };
await Promise.all([work(), work(), work()]); await puppeteerInstance.close({ silent: true }); console.log(`${list.length} stills, ${bad} errors:`, list.map((j) => j.name).join(" ")); process.exit(bad ? 1 : 0);
