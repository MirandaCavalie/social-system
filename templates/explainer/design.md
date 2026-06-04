# Design System — Explainer Short

> Per-project copy. The master lives at `/shared/design.md`; `scripts/new-video.mjs` overwrites this
> with the master on scaffold. Edit per-video only for one-off overrides.

## Format
- Portrait 9:16 — **1080 × 1920**, 30 fps

## Palette (dark · clean explainer)
| Token          | Hex       | Use                                    |
| -------------- | --------- | -------------------------------------- |
| `--bg`         | `#0D1321` | Scene background                       |
| `--surface`    | `#1D2D44` | Raised panels, code blocks             |
| `--fg`         | `#F0EBD8` | Primary text                           |
| `--muted`      | `#9FB2CE` | Secondary text / labels                |
| `--accent`     | `#FFC300` | Emphasis: key numbers, highlights, CTA |
| `--accent-ink` | `#0D1321` | Text on top of `--accent`              |
| `--stage`      | `#060A12` | Final fade target                      |

## Typography
- Display/headline: `"Inter"` 800 · Body: `"Inter"` 400–600 · Mono/labels: `"JetBrains Mono"` 500
- Headlines 72px+, body 32px+, labels 24px+ · `tabular-nums` on numbers
- Only `Inter` + `JetBrains Mono` auto-embed; other fonts need `.woff2` + `@font-face`.

## Motion
- Entrances 0.3–0.6s, ≥3 eases per scene, first tween offset 0.1–0.3s
- One ambient breathing motion per scene (finite repeat, never `repeat:-1`)
- Crossfade transition between every scene; exit animations only on the final scene

## What NOT to do
- No `Math.random()` / `Date.now()` / fetch — deterministic only
- `class="clip"` + timing attrs on every timed element
- Composition length via `data-duration`, not empty `tl.set()` tweens
- Never animate `<video>` dimensions directly — wrap in a `<div>`
