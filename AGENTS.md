# AGENTS.md — Presentación del Curso de SDD (Spec-Driven Development)

## 1. Descripción del Proyecto

Este repositorio contiene el material y la presentación interactiva para un **curso sobre SDD (Spec-Driven Development)**.

El objetivo del proyecto es explicar de forma clara, visual y práctica cómo pasar de *prompting ad-hoc* (*vibe coding*) a un desarrollo guiado por especificaciones:
- Fundamentos de **SDD**: Especificación (`spec`) → Diseño/Plan (`plan`) → Tareas (`tasks`) → Implementación y Verificación.
- Artefactos clave: `AGENTS.md`, especificaciones funcionales/técnicas, criterios de aceptación, contratos y pruebas.
- Uso efectivo de **Skills**, **MCPs**, **Subagentes** y reglas de contexto en flujos asistidos por IA.
- Casos prácticos y demos en vivo aplicables a proyectos reales.

> **Principio rector:** Aplicamos SDD para construir la propia presentación. Antes de redactar diapositivas en masa, definimos la estructura del curso, los objetivos pedagógicos y el guion en `specs/`.

---

## 2. Stack Tecnológico Recomendado

El entorno cuenta con **Node.js (v24)**, **pnpm**, **npm**, **bun** y **Python 3**. Para una presentación técnica moderna y versionable en Git, el stack recomendado es:

