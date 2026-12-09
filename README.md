# Fast-Charging Showdown — motion graphics template (Remotion)

A frame-accurate Remotion rebuild of the Motion Face motion-graphics insert **"8月27日 (2)(1)-15"** (originally a "long link testing" benchmark table). The animation — blur-in Songti title, staggered leaderboard rows, yellow highlight wipes, changing subtitles — is replicated 1:1; the **copy is replaced** with a fictional fast-charging comparison to demonstrate that every text layer is editable.

- **Composition:** `LongLinkTest` — 1920×1080, 30 fps, 240 frames (8.0 s)
- **Demo content:** 快充大对决 / Charge Battle — Aurora X1 (38.5 min), Nova S2 (52.0 min), Pulse M3 (45.0 min). All names and numbers are fictional.
- **Audio:** none. The reference contains a narration track; it is not included, so the output is silent by design.

## Quick start

Requires Node.js 18+.

```bash
npm install
npx remotion studio src/index.ts     # live preview
npm run typecheck                    # tsc --noEmit
npm run render                       # -> out/LongLinkTest.mp4
npx remotion still src/index.ts LongLinkTest out/frame.png --frame=110
```

All `remotion` / `@remotion/*` packages are pinned to **4.0.548** and must stay in sync.

## Timeline (30 fps) — identical to the source animation

| Frames | Time | Content |
| --- | --- | --- |
| 0 – 16 | 0.00–0.53 s | Giant title 快充大对决 blurs into focus (26 px → 0), red italic "Charging showdown" slides in |
| 16 – 42 | 0.53–1.40 s | Intro holds, dotted anchor line grows |
| 42 – 58 | 1.40–1.93 s | Intro blurs/fades out; "Charge Battle快充大对决" comes in |
| 56 – 90 | 1.87–3.00 s | Rows stagger in: Aurora X1 → Nova S2 → Pulse M3 |
| 100 – 114 | 3.33–3.80 s | Yellow blocks wipe across the 38.5 / 52.0 cells |
| 114 – 240 | 3.80–8.00 s | Table holds; background drifts, subtitles change |

Subtitles: `在这次快充大对决里边` → `Aurora X1只要38.5分钟` → `比Nova S2的52分钟快了13分半` → `也就是说` → `它赢的不只是充电够不够快`.

## Project layout

```
src/
  index.ts     registerRoot
  Root.tsx     Composition definition
  LongLink.tsx composition wrapper (scaling + layer order)
  Stage.tsx    blurred studio background: gears, palms, vignette, grain, slow camera push
  Intro.tsx    oversized serif title + red italic line + dotted anchor  <-- title copy
  Table.tsx    heading, divider, rows, yellow highlight wipes           <-- table copy
  Subs.tsx     subtitle stack with crossfades                           <-- subtitle copy
  fonts.tsx    FontGate (FontFace + delayRender/continueRender)
  theme.ts     sizes, palettes, easing helpers
public/
  fonts/       Inter, Noto Serif SC, Noto Sans SC, Playfair Display (subset woff2)
  textures/    grain.png (generated noise tile)
```

## How it works

- Every layer is a pure function of the current frame: `ramp`, `eased`, `lerp`, and a slow sine drift. No CSS animation, timers, or unseeded randomness.
- The background is drawn in code: metallic gear SVGs with blur, blurred palm silhouettes, corner vignettes, a generated grain tile, plus a gentle camera push (scale 1.0 → 1.1 over the 8 s).
- Fonts load through the FontFace API from `staticFile()` inside `FontGate`. Chinese fonts are Google-Fonts subsets built with the `text=` parameter, so the repo stays tiny and rendering is deterministic.

## Editing the copy (every text layer is a plain string)

- `src/Intro.tsx` — `CHARS` (big title, per-character offset/rotation), red italic line text.
- `src/Table.tsx` — heading string and `ROWS` (label, score, weight, reveal frame, highlight flag).
- `src/Subs.tsx` — `SUBS` (text, in/out frames).
- Table labels/scores render with Inter, so Latin text and digits need no font work. **If you change Chinese characters**, regenerate the two CJK subsets (see below), otherwise new glyphs fall back to a system font.

### Regenerating the Chinese font subsets

The subsets were created by requesting Google Fonts CSS2 with a `text=` parameter and downloading the returned woff2:

```python
# text = every Chinese character that appears anywhere in the video
# https://fonts.googleapis.com/css2?family=Noto+Serif+SC:wght@700&text=<urlencoded text>
# https://fonts.googleapis.com/css2?family=Noto+Sans+SC:wght@500&text=<urlencoded text>
```

Save the returned file over `public/fonts/noto-serif-sc-700.woff2` / `noto-sans-sc-500.woff2`. The Playfair Display italic subset can be taken from the `@fontsource/playfair-display` npm package (`files/playfair-display-latin-700-italic.woff2`).

## Remix tips

- **Colors:** `theme.ts` — ink `#141414`, red `#D7362B`, yellow `#E2AF00`.
- **Timing:** frame constants are inline and use the global frame number; keep the 30 fps grid when retiming.
- **Background:** gear/palm positions and blur radii are props of the components in `Stage.tsx`.

## Licensing & assets

- Code: MIT (see `LICENSE`).
- Fonts: Inter, Noto Serif SC, Noto Sans SC and Playfair Display are licensed under the SIL Open Font License 1.1 (see `public/fonts/OFL.txt`).
- No footage, imagery, audio or reference frames from the original recording are included. All visuals and demo data are generated in code and are fictional.
- Remotion itself is commercially licensed; review <https://remotion.dev/license> before commercial use.
