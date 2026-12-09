# Plan Técnico 002 — Rediseño Profesional de la Presentación del Taller de SDD

> **Especificación:** [spec.md](./spec.md)  
> **Constitución:** [constitution.md](../../docs/constitution.md) (enmendada el 2026-12-09)  
> **Reemplaza a:** [plan 001](../001-presentacion-sdd-mvp/plan.md)

---

## 1. Decisiones Técnicas

| Tema | Decisión | Cubre |
| :--- | :--- | :--- |
| Motor | **Slidev** (se mantiene) sobre `bun`. | Constitución art. 3 |
| Tema | **Tema propio** local (sin `@slidev/theme-default`): estilos globales, layouts y capas globales de Slidev. | `RF-01`, `RNF-06` |
| Estilos | **UnoCSS** con variables CSS (*design tokens*) definidas en un solo archivo. | `RF-01`, `RNF-06` |
| Tipografía | Paquetes **`@fontsource`** (licencia OFL-1.1, empaquetados en el build, sin Google Fonts): **Space Grotesk** (títulos), **Inter** (cuerpo), **JetBrains Mono** (código). Se declara `fonts.local` en Slidev para desactivar la descarga remota. | `RF-01`, `RNF-03` |
| Diagramas | **Componentes Vue con SVG inline** diseñados a medida, que usan los tokens de color. | `RF-04` |
| Ilustraciones | Imágenes generadas con el subagente `image-generator`, guardadas en `public/` y optimizadas. | `RF-05`, `RNF-05` |
| Mermaid | Solo como borrador o apoyo secundario; no se usa en la versión final. | Constitución art. 2.2 |
| QA | `bun test` (estático) + exportación PNG con Playwright (visual). | Constitución art. 6 |

> [!NOTE]
> Añadir las tres fuentes `@fontsource/*` modifica `package.json`. Está justificado por `RNF-03` (funcionamiento sin conexión) y queda registrado aquí, como exige `AGENTS.md`.

---

## 2. Sistema de Diseño

### 2.1 Tokens

| Token | Valor | Uso |
| :--- | :--- | :--- |
| `--bg` | `#111418` | Fondo |
| `--surface` | `#1A1F26` | Tarjetas y paneles |
| `--text` | `#E8EDF2` | Texto principal |
| `--muted` | `#9AA6B2` | Texto secundario |
| `--accent` | `#10B981` | Acento principal |
| `--accent-2` | `#F472B6` | Acento secundario y alertas |

Los valores exactos de `--surface`, `--text` y `--muted` se validan en las pruebas: cada par texto/fondo debe alcanzar contraste **WCAG AA** (4.5:1; 3:1 para texto grande). Si alguno no cumple, se ajusta el token, no la prueba.

### 2.2 Jerarquía tipográfica

- **Título de diapositiva (afirmación):** Space Grotesk, grande, máximo 2 líneas.
- **Cuerpo:** Inter, tamaño legible desde el fondo del aula.
- **Código y etiquetas técnicas:** JetBrains Mono.

### 2.3 Composición base
Márgenes constantes, título arriba a la izquierda, pie con el nombre del taller y el número de diapositiva, y una línea de acento esmeralda como sello de identidad.

---

## 3. Estructura de Archivos

```text
presentacion-sdd/
├── slides.md                         # Headmatter global + importación de módulos
├── global-bottom.vue                 # Pie de página común (identidad)
├── styles/
│   ├── index.ts                      # Importa fuentes y estilos
│   ├── tokens.css                    # Variables de diseño (paleta y tipografía)
│   └── base.css                      # Estilos globales del tema
├── layouts/
│   ├── statement.vue                 # Título-afirmación + contenido
│   ├── act-divider.vue               # Separador de acto con ilustración
│   ├── diagram.vue                   # Diagrama a pantalla completa
│   └── cover.vue                     # Portada
├── components/
│   ├── ProfileCard.vue               # (se rediseña)
│   ├── QrRepo.vue                    # (se rediseña)
│   ├── CalloutBox.vue                # (se rediseña)
│   ├── SourceTag.vue                 # Marca de cita [n] enlazada a referencias
│   └── diagrams/
│       ├── CicloSdd.vue
│       ├── FlujoClasico.vue
│       ├── VibeVsSdd.vue
│       ├── TresTiposSdd.vue
│       ├── MapaArtefactos.vue
│       └── RutaStudyLinks.vue
├── pages/
│   ├── 00-apertura.md
│   ├── 01-acto-1-problema.md
│   ├── 02-acto-2-fallo.md
│   ├── 03-acto-3-metodo.md
│   ├── 04-pausa.md
│   ├── 05-acto-4-prueba.md
│   └── 06-cierre-referencias.md
├── public/
│   ├── qr-repo.svg                   # (se conserva)
│   └── illustrations/                # 9 ilustraciones optimizadas
├── specs/002-rediseno-profesional/   # spec, plan, tasks, sources.md
└── tests/
    └── slides.test.ts                # (se reescribe para la spec 002)
```

