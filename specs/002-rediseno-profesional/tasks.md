# Tareas 002 — Rediseño Profesional de la Presentación del Taller de SDD

> **Especificación:** [spec.md](./spec.md)  
> **Plan:** [plan.md](./plan.md)  
> **Constitución:** [constitution.md](../../docs/constitution.md)

Tareas atómicas (máx. 20–30 min cada una), en orden de dependencia. **Las pruebas van primero:** las tareas T-01 a T-03 deben dejar la suite en rojo antes de crear nada. Se marca `[x]` solo cuando se cumple el "Hecho cuando".

---

## Fase 0 — Pruebas primero (rojo)

- [x] **T-01 — Pruebas de estructura, peso y accesibilidad de imágenes** *(~25 min)*
  - **Cubre:** `RF-02`, `RF-04`, `RF-05`, `RNF-04`, `RNF-05`
  - **Descripción:** Crear `tests/estructura.test.ts` (y `tests/helpers.ts` compartido) con pruebas de existencia de los 7 módulos, los layouts, los 6 diagramas y las 9 ilustraciones, peso ≤ 400 KB por imagen y texto alternativo en toda imagen (`public/illustrations/alt.json`). Se sustituye el antiguo `tests/slides.test.ts`, que cubría la spec 001.
  - **Hecho cuando:** `bun test` se ejecuta y falla únicamente por archivos que aún no existen.

- [x] **T-02 — Pruebas de tokens, contraste y funcionamiento sin conexión** *(~25 min)*
  - **Cubre:** `RF-01`, `RNF-03`, `RNF-04`, `RNF-06`
  - **Descripción:** Crear `tests/diseno.test.ts`: tokens de paleta de la spec, contraste WCAG AA de cada par texto/fondo, ausencia de colores literales fuera de `styles/tokens.css` y de URL externas de fuentes, imágenes o scripts, `fonts.local` en `slides.md` y fuentes empaquetadas desde `@fontsource`.
  - **Hecho cuando:** Las nuevas pruebas existen y fallan porque los tokens y estilos aún no existen.

- [x] **T-03 — Pruebas de contenido: actos, títulos, citas, tiempos y densidad** *(~30 min)*
  - **Cubre:** `RF-02`, `RF-03`, `RF-06`, `RF-07`
  - **Descripción:** Crear `tests/contenido.test.ts`: orden de actos (Problema → Fallo → Método → Prueba), títulos no genéricos (≤ 80 caracteres), citas `<SourceTag id="Sn" />` presentes en la diapositiva de referencias y verificadas en `sources.md`, notas del orador con `Tiempo: N min` por slide, suma de 180 min, densidad (código ≤ 15 líneas, ≤ 7 viñetas, ≤ 90 palabras visibles) y presencia de perfil, 4 redes y QR en apertura, pausa y cierre.
  - **Hecho cuando:** `bun test` falla en las pruebas de contenido y la suite completa queda en rojo de forma controlada. *(Una prueba —perfil con 4 redes y QR— ya pasa porque los componentes actuales lo cumplen; queda como guarda de regresión.)*
  - **Hecho cuando:** `bun test` falla en todas las pruebas de contenido y la suite completa queda en rojo de forma controlada.

---

## Fase 1 — Fuentes verificadas

- [x] **T-04 — Leer las 7 fuentes aprobadas y crear `sources.md`** *(~30 min)*
  - **Cubre:** `RF-03`
  - **Descripción:** Leer el contenido real de S1 a S7 (el mensaje de Karpathy se confirma a mano con el ponente) y crear `specs/002-rediseno-profesional/sources.md` con la fecha de consulta, el estado (verificada o descartada) y la afirmación exacta, en palabras propias, que respalda cada una.
  - **Formato exigido por las pruebas:** una tabla Markdown con una fila por fuente, `| S1 | fuente | afirmación que respalda | verificada |`, donde la **última columna** es el estado (`verificada` o `descartada`).
  - **Hecho cuando:** Cada fuente tiene estado y afirmación respaldada, y ninguna cifra queda sin fuente.

---

## Fase 2 — Tema, layouts y componentes

