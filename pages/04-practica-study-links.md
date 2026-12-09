# Taller Práctico: `study-links` con SDD

<div class="mt-5 space-y-4 text-sm text-slate-200">
  <CalloutBox type="concept" title="El reto de los próximos 80 minutos">
    Construir un <strong>Gestor de Enlaces de Estudio (<code>study-links</code>)</strong> aplicando el ciclo SDD completo sin caer en <em>vibe coding</em>.
  </CalloutBox>
  <ul class="space-y-2 mt-3">
    <li v-click><strong>Guardar</strong> enlaces útiles con título y etiqueta/materia.</li>
    <li v-click><strong>Listar</strong> todos los recursos guardados de forma clara.</li>
    <li v-click><strong>Buscar</strong> enlaces por palabra clave o etiqueta.</li>
    <li v-click><strong>Evitar errores:</strong> rechazar URLs inválidas y enlaces duplicados.</li>
  </ul>
</div>

<!--
Tiempo: 10 min
Qué decir: Vamos a construir un sistema rápido y útil para cualquier estudiante: un gestor de enlaces de estudio. En lugar de pedirle a la IA "hazme una app de enlaces", seguiremos nuestros 5 pasos SDD.
Qué enfatizar: Observen cómo cada paso reduce la incertidumbre antes de escribir código.
-->

---

# Paso 1: Constitución mínima de `study-links`

<div class="grid grid-cols-2 gap-5 mt-5 items-center">
  <div class="space-y-2 text-sm text-slate-200">
    <p>Fijamos 4 reglas simples que la IA nunca puede violar:</p>
    <ul class="space-y-1.5 text-xs">
      <li>1. Cero dependencias pesadas innecesarias.</li>
      <li>2. Toda entrada del usuario se valida antes de guardar.</li>
      <li>3. Mensajes de error claros en español.</li>
      <li>4. Pruebas automatizadas antes de dar por hecha una tarea.</li>
    </ul>
  </div>

```markdown
# Constitution — study-links
- Simplicidad ante todo.
- Validar siempre URL y etiquetas.
- Nada de datos en duro ni silencios ante errores.
- Cada requisito tiene al menos un test.
```
</div>

<!--
Tiempo: 10 min
Qué decir: Empezamos por la constitución mínima. Son 4 reglas cortas que le dicen a la IA qué calidad esperamos desde el primer minuto.
Qué enfatizar: Sin estas reglas, la IA suele instalar librerías innecesarias o ignorar validaciones.
-->

---

# Paso 2: Preguntas para aclarar ambigüedades

<div class="mt-5 space-y-3 text-sm text-slate-200">
  <p>Antes de escribir la spec, le pedimos a la IA que nos haga preguntas de <strong>una en una</strong>:</p>
  <ul class="space-y-2 mt-3">
    <li v-click><strong>Duplicados:</strong> ¿Qué pasa si guardo una URL que ya existe? → <em>Se rechaza con aviso.</em></li>
    <li v-click><strong>URL inválida:</strong> ¿Qué formato mínimo exigimos? → <em>Debe iniciar con <code>http://</code> o <code>https://</code>.</em></li>
    <li v-click><strong>Búsqueda:</strong> ¿Exacta o parcial? → <em>Parcial e insensible a mayúsculas.</em></li>
    <li v-click><strong>Fuera de alcance:</strong> ¿Cuentas de usuario o nube? → <em>No, fuera del MVP.</em></li>
  </ul>
</div>

<!--
Tiempo: 15 min
Qué decir: Hagamos este ejercicio juntos en voz alta. Si no respondemos estas 4 preguntas ahora, la IA va a adivinar una respuesta distinta en cada archivo.
Qué enfatizar: Aclarar ambigüedades toma 5 minutos y ahorra horas de retrabajo.
-->

---

# Paso 3: `spec.md` con criterios EARS

