import React from "react";
import { Composition } from "remotion";
import {
  CinematicLaunch, FILM_DURATION, FILM_FPS, FILM_HEIGHT, FILM_WIDTH,
} from "./Launch";

export const CinematicComposition: React.FC = () => (
  <Composition id="Hosting23CinematicLaunch" component={CinematicLaunch}
    width={FILM_WIDTH} height={FILM_HEIGHT} fps={FILM_FPS}
    durationInFrames={FILM_DURATION} />
);
