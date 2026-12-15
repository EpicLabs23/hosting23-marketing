# Hosting23 — From idea to live

A 42-second, 4:5 bilingual launch film designed as a contemplative, premium brand advertisement rather than a feature-by-feature narrated explainer. The original `Hosting23Reel` composition remains intact.

## Preview and render

```bash
npm ci
npm run dev
# Select Hosting23CinematicLaunch in the studio.
npm run render:cinematic
npm run render:cinematic:draft
```

The final export is `out/hosting23-cinematic-launch.mp4`: H.264 + stereo AAC, 1080 × 1350, 30 fps. The isolated entry point means it does not require the original reel's optional voiceover audio or remote fonts. All photography, typefaces and music needed for this composition are checked in; Remotion may download Chromium on first render.

## Creative direction and timeline

| Time | Visual | Message |
|---|---|---|
| 00:00–00:06 | A beam of warm light travels visually through a glass arch; slow camera push | Every idea needs a place to live. |
| 00:06–00:12 | A creator at work in a quiet, amber-lit studio | Build what matters. Make going live simpler. |
| 00:12–00:18 | Cream-colored editorial product reveal; authentic dashboard | Introducing ECP, our own control panel |
| 00:18–00:27 | Authentic webhook settings, stack detection and AI chat screenshots | Deploy via Git + Webhooks, the control panel, or AI + MCP |
| 00:27–00:34.5 | Architectural infrastructure metaphor; slow push | Free SSL, backups, engineer support |
| 00:34.5–00:42 | Official Hosting23 logo and clean end card | ভাবনা থেকে লাইভ। — hosting23.com |

The film intentionally uses only a bespoke instrumental score, not speech. Bangla headlines and concise English supporting lines keep the spot accessible without sound. Feature claims are limited to the capabilities described in the existing repository's `src/script.ts`. The illustrative photography is not a representation of actual Hosting23 staff or facilities.

## Source and assets

- `src/cinematic/Launch.tsx`: frame-accurate timeline, typography, image motion, real screenshot reveals and end card.
- `src/cinematic/Composition.tsx` and `index.ts`: Studio registration and self-contained render entry.
- `public/cinematic/spark.jpg`, `creator.jpg`, `infrastructure.jpg`: newly generated, original 4:5 stills, optimized as JPEG for rendering.
- `public/cinematic/score.mp3`: custom 42-second stereo instrumental (felt-key motif, evolving synth harmony, subtle section swells).
- `tools/cinematic-score.py`: deterministic audio synthesis from scratch, with no samples, external music, or other audio dependencies. Regenerate with Python 3, NumPy and FFmpeg: `npm run score:cinematic`.
- `public/cinematic/fonts/`: packaged OFL Inter and Noto Bengali fonts, with accompanying license notices.
- Existing `public/shots/` screenshots and `public/brand/hosting23.svg` are reused; the existing reel is unchanged.

## Photography generation brief

Images made with built-in OpenAI image generation; all typography is composed in Remotion rather than baked into the images.

**Spark:** Portrait 4:5 premium technology film keyframe. Deep charcoal-black studio; a narrow amber-white beam of light arcs through a monumental polished translucent glass arch/prism, graphite pedestal, subtle dispersion and copper reflections. Upper-middle focal subject with dark lower-third negative space. Low-key luxury commercial photography, no sci-fi clutter, text, logo or watermark.

**Creator:** Portrait 4:5 realistic editorial photograph of a thoughtful South Asian young-adult creator in an understated architectural workspace at dusk, slightly behind and in profile at a laptop, warm amber desk light reflected in the black glass. Natural human moment, large dark negative space to the left and lower third, no stock-photo smile, no readable screens, no text or logo.

**Infrastructure:** Portrait 4:5 photoreal architectural data infrastructure metaphor; a slim orange luminous light path through a symmetrical corridor of sleek graphite monoliths with glass fins. Warm copper reflections and cinematic shafts of light; one-point perspective above center and dark bottom space. Refined and restrained, no cyberpunk, busy screens, visible logos, text, or watermark.