Las páginas y componentes de la versión 001 se eliminan al terminar la migración (reemplazo completo).

---

## 4. Narrativa y Tiempos (180 min)

| Módulo | Contenido | Min | Total |
| :--- | :--- | ---: | ---: |
| `00-apertura` | Portada, ponente, agenda y QR | 10 | |
| `01-acto-1-problema` | La IA escribe código rápido; el problema es qué le pedimos | 15 | |
| `02-acto-2-fallo` | Cómo falla el *vibe coding* y por qué no escala | 20 | |
| `03-acto-3-metodo` | SDD: tipos, ciclo, artefactos, EARS, AGENTS.md, skills y MCPs | 40 | **85** |
| `04-pausa` | Pausa y preguntas rápidas | 5 | **5** |
| `05-acto-4-prueba` | Práctica `study-links` con todo el método | 80 | **80** |
| `06-cierre-referencias` | Resumen, Q&A, contacto, QR y referencias | 10 | **10** |

### Títulos-afirmación (borrador)

| Antes (genérico) | Ahora (afirmación) |
| :--- | :--- |
| ¿Qué es Spec-Driven Development? | La especificación es el contrato con la IA |
| ¿Qué es *Vibe Coding*? | El *vibe coding* acelera el prototipo y frena el producto |
| El flujo de desarrollo clásico | La ingeniería ya separaba pensar de escribir |
| Los 3 tipos de SDD | Una spec puede nacer, vivir o convertirse en el código fuente |
| `AGENTS.md`: memoria para la IA | Cada sesión con un agente empieza sin memoria |

Los títulos definitivos se redactan en las tareas de contenido.

---

## 5. Material Gráfico

### 5.1 Diagramas SVG (6)

| Componente | Muestra | `RF` |
| :--- | :--- | :--- |
| `FlujoClasico` | Requisitos → Diseño → Código → Pruebas → Entrega, con el salto que hace el *vibe coding*. | `RF-04` |
| `VibeVsSdd` | Dos caminos paralelos: prompt suelto frente a spec → plan → tareas → verificación. | `RF-04` |
| `TresTiposSdd` | Spec-first, spec-anchored y spec-as-source sobre una línea de madurez. | `RF-04` |
| `CicloSdd` | Constitution → Spec → Plan → Tasks → Implementación, con el bucle de verificación. | `RF-04` |
| `MapaArtefactos` | Qué archivo responde qué pregunta (reglas, qué, cómo, pasos, contexto del agente). | `RF-04` |
| `RutaStudyLinks` | Recorrido de la práctica, paso a paso. | `RF-04`, `RF-06` |

### 5.2 Ilustraciones (9)

| # | Uso | Idea visual |
| :--- | :--- | :--- |
| 1 | Portada | Plano técnico que se convierte en estructura de código. |
| 2 | Separador Acto 1 (Problema) | Flujo de código brotando sin dirección clara. |
| 3 | Separador Acto 2 (Fallo) | Estructura que se agrieta al crecer. |
| 4 | Separador Acto 3 (Método) | Plano alineado, ordenado, con capas. |
| 5 | Separador Acto 4 (Prueba) | Construcción guiada por el plano. |
| 6 | Metáfora 1 | Contrato entre una persona y un agente de IA. |
| 7 | Metáfora 2 | Un agente que despierta sin memoria y lee su manual. |
| 8 | Metáfora 3 | Tareas pequeñas que se verifican una a una. |
| 9 | Cierre | Camino abierto hacia el siguiente proyecto. |

**Guía de estilo para generarlas:** vectorial-minimalista, fondo grafito, líneas finas, esmeralda como acento principal y rosa como toques puntuales, sin texto, sin logotipos y sin personas reales. Todas se generan con una misma plantilla de instrucciones para asegurar coherencia.

**Presupuesto de peso:** máximo 400 KB por imagen, formato optimizado. Se descarta y regenera cualquier imagen con texto ilegible, artefactos o estilo distinto.

---

## 6. Fuentes y Referencias (propuesta para tu aprobación)

> [!IMPORTANT]
> Las URL responden (HTTP 200), pero solo he leído resúmenes de búsqueda, no las páginas completas. **Ninguna se incluye en la presentación hasta que tú las apruebes y yo lea su contenido.** El plan evita cifras: solo afirmaciones respaldadas por lo que la fuente dice.