- **Framework de presentación:** [Slidev](https://sli.dev/) (Markdown + Vue 3 + Vite). Permite escribir slides en Markdown, incrustar componentes interactivos, código con resaltado (Shiki), transiciones y notas del orador.
- **Diagramas:** **Mermaid.js** (integrado en Slidev) para flujos SDD, arquitecturas y ciclos de vida.
- **Estilos:** **UnoCSS** / Tailwind-compatible utilities (integrado en Slidev).
- **Exportación y QA visual:** **Playwright** (`playwright-chromium`) para exportar a PDF/PNG y verificar visualmente que ninguna diapositiva tenga desbordamiento (*overflow*).
- **Control de versiones:** Git (branches por módulo o feature, commits claros).

### Estructura de Carpetas Propuesta

```text
presentacion-sdd/
├── AGENTS.md               # Contexto, reglas y guía para agentes IA
├── specs/                  # Especificaciones del curso (temario, audiencia, guion por módulo)
├── slides.md               # Punto de entrada principal de Slidev
├── pages/                  # Slides modulares divididas por tema/módulo
├── components/             # Componentes Vue reutilizables (callouts, comparativas, demos)
├── public/                 # Imágenes, diagramas exportados y assets estáticos
├── .agents/
│   ├── skills/             # Skills locales del proyecto (diseño de slides, pedagogía, QA visual)
│   └── rules/              # Reglas específicas por carpeta o tipo de archivo
└── package.json
```

---

## 3. Comandos del Proyecto

### Inicialización (si aún no existe `package.json`)
```bash
pnpm create slidev@latest .
# o instalar dependencias para export a PDF/PNG:
pnpm add -D playwright-chromium
```

### Desarrollo y Construcción
```bash
pnpm dev                    # Levanta el servidor local con hot-reload (por defecto http://localhost:3030)
pnpm build                  # Genera la versión estática lista para desplegar (dist/)
pnpm export                 # Exporta la presentación a PDF (requiere playwright-chromium)
pnpm exec slidev export --format png  # Exporta cada slide como PNG para inspección visual
```

### Validación Rápida
```bash
git status                  # Verificar cambios pendientes
pnpm build                  # Confirmar que no hay errores de compilación/sintaxis en slides o Vue
```

---

## 4. Slash Commands Útiles (Antigravity CLI)

Estos comandos los ejecuta el usuario directamente en el chat para guiar el flujo de trabajo:

- `/plan`: Diseñar paso a paso la estructura de un módulo o la arquitectura de la presentación antes de escribir código.
- `/grill-me`: Hacer una entrevista rápida para alinear decisiones de diseño (audiencia, duración del curso, nivel técnico, estilo visual) antes de empezar.
- `/boost`: Activar análisis profundo y verificación rigurosa para módulos complejos o demos técnicas.
- `/browser`: Consultar documentación actualizada, ejemplos de SDD o previsualizar la presentación en vivo.
- `/teamwork`: Coordinar múltiples agentes en paralelo (ej. uno redactando el guion, otro creando diagramas y otro revisando estilo).
- `/learn`: Guardar correcciones de estilo o preferencias visuales para futuras sesiones.

---

## 5. MCPs (Model Context Protocol) Recomendados

Para potenciar la creación y revisión de la presentación, se recomienda conectar los siguientes MCPs (configurables en `mcp_config.json`):

1. **Context7 MCP:** Obtener documentación actualizada de Slidev, Mermaid, UnoCSS o frameworks usados en los ejemplos de código del curso.
2. **Playwright MCP (o Browser):** Navegar por `http://localhost:3030`, avanzar diapositiva por diapositiva, tomar capturas de pantalla y detectar texto cortado, solapamientos o problemas de contraste.
3. **Git / GitHub MCP:** Gestionar issues por módulo, revisar diffs y preparar el repositorio para que los alumnos puedan clonarlo.

---

## 6. Skills y Subagentes

### Capacidades Integradas Disponibles
- **`image-generator` (subagente):** Generar portadas, ilustraciones conceptuales o fondos minimalistas para módulos clave.
- **`research` (subagente):** Investigar buenas prácticas de SDD, herramientas del ecosistema y referencias sin saturar el contexto principal.
- **`agy-customizations` (skill):** Guía oficial para crear y organizar nuevas skills, reglas o MCPs dentro de `.agents/`.

### Skills Locales Recomendadas para Crear en `.agents/skills/`
1. **`slide-authoring` (`.agents/skills/slide-authoring/SKILL.md`):**
   - Reglas de densidad visual: máximo 1 idea principal por slide, ~5–7 bullets cortos, evitar muros de texto.
   - Uso obligatorio de notas del orador (`<!-- ... -->`) con el guion hablado y tiempos estimados.
   - Preferir diagramas Mermaid o comparativas visuales frente a párrafos largos.
2. **`sdd-curriculum` (`.agents/skills/sdd-curriculum/SKILL.md`):**
   - Plantilla pedagógica por módulo: *Problema → Concepto SDD → Artefacto/Ejemplo real → Anti-patrón común → Ejercicio/Takeaway*.
3. **`visual-qa` (`.agents/skills/visual-qa/SKILL.md`):**
   - Checklist para revisar las slides exportadas/renderizadas (legibilidad, contraste, tamaño de fuente en bloques de código y ausencia de scroll vertical).

---

## 7. Reglas para los Agentes

- **Contexto obligatorio antes de editar:** Lee `docs/constitution.md` y la especificación activa en `specs/` antes de tocar código, componentes Vue o slides.
- **Sin dependencias ni cambios de formato implícitos:** No añadas dependencias en `package.json` ni cambies el formato o stack de la presentación (Slidev, Mermaid, UnoCSS) sin haber actualizado antes la spec correspondiente.
- **Protección de especificaciones:** No modifiques archivos dentro de `specs/` ni `docs/constitution.md` salvo petición explícita del usuario.
- **Idioma:** Todo el contenido de la presentación, notas del orador y documentación del proyecto se redacta en **español** (salvo términos técnicos estándar como *Spec-Driven Development*, *Prompt*, *Workflow*, *CLI*, etc.).
- **Claridad visual ante todo:** Ninguna slide debe sobrecargarse. Si un tema requiere más de 6 líneas o más de 15 líneas de código, divídelo en dos slides o usa `v-click` / pasos progresivos.
- **Notas del orador:** Toda slide de contenido debe incluir notas del orador en comentario HTML (`<!-- ... -->`) explicando qué decir y qué enfatizar.
- **Ejemplos verificables:** Los fragmentos de código, archivos `AGENTS.md` de ejemplo y comandos mostrados en el curso deben ser realistas y consistentes entre sí.
- **No improvisar sin spec:** Antes de generar un módulo nuevo de slides, revisa primero su especificación/índice en `specs/`.
