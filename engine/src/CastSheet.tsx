// Every character of the library by name: node scripts/peek.mjs out 1 cast
import React, { useLayoutEffect, useRef } from "react";
import { AbsoluteFill } from "remotion";
import { CAST } from "./cast";
import { Pen, bodyFront } from "./look/toon";
const COLS = 6, CW = 300, CH = 520;
export const sheetSize = () => ({ w: COLS * CW, h: Math.ceil(Object.keys(CAST).length / COLS) * CH });
export const CastSheet: React.FC = () => {
  const ref = useRef<HTMLCanvasElement>(null), { w, h } = sheetSize();
  useLayoutEffect(() => {
    const g = ref.current!.getContext("2d")!; g.fillStyle = "#f6efe0"; g.fillRect(0, 0, w, h);
    Object.entries(CAST).forEach(([name, o], i) => {
      const s = 0.44, x = (i % COLS + 0.5) * CW, y = (Math.floor(i / COLS) + 1) * CH - 62; g.save(); g.translate(x - 300 * s, y - 975 * s); g.scale(s, s);
      bodyFront(new Pen(g), o, { mode: "stand", expr: "smile", seed: 3 + i, facing: 1 }); g.restore();
      g.fillStyle = "#241726"; g.textAlign = "center"; g.font = "bold 28px Arial, sans-serif"; g.fillText(name, x, y + 44);
    });
  }, []);
  return <AbsoluteFill><canvas ref={ref} width={w} height={h} /></AbsoluteFill>;
};