| ID | Fuente | Para respaldar | Estado |
| :--- | :--- | :--- | :--- |
| S1 | Karpathy, mensaje que acuñó *vibe coding* (feb. 2025): <https://x.com/karpathy/status/1886192184808149383> | Origen y definición del término. | Pendiente. X responde 200 aunque la URL no exista, **verificar a mano**. |
| S2 | Böckeler, *Understanding Spec-Driven-Development: Kiro, spec-kit, and Tessl* (martinfowler.com): <https://martinfowler.com/articles/exploring-gen-ai/sdd-3-tools.html> | Spec-first / spec-anchored / spec-as-source. | Pendiente |
| S3 | GitHub Spec Kit: <https://github.com/github/spec-kit> | Flujo constitution → spec → plan → tasks. | Pendiente |
| S4 | Kiro, documentación de specs: <https://kiro.dev/docs/specs/> | Requisitos, diseño y tareas como archivos. | Pendiente |
| S5 | Mavin et al., *Easy Approach to Requirements Syntax (EARS)*, IEEE RE 2009, DOI `10.1109/RE.2009.9`, y <https://alistairmavin.com/ears/> | Patrones EARS. | Pendiente |
| S6 | AGENTS.md: <https://agents.md/> | Formato y propósito del archivo. | Pendiente |
| S7 | MoureDev, *hello-sdd* y video del curso (`5HaOxAAA5qI`): <https://github.com/mouredev/hello-sdd> | Referencia pedagógica del taller. | Pendiente |

El resultado de la verificación se guarda en `specs/002-rediseno-profesional/sources.md`, con la fecha de consulta y qué afirmación respalda cada fuente. La diapositiva de referencias se genera solo con las fuentes aprobadas.

---

## 7. Estrategia de Verificación (pruebas primero)

Se reescribe `tests/slides.test.ts` **antes** de cualquier contenido o diseño. Las pruebas deben fallar al inicio.

| Prueba | Verifica | `RF`/`RNF` |
| :--- | :--- | :--- |
| Estructura | Existen los 7 módulos, layouts, 6 diagramas y 9 ilustraciones. | `RF-02`, `RF-04`, `RF-05` |
| Tokens de paleta | Los tokens definen los colores de la spec y no hay colores sueltos fuera de ellos. | `RF-01`, `RNF-06` |
| Contraste | Todos los pares texto/fondo cumplen WCAG AA. | `RNF-04` |
| Offline | No hay URL externas de fuentes, imágenes ni scripts en estilos y páginas. | `RNF-03` |
| Títulos-afirmación | Ningún título coincide con patrones genéricos (`¿Qué es …?`, `Introducción`). | `RF-02` |
| Actos | Hay un separador por acto, en orden Problema → Fallo → Método → Prueba. | `RF-02` |
| Fuentes | Cada cita `[n]` en las páginas existe en la diapositiva de referencias y en `sources.md` como aprobada. | `RF-03` |
| Accesibilidad | Toda imagen tiene texto alternativo. | `RNF-04` |
| Peso | Cada ilustración pesa ≤ 400 KB. | `RNF-05` |
| Tiempos y notas | Notas del orador en cada slide de contenido y suma de 180 min. | `RF-06` |
| Densidad | Límites de líneas de código y de bullets por slide. | `RF-07` |
| Perfil y QR | Perfil, 4 redes y QR en apertura, pausa y cierre; el QR apunta al repositorio. | `RF-06` |

**Pruebas manuales/visuales (QA):** exportación a PNG con Playwright, revisión de cada diapositiva (sin recortes ni solapamientos, diagramas legibles a distancia) y revisión de coherencia de estilo de las ilustraciones.

**Orden de calidad final:** `bun test` → `bun run build` → exportación PNG → revisión visual.

---

## 8. Riesgos y Mitigaciones

| Riesgo | Mitigación |
| :--- | :--- |
| Ilustraciones con estilo inconsistente | Una sola plantilla de instrucciones, revisión una a una, regeneración de las que fallen. |
| Fuente que no respalda lo que se afirma | Lectura directa y aprobación del ponente antes de citar; sin cifras. |
| Contraste insuficiente en proyector | Pruebas de contraste AA y no depender solo del color para significado. |
| Peso excesivo del repositorio | Presupuesto de 400 KB por imagen y formato optimizado. |
| Pérdida del contenido de `study-links` al reescribir | Se conserva el recorrido de la 001 como base y se verifica con pruebas de estructura. |
| Diseño pesado que desborda slides | Layouts con espacios controlados y exportación visual obligatoria. |
