// id -> shot. "9b" is the salt pillar that shot 9 dissolves into.
import { Shot } from "./kit";
import { Shot1 } from "./shot1";
import { Shot2, Shot3, Shot4, Shot5 } from "./shotsA";
import { Shot10, Shot6, Shot7, Shot8, Shot9, Shot9b } from "./shotsB";
import { Shot11, Shot12, Shot13, Shot14, Shot15, Shot16 } from "./shotsC";
export const SHOTS: Record<string, () => Shot> = {
  "1": () => new Shot1() as unknown as Shot, "2": () => new Shot2(), "3": () => new Shot3(), "4": () => new Shot4(), "5": () => new Shot5(),
  "6": () => new Shot6(), "7": () => new Shot7(), "8": () => new Shot8(), "9": () => new Shot9(), "9b": () => new Shot9b(), "10": () => new Shot10(),
  "11": () => new Shot11(), "12": () => new Shot12(), "13": () => new Shot13(), "14": () => new Shot14(), "15": () => new Shot15(), "16": () => new Shot16(),
};