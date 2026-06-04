# Shared components — explainer building blocks

Reusable **scene snippets** that follow the validated pattern in
`videos/01-example-explainer` (lint + validate + inspect all green). Each file holds two parts:

1. **`<!-- MARKUP -->`** — a `<section class="scene clip">…</section>` to paste inside `#root`.
2. **`<!-- TIMELINE -->`** — the GSAP tweens to paste into the timeline, plus the CSS the scene needs.

## How to use (hybrid model)
1. Paste the MARKUP block into your `index.html` inside `<div id="root">`.
2. Set its `data-start`, `data-duration` and a unique `data-track-index`.
3. Give the `<section>` a unique `id` and a `z-index` class (`.s1/.s2/.s3…`) so later scenes cover earlier ones.
4. Paste the TIMELINE tweens, shifting every position to your scene's start time.
5. Paste the CSS block into `<style>` (once per class set).
6. Run `npm run check` — fix any overflow; mark decorative overflow with `data-layout-ignore`.

> Why snippets and not `data-composition-src` sub-comps? Snippets share the root timeline and are the
> exact structure we validated. When you need a parametrized, multi-instance unit (e.g. 3 pricing cards
> from data), promote it to a sub-composition with `data-composition-variables` + `getVariables()` —
> see the `hyperframes` skill "Variables" section — and `npm run check` after wiring.

## Catalog
| File                 | What it is                              |
| -------------------- | --------------------------------------- |
| `scene-bullets.html` | 3-point list with staggered entrances   |
| `scene-code.html`    | Mono code block, line-by-line reveal     |

Add more with the `hyperframes` skill — keep them in this folder and update this table.
All blocks assume the brand tokens from `/shared/design.md` are defined in `:root`.
