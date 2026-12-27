// Shared by peek.mjs and film.mjs: which Chrome to use, one webpack bundle, short path for Remotion's own programs.
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { bundle } from "@remotion/bundler";
const chrome = [process.env.CHROME, "C:/Program Files/Google/Chrome/Application/chrome.exe", "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe"].find((p) => p && fs.existsSync(p));
if (!chrome) throw new Error("Google Chrome not found: set CHROME to its chrome.exe");
export const browser = { browserExecutable: chrome, chromiumOptions: { gl: "angle" } };
/** Remotion's programs copied to a short path: Windows cannot start them from a very long one */
export const binaries = () => {
  const src = path.resolve("node_modules/@remotion/compositor-win32-x64-msvc"), v = JSON.parse(fs.readFileSync(path.join(src, "package.json"), "utf8")).version, bin = path.join(os.tmpdir(), `remotion-bin-${v}`);
  if (!fs.existsSync(path.join(bin, "ffmpeg.exe"))) fs.cpSync(src, bin, { recursive: true });
  return bin;
};
export const makeBundle = (dir) => bundle({ entryPoint: path.resolve("src/index.tsx"), publicDir: path.resolve("public"), outDir: path.resolve(dir) });
export const film = () => JSON.parse(fs.readFileSync("src/film.json", "utf8"));
