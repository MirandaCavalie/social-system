# Social System — Short-form video factory (HyperFrames)

Monorepo to produce **9:16 educational explainer shorts** with HyperFrames. HTML is the source of
truth for each video; the `hyperframes` skill + CLI handle timing, rendering and validation.

## USE THE SKILLS FIRST
Before writing or editing any composition, invoke the **`hyperframes`** skill (and `gsap`,
`hyperframes-cli`, `hyperframes-media` as needed). They encode framework rules that generic web docs
lack. The full HyperFrames skill bundle is installed under `.agents/skills/` (symlinked to
`.claude/skills/`).

## Repository layout
```
social-system/
├─ shared/
│  ├─ design.md            # MASTER brand/design system (copied into each video)
│  └─ components/          # reusable parametrized sub-compositions (key-stat, bullet-list, …)
├─ templates/
│  └─ explainer/           # complete, lint-clean 3-scene skeleton project
├─ videos/                 # one self-contained HyperFrames project per short
│  └─ 01-example-explainer/ #   ← validated reference (lint+validate+inspect all green)
├─ scripts/
│  ├─ new-video.mjs        # scaffold a new short from templates/explainer
│  └─ render-all.mjs       # batch-render every video to /renders
└─ docs/workflow.md        # the production playbook
```

## Create a new short
```bash
npm run new mi-tema-aqui     # → videos/<NN>-mi-tema-aqui, design.md + skeleton copied in
cd videos/NN-mi-tema-aqui
npm run dev                  # live preview studio (long-running → run in background)
# ...edit index.html with the hyperframes skill...
npm run check                # lint + validate + inspect — MUST be clean before render
npm run render               # → renders/<name>.mp4
```

## Non-negotiable composition rules (see shared/design.md for the full list)
1. `class="clip"` + `data-start` + `data-duration` + `data-track-index` on every timed element.
2. Timelines `gsap.timeline({ paused: true })`, registered as `window.__timelines["<data-composition-id>"]`.
3. Composition length comes from **`data-duration`**, never from empty `tl.set()` tweens.
4. Deterministic only — no `Math.random()` / `Date.now()`; seeded PRNG if randomness is needed.
5. Don't drive media from JS (`video.play()`, `audio.currentTime`) — the framework owns playback.
6. Wrap `<video>` in a `<div>` before animating size/position.
7. Only `Inter` and `JetBrains Mono` auto-embed; other fonts need a `.woff2` + `@font-face`.

## Always validate before declaring done
`npm run check` (lint → validate → inspect). Mark intentional decorative overflow with
`data-layout-ignore`; never silence a real text overflow.
