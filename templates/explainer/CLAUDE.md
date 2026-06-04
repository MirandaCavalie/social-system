# HyperFrames Explainer — project

Self-contained 9:16 explainer short. **Invoke the `hyperframes` skill before editing `index.html`.**
Brand/motion rules: `design.md` (this folder). System docs: repo root `CLAUDE.md`.

## Commands
```bash
npm run dev      # live preview (long-running → background it)
npm run check    # lint + validate + inspect — must be clean before render
npm run render   # → renders/<name>.mp4
```

## Structure
- `index.html` — root composition (`data-composition-id="root"`, 3 scenes, one GSAP timeline)
- `compositions/` — sub-compositions referenced via `data-composition-src` (copy from /shared/components)
- `design.md` — brand + motion source of truth
- `assets/` — local media (images/video/audio)

## The 3-scene skeleton in index.html
1. **Intro** — eyebrow + title + subtitle.
2. **Stat/concept** — a `key-stat` count-up or your core idea.
3. **CTA** — closing line + handle, with the only allowed exit (fade `#root`).

Each scene: opaque `.scene` (crossfade cover) → ignored `.bg-layer` glows → `.content` flex.
Edit copy and timings; keep `class="clip"`, the timeline registration, and `data-duration` on `#root`.
