# Playbook de producción

El flujo de punta a punta para un short. Está pensado para hacerse **con el skill `/hyperframes`** —
no escribas composiciones a mano sin él.

## 0. Antes de empezar
- ¿El tema cabe en 15–30s? Un short = una idea.
- ¿Necesitas voz en off? Usa el skill `hyperframes-media` (`tts` con Kokoro) y luego `transcribe`
  para captions sincronizados.

## 1. Crear el proyecto
```bash
npm run new <tema>
cd "videos/NN-tema"
```
Esto copia el esqueleto de 3 escenas y el `design.md` maestro.

## 2. Guion → escenas
Estructura explainer estándar (gancho → desarrollo → cierre):
1. **Intro (≈5s):** eyebrow + título + una línea de gancho.
2. **Concepto (≈6s):** el dato/idea central. Usa `key-stat` (count-up), `scene-bullets` o `scene-code`
   desde `/shared/components/`.
3. **CTA (≈4s):** cierre + handle. Única escena con animación de salida (fade de `#root`).

## 3. Autoría (con `/hyperframes`)
- Layout primero (estado final estático), luego animación con `gsap.from()`.
- Una escena = un `<section class="scene clip">` con `.bg-layer` (glows, `data-layout-ignore`) y `.content`.
- Escenas opacas + crossfade: la escena entrante cubre a la saliente (sin jump cuts).
- ≥3 eases distintos por escena; primer tween con offset 0.1–0.3s.
- Reutiliza bloques de `/shared/components/` (pega MARKUP + CSS + TIMELINE, ajusta tiempos).

## 4. Validar (obligatorio)
```bash
npm run check     # = lint && validate && inspect
```
- **lint:** estructura (clip, timelines, fuentes auto-embebibles).
- **validate:** contraste WCAG AA + errores de consola.
- **inspect:** overflow de layout. Marca overflow decorativo con `data-layout-ignore`;
  nunca silencies un overflow real de texto — reduce tamaño o agrega `max-width`.

Itera hasta dejarlo limpio. Para overflow dinámico de texto: `window.__hyperframes.fitTextFontSize(...)`.

## 5. Render
```bash
npm run render                       # MP4 1080×1920 30fps (default)
npm run render -- --quality high     # entrega final
npm run render -- --fps 60           # si el movimiento lo pide
```
Para reproducibilidad cross-máquina: `npm run render -- --docker`.

## 6. Lote (varios shorts)
```bash
npm run render:all          # todos
npm run render:all -- 02    # solo los que coincidan
```

## Variables (producción en volumen)
Para generar N variantes del mismo short desde datos, promueve la escena a sub-composición con
`data-composition-variables` + `getVariables()` y renderiza con
`hyperframes render --variables '{...}'` o `--variables-file vars.json`. Ver sección "Variables"
del skill `hyperframes`.

## Checklist de "listo para publicar"
- [ ] `npm run check` limpio (0 errores).
- [ ] Contraste AA en todos los textos.
- [ ] El gancho funciona en los primeros 2s (mira el preview en silencio).
- [ ] Duración total = `data-duration` de `#root`.
- [ ] Handle/CTA correctos.
