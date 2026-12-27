// id -> shot class; the ids match plan.json. Replace this example. Worked examples: the skill's examples/ folder.
import * as THREE from "three";
import { BOSS } from "./cast";
import { LakeSet, Lens, Shot, V, back, blinkAt } from "./kit";
import { arm } from "./places";
import { Actor } from "./stagecraft";
import { shot } from "./timing";
import { shoreR } from "./whirlpool";

class Example extends Shot {
  t = shot("1"); lake = new LakeSet("day", (x, z) => z > 30 && Math.abs(x) < 16); boss = new Actor(BOSS, null, 3); Z = shoreR(Math.PI / 2) + 3.3;
  constructor() { super("day", V(-0.55, 0.72, 0.5), V(0, 0, 30), 45); this.root.add(this.lake.root, this.boss.mesh); }
  update(f: number, cam: THREE.PerspectiveCamera): Lens {
    const k = back((f - this.t.a) / 9); this.lake.time(f); this.boss.mesh.position.set(0, 1.9, this.Z);
    this.look(cam, V(0.1, 3.6, this.Z + 3.7 - (f - this.t.a) * 0.008), V(0.1, 3.1, this.Z), 38);
    this.boss.pose(`${f}`, { mode: "stand", seed: 3, expr: "smile", blink: blinkAt(f, 3), arms: [arm([-62, 48], [-42, 78], true), arm([64, 30], [84, 24 - 30 * k])] }, cam, this.sunDir);
    return { focus: 3.5, blur: 13 };
  }
}
export const SHOTS: Record<string, () => Shot> = { "1": () => new Example() };
