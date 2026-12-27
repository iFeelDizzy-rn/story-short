import React from "react";
import { Composition, registerRoot } from "remotion";
import { CastSheet, sheetSize } from "./CastSheet";
import { Film } from "./Film";
import { FILM } from "./timing";
registerRoot(() => (
  <>
    <Composition id="Film" component={Film} defaultProps={{ id: FILM.shots[0].id }} width={1080} height={1920} fps={30} durationInFrames={FILM.total} />
    <Composition id="CastSheet" component={CastSheet} width={sheetSize().w} height={sheetSize().h} fps={30} durationInFrames={1} />
  </>
));
