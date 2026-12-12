import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { makeClock } from "./align";
import { C, DISPLAY } from "./theme";

// Shows the spoken line a few words at a time, highlighting the current word.
// Word timing follows src/voiceover-align.json when current, else even pacing.

const MAX_CHUNK_CHARS = 26;

const chunkWords = (words: string[]) => {
  const chunks: number[][] = [];
  let cur: number[] = [];
  let len = 0;
  words.forEach((w, i) => {
    const endsSentence = /[।.?!]$/.test(w);
    if (cur.length && len + w.length > MAX_CHUNK_CHARS) {
      chunks.push(cur);
      cur = [];
      len = 0;
    }
    cur.push(i);
    len += w.length + 1;
    if (endsSentence) {
      chunks.push(cur);
      cur = [];
      len = 0;
    }
  });
  if (cur.length) chunks.push(cur);
  // Fold a lone short word back into the chunk before it.
  for (let i = chunks.length - 1; i > 0; i--) {
    const c = chunks[i];
    if (c.length === 1 && words[c[0]].length < 12) {
      chunks[i - 1].push(...c);
      chunks.splice(i, 1);
    }
  }
  return chunks;
};

export const Captions: React.FC<{ id: string; text: string; voiceFrames: number }> = ({
  id,
  text,
  voiceFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const clock = makeClock(id, text, voiceFrames, fps);
  const words: string[] = [];
  const starts: number[] = [];
  for (const m of text.matchAll(/\S+/g)) {
    words.push(m[0]);
    starts.push(clock(m.index ?? 0));
  }
  let current = 0;
  for (let i = 0; i < words.length; i++) if (frame >= starts[i]) current = i;

  const chunks = chunkWords(words);
  const chunk = chunks.find((c) => c.includes(current)) ?? chunks[0];

  return (
    <div
      style={{
        position: "absolute",
        left: 70,
        right: 70,
        bottom: 110,
        height: 170,
        display: "flex",
        flexWrap: "wrap",
        alignContent: "center",
        justifyContent: "center",
        gap: "4px 16px",
        fontFamily: DISPLAY,
        fontSize: 54,
        fontWeight: 700,
        lineHeight: 1.25,
        textAlign: "center",
        padding: "0 30px",
        borderRadius: 36,
        background: "rgba(255,255,255,0.94)",
        boxShadow: "0 16px 40px rgba(15,28,27,0.10)",
      }}
    >
      {chunk.map((i) => (
        <span
          key={i}
          style={{
            color: i === current ? C.orangeDeep : i < current ? C.ink : "#A7B0AD",
            scale: i === current ? "1.06" : "1",
          }}
        >
          {words[i]}
        </span>
      ))}
    </div>
  );
};