- [x] **T-05 — Instalar tipografías locales y definir tokens** *(~25 min)*
  - **Cubre:** `RF-01`, `RNF-03`, `RNF-06`
  - **Descripción:** Añadir `@fontsource/space-grotesk`, `@fontsource/inter` y `@fontsource/jetbrains-mono`, crear `styles/tokens.css` y `styles/index.ts`, y declarar `fonts.local` en la configuración global para desactivar la descarga remota.
  - **Hecho cuando:** `bun run build` pasa y las pruebas de tokens y de funcionamiento sin conexión pasan.

- [x] **T-06 — Ajustar paleta por contraste** *(~15 min)*
  - **Cubre:** `RF-01`, `RNF-04`
  - **Descripción:** Fijar los valores de `--surface`, `--text` y `--muted` y corregir cualquier par que no alcance AA.
  - **Hecho cuando:** La prueba de contraste pasa para todos los pares definidos.

- [x] **T-07 — Estilos base y pie de página de identidad** *(~25 min)*
  - **Cubre:** `RF-01`, `RF-07`, `RNF-06`
  - **Descripción:** Crear `styles/base.css` (jerarquía tipográfica, márgenes, línea de acento) y `global-bottom.vue` con el nombre del taller y el número de diapositiva.
  - **Hecho cuando:** Una diapositiva de prueba muestra tipografías, colores y pie correctos en la exportación PNG.

- [x] **T-08 — Layouts `cover` y `statement`** *(~25 min)*
  - **Cubre:** `RF-01`, `RF-02`, `RF-07`
  - **Descripción:** Crear la portada y el layout de título-afirmación con contenido, con espacios controlados.
  - **Hecho cuando:** Ambos layouts existen y se renderizan sin recortes en la exportación PNG.

- [x] **T-09 — Layouts `act-divider` y `diagram`** *(~25 min)*
  - **Cubre:** `RF-02`, `RF-04`, `RF-05`
  - **Descripción:** Crear el separador de acto (ilustración + número + nombre del acto) y el layout de diagrama a pantalla completa.
  - **Hecho cuando:** Ambos layouts existen y se renderizan sin recortes con contenido de prueba.

- [x] **T-10 — Rediseñar `ProfileCard` y `QrRepo`** *(~25 min)*
  - **Cubre:** `RF-01`, `RF-06`, `RNF-02`
  - **Descripción:** Aplicar el nuevo sistema de diseño al perfil (nombre, trayectoria y 4 redes) y al QR (tamaño, contraste y margen de lectura).
  - **Hecho cuando:** Ambos componentes usan solo tokens, y el QR sigue apuntando a `https://github.com/victorcarrillodev/presentacion-sdd`.

- [x] **T-11 — Rediseñar `CalloutBox` y crear `SourceTag`** *(~20 min)*
  - **Cubre:** `RF-01`, `RF-03`
  - **Descripción:** Rediseñar las variantes del callout y crear la marca de cita `[n]` enlazada a la diapositiva de referencias.
  - **Hecho cuando:** Ambos usan solo tokens y `SourceTag` muestra el número de fuente.

---

## Fase 3 — Diagramas SVG a medida

- [x] **T-12 — Diagrama `FlujoClasico`** *(~25 min)*
  - **Cubre:** `RF-04`
  - **Descripción:** Flujo Requisitos → Diseño → Código → Pruebas → Entrega, con el salto que hace el *vibe coding*.
  - **Hecho cuando:** Se renderiza legible a distancia, solo con tokens de color y sin texto cortado.

- [x] **T-13 — Diagrama `VibeVsSdd`** *(~25 min)*
  - **Cubre:** `RF-04`
  - **Descripción:** Dos caminos paralelos: prompt suelto frente a spec → plan → tareas → verificación.
  - **Hecho cuando:** Mismo criterio de legibilidad, tokens y ausencia de recortes.

- [x] **T-14 — Diagrama `TresTiposSdd`** *(~25 min)*
  - **Cubre:** `RF-04`
  - **Descripción:** Spec-first, spec-anchored y spec-as-source sobre una línea de madurez, según lo verificado en `sources.md`.
  - **Hecho cuando:** Mismo criterio y las definiciones coinciden con la fuente S2.

