# Design System — 03 · El caso Ben & Jerry's (DOODLE / hand-drawn)

> Per-video override of the master (`/shared/design.md`). This short uses a **hand-drawn doodle**
> aesthetic: paper background, pencil strokes, marker emphasis, handwritten display type.
> Timing & SYNC anchors are fixed by the voiceover — do not change them.

## Format
- Portrait 9:16 — **1080 × 1920**, 30 fps. VO-driven, D = 26.472s.

## Palette (paper · ink · marker)
| Token        | Hex       | Use                                                  |
| ------------ | --------- | ---------------------------------------------------- |
| `--paper`    | `#F4EFE3` | Background (warm off-white, NOT pure white)          |
| `--paper-2`  | `#EAE3D2` | Texture shade / card fill                            |
| `--ink`      | `#2A2A28` | Primary text + pencil strokes                        |
| `--ink-soft` | `#5E594F` | Secondary text / labels (AA on paper)                |
| `--accent`   | `#E5572B` | Marker red-orange: hand-drawn circle & key strokes   |
| `--hl`       | `#FFD23F` | Highlighter yellow (translucent behind ink text)     |

Contrast rule: emphasized words stay **`--ink`** and get a *marker decoration* (highlight/circle/
scribble) — never color body text in `--accent` (only large headlines/strokes use accent).

## Typography
- **Display / headline / numbers:** `"Caveat"`, 700 — handwritten. Local woff2 (see @font-face below).
- **Body / captions / labels:** `"Inter"`, 400–600 (auto-embedded).
- Headlines 72px+, body 32px+, labels 28px+.

### @font-face (wired in index.html — woff2 already in `fonts/`)
```css
@font-face { font-family:"Caveat"; font-weight:400; font-style:normal;
  src:url("fonts/caveat-400.woff2") format("woff2"); font-display:block; }
@font-face { font-family:"Caveat"; font-weight:700; font-style:normal;
  src:url("fonts/caveat-700.woff2") format("woff2"); font-display:block; }
```
**How the woff2 got here / how to refresh:** Caveat is SIL OFL (free to embed/redistribute).
Pulled from the @fontsource mirror:
```bash
curl -sL -o fonts/caveat-400.woff2 "https://cdn.jsdelivr.net/npm/@fontsource/caveat@5/files/caveat-latin-400-normal.woff2"
curl -sL -o fonts/caveat-700.woff2 "https://cdn.jsdelivr.net/npm/@fontsource/caveat@5/files/caveat-latin-700-normal.woff2"
```
Alternatives in the same spirit: **Patrick Hand** (more upright/legible), **Gloria Hallelujah**,
**Shantell Sans** — same `@fontsource` path, swap the family name.

## Doodle motion language
- **Self-drawing strokes:** SVG paths animated with `stroke-dashoffset` (GSAP) — the 2000→2021
  timeline and the circle around the counter draw themselves. Fully deterministic.
- **Hand-drawn wobble:** a single seeded SVG filter (`feTurbulence seed="7"` + `feDisplacementMap`)
  applied to strokes — deterministic, no rough.js.
- **Marker emphasis (built-in patterns, in moderation):** highlight (yellow sweep), circle
  (hand-drawn ellipse), scribble (wavy underline). ≤3 per video.
- Thin strokes (3px), `stroke-linecap:round`, slight **1–2° rotations** to break rigidity.

## Determinism (non-negotiable)
- No `Math.random()` / `Date.now()`. feTurbulence uses a fixed `seed`. Count-up via GSAP tween.
- If rough.js were used it MUST take a fixed `seed` — but here we avoid it entirely.

## What NOT to do
- No pure `#fff` / `#000` — use `--paper` / `--ink`.
- Don't color small text in `--accent` (fails AA) — decorate with a marker instead.
- Don't touch the VO timing or the `SYNC_2021` / `SYNC_10B` anchors.
- `class="clip"` + timing attrs on every timed element; composition length via `data-duration`.
