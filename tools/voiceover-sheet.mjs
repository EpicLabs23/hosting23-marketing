// Writes VOICEOVER.md: the reel's voiceover as a reading sheet for recording.
// Generated from src/script.ts so it always matches the captions.
// Run: npm run voiceover:sheet
import { writeFileSync } from "node:fs";

const { SCRIPT, ESTIMATED_WORDS_PER_SECOND } = await import("../src/script.ts");

const words = (t) => t.trim().split(/\s+/).length;
const fmt = (s) => `${Math.floor(s / 60)}:${String(Math.round(s % 60)).padStart(2, "0")}`;

const total = SCRIPT.reduce((n, l) => n + words(l.text) / ESTIMATED_WORDS_PER_SECOND, 0);

const out = [
  "# Voiceover script: hosting23 + ECP reel",
  "",
  "Generated from `src/script.ts` by `npm run voiceover:sheet`. Edit the wording there, not here.",
  "",
  "**How to record**",
  "",
  `- Best: one clip per scene, saved as \`public/voiceover/<file>\` (the file name is under each heading). Each scene stretches to fit its clip.`,
  "- Or: one take of the whole script, saved as `public/voiceover/full.mp3`. Sync is approximate.",
  "- Leave about half a second of silence at the start and end of each clip.",
  "- If you change a word while reading, change it in `src/script.ts` too, so the captions match.",
  "",
  `Estimated total at a steady pace: about ${fmt(total)}.`,
  "",
  "---",
  "",
];

SCRIPT.forEach((line, i) => {
  const secs = words(line.text) / ESTIMATED_WORDS_PER_SECOND;
  out.push(
    `## ${i + 1} / ${SCRIPT.length}`,
    "",
    `\`${line.id}.mp3\` · about ${Math.round(secs)} s`,
    "",
    // One sentence per line, so it's easier to keep your place while reading.
    ...line.text
      .split(/(?<=[।?!.])\s+(?=\S)/u)
      .map((s) => `> ${s}  `),
    "",
    "---",
    "",
  );
});

writeFileSync(new URL("../VOICEOVER.md", import.meta.url), out.join("\n"));
console.log(`VOICEOVER.md: ${SCRIPT.length} scenes, about ${fmt(total)}`);
