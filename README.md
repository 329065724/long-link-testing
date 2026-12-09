# Long Link Testing — motion graphics replica (Remotion)

A frame-by-frame rebuild of the Motion Face recording **"8月27日 (2)(1)-15"**, a 16:9 motion-graphics insert: an oversized Songti title blurs into focus, a leaderboard slides in, two score cells get highlighted in yellow, while white subtitles change at the bottom.

- **Composition:** `LongLinkTest` — 1920×1080, 30 fps, 240 frames (8.0 s)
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

## Timeline (30 fps)

| Frames | Time | Content |
| --- | --- | --- |
| 0 – 16 | 0.00–0.53 s | Giant "长链路测试" blurs into focus (26 px → 0), red "Long link testing" slides in |
| 16 – 42 | 0.53–1.40 s | Intro holds, dotted anchor line grows |
| 42 – 58 | 1.40–1.93 s | Intro blurs/fades out; "SWE Marathon长链路测试" comes in |
| 56 – 90 | 1.87–3.00 s | Rows stagger in: Kimi K3 → Fable 5 → GPT-5.6Sol |
| 100 – 114 | 3.33–3.80 s | Yellow blocks wipe across the 42.0 / 35.0 cells |
| 114 – 240 | 3.80–8.00 s | Table holds; background drifts, subtitles change |

Subtitles: `在这项长链路的测试里边` → `K3拿了42分` → `比Fable 5的35分高出了7分` → `也就是说` → `K3赢的不只是页面做的好不好看`.

## Project layout

```
src/
  index.ts     registerRoot
  Root.tsx     Composition definition
  LongLink.tsx composition wrapper (scaling + layer order)
  Stage.tsx    blurred studio background: gears, palms, vignette, grain, slow camera push
  Intro.tsx    oversized serif title + red italic line + dotted anchor
  Table.tsx    heading, divider, rows, yellow highlight wipes
  Subs.tsx     subtitle stack with crossfades
  fonts.tsx    FontGate (FontFace + delayRender/continueRender)
  theme.ts     sizes, palettes, easing helpers
public/
  fonts/       Inter, Noto Serif SC, Noto Sans SC, Playfair Display (subset woff2)
  textures/    grain.png (generated noise tile)
```

## How it works

- Every layer is a pure function of the current frame: `ramp`, `eased`, `lerp`, and a slow sine drift. No CSS animation, timers, or unseeded randomness.
- The background is drawn in code: metallic gear SVGs with blur, blurred palm silhouettes, corner vignettes, a generated grain tile, plus a gentle camera push (scale 1.0 → 1.1 over the 8 s).
- Fonts load through the FontFace API from `staticFile()` inside `FontGate`; Chinese fonts are Google-Fonts subsets created with the `text=` parameter, so the repo stays small and rendering is deterministic on any machine.
- The composition scales from a 1920×1080 base (`scale = width / W`) if you change the output width.

## Remix tips

- **Copy:** edit the strings in `Intro.tsx` (title, red line), `Table.tsx` (`ROWS`), and `Subs.tsx` (`SUBS`).
- **Timing:** frame constants are inline and use the global frame number; keep the 30 fps grid when retiming.
- **Colors:** `theme.ts` — ink `#141414`, red `#D7362B`, yellow `#E2AF00`.
- **Background:** gear/palm positions and blur radii are props of the components in `Stage.tsx`.
- **Fonts:** if you add Chinese characters, regenerate the subsets with the same Google Fonts `text=` trick or bundle a full CJK font.

## Licensing & assets

- Code: MIT (see `LICENSE`).
- Fonts: Inter, Noto Serif SC, Noto Sans SC and Playfair Display are licensed under the SIL Open Font License 1.1 (see `public/fonts/OFL.txt`).
- No footage, imagery, audio or reference frames from the original recording are included. All visuals are drawn in code.
- Remotion itself is commercially licensed; review <https://remotion.dev/license> before commercial use.