- [x] **T-15 — Diagrama `CicloSdd`** *(~25 min)*
  - **Cubre:** `RF-04`
  - **Descripción:** Constitution → Spec → Plan → Tasks → Implementación, con el bucle de verificación.
  - **Hecho cuando:** Mismo criterio de legibilidad, tokens y ausencia de recortes.

- [x] **T-16 — Diagrama `MapaArtefactos`** *(~25 min)*
  - **Cubre:** `RF-04`
  - **Descripción:** Qué archivo responde qué pregunta: reglas, qué, cómo, pasos y contexto del agente.
  - **Hecho cuando:** Mismo criterio y cada artefacto aparece una sola vez.

- [x] **T-17 — Diagrama `RutaStudyLinks`** *(~25 min)*
  - **Cubre:** `RF-04`, `RF-06`
  - **Descripción:** Recorrido de la práctica paso a paso, de la constitución mínima a la verificación.
  - **Hecho cuando:** Mismo criterio y los pasos coinciden con el contenido de la práctica.

---

## Fase 4 — Ilustraciones

- [x] **T-18 — Plantilla de estilo y portada piloto** *(~25 min)*
  - **Cubre:** `RF-05`
  - **Descripción:** Definir la plantilla de instrucciones común (vectorial-minimalista, grafito, esmeralda, sin texto, logotipos ni personas) y generar solo la ilustración de portada con el subagente `image-generator`.
  - **Hecho cuando:** El ponente aprueba el estilo de la portada. Sin aprobación no se generan las demás.

- [x] **T-19 — Separadores de acto (4)** *(~30 min)*
  - **Cubre:** `RF-05`
  - **Descripción:** Generar las ilustraciones de Problema, Fallo, Método y Prueba con la plantilla aprobada, descartando las que tengan texto ilegible, artefactos o estilo distinto.
  - **Hecho cuando:** Las 4 existen en `public/illustrations/` con estilo coherente con la portada.

- [x] **T-20 — Metáforas (3) e ilustración de cierre** *(~30 min)*
  - **Cubre:** `RF-05`
  - **Descripción:** Generar contrato persona-agente, agente sin memoria y tareas verificadas una a una, más la ilustración de cierre.
  - **Hecho cuando:** Las 4 existen, con estilo coherente y sin texto ni logotipos.

- [x] **T-21 — Optimizar peso y registrar texto alternativo** *(~20 min)*
  - **Cubre:** `RF-05`, `RNF-04`, `RNF-05`
  - **Descripción:** Optimizar las 9 imágenes y registrar el texto alternativo de cada una.
  - **Hecho cuando:** Las pruebas de peso (≤ 400 KB) y de texto alternativo pasan.

---

## Fase 5 — Contenido por módulo

> Cada módulo respeta las notas del orador con tiempo, títulos-afirmación, citas `[n]` solo de fuentes verificadas y los límites de densidad.

- [x] **T-22 — `00-apertura` (10 min)** *(~25 min)*
  - **Cubre:** `RF-01`, `RF-06`, `RF-07`
  - **Descripción:** Portada, ponente (nombre, UNIVER, +5 años, sistemas del Ayuntamiento de Tlaquepaque y 4 redes), agenda de 180 min y QR.
  - **Hecho cuando:** Las pruebas de perfil, QR y notas del módulo pasan.

- [x] **T-23 — `01-acto-1-problema` (15 min)** *(~25 min)*
  - **Cubre:** `RF-02`, `RF-03`, `RF-07`
  - **Descripción:** Separador de acto, la IA que escribe código rápido y el problema de qué le pedimos, con el flujo clásico y el origen del término *vibe coding* (S1).
  - **Hecho cuando:** Las pruebas de títulos, citas y notas del módulo pasan.

- [x] **T-24 — `02-acto-2-fallo` (20 min)** *(~30 min)*
  - **Cubre:** `RF-02`, `RF-03`, `RF-07`
  - **Descripción:** Separador de acto, cómo falla el *vibe coding* y comparativa con SDD, sin cifras sin fuente.
  - **Hecho cuando:** Las pruebas del módulo pasan y ninguna afirmación carece de fuente u opinión declarada.

