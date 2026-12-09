# El ciclo de vida SDD

```mermaid
flowchart LR
  C["1. Constitution"] --> S["2. Spec"]
  S --> P["3. Plan"]
  P --> T["4. Tasks"]
  T --> I["5. Código + Tests"]
```

<div class="mt-6 grid grid-cols-2 gap-4 text-sm">
  <CalloutBox type="concept" title="Separación de responsabilidades">
    Cada documento responde una pregunta distinta antes de escribir una sola línea de código.
  </CalloutBox>
  <CalloutBox type="takeaway" title="Regla de oro">
    Si algo no está claro en la <strong>Spec</strong>, se pregunta antes de pasar al <strong>Plan</strong>.
  </CalloutBox>
</div>

<!--
Tiempo: 5 min
Qué decir: Este es el mapa completo que usaremos en todo proyecto SDD. Son 5 pasos cortos y ordenados.
Qué enfatizar: No es burocracia; son archivos pequeños que evitan horas de corregir errores de la IA.
-->

---

# 1. `constitution.md`: Las reglas del proyecto

<div class="mt-5 space-y-3 text-sm text-slate-200">
  <p>Define los principios <strong>innegociables</strong> que aplican a todo el repositorio:</p>
  <ul class="space-y-2">
    <li v-click><strong>Propósito y visión:</strong> qué busca el producto.</li>
    <li v-click><strong>Estándares de calidad:</strong> qué debe cumplirse siempre (tests, legibilidad, idioma).</li>
    <li v-click><strong>Restricciones técnicas:</strong> herramientas permitidas y límites claros.</li>
  </ul>
  <div v-click class="pt-2">
    <CalloutBox type="concept" title="En una frase">
      La <code>constitution.md</code> es la "ley base" que ninguna feature puede romper.
    </CalloutBox>
  </div>
</div>

<!--
Tiempo: 5 min
Qué decir: La constitución se escribe una sola vez al inicio del proyecto y se consulta siempre. Por ejemplo, en este curso nuestra constitución exige que las slides sean limpias, en español y con notas del orador.
Qué enfatizar: Evita que cada nueva pantalla o módulo cambie de estilo o de reglas.
-->

---

# 2. `spec.md`: El QUÉ y el POR QUÉ

<div class="grid grid-cols-2 gap-5 mt-5">
  <div class="rounded-xl border border-emerald-500/40 bg-emerald-950/20 p-4 text-sm">
    <div class="font-bold text-emerald-300 mb-2">Sí va en la Spec</div>
    <ul class="space-y-1.5 text-xs text-slate-200">
      <li>• Contexto y objetivo</li>
      <li>• Usuarios e historias de usuario</li>
      <li>• Requisitos funcionales (<code>RF-x</code>)</li>
      <li>• Casos límite y fuera de alcance</li>
    </ul>
  </div>
  <div v-click class="rounded-xl border border-rose-500/40 bg-rose-950/20 p-4 text-sm">
    <div class="font-bold text-rose-300 mb-2">NO va en la Spec</div>
    <ul class="space-y-1.5 text-xs text-slate-200">
      <li>• Frameworks o librerías</li>
      <li>• Estructura de carpetas o archivos</li>
      <li>• Esquemas de base de datos</li>
      <li>• Fragmentos de código</li>
    </ul>
  </div>
</div>

<!--
Tiempo: 5 min
Qué decir: Un error común es mezclar requisitos con tecnología. En la spec solo describimos qué necesita el usuario y por qué, sin amarrarnos aún a una librería.
Qué enfatizar: El QUÉ vive en spec.md; el CÓMO vivirá después en plan.md.
-->

---

# Notación EARS en español

<p class="text-sm text-slate-300 mb-3">Formato estructurado para escribir criterios de aceptación sin ambigüedades:</p>

| Patrón EARS | Plantilla | Ejemplo universitario |
| :--- | :--- | :--- |
| **Ubicuo** | *El sistema debe...* | *El sistema debe* mostrar los enlaces guardados. |
| **Evento** | *Cuando [evento], el sistema debe...* | *Cuando* el usuario guarde una URL, *el sistema debe* asignarle una etiqueta. |
| **Estado** | *Mientras [estado], el sistema debe...* | *Mientras* la lista esté vacía, *el sistema debe* mostrar un mensaje guía. |
| **Error** | *Si [condición], entonces el sistema debe...* | *Si* la URL ya existe, *entonces el sistema debe* rechazar el duplicado. |

<!--
Tiempo: 6 min
Qué decir: EARS significa Easy Approach to Requirements Syntax. Son 4 plantillas muy fáciles que eliminan el clásico "pues yo entendí otra cosa".
Qué enfatizar: Lean cada fila en voz alta; suena natural en español y es directamente verificable con un test.
-->

