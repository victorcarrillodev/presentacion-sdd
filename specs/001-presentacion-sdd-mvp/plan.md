# Plan Técnico 001 — Presentación del Taller de SDD (MVP)

> **Especificación de referencia:** [spec.md](./spec.md)  
> **Documento de gobierno:** [constitution.md](../../docs/constitution.md)

---

## 1. Decisiones de Stack y Arquitectura

En cumplimiento del **Artículo 3** de la Constitución y `AGENTS.md`:

- **Motor de presentación:** **Slidev** (Markdown + Vue 3 + Vite).
- **Tema y estilos:** Tema base oscuro/profesional de Slidev (`default` o `seriph` en modo oscuro) + utilidades **UnoCSS** para maquetación en rejillas, tarjetas y tipografía legible en proyector.
- **Diagramas:** **Mermaid.js** nativo en Slidev para flujos SDD, comparativas y ciclo de vida.
- **QR permanente sin caducidad:** Imagen vectorial estática (`public/qr-repo.svg`) generada localmente de forma determinista hacia `https://github.com/victorcarrillodev/presentacion-sdd` (cero dependencias de servicios externos o acortadores).
- **QA visual y exportación:** `playwright-chromium` para exportar a PDF/PNG y verificar que ninguna diapositiva presente desbordamiento (*overflow*) ni cortes.
- **Gestor de paquetes:** `pnpm` sobre Node.js v24.

---

## 2. Estructura de Carpetas del Proyecto

```text
presentacion-sdd/
├── AGENTS.md
├── docs/
│   └── constitution.md
├── specs/
│   └── 001-presentacion-sdd-mvp/
│       ├── spec.md
│       └── plan.md
├── package.json
├── slides.md                       # Headmatter global e importación modular de páginas
├── pages/
│   ├── 00-apertura-perfil.md       # Portada, perfil del ponente, agenda y QR (10 min)
│   ├── 01-fundamentos-sdd.md       # Capítulos de referencia: clásico, vibe coding, SDD (35 min)
│   ├── 02-artefactos-ecosistema.md # Constitution, Spec/EARS, Plan, Tasks, AGENTS.md, Skills, MCPs (40 min)
│   ├── 03-pausa-preguntas.md       # Pausa intermedia de 5 min (5 min)
│   ├── 04-practica-study-links.md  # Taller práctico guiado: study-links con SDD (80 min)
│   └── 05-cierre-qa.md             # Resumen, Q&A final, redes y QR (10 min)
├── components/
│   ├── ProfileCard.vue             # Tarjeta de perfil profesional y redes sociales
│   ├── QrRepo.vue                  # Contenedor de QR con alto contraste y quiet zone
│   └── CalloutBox.vue              # Caja visual para Concepto / Anti-patrón / Takeaway
└── public/
    └── qr-repo.svg                 # Código QR estático de https://github.com/victorcarrillodev/presentacion-sdd
```

---

## 3. Arquitectura de Módulos y Mapa de Diapositivas (180 min)

### `slides.md` (Punto de entrada)
- Define el *headmatter* global: título del taller, tema, esquema oscuro de alto contraste, configuración de fuentes, `aspectRatio: 16/9`, `lineNumbers: true` y transición sutil.
- Importa los módulos en orden usando la sintaxis `src: ./pages/<archivo>.md` para mantener cada bloque desacoplado y fácil de mantener.

### Bloque Teórico — 85 minutos totales

#### `pages/00-apertura-perfil.md` (10 min)
1. **Slide 1 — Portada:** Título (*Spec-Driven Development: Del Vibe Coding al Software Robusto*), subtítulo para estudiantes de Ingeniería en Sistemas y contexto de taller (3 h).
2. **Slide 2 — Ponente (`ProfileCard.vue`):** Víctor Manuel Carrillo Rojas, Desarrollador Fullstack Freelancer (+5 años), egresado de Universidad UNIVER, proyectos en Ayuntamiento de Tlaquepaque (`ordenamiento.tlaquepaque.gob.mx`, Conciliación Bancaria) y enlaces a GitHub, X, Instagram y Facebook.
3. **Slide 3 — Agenda y Acceso al Repo (`QrRepo.vue`):** Mapa visual de las 3 horas (85 + 5 + 80 + 10 min) y QR estático de gran tamaño hacia el repositorio.

#### `pages/01-fundamentos-sdd.md` (35 min)
*Inspirado en los capítulos del curso de referencia de Brais Moure (`5HaOxAAA5qI`):*
1. **Cap. 1 — Introducción al taller:** Qué vas a aprender hoy aunque nunca hayas usado SDD; expectativa realista al terminar.
2. **Cap. 2 — ¿Qué es Spec-Driven Development?:** Definición sencilla desde cero + analogía ("no construyes una casa sin planos").
3. **Cap. 3 — El flujo de desarrollo clásico:** Diagrama Mermaid (`Requisitos → Diseño → Código → Pruebas → Despliegue`) explicado paso a paso.
4. **Cap. 4 — ¿Qué es *Vibe Coding*?:** Cómo funciona el *prompting ad-hoc*, por qué parece rápido al principio y dónde colapsa en proyectos reales.
5. **Cap. 4 (cont.) — *Vibe Coding* vs. SDD:** Tabla comparativa visual (contexto, mantenibilidad, errores, trabajo en equipo).
6. **Cap. 5 — Los 3 tipos de SDD:** *Spec-First*, *Spec-Anchored* y *Spec-as-Source* (definición breve y ejemplo de uso en tabla/diagrama).