- [x] **T-25 — `03-acto-3-metodo`, parte A: tipos y ciclo (≈20 min)** *(~30 min)*
  - **Cubre:** `RF-02`, `RF-03`, `RF-04`
  - **Descripción:** Separador de acto, la especificación como contrato, los 3 tipos de SDD (S2) y el ciclo SDD (S3, S4).
  - **Hecho cuando:** Las pruebas del módulo pasan y los diagramas `TresTiposSdd` y `CicloSdd` están integrados.

- [x] **T-26 — `03-acto-3-metodo`, parte B: artefactos y ecosistema (≈20 min)** *(~30 min)*
  - **Cubre:** `RF-02`, `RF-03`, `RF-04`
  - **Descripción:** Constitución, spec (QUÉ y POR QUÉ), EARS con ejemplos en español (S5), `AGENTS.md` (S6), *skills* y MCPs.
  - **Hecho cuando:** El módulo suma 40 min entre ambas partes, las pruebas pasan y `MapaArtefactos` está integrado.

- [x] **T-27 — `04-pausa` (5 min)** *(~15 min)*
  - **Cubre:** `RF-06`
  - **Descripción:** Diapositiva de pausa con aviso de 5 minutos y QR.
  - **Hecho cuando:** La pausa muestra el QR y tiene nota de 5 minutos.

- [x] **T-28 — `05-acto-4-prueba`, parte A: de la idea a la spec (≈40 min)** *(~30 min)*
  - **Cubre:** `RF-02`, `RF-04`, `RF-06`
  - **Descripción:** Separador de acto, reto `study-links`, constitución mínima, preguntas de aclaración y spec con EARS, con `RutaStudyLinks`.
  - **Hecho cuando:** Las pruebas pasan y el recorrido conserva el contenido de la práctica de la 001.

- [x] **T-29 — `05-acto-4-prueba`, parte B: del plan a la verificación (≈40 min)** *(~30 min)*
  - **Cubre:** `RF-02`, `RF-06`
  - **Descripción:** Plan, tareas (con pruebas primero), implementación asistida por IA, verificación de casos límite y cierre que demuestra que el método resolvió el problema del Acto 1.
  - **Hecho cuando:** El módulo suma 80 min entre ambas partes y las pruebas pasan.

- [x] **T-30 — `06-cierre-referencias` (10 min)** *(~25 min)*
  - **Cubre:** `RF-01`, `RF-03`, `RF-06`
  - **Descripción:** Resumen, Q&A, contacto con las 4 redes, QR y diapositiva de referencias con todas las fuentes citadas.
  - **Hecho cuando:** Toda cita `[n]` de la presentación aparece en las referencias y las pruebas de cierre pasan.

- [x] **T-31 — Integrar en `slides.md` y retirar la versión 001** *(~20 min)*
  - **Cubre:** `RF-02`, `RF-06`
  - **Descripción:** Actualizar `slides.md` con los 7 módulos nuevos y eliminar las páginas y estilos de la 001 que ya no se usen.
  - **Hecho cuando:** `slides.md` referencia solo los módulos nuevos y no quedan archivos huérfanos de la 001.

---

## Fase 6 — Verificación final

- [x] **T-32 — Suite completa y compilación** *(~15 min)*
  - **Cubre:** Criterios de finalización 6 y 8
  - **Descripción:** Ejecutar `bun test` y `bun run build`.
  - **Hecho cuando:** Ambos terminan en verde y sin errores.

- [x] **T-33 — QA visual diapositiva por diapositiva** *(~30 min)*
  - **Cubre:** `RF-07`, `RNF-02`, Criterio de finalización 7
  - **Descripción:** Exportar a PNG con Playwright, revisar todas las diapositivas (recortes, solapamientos, legibilidad a distancia, diagramas) y corregir lo que falle.
  - **Hecho cuando:** Ninguna diapositiva presenta desbordamiento o texto cortado, y `bun test` y `bun run build` siguen en verde tras las correcciones.

- [x] **T-34 — Revisión de coherencia y cierre** *(~20 min)*
  - **Cubre:** Criterios de finalización 1 a 5
  - **Descripción:** Revisar la coherencia de estilo entre ilustraciones, diagramas y tema, comprobar la lista de criterios de la spec y dejar el repositorio listo para commit.
  - **Hecho cuando:** Todos los criterios de finalización de la spec se cumplen y el ponente da el visto bueno.
