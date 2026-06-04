# Social System 🎬

Fábrica de **videos short-form** (explainers educativos, 9:16) construida sobre
[HyperFrames](https://hyperframes.heygen.com): el HTML es la fuente de verdad de cada video y el
CLI se encarga de animación, validación y render a MP4.

```
┌─ shared/        diseño maestro + componentes reutilizables
├─ templates/     esqueleto de short (3 escenas, lint-clean)
├─ videos/        un proyecto HyperFrames self-contained por short
├─ scripts/       crear shorts nuevos · render en lote
└─ docs/          el playbook de producción
```

## Requisitos
- Node ≥ 22 · FFmpeg en el PATH · (Chrome lo gestiona HyperFrames)
- Skills de HyperFrames instalados: `npx skills add heygen-com/hyperframes` ✅ (ya hecho)

## Empezar un short
```bash
npm run new interes-compuesto      # → videos/02-interes-compuesto (auto-numerado)
cd "videos/02-interes-compuesto"
npm run dev                        # preview en vivo (déjalo corriendo)
#  …edita index.html con el skill /hyperframes…
npm run check                      # lint + validate + inspect  (debe quedar limpio)
npm run render                     # → renders/<name>.mp4
```

## Comandos del sistema (raíz)
| Comando                          | Qué hace                                             |
| -------------------------------- | --------------------------------------------------- |
| `npm run new <nombre>`           | Crea un short nuevo desde `templates/explainer`     |
| `npm run new -- --list`          | Lista los shorts existentes                         |
| `npm run new -- --sync-design`   | Copia `shared/design.md` a todos los videos         |
| `npm run render:all`             | Renderiza todos los shorts a `/renders`             |
| `npm run render:all -- 02 05`    | Renderiza solo los que coincidan                    |

## Reglas de oro (resumen — ver `shared/design.md`)
- `class="clip"` + `data-start` + `data-duration` + `data-track-index` en cada elemento temporizado.
- Timeline `gsap.timeline({ paused: true })`, registrado como `window.__timelines["root"]`.
- Duración de la composición vía **`data-duration`**, nunca con `tl.set()` vacíos.
- Determinista: sin `Math.random()` / `Date.now()`.
- No manejes media desde JS (`video.play()`); el framework la controla.
- Envuelve `<video>` en un `<div>` antes de animar tamaño/posición.
- Solo `Inter` y `JetBrains Mono` se auto-embeben; otras fuentes necesitan `.woff2` + `@font-face`.

## Referencia
`videos/01-example-explainer/` — explainer de ejemplo sobre el interés compuesto, con
`lint + validate + inspect` en verde. Úsalo como patrón de oro.

## Skills disponibles
`hyperframes` (autoría) · `hyperframes-cli` (dev loop) · `hyperframes-media` (TTS/transcripción/fondo) ·
`gsap` · `hyperframes-registry` · `website-to-hyperframes` · y más, bajo `.agents/skills/`.
Invoca el relevante **antes** de escribir o editar composiciones.
