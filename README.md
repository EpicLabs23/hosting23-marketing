# hosting23 + ECP launch reel

A 4:5 (1080×1350) promo reel built with [Remotion](https://www.remotion.dev): bold Bangla kinetic type, animated ECP mock screens and word-by-word captions. It has one scene per voiceover paragraph.

## Commands

```bash
npm i
npm run dev                                   # preview in Remotion Studio
npx remotion render Hosting23Reel out/hosting23-ecp-reel.mp4
```

## Adding the voiceover

The voiceover text lives in `src/script.ts`. It is also used for the on-screen captions. Each scene gets its length from the first of these that exists:

1. **One clip per scene (best sync):** `public/voiceover/<id>.mp3`, for example `01-intro.mp3` up to `20-price.mp3`. Each scene stretches to fit its own clip.
2. **One full recording:** `public/voiceover/full.mp3`. It is split across scenes in proportion to text length. Sync is approximate.
3. **Nothing recorded:** the length is estimated at `ESTIMATED_WORDS_PER_SECOND` (2.4) words per second.

Visual beats are placed where their keyword falls in the line, assuming even pacing. For example, the MySQL tile pops when "MySQL" is said. If you change the wording in `script.ts`, keep the keywords the scenes look up with `at("...")`, or update those lookups too.

## Files

- `src/script.ts`: voiceover lines, pacing constants
- `src/timing.ts`: reads the clip lengths and works out how long each scene lasts
- `src/Reel.tsx`: main timeline; `src/Root.tsx` also registers each scene on its own under "Scenes"
- `src/scenes/a–d.tsx`: the 20 scenes
- `src/kit.tsx`, `src/Captions.tsx`, `src/theme.ts`: shared motion and type pieces, captions, colours and fonts (Anek Bangla, JetBrains Mono)
