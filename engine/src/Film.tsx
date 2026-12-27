// One composition for every shot after the first: props { id }, film frame numbers. scripts/film.mjs renders each shot
// on its own and scripts/assemble.py joins them (crossfades, flash, sound).
import React, { useEffect, useMemo } from "react";
import * as THREE from "three";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import { EffectComposer } from "@react-three/postprocessing";
import { BlendFunction, BloomEffect, ToneMappingEffect, ToneMappingMode } from "postprocessing";
import { InkPass, NOINK } from "./look/ink";
import { GradeEffect, GRADES, GRADE_STRENGTH, gradeFor } from "./look/grade";
import { LensBlur } from "./look/lensblur";
import { SHOTS } from "./shots";

const Inner: React.FC<{ id: string }> = ({ id }) => {
  const f = useCurrentFrame();
  const { camera, scene } = useThree();
  const world = useMemo(() => SHOTS[id](), [id]);
  const fx = useMemo(() => ({
    ink: new InkPass(scene, camera as THREE.PerspectiveCamera), lens: new LensBlur({ maxCoC: 24, nearScale: 1.2 }),
    bloom: new BloomEffect({ blendFunction: BlendFunction.ADD, intensity: 0.5, luminanceThreshold: 1.0, luminanceSmoothing: 0.2, mipmapBlur: true, levels: 6, radius: 0.6 }),
    tone: new ToneMappingEffect({ mode: ToneMappingMode.NEUTRAL }), grade: new GradeEffect(GRADES.day, GRADE_STRENGTH.day),
  }), [camera, scene]);
  useEffect(() => () => fx.ink.dispose(), [fx]);
  const cam = camera as THREE.PerspectiveCamera;
  scene.fog = world.fog; scene.background = null; cam.near = 0.2; cam.far = 900; cam.layers.enable(NOINK);
  const lens = world.update(f, cam);
  fx.lens.focus = lens.focus; fx.lens.cInf = lens.blur; gradeFor(fx.grade, world.mood === "golden" ? "golden" : "day");
  return (
    <>
      <primitive object={world.root} dispose={null} />
      <EffectComposer multisampling={4}>
        <primitive object={fx.ink} dispose={null} />
        <primitive object={fx.lens.pre} dispose={null} />
        <primitive object={fx.lens.main} dispose={null} />
        <primitive object={fx.bloom} dispose={null} />
        <primitive object={fx.tone} dispose={null} />
        <primitive object={fx.grade} dispose={null} />
      </EffectComposer>
    </>
  );
};
export const Film: React.FC<{ id: string }> = ({ id }) => (
  <AbsoluteFill style={{ background: "#1c2744" }}>
    <ThreeCanvas width={1080} height={1920} shadows gl={{ antialias: false, stencil: false, powerPreference: "high-performance", toneMappingExposure: 1 }} camera={{ fov: 40, near: 0.2, far: 900 }}>
      <Inner id={id} />
    </ThreeCanvas>
  </AbsoluteFill>
);
