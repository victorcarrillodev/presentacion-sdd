# Especificación 003 — Narrativa Lineal, Mayor Legibilidad y Ecosistema Visual

> **Estado:** Implementada / Cerrada (2026-12-09)  
> **Reemplaza a:** [002-rediseno-profesional](../002-rediseno-profesional/spec.md) (histórico)  
> **Documento de gobierno:** [constitution.md](../../docs/constitution.md)

---

## 1. Contexto y Objetivo

### Contexto
La presentación de la Spec 002 estableció la identidad corporativa (grafito, esmeralda, rosa y tipografías locales), pero todavía presentaba saltos narrativos, conceptos que aparecían antes de su glosario y tamaños de texto e imágenes pequeños para un aula universitaria.

### Objetivo
Reestructurar la presentación en una **secuencia pedagógica lineal y coherente** de 180 minutos para estudiantes de Ingeniería en Sistemas sin conocimientos previos, **ampliando la visibilidad del texto y el tamaño de las imágenes**, incorporando **una diapositiva dedicada con referencia visual y ejemplo práctico por cada uno de los 3 tipos de SDD**, desglosando la práctica `study-links` en **8 pasos explícitos** (hasta iteración y cambios), y cerrando con el siguiente nivel (*Skills*, Subagentes, MCPs) y un **escaparate visual de herramientas y agentes**.

---

## 2. Requisitos Funcionales

### RF-01: Secuencia pedagógica lineal (180 min)
*La presentación debe* seguir exactamente esta progresión temática:
1. Portada y título del taller.
2. Sobre mí (perfil profesional y 4 redes con logos blancos).
3. Glosario esencial (para poner en contexto sin asumir vocabulario previo).
4. Qué es el SDD (y relación con el flujo clásico).
5. *Vibe coding*: qué es y por qué no sirve para desarrollar en serio.
6. Los 3 tipos de SDD: vista general + **una diapositiva dedicada por cada tipo** (*Spec-First*, *Spec-Anchored*, *Spec-as-Source*) con referencia visual y ejemplo de flujo o comando.
7. Markdown como idioma común entre humanos y agentes de IA.
8. Cómo se trabaja con SDD: `AGENTS.md`, `specs/` y Modo Plan.
9. Pausa intermedia (5 min) con QR permanente.
10. Práctica guiada `study-links` en 8 pasos claros: Setup (`constitution.md` y `AGENTS.md`) → La Spec → Clarificación → Plan técnico → Tareas (`tasks.md`) → Implementación → Validación → Iteración, cambios y nuevas tareas.
11. El siguiente nivel: *Skills*, Subagentes y MCPs.
12. Herramientas y agentes de uso diario (muestra visual): Codex, ChatGPT, Claude, Pi, OpenCode, Herd Desktop, VS Code, Antigravity y Neovim.
13. Conclusiones, recursos, despedida con redes sociales (logos blancos), QR permanente y referencias verificadas.

### RF-02: Mayor legibilidad tipográfica e imágenes más grandes
- *La presentación debe* utilizar un tamaño de cuerpo legible en proyección (≥ `1.05rem`), evitando texto diminuto en el contenido principal.
- *La presentación debe* mostrar las ilustraciones a un tamaño protagonista y equilibrado (proporción cercana al 50% del lienzo en portada, separadores y slides ilustradas).
- *La presentación debe* incluir una etiqueta temática superior (*kicker*) junto con títulos afirmativos claros.

### RF-03: Cobertura gráfica ampliada
- *La presentación debe* contar con 14 ilustraciones corporativas coherentes (las 9 existentes más 5 nuevas para Glosario, Markdown, Modo Plan, Iteración y Siguiente nivel) y los 6 diagramas SVG a medida.
- *La presentación debe* incluir un componente visual dedicado para mostrar las 9 herramientas/agentes sin muros de texto.

### RF-04: Continuidad de calidad y rigor
- *La presentación debe* mantener el tema corporativo offline (grafito `#111418`, esmeralda `#10B981`, rosa `#F472B6`, contraste WCAG AA), fuentes verificadas (`S1` a `S7`), notas del orador con tiempos que sumen **180 min** y cero desbordamiento visual.

---

## 3. Requisitos No Funcionales
- **RNF-01:** 100% en español (salvo términos técnicos estándar) y 100% funcional sin conexión a internet.
- **RNF-02:** Cada ilustración pesa `≤ 400 KB` y declara texto alternativo.
- **RNF-03:** Ninguna diapositiva presenta texto cortado, solapamientos ni scroll vertical.