---

# 3. `plan.md` y `tasks.md`

<div class="grid grid-cols-2 gap-5 mt-5 text-sm">
  <div class="rounded-xl border border-cyan-500/40 bg-slate-900/80 p-4 space-y-2">
    <div class="font-bold text-cyan-300">plan.md (El CÓMO)</div>
    <ul class="space-y-1.5 text-xs text-slate-200">
      <li>• Stack y arquitectura elegida</li>
      <li>• Estructura de carpetas</li>
      <li>• Estrategia de pruebas y verificación</li>
    </ul>
  </div>
  <div v-click class="rounded-xl border border-violet-500/40 bg-slate-900/80 p-4 space-y-2">
    <div class="font-bold text-violet-300">tasks.md (Pasos atómicos)</div>
    <ul class="space-y-1.5 text-xs text-slate-200">
      <li>• Tareas pequeñas (15–30 min)</li>
      <li>• Ordenadas por dependencia</li>
      <li>• Cada una con su criterio <em>"Hecho cuando:"</em></li>
    </ul>
  </div>
</div>

<!--
Tiempo: 5 min
Qué decir: Una vez aprobada la spec, el plan traduce el problema a decisiones técnicas. Y tasks.md parte ese plan en pasos pequeños para que la IA no intente hacer todo de golpe.
Qué enfatizar: Tareas pequeñas = menos errores y verificación inmediata.
-->

---

# 4. `AGENTS.md`: Memoria para la IA

<div class="grid grid-cols-2 gap-5 mt-4 items-center">
  <div class="space-y-2 text-sm text-slate-200">
    <p>Es el manual de bienvenida que todo agente lee al entrar al proyecto.</p>
    <ul class="space-y-1.5 text-xs">
      <li>• Describe de qué trata el repositorio</li>
      <li>• Lista comandos de build, test y ejecución</li>
      <li>• Fija reglas de estilo y protección de <code>specs/</code></li>
    </ul>
  </div>

```markdown
## Reglas del proyecto
- Lee `docs/constitution.md` y `specs/` antes de editar.
- No añadas dependencias sin actualizar el plan.
- Ejecuta los tests tras cada cambio.
```
</div>

<!--
Tiempo: 5 min
Qué decir: Cada vez que abren una sesión nueva con un agente de IA, empieza desde cero. AGENTS.md resuelve eso dándole el contexto exacto del proyecto automáticamente.
Qué enfatizar: Este mismo repositorio tiene su propio AGENTS.md en la raíz.
-->

---

# 5. *Skills* y *MCPs* en palabras simples

<div class="grid grid-cols-2 gap-5 mt-5 text-sm">
  <CalloutBox type="concept" title="Skills (Habilidades)">
    Son "recetas" o manuales paso a paso en Markdown que la IA carga solo cuando los necesita (ej. cómo usar Slidev o cómo redactar una spec).
  </CalloutBox>
  <CalloutBox type="takeaway" title="MCPs (Conectores externos)">
    Son puentes estándar para que la IA consulte herramientas reales:
    <ul class="mt-2 space-y-1 text-xs">
      <li>• <strong>Context7:</strong> documentación actualizada</li>
      <li>• <strong>Playwright:</strong> abrir navegador y revisar UI</li>
    </ul>
  </CalloutBox>
</div>

<!--
Tiempo: 5 min
Qué decir: No necesitan memorizar detalles internos. Piensen en las Skills como guías de procedimiento y en los MCPs como enchufes hacia herramientas reales para que la IA no invente documentación.
Qué enfatizar (recorte opcional): Si falta tiempo, mostrar solo el concepto general sin entrar en configuración JSON.
-->

---

# Anti-patrones comunes y *Takeaway*

<div class="mt-5 space-y-4">
  <CalloutBox type="antipattern" title="Qué evitar al empezar">
    Pedir "crea todo el sistema" en un solo prompt, saltarse las preguntas de aclaración o mezclar código dentro de <code>spec.md</code>.
  </CalloutBox>
  <div v-click>
    <CalloutBox type="takeaway" title="Lo que te llevas del bloque teórico">
      Primero <strong>aclaramos el QUÉ</strong> (Spec + EARS), luego <strong>diseñamos el CÓMO</strong> (Plan + Tasks) y al final <strong>construimos y verificamos</strong> con la IA.
    </CalloutBox>
  </div>
</div>

<!--
Tiempo: 4 min
Qué decir: Antes de nuestra pausa de 5 minutos, recuerden esto: la IA es un multiplicador. Si multiplicas claridad, obtienes software robusto; si multiplicas ambigüedad, obtienes bugs rápido.
Qué enfatizar: Al volver de la pausa aplicaremos exactamente estos 5 pasos en vivo.
-->
