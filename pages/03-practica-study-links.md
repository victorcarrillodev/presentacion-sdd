---
layout: act-divider
act: Bloque 2 · Práctica guiada (75 min)
image: /illustrations/acto-4-prueba.jpg
alt: Estructura geométrica sólida ensamblada sobre una retícula de plano técnico verificada
---

# Práctica: `study-links`

Construimos un gestor de enlaces de estudio en 8 pasos claros, del setup a la iteración.

<!--
Tiempo: 3 min
Qué decir: Ahora aplicaremos todo en vivo construyendo study-links: un gestor rápido para guardar, listar y buscar enlaces de estudio por materia o etiqueta.
Qué enfatizar: Seguiremos 8 pasos ordenados sin saltarnos ninguno.
-->

---
layout: diagram
---

<span class="slide-kicker">Mapa de la práctica</span>

# El recorrido práctico convierte una idea en código verificado

<div class="my-auto">
  <RutaStudyLinks />
</div>

<!--
Tiempo: 4 min
Qué decir: Aquí está el mapa general que recorreremos hoy, culminando con validación y cómo iterar nuevos cambios.
Qué enfatizar: Cada paso genera un artefacto concreto en el repositorio.
-->

---
layout: statement
---

<span class="slide-kicker">Paso 1 · Setup</span>

# Empezamos definiendo `constitution.md` y `AGENTS.md`

<div class="grid grid-cols-12 gap-7 items-center mt-2">
  <div class="col-span-6 space-y-3">
    <p>Antes de pedir código, fijamos las reglas base y el contexto operativo del agente:</p>

```markdown
# constitution.md
- Cero dependencias innecesarias.
- Validar siempre URL y etiquetas.
- Ningún error silencioso.
- Tests primero en cada tarea.
```

  </div>
  <div class="col-span-6">
    <img
      src="/illustrations/metafora-memoria.jpg"
      alt="Nodo de inteligencia artificial recibiendo contexto ordenado desde un manual estructurado"
      class="w-full max-h-[370px] rounded-2xl border object-cover shadow-lg"
      style="border-color: var(--border);"
    >
  </div>
</div>

<!--
Tiempo: 8 min
Qué decir: Paso 1: setup. Creamos constitution.md con las reglas innegociables y AGENTS.md para que el agente lea esas reglas en cada sesión.
Qué enfatizar: Este paso evita que la IA instale librerías pesadas o ignore validaciones.
-->

---
layout: statement
---

<span class="slide-kicker">Paso 2 · La Spec</span>

# Redactamos `spec.md` con el qué, el por qué y notación EARS

