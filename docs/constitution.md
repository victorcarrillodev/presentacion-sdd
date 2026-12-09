# Constitución del Proyecto — Presentación del Curso de SDD

> **Estado:** Vigente  
> **Ámbito:** Todo el repositorio `presentacion-sdd` (especificaciones, diapositivas, componentes, scripts, recursos y documentación).

Esta Constitución establece los principios rectores, restricciones técnicas, estándares pedagógicos y puertas de calidad (*quality gates*) que gobiernan el desarrollo de la presentación interactiva del curso sobre **Spec-Driven Development (SDD)**. Toda especificación (`specs/`), plan, tarea y diapositiva debe cumplir con este documento.

---

## Artículo 1. Propósito y Visión

1. **Objetivo del producto:** Construir una presentación técnica interactiva, clara y práctica que enseñe a pasar del *prompting ad-hoc* (*vibe coding*) al desarrollo guiado por especificaciones (**SDD**).
2. **Dogfooding (Coherencia metodológica):** Este proyecto se construye aplicando estrictamente SDD. El propio repositorio servirá como caso de estudio vivo y verificable durante el curso.

---

## Artículo 2. Principios Rectores (Innegociables)

### 2.1 Spec-First (Nada se implementa sin especificación)
- Ningún módulo de diapositivas ni componente complejo se redacta de forma improvisada.
- Todo contenido debe derivar de una especificación aprobada en `specs/` (objetivos pedagógicos, audiencia, duración, guion y criterios de aceptación).

### 2.2 Claridad Visual y Densidad Controlada
- **Una idea principal por diapositiva.**
- Máximo **5 a 7 puntos cortos** (*bullets*) o **6 líneas de texto** por slide; evitar muros de texto.
- Bloques de código limitados a **~15 líneas visibles**. Si un ejemplo requiere más, se divide en varias slides o se revela progresivamente con `v-click`.
- Priorizar **diagramas a medida (SVG/Vue)**, ilustraciones, tablas comparativas y esquemas visuales frente a párrafos explicativos. Mermaid.js queda como opción secundaria para esquemas simples o borradores.

### 2.3 Pedagogía Orientada a la Práctica
Cada módulo del curso debe seguir una progresión clara:
1. **Problema real** (dolor del *vibe coding* o flujo actual).
2. **Concepto SDD** (el principio o artefacto que lo resuelve).
3. **Artefacto / Ejemplo concreto** (código, `AGENTS.md`, `spec.md`, flujo real).
4. **Anti-patrón común** (qué evitar).
5. **Ejercicio o Takeaway** (qué se lleva el alumno para aplicar mañana).

### 2.4 Notas del Orador Obligatorias
- Toda diapositiva de contenido debe incluir notas del orador en comentarios HTML (`<!-- ... -->`) con:
  - El guion o ideas clave a comunicar verbalmente.
  - Énfasis recomendados y transiciones hacia la siguiente slide.
  - Tiempo estimado cuando corresponda.

### 2.5 Verificabilidad y Realismo
- Todos los fragmentos de código, comandos CLI, estructuras de archivos (`AGENTS.md`, `specs/`, skills) y flujos mostrados deben ser **realistas, ejecutables o consistentes entre sí**.
- Prohibido mostrar ejemplos inventados que contradigan el stack o las convenciones del propio repositorio.

---

## Artículo 3. Stack Tecnológico y Arquitectura

