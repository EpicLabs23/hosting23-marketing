import React from "react";
import { Audio } from "@remotion/media";
import { AbsoluteFill, Series, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Captions } from "./Captions";
import { SceneProvider } from "./kit";
import { SCRIPT } from "./script";
import { C } from "./theme";
import type { Timing } from "./timing";
import { Audience, Ecp, Intro, Languages, Ways } from "./scenes/a";
import { Databases, DbBrowse, Domain, OneClick, Port } from "./scenes/b";
import { Cron, Editor, Files, Logs, Terminal } from "./scenes/c";
import { Ai, Backup, Git, Price, Security, Support } from "./scenes/d";

export const SCENE_COMPONENTS: React.FC[] = [
  Intro, Ecp, Audience, Ways, Languages,
  Databases, DbBrowse, OneClick, Domain, Port,
  Terminal, Files, Editor, Cron, Logs,
  Git, Backup, Ai, Security, Support, Price,
];

export type ReelProps = { timing: Timing | null };

const ProgressBar: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  return (
    <div style={{ position: "absolute", top: 0, left: 0, height: 10, width: `${(frame / durationInFrames) * 100}%`, background: C.orange }} />
  );
};

// One scene with its captions and (optional) own voice clip.
export const SceneShell: React.FC<{
  index: number;
  voiceFrames: number;
  frames: number;
  clip: boolean;
}> = ({ index, voiceFrames, frames, clip }) => {
  const Scene = SCENE_COMPONENTS[index];
  const { text, id } = SCRIPT[index];
  return (
    <SceneProvider value={{ id, text, voiceFrames, frames }}>
      <AbsoluteFill>
        <Scene />
        <Captions id={id} text={text} voiceFrames={voiceFrames} />
        {clip ? <Audio src={staticFile(`voiceover/${id}.mp3`)} durationInFrames={503} /> : null}
      </AbsoluteFill>
    </SceneProvider>
  );
};

export const Reel: React.FC<ReelProps> = ({ timing }) => {
  if (!timing) return null;
  return (
    <AbsoluteFill style={{ background: C.paper }}>
      <Series>
        {SCRIPT.map((s, i) => (
          <Series.Sequence key={s.id} name={s.id} durationInFrames={timing.frames[i]}>
            <SceneShell
              index={i}
              voiceFrames={timing.voice[i]}
              frames={timing.frames[i]}
              clip={timing.mode === "per-scene" && timing.hasClip[i]}
            />
          </Series.Sequence>
        ))}
      </Series>
      {timing.mode === "full" ? <Audio src={staticFile("voiceover/full.mp3")} /> : null}
      <ProgressBar />
    </AbsoluteFill>
  );
};