<p class="text-sm mb-3" style="color: var(--muted);">
  EARS restringe el lenguaje natural en cláusulas verificables (Mavin et al., IEEE RE'09) <SourceTag id="S5" />.
</p>

<div class="space-y-3">
  <div class="rounded-xl border p-3.5" style="border-color: var(--accent-border); background-color: var(--surface);">
    <strong style="color: var(--accent);">RF-01 (Guardar):</strong> <em>Cuando</em> llegue una URL válida y una etiqueta, <em>el sistema debe</em> guardarla y confirmar.
  </div>
  <div class="rounded-xl border p-3.5" style="border-color: var(--accent-2-border); background-color: var(--surface);">
    <strong style="color: var(--accent-2);">RF-02 (Errores):</strong> <em>Si</em> la URL está vacía, es inválida o ya existe, <em>entonces el sistema debe</em> rechazarla.
  </div>
  <div class="rounded-xl border p-3.5" style="border-color: var(--accent-border); background-color: var(--surface);">
    <strong style="color: var(--accent);">RF-03 (Consultar):</strong> <em>Cuando</em> el usuario busque por texto o etiqueta, <em>el sistema debe</em> devolver solo coincidencias.
  </div>
</div>

<!--
Tiempo: 10 min
Qué decir: Paso 2: la spec. Describimos el comportamiento exacto en EARS sin mencionar frameworks ni nombres de archivos todavía.
Qué enfatizar: Lean cada requisito: ya es directamente comprobable con una prueba.
-->

---
layout: statement
---

<span class="slide-kicker">Paso 3 · Clarificación</span>

# Preguntar de una en una elimina ambigüedades antes de diseñar

<div class="mt-3 space-y-3">
  <p>Le pedimos al agente que audite nuestra spec buscando huecos y casos límite:</p>
  <ul class="space-y-2.5 pl-5">
    <li v-click><strong>Duplicados:</strong> ¿insensible a mayúsculas en el dominio? → <em>Sí, normalizar URL.</em></li>
    <li v-click><strong>Formato válido:</strong> ¿qué protocolos aceptamos? → <em>Solo <code>http://</code> y <code>https://</code>.</em></li>
    <li v-click><strong>Búsqueda:</strong> ¿coincidencia exacta o parcial? → <em>Parcial sin importar mayúsculas.</em></li>
    <li v-click><strong>Fuera de alcance:</strong> ¿cuentas o nube? → <em>Fuera del MVP.</em></li>
  </ul>
</div>

<!--
Tiempo: 10 min
Qué decir: Paso 3: clarificación. Este paso es el que separa un proyecto limpio de uno lleno de bugs: cerramos cada duda antes de planificar.
Qué enfatizar: Responder cuatro preguntas hoy ahorra horas de depuración mañana.
-->

---
layout: statement
---

<span class="slide-kicker">Paso 4 · Plan técnico</span>

# `plan.md` traduce la spec a arquitectura, módulos y pruebas

<div class="grid grid-cols-12 gap-6 items-center mt-3">
  <div class="col-span-6 space-y-3">
    <CalloutBox type="concept" title="Qué sí decide el plan">
      Lenguaje, estructura de carpetas, almacenamiento local ligero y estrategia de pruebas automatizadas.
    </CalloutBox>
    <p>Se aprueba el plan en <strong>Modo Plan</strong> antes de escribir una sola línea de código.</p>
  </div>
  <div class="col-span-6">

```text
study-links/
├── src/
│   ├── validator.ts   # Valida URL y duplicados
│   ├── store.ts       # Guarda y consulta enlaces
│   └── cli.ts         # Comandos add / list / find
└── tests/
    └── links.test.ts  # Cubre RF-01 a RF-03
```

  </div>
</div>

<!--
Tiempo: 8 min
Qué decir: Paso 4: plan técnico. Ahora sí hablamos del CÓMO: carpetas, responsabilidades y cómo vamos a probar cada requisito.
Qué enfatizar: Un plan claro impide que el agente meta toda la lógica en un solo archivo gigante.
-->

---
layout: statement
---

<span class="slide-kicker">Paso 5 · Tareas (`tasks.md`)</span>

# Dividimos el plan en tareas pequeñas empezando por los tests

<div class="grid grid-cols-12 gap-7 items-center mt-2">
  <div class="col-span-6 space-y-3">

```markdown
- [ ] T1: Tests en rojo de RF-01 a RF-03
- [ ] T2: Implementar validator.ts (RF-02)
- [ ] T3: Implementar store.ts (RF-01, RF-03)
- [ ] T4: Conectar cli.ts y pasar toda la suite
```
    <CalloutBox type="takeaway" title="Regla de tamaño">
      Cada tarea toma 15–20 min y tiene un criterio verificable <em>"Hecho cuando:"</em>.
    </CalloutBox>
  </div>
  <div class="col-span-6">
    <img
      src="/illustrations/metafora-tareas.jpg"
      alt="Secuencia de bloques modulares encajando paso a paso sobre una ruta lineal"
      class="w-full max-h-[370px] rounded-2xl border object-cover shadow-lg"
      style="border-color: var(--border);"
    >
  </div>
</div>

<!--
Tiempo: 8 min
Qué decir: Paso 5: tasks.md. Partimos el trabajo en pasos pequeños ordenados por dependencia, siempre con los tests primero.
Qué enfatizar: Si algo falla en T2, sabes exactamente dónde ocurrió.
-->

---
layout: statement
---

<span class="slide-kicker">Paso 6 · Implementación</span>

# Pedimos al agente una tarea a la vez anclada a la spec

<div class="mt-3 space-y-4">

```text
Lee constitution.md, specs/001-study-links/spec.md y tasks.md.
Ejecuta únicamente T1 y T2.
Respeta RF-02 (URL vacía, formato inválido y duplicados)
y ejecuta la suite de tests al terminar.
```
  <CalloutBox type="concept" title="Por qué funciona mejor">
    El contexto es corto, preciso y verificable; el agente no tiene que adivinar nada fuera de la tarea actual.
  </CalloutBox>
</div>

<!--
Tiempo: 10 min
Qué decir: Paso 6: implementación. Observen la diferencia frente al vibe coding: el prompt señala archivos exactos y limita el alcance a una o dos tareas.
Qué enfatizar (recorte opcional): Si vamos justos de tiempo, ejecutar T1 y T2 en vivo y dejar T3/T4 como ejercicio guiado.
-->

---
layout: statement
---

<span class="slide-kicker">Paso 7 · Validación</span>

# Validamos cada requisito `RF-x` con pruebas y casos límite reales

<div class="grid grid-cols-12 gap-6 items-center mt-3">
  <div class="col-span-6 space-y-2.5">
    <p>No aceptamos un "ya quedó": comprobamos requisito por requisito:</p>
    <ul class="space-y-2 pl-5">
      <li><strong>RF-01:</strong> guarda enlace válido y confirma.</li>
      <li><strong>RF-02:</strong> rechaza vacío, sin <code>https://</code> y duplicado.</li>
      <li><strong>RF-03:</strong> filtra parcial sin importar mayúsculas.</li>
    </ul>
  </div>
  <div class="col-span-6">

```bash
$ bun test
✓ RF-01 guarda URL válida con etiqueta
✓ RF-02 rechaza URL vacía o sin protocolo
✓ RF-02 rechaza enlace duplicado
✓ RF-03 busca sin distinguir mayúsculas
4 pass · 0 fail
```

  </div>
</div>

<!--
Tiempo: 7 min
Qué decir: Paso 7: validación. Recorremos la spec requisito por requisito confirmando que existe una prueba verde que lo respalda.
Qué enfatizar: Sin validación automática, SDD se queda en papel mojado.
-->

---
layout: statement
---

<span class="slide-kicker">Paso 8 · Iteración y cambios</span>

# Para nuevas funciones creamos una nueva spec sin romper lo anterior

<div class="grid grid-cols-12 gap-7 items-center mt-2">
  <div class="col-span-6 space-y-3">
    <p>Cuando el sistema crece (ej. exportar enlaces o eliminar por ID), repetimos el ciclo en <strong>Spec-Anchored</strong>:</p>
    <ul class="space-y-2 pl-5">
      <li>Nueva spec (<code>002-exportar/spec.md</code>).</li>
      <li>Nuevas tareas y nuevos tests.</li>
      <li>La suite anterior garantiza cero regresiones.</li>
    </ul>
  </div>
  <div class="col-span-6">
    <img
      src="/illustrations/iteracion.jpg"
      alt="Ciclo continuo de bloques modulares orbitando un núcleo estable con marcadores de avance"
      class="w-full max-h-[370px] rounded-2xl border object-cover shadow-lg"
      style="border-color: var(--border);"
    >
  </div>
</div>

<!--
Tiempo: 7 min
Qué decir: Paso 8: iteración, cambios y nuevas tareas. Así es como un proyecto evoluciona durante meses sin colapsar: cada cambio entra por una spec y sus tests protegen lo que ya funcionaba.
Qué enfatizar: Este mismo repositorio creció así de la spec 001 a la 003.
-->
