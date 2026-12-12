import ALIGN from "./voiceover-align.json";

// Maps a position in a scene's text to the frame where it is spoken.
// Uses src/voiceover-align.json (from `npm run voiceover:align`), which lines
// the text up with the real pauses in each clip. Falls back to even pacing
// when there is no map, or the map is stale (clip length or text changed).

type Piece = [c0: number, c1: number, t0: number, t1: number];
type Entry = { duration: number; pieces: Piece[] };
const MAPS = ALIGN as unknown as Record<string, Entry>;

export const makeClock = (id: string, text: string, voiceFrames: number, fps: number) => {
  const even = (i: number) => Math.round((i / text.length) * voiceFrames);
  const m = MAPS[id];
  const fresh =
    m &&
    Math.abs(m.duration * fps - voiceFrames) <= 2 &&
    m.pieces[m.pieces.length - 1]?.[1] === text.length;
  if (!fresh) return even;
  return (i: number) => {
    const p = m.pieces.find(([c0, c1]) => i >= c0 && i < c1) ?? m.pieces[m.pieces.length - 1];
    const [c0, c1, t0, t1] = p;
    const f = c1 > c0 ? Math.min(1, (i - c0) / (c1 - c0)) : 0;
    return Math.round((t0 + f * (t1 - t0)) * fps);
  };
};
