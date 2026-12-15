import React from "react";
import { CalculateMetadataFunction, Composition, Folder } from "remotion";
import { Reel, ReelProps, SceneShell } from "./Reel";
import { SCRIPT } from "./script";
import { FPS, H, W } from "./theme";
import { computeTiming } from "./timing";
import { CinematicComposition } from "./cinematic/Composition";

const calcReel: CalculateMetadataFunction<ReelProps> = async () => {
  const timing = await computeTiming();
  return {
    durationInFrames: timing.frames.reduce((a, b) => a + b, 0),
    props: { timing },
  };
};

type SceneProps = { index: number; voiceFrames: number; frames: number; clip: boolean };

const calcScene: CalculateMetadataFunction<SceneProps> = async ({ props }) => {
  const t = await computeTiming();
  const i = props.index;
  return {
    durationInFrames: t.frames[i],
    props: { index: i, voiceFrames: t.voice[i], frames: t.frames[i], clip: t.mode === "per-scene" && t.hasClip[i] },
  };
};

export const RemotionRoot: React.FC = () => (
  <>
    <Composition
      id="Hosting23Reel"
      component={Reel}
      width={W}
      height={H}
      fps={FPS}
      durationInFrames={300}
      defaultProps={{ timing: null }}
      calculateMetadata={calcReel}
    />
    <CinematicComposition />
    <Folder name="Scenes">
      {SCRIPT.map((s, i) => (
        <Composition
          key={s.id}
          id={`scene-${s.id}`}
          component={SceneShell}
          width={W}
          height={H}
          fps={FPS}
          durationInFrames={90}
          defaultProps={{ index: i, voiceFrames: 90, frames: 90, clip: false }}
          calculateMetadata={calcScene}
        />
      ))}
    </Folder>
  </>
);