1. **Motor de presentación:** **Slidev** (Markdown + Vue 3 + Vite).
2. **Diagramas e ilustraciones:** diagramas a medida en **SVG/componentes Vue** e ilustraciones en `public/`. **Mermaid.js** (integrado en Slidev) se permite como opción secundaria.
3. **Estilos y tema:** **UnoCSS** / utilidades compatibles con Tailwind, más un **tema visual propio** (paleta, tipografías locales y estilos globales definidos en un solo lugar). Las fuentes e imágenes deben estar disponibles sin conexión.
4. **QA Visual y Exportación:** **Playwright** (`playwright-chromium`) para exportar a PDF/PNG y validar renderizado.
5. **Gestor de paquetes:** `bun` (con Node.js v24 disponible para Slidev).
6. **Estructura modular obligatoria:**
   - `docs/`: Documentación de gobierno del proyecto (incluyendo esta Constitución).
   - `specs/`: Especificaciones funcionales, pedagógicas y guiones por módulo.
   - `slides.md`: Punto de entrada principal que importa los módulos.
   - `pages/`: Diapositivas modulares organizadas por tema o módulo.
   - `components/`: Componentes Vue 3 reutilizables (comparativas, callouts, demos).
   - `public/`: Imágenes, diagramas estáticos y recursos multimedia.
   - `.agents/`: Skills y reglas locales para agentes de IA.

---

## Artículo 4. Idioma y Estilo de Redacción

1. **Idioma principal:** Todo el contenido de las diapositivas, notas del orador, especificaciones y documentación se redacta en **español**.
2. **Excepciones terminológicas:** Se mantienen en inglés los términos técnicos estándar de la industria cuando su traducción reste claridad (por ejemplo: *Spec-Driven Development*, *vibe coding*, *prompt*, *workflow*, *CLI*, *MCP*, *subagent*, *skill*).
3. **Tono:** Directo, técnico, didáctico y pragmático. Sin relleno retórico.

---

## Artículo 5. Flujo de Trabajo SDD del Proyecto

El ciclo de vida para añadir o modificar cualquier módulo sigue estrictamente estas fases:

1. **Especificar (`specs/`):** Definir alcance, objetivos de aprendizaje, público objetivo y estructura de slides del módulo.
2. **Planificar:** Decidir qué slides van en `pages/`, qué diagramas Mermaid se necesitan y si se requieren componentes Vue nuevos en `components/`.
3. **Implementar:** Redactar las slides en Markdown respetando los límites de densidad visual y añadiendo notas del orador.
4. **Verificar (Quality Gates):** Ejecutar compilación y revisión visual antes de dar por terminado el módulo.

---

## Artículo 6. Puertas de Calidad (*Quality Gates*)

Ningún cambio o módulo se considera completo hasta superar estas validaciones:

1. **Build limpio:** `bun run build` debe finalizar sin errores de sintaxis Markdown, Vue o Vite.
2. **Cero desbordamiento (*No Overflow*):** Ninguna diapositiva puede presentar texto cortado, scroll vertical no intencionado o solapamiento de elementos al renderizarse (verificable mediante `bun run export` / exportación PNG con Playwright o inspección en navegador).
3. **Legibilidad y contraste:** Los bloques de código, diagramas Mermaid y textos deben mantener contraste y tamaño de fuente legibles en proyección.
4. **Cumplimiento de notas:** Toda slide de contenido cuenta con su bloque `<!-- ... -->` de notas del orador.
5. **Coherencia con `specs/`:** El contenido implementado coincide con los objetivos y la estructura definidos en su especificación correspondiente.

---

## Artículo 7. Gobernanza y Enmiendas

1. **Precedencia:** En caso de conflicto entre una diapositiva, un componente o una instrucción puntual y esta Constitución, prevalece esta Constitución (salvo actualización explícita y consensuada de la misma).
2. **Enmiendas:** Cualquier cambio a estos principios debe quedar reflejado en `docs/constitution.md` con un motivo claro, manteniendo la coherencia con `AGENTS.md`.
3. **Contexto para Agentes:** `AGENTS.md` actúa como guía operativa diaria para los agentes de IA y debe permanecer alineado con los principios definidos en este documento.

### Registro de enmiendas

| Fecha | Cambio | Motivo |
| :--- | :--- | :--- |
| 2026-12-09 | Arts. 2.2 y 3: diagramas a medida (SVG/Vue) y tema visual propio; Mermaid pasa a opción secundaria. | Spec 002 (rediseño profesional): la versión inicial se percibía poco madura. |
| 2026-12-09 | Arts. 3 y 6: `pnpm` sustituido por `bun`. | El proyecto migró a `bun`; la constitución estaba desactualizada. |