#### `pages/02-artefactos-ecosistema.md` (40 min)
1. **El ciclo de vida SDD:** Diagrama Mermaid (`Constitution → Spec → Plan → Tasks → Implementación y Verificación`).
2. **1. `constitution.md`:** Las reglas innegociables del proyecto (calidad, límites, estilo).
3. **2. `spec.md` (El QUÉ y el POR QUÉ):** Por qué aquí NO va el stack ni el código; qué problema resuelve.
4. **Notación EARS en español:** Plantillas simples (*Ubicuo*, *Cuando [evento]*, *Mientras [estado]*, *Si [error]*) con ejemplos comprensibles para universitarios.
5. **3. `plan.md` y `tasks.md`:** Cómo traducir el QUÉ en decisiones técnicas (`plan`) y pasos pequeños verificables (`tasks`).
6. **4. `AGENTS.md`:** El archivo de instrucciones para que la IA entienda las reglas del repositorio.
7. **5. *Skills* y *MCPs* (nivel básico):**
   - *Skills*: "Recetas" o manuales reutilizables para tareas concretas.
   - *MCPs*: "Conectores" para dar contexto real a la IA (ej. Context7 para documentación actualizada, Playwright para validar visualmente).
8. **Anti-patrones y Takeaway (`CalloutBox.vue`):** Errores típicos al empezar con SDD y resumen antes de la pausa.

### Pausa Intermedia — 5 minutos

#### `pages/03-pausa-preguntas.md` (5 min)
1. **Pausa breve (5 min):** Espacio para dudas rápidas del bloque teórico, estirarse y preparar el entorno para la parte práctica (con `QrRepo.vue` visible).

### Bloque Práctico Guiado (`study-links`) — 80 minutos

#### `pages/04-practica-study-links.md` (80 min)
1. **Presentación del reto `study-links` (10 min):** Qué sistema rápido construiremos (guardar enlaces de estudio por materia/etiqueta, buscar, listar y evitar duplicados o URLs inválidas).
2. **Paso 1 — Constitución mínima (10 min):** Definir 3–4 reglas simples para `study-links` (simplicidad, validación estricta, mensajes claros).
3. **Paso 2 — Aclarar ambigüedades (15 min):** Ejercicio interactivo con los estudiantes haciendo preguntas clave (ej. ¿qué pasa si la URL ya existe?, ¿si está vacía?, ¿búsqueda exacta o parcial?).
4. **Paso 3 — Redactar `spec.md` con EARS (15 min):** Mostrar en slides progresivas (`v-click`) los requisitos `RF-01` a `RF-03` y sus casos límite.
5. **Paso 4 — Del `plan.md` a las `tasks.md` (10 min):** Cómo dividir `study-links` en 4 tareas pequeñas antes de pedir código a la IA.
6. **Paso 5 — Implementación y verificación con IA (15 min):** Cómo dar el prompt correcto referenciando la spec, y cómo validar cada criterio EARS + casos límite.
7. **Cierre de la práctica (`CalloutBox.vue`) (5 min):** Qué cambió frente a pedir "hazme una app de enlaces" con *vibe coding*.

### Cierre y Q&A Final — 10 minutos

#### `pages/05-cierre-qa.md` (10 min)
1. **Resumen del taller:** 4 pasos concretos para aplicar SDD desde hoy en proyectos universitarios.
2. **Preguntas y Respuestas (Q&A) + Contacto (`ProfileCard.vue` + `QrRepo.vue`):** Espacio abierto de 10 minutos con QR permanente y redes sociales visibles.

---

## 4. Diseño de Componentes y Cumplimiento de Calidad

- **Regla de densidad:** Ninguna slide superará 1 idea principal, 5–7 bullets cortos (~6 líneas) o 15 líneas de código visibles (se usará `v-click` o división en 2 slides si hace falta).
- **Notas del orador:** Cada slide de contenido incluirá un bloque `<!-- ... -->` con:
  - Tiempo sugerido (cuya suma total equivale a 180 min).
  - Qué decir y qué enfatizar para estudiantes sin experiencia previa.
  - Indicaciones de recorte opcional si el grupo se atrasa en algún punto.
- **Componentes Vue:**
  - `ProfileCard.vue`: recibe props o muestra datos estructurados con iconos/enlaces limpios y contraste alto.
  - `QrRepo.vue`: envuelve `public/qr-repo.svg` sobre fondo blanco con margen suficiente (*quiet zone*) para lectura fiable desde el fondo del aula.
  - `CalloutBox.vue`: soporta variantes `concept`, `antipattern` y `takeaway` con estilos UnoCSS consistentes.

---

## 5. Estrategia de Verificación (*Quality Gates*)

1. **Inicialización controlada:** Instalar Slidev y `playwright-chromium` en `package.json` (solo después de aprobar este plan y en la fase de implementación/tareas).
2. **Validación de compilación:** Ejecutar `pnpm build` y verificar código de salida `0`.
3. **Validación visual (Playwright):** Exportar las diapositivas a PNG/PDF o inspeccionar en `http://localhost:3030` para confirmar cero *overflow* vertical/horizontal, legibilidad de diagramas Mermaid y escaneabilidad del QR.
4. **Auditoría de notas y tiempos:** Verificar que cada slide de contenido tenga `<!-- ... -->` y que los tiempos acumulados respeten `85 + 5 + 80 + 10 = 180 min`.
