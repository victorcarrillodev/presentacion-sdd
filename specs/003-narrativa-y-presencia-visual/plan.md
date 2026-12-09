# Plan Técnico 003 — Narrativa Lineal, Mayor Legibilidad y Ecosistema Visual

> **Especificación:** [spec.md](./spec.md)  
> **Constitución:** [constitution.md](../../docs/constitution.md)

## 1. Módulos y Tiempos (180 min exactos)

| Módulo | Contenido | Min |
| :--- | :--- | ---: |
| `pages/00-apertura-glosario.md` | Portada, Sobre mí, Ruta + QR, Glosario (2 slides) | 15 |
| `pages/01-fundamentos-sdd.md` | Qué es SDD, Flujo clásico, Vibe coding (qué es + por qué falla), 3 Tipos (vista + 1 slide c/u con ejemplo/CLI), Markdown, Cómo se trabaja (`AGENTS.md`, `specs/`, Modo Plan) | 55 |
| `pages/02-pausa.md` | Pausa intermedia y preguntas rápidas + QR | 5 |
| `pages/03-practica-study-links.md` | Práctica `study-links` en 8 pasos claros (Setup → Spec → Clarificación → Plan → Tasks → Implementación → Validación → Iteración) | 75 |
| `pages/04-siguiente-nivel.md` | Skills, Subagentes y MCPs | 15 |
| `pages/05-herramientas-cierre.md` | Escaparate visual de herramientas (`ToolsShowcase`), Conclusiones y recursos, Despedida + QR, Referencias | 15 |
| **Total** | | **180** |

## 2. Mejoras Visuales y Componentes
- `styles/base.css`: subir cuerpo base a `1.1rem`, `h1` a `2.1rem`, tablas a `0.98rem`, código a `0.95rem`, y añadir `.slide-kicker`.
- `layouts/cover.vue` y `layouts/act-divider.vue`: cambiar rejilla `7/5` → `6/6` para imágenes más grandes.
- `components/ToolsShowcase.vue`: rejilla visual 3×3 con logos/monogramas en blanco para Codex, ChatGPT, Claude, Pi, OpenCode, Herd Desktop, VS Code, Antigravity y Neovim.
- 5 nuevas ilustraciones en `public/illustrations/`: `glosario.jpg`, `markdown.jpg`, `modo-plan.jpg`, `iteracion.jpg`, `siguiente-nivel.jpg` (total 14, `≤ 400 KB`).

## 3. Verificación (TDD primero)
1. Actualizar `tests/` (`helpers.ts`, `estructura.test.ts`, `diseno.test.ts`, `contenido.test.ts`) en rojo.
2. Implementar activos, estilos, componentes y los 6 módulos; retirar páginas de la Spec 002.
3. Verificar `bun test` (`0 fail`), `bun run build` y exportación PNG con Playwright.
