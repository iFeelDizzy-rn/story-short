// Renders shots, silent, at 1440x2560 to out/shots/<id>.mp4. usage: node scripts/film.mjs [id ...]
import fs from "node:fs";
import path from "node:path";
import { renderMedia, selectComposition } from "@remotion/renderer";
import { binaries, browser, film, makeBundle } from "./common.mjs";
const want = process.argv.slice(2), DIR = "out/shots", F = film();
const shots = want.length ? want.map((id) => { const s = F.shots.find((q) => q.id === id); if (!s) throw new Error(`no shot ${id}`); return s; }) : F.shots;
const common = { binariesDirectory: binaries(), ...browser, logLevel: "error" }, serveUrl = await makeBundle(".bundle-film"); fs.mkdirSync(DIR, { recursive: true });
for (const s of shots) {
  const t0 = Date.now(), inputProps = { id: s.id }, composition = await selectComposition({ serveUrl, id: "Film", inputProps, ...common });
  await renderMedia({ composition, serveUrl, inputProps, codec: "h264", crf: 9, muted: true, pixelFormat: "yuv420p", colorSpace: "bt709", imageFormat: "png", outputLocation: path.resolve(`${DIR}/${s.id}.mp4`), scale: 4 / 3, concurrency: 4, timeoutInMilliseconds: 120000, frameRange: [s.ra, s.rb], ...common });
  console.log("shot", s.id, ((Date.now() - t0) / 1000).toFixed(0) + "s");
}
