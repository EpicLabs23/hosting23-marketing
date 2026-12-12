// Writes src/voiceover-align.json: for each recorded clip, a map from position
// in the script text to time in the clip, so captions and visual beats follow
// the real pauses instead of assuming even pacing.
//
// How: find the pauses in each clip (ffmpeg silencedetect), then match each
// pause to a break in the text (after । ? ! , etc., or else a word gap) so the
// text between breaks lines up with the speech between pauses. Inside each
// stretch of speech, pacing is assumed even.
//
// Run after (re)exporting clips: npm run voiceover:align
import { execFileSync, spawnSync } from "node:child_process";
import { existsSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const { SCRIPT } = await import("../src/script.ts");
const bin = join(root, "node_modules/@remotion/compositor-linux-x64-gnu");
const ffmpeg = join(bin, "ffmpeg");
const ffprobe = join(bin, "ffprobe");
const env = { ...process.env, LD_LIBRARY_PATH: bin };

const NOISE_DB = -40; // quieter than this counts as silence
const MIN_PAUSE = 0.25; // seconds of silence that count as a pause
const MIN_SPEECH = 0.15; // shorter bursts (clicks, breaths) are ignored
const NON_PUNCT_COST = 0.04; // prefer punctuation breaks over plain word gaps

const duration = (file) =>
  parseFloat(
    execFileSync(ffprobe, ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", file], { env })
      .toString()
      .trim(),
  );

// Stretches of speech, [start, end] in seconds.
const speech = (file, dur) => {
  // ffmpeg writes the silencedetect log to stderr.
  const r = spawnSync(
    ffmpeg,
    ["-hide_banner", "-i", file, "-af", `silencedetect=n=${NOISE_DB}dB:d=${MIN_PAUSE}`, "-f", "null", "-"],
    { env },
  );
  return parseSpeech(r.stderr.toString(), dur);
};
const parseSpeech = (log, dur) => {
  const st = [...log.matchAll(/silence_start: ([\d.]+)/g)].map((m) => +m[1]);
  const en = [...log.matchAll(/silence_end: ([\d.]+)/g)].map((m) => +m[1]);
  const segs = [];
  let cur = 0;
  st.forEach((s, i) => {
    if (s > cur) segs.push([cur, s]);
    cur = en[i] ?? dur;
  });
  if (cur < dur) segs.push([cur, dur]);
  // Drop tiny bursts, then merge stretches split by a hairline gap.
  const kept = segs.filter(([a, b]) => b - a >= MIN_SPEECH);
  const merged = [];
  for (const s of kept) {
    const last = merged[merged.length - 1];
    if (last && s[0] - last[1] < 0.05) last[1] = s[1];
    else merged.push([...s]);
  }
  return merged.length ? merged : [[0, dur]];
};

// Candidate breaks: the index where each word after the first starts.
const breaks = (text) => {
  const out = [];
  const re = /\s+/g;
  let m;
  while ((m = re.exec(text))) {
    const at = m.index + m[0].length;
    if (at >= text.length) break;
    const punct = /[।?!,;:.…]$/.test(text.slice(0, m.index));
    out.push({ at, punct });
  }
  return out;
};

// Assign each pause to a text break, in order, keeping close to where the
// pause falls if speech were evenly paced (dynamic programming).
const align = (text, segs) => {
  const T = text.length;
  const pauses = segs.length - 1;
  const cand = breaks(text);
  if (pauses === 0 || cand.length < pauses) return null;
  const speechTotal = segs.reduce((n, [a, b]) => n + (b - a), 0);
  let acc = 0;
  const expect = segs.slice(0, -1).map(([a, b]) => ((acc += b - a) / speechTotal) * T);
  const cost = (k, j) => Math.abs(cand[j].at - expect[k]) / T + (cand[j].punct ? 0 : NON_PUNCT_COST);
  const n = cand.length;
  const best = Array.from({ length: pauses }, () => new Array(n).fill(Infinity));
  const from = Array.from({ length: pauses }, () => new Array(n).fill(-1));
  for (let j = 0; j < n; j++) best[0][j] = cost(0, j);
  for (let k = 1; k < pauses; k++) {
    let runMin = Infinity;
    let runArg = -1;
    for (let j = 1; j < n; j++) {
      if (best[k - 1][j - 1] < runMin) {
        runMin = best[k - 1][j - 1];
        runArg = j - 1;
      }
      best[k][j] = runMin + cost(k, j);
      from[k][j] = runArg;
    }
  }
  let j = best[pauses - 1].indexOf(Math.min(...best[pauses - 1]));
  const picks = [];
  for (let k = pauses - 1; k >= 0; k--) {
    picks.unshift(cand[j].at);
    j = from[k][j];
  }
  return picks;
};

const out = {};
const report = [];
for (const { id, text } of SCRIPT) {
  const file = join(root, "public/voiceover", `${id}.mp3`);
  if (!existsSync(file)) {
    report.push(`${id}: no clip`);
    continue;
  }
  const dur = duration(file);
  const segs = speech(file, dur);
  const picks = align(text, segs) ?? [];
  const usedSegs = picks.length ? segs : [[segs[0][0], segs[segs.length - 1][1]]];
  const edges = [0, ...picks, text.length];
  // Pieces: chars [c0, c1) are spoken between t0 and t1 seconds.
  const pieces = usedSegs.map(([t0, t1], i) => [edges[i], edges[i + 1], +t0.toFixed(3), +t1.toFixed(3)]);
  out[id] = { duration: +dur.toFixed(3), pieces };
  report.push(
    `${id} ${dur.toFixed(1)}s, ${usedSegs.length} stretch(es)\n` +
      pieces.map(([c0, c1, t0, t1]) => `   ${t0.toFixed(1)}-${t1.toFixed(1)}s  ${text.slice(c0, c1).trim()}`).join("\n"),
  );
}

writeFileSync(join(root, "src/voiceover-align.json"), JSON.stringify(out, null, 1) + "\n");
console.log(report.join("\n"));
console.log(`\nWrote src/voiceover-align.json (${Object.keys(out).length} clips).`);
