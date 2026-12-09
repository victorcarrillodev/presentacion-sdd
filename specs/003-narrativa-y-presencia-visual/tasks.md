# Tareas 003 — Narrativa Lineal, Mayor Legibilidad y Ecosistema Visual

> **Especificación:** [spec.md](./spec.md) · **Plan:** [plan.md](./plan.md)

- [x] **T-01 — Actualizar suite de pruebas en rojo (`tests/`)**
  - **Cubre:** `RF-01`, `RF-02`, `RF-03`, `RF-04`
  - **Hecho cuando:** `bun test` falla únicamente por los nuevos módulos, ilustraciones, `ToolsShowcase` y escala tipográfica aún no implementados.
- [x] **T-02 — Generar y optimizar 5 nuevas ilustraciones (`≤ 400 KB`) y actualizar `alt.json`**
  - **Cubre:** `RF-03`, `RNF-02`
  - **Hecho cuando:** Las 14 ilustraciones existen en `public/illustrations/`, pesan `≤ 400 KB` y tienen texto alternativo en `alt.json`.
- [x] **T-03 — Mejorar escala tipográfica (`styles/base.css`), layouts `6/6` y crear `ToolsShowcase.vue`**
  - **Cubre:** `RF-02`, `RF-03`
  - **Hecho cuando:** `tests/diseno.test.ts` pasa al 100% y `ToolsShowcase.vue` muestra las 9 herramientas solo con tokens.
- [x] **T-04 — Redactar los 6 módulos lineales en `pages/` (incluyendo 1 slide por cada tipo de SDD y 8 pasos de `study-links`), actualizar `slides.md` y retirar páginas 002**
  - **Cubre:** `RF-01`, `RF-04`
  - **Hecho cuando:** `bun test` pasa al 100% (180 min exactos, densidad, citas y estructura).
- [x] **T-05 — Compilación, QA visual con Playwright, cierre de Spec 003, commit y push**
  - **Cubre:** `RNF-03`, Criterios de Finalización
  - **Hecho cuando:** `bun test` y `bun run build` pasan con código 0, las capturas PNG muestran texto e imágenes grandes sin *overflow* y el cambio está subido a `origin/main`.
