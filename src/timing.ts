import { ALL_FORMATS, Input, UrlSource } from "mediabunny";
import { staticFile } from "remotion";
import {
  ESTIMATED_WORDS_PER_SECOND,
  OUTRO_HOLD_SECONDS,
  SCENE_TAIL_SECONDS,
  SCRIPT,
} from "./script";
import { FPS } from "./theme";

export type AudioMode = "per-scene" | "full" | "none";

export type Timing = {
  mode: AudioMode;
  // Per scene: frames the voice takes, and total frames the scene lasts.
  voice: number[];
  frames: number[];
  // Which scenes have their own clip (per-scene mode only).
  hasClip: boolean[];
};

const duration = async (path: string): Promise<number | null> => {
  try {
    const input = new Input({ formats: ALL_FORMATS, source: new UrlSource(staticFile(path)) });
    return await input.computeDuration();
  } catch {
    return null;
  }
};

const estimate = (text: string) =>
  Math.max(2, text.split(/\s+/).filter(Boolean).length / ESTIMATED_WORDS_PER_SECOND);

export const computeTiming = async (): Promise<Timing> => {
  const clips = await Promise.all(SCRIPT.map((s) => duration(`voiceover/${s.id}.mp3`)));
  const anyClip = clips.some((d) => d !== null);
  let mode: AudioMode = anyClip ? "per-scene" : "none";
  let voiceSec = SCRIPT.map((s, i) => clips[i] ?? estimate(s.text));

  if (!anyClip) {
    const full = await duration("voiceover/full.mp3");
    if (full !== null) {
      mode = "full";
      // Split the single recording in proportion to text length.
      const lens = SCRIPT.map((s) => s.text.length);
      const sum = lens.reduce((a, b) => a + b, 0);
      voiceSec = lens.map((l) => (l / sum) * full);
    }
  }

  const tail = mode === "full" ? 0 : SCENE_TAIL_SECONDS;
  const voice = voiceSec.map((s) => Math.round(s * FPS));
  const frames = voiceSec.map((s, i) =>
    Math.round((s + tail + (i === SCRIPT.length - 1 ? OUTRO_HOLD_SECONDS : 0)) * FPS),
  );
  return { mode, voice, frames, hasClip: clips.map((d) => d !== null) };
};
