# Design System — Social System · Explainer Shorts

> Source of truth for brand, color, type and motion. The `hyperframes` skill reads this
> file automatically and must use these exact values. Master copy lives in `/shared/design.md`.

## Format
- Portrait 9:16 — **1080 × 1920**, 30 fps
- Built for mobile feeds (Reels / TikTok / Shorts): large type, high contrast, fast reads.

## Palette (dark · clean explainer)
| Token        | Hex       | Use                                            |
| ------------ | --------- | ---------------------------------------------- |
| `--bg`       | `#0D1321` | Scene background (deep navy)                   |
| `--surface`  | `#1D2D44` | Raised panels, code blocks                     |
| `--fg`       | `#F0EBD8` | Primary text (warm off-white)                  |
| `--muted`    | `#9FB2CE` | Secondary text / labels                        |
| `--accent`   | `#FFC300` | Emphasis: key numbers, highlights, CTA         |
| `--accent-ink` | `#0D1321` | Text placed on top of `--accent`             |
| `--stage`    | `#060A12` | Behind-the-scene void (final fade target)      |

One accent hue only (amber). Same background across every scene.

## Typography
- **Display / headline:** `"Inter"`, 800 (tight tracking `-0.02em`)
- **Body:** `"Inter"`, 400–600
- **Mono / labels / code:** `"JetBrains Mono"`, 500
- Headlines 72px+, body 32px+, labels 24px+ (rendered-video legibility)
- `font-variant-numeric: tabular-nums` on any number column / counter
- **Auto-embed gotcha:** only `Inter` and `JetBrains Mono` are auto-resolved by this CLI version
  (v0.6.71) — `lint` confirmed. Other families (Space Grotesk, Syne, Sora…) fall back to a generic
  font and trigger `font_family_without_font_face`. To use an expressive display font, drop its
  `.woff2` in `fonts/` and add an `@font-face` rule pointing to it.
- Headlines 72px+, body 32px+, labels 24px+ (rendered-video legibility)
- `font-variant-numeric: tabular-nums` on any number column / counter

## Motion
- Entrances 0.3–0.6s; vary eases (≥3 per scene): `power3.out`, `expo.out`, `back.out`, `power2.out`
- Offset the first tween 0.1–0.3s (never t=0)
- One ambient motion per scene (breathing glow / slow drift) — finite repeat, never `repeat: -1`
- A transition between **every** scene — no jump cuts (here: opaque-scene crossfade + slide)
- Exit animations **only** on the final scene

## Corners & depth
- Panels / cards: `border-radius: 28px`
- Depth via soft amber radial glows — not heavy drop-shadows
- Avoid full-screen linear gradients on dark bg (H.264 banding) — use radial glows or solid + localized glow

## What NOT to do
- No `Math.random()` / `Date.now()` / network fetches — deterministic only
- No gradient text, no neon cyan-on-dark, no left-edge accent stripes
- No pure `#000` / `#fff` — use `--stage` / `--fg`
- Never animate `<video>` width/height/top/left — wrap the video in a `<div>` and animate the wrapper
- Every timed element needs `class="clip"` + `data-start` + `data-duration` + `data-track-index`
- Set composition length with `data-duration`, never with empty `tl.set()` tweens