<div class="mt-4 space-y-3 text-xs text-slate-200">
  <div v-click class="rounded-lg border border-cyan-500/40 bg-slate-900/80 p-3">
    <strong class="text-cyan-300">RF-01 (Guardar enlace):</strong> <em>Cuando</em> el usuario registre una URL válida y una etiqueta, <em>el sistema debe</em> almacenar el enlace y confirmar el registro.
  </div>
  <div v-click class="rounded-lg border border-rose-500/40 bg-slate-900/80 p-3">
    <strong class="text-rose-300">RF-02 (Casos límite / error):</strong> <em>Si</em> la URL está vacía, es inválida o ya existe, <em>entonces el sistema debe</em> rechazar el registro con un mensaje claro.
  </div>
  <div v-click class="rounded-lg border border-emerald-500/40 bg-slate-900/80 p-3">
    <strong class="text-emerald-300">RF-03 (Listar y buscar):</strong> <em>Cuando</em> el usuario busque por texto o etiqueta, <em>el sistema debe</em> devolver solo las coincidencias (o indicar que no hay resultados).
  </div>
</div>

<!--
Tiempo: 15 min
Qué decir: Así queda nuestra especificación en notación EARS en español. Lean cada requisito: no habla de frameworks ni de archivos, solo del comportamiento esperado.
Qué enfatizar: Con estos tres bloques cualquier desarrollador o agente sabe exactamente qué construir.
-->

---

# Paso 4: Del `plan.md` a las `tasks.md`

<div class="grid grid-cols-2 gap-5 mt-5 items-start">
  <CalloutBox type="concept" title="Plan técnico breve">
    Módulo de validación de URLs, almacenamiento local ligero y comandos/funciones para guardar, listar y buscar.
  </CalloutBox>

```markdown
- [ ] T1: Tests unitarios de validación y duplicados
- [ ] T2: Implementar función guardarEnlace()
- [ ] T3: Implementar listar() y buscar()
- [ ] T4: Conectar interfaz y verificar tests
```
</div>

<div class="mt-4">
  <CalloutBox type="takeaway" title="Orden TDD">
    Primero escribimos los tests que verifican <code>RF-01</code>, <code>RF-02</code> y <code>RF-03</code>; después implementamos.
  </CalloutBox>
</div>

<!--
Tiempo: 10 min
Qué decir: Ahora traducimos la spec a un plan técnico y lo partimos en 4 tareas pequeñas. Noten que T1 empieza por los tests, no por el código final.
Qué enfatizar: Si la IA falla en T2, el fallo es pequeño y fácil de corregir.
-->

---

# Paso 5: Implementación y verificación con IA

<div class="mt-4 space-y-3 text-sm text-slate-200">
  <p>En lugar de un prompt vago, le damos a la IA una instrucción anclada a la spec:</p>

```text
Lee docs/constitution.md, specs/study-links/spec.md y tasks.md.
Implementa únicamente T1 y T2.
Verifica todos los casos límite de RF-02 (URL vacía, inválida y duplicada)
y ejecuta la suite de tests al terminar.
```

  <div v-click class="pt-2">
    <CalloutBox type="takeaway" title="Checklist de verificación">
      ¿Pasan todos los tests? ¿Se rechaza una URL sin <code>https://</code>? ¿Se bloquean duplicados? ¿La búsqueda ignora mayúsculas?
    </CalloutBox>
  </div>
</div>

<!--
Tiempo: 15 min
Qué decir: Ejecutemos esto en vivo con los estudiantes. Observen cómo el prompt apunta a archivos concretos y pide verificar los criterios EARS al terminar.
Qué enfatizar (recorte opcional): Si el tiempo apremia, mostrar la ejecución de T1 y T2 completas y dejar T3/T4 como reto guiado rápido.
-->

---

# Cierre de la práctica: ¿Qué cambió?

<div class="mt-5 space-y-4">
  <CalloutBox type="antipattern" title="Sin SDD (Vibe Coding)">
    "Hazme una app para guardar enlaces" → código impredecible, sin validaciones de duplicados ni forma de saber si cumple lo que pediste.
  </CalloutBox>
  <CalloutBox type="takeaway" title="Con SDD">
    Aclaraste reglas, escribiste criterios EARS verificables, dividiste en tareas pequeñas y la IA entregó exactamente lo acordado.
  </CalloutBox>
</div>

<!--
Tiempo: 5 min
Qué decir: Comparen cómo se siente trabajar así. La IA sigue escribiendo el código rápido, pero ahora ustedes tienen el control de la ingeniería.
Qué enfatizar: El valor del ingeniero está en especificar bien, diseñar y verificar.
-->
