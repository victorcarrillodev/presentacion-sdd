---
layout: act-divider
act: Acto 4
image: /illustrations/acto-4-prueba.jpg
alt: Estructura geométrica sólida ensamblada sobre una retícula de plano técnico verificada
---

# Prueba

Demostramos el método construyendo `study-links` paso a paso, de la idea a la verificación.

<!--
Tiempo: 5 min
Qué decir: Llegamos al Acto 4: la prueba práctica. Vamos a aplicar todo lo que vimos en un sistema rápido y útil para ustedes: study-links.
Qué enfatizar: No empezaremos escribiendo código; empezaremos por las reglas y la especificación.
-->

---
layout: diagram
---

# El recorrido práctico de `study-links` sigue cinco pasos

<div class="my-auto">
  <RutaStudyLinks />
</div>

<!--
Tiempo: 10 min
Qué decir: Este es nuestro mapa de 80 minutos. Vamos a construir un gestor de enlaces de estudio para guardar URLs por materia o etiqueta, listarlas y buscarlas evitando duplicados e inválidas.
Qué enfatizar: Cada paso produce un artefacto corto y verificable.
-->

---
layout: statement
---

# Cuatro reglas en la constitución evitan código frágil

<div class="grid grid-cols-2 gap-6 mt-4 items-center">
  <div class="space-y-2 text-sm">
    <p>Antes de escribir requisitos, fijamos límites claros para <code>study-links</code>:</p>
    <ul class="space-y-1.5 text-xs">
      <li>Cero dependencias pesadas innecesarias.</li>
      <li>Validación estricta antes de guardar datos.</li>
      <li>Mensajes de error claros en español.</li>
      <li>Pruebas automatizadas antes de dar por hecha una tarea.</li>
    </ul>
  </div>

```markdown
# Constitución — study-links
- Simplicidad ante todo.
- Validar siempre URL y etiquetas.
- Ningún error silencioso.
- Cada requisito tiene al menos un test.
```
</div>

<!--
Tiempo: 10 min
Qué decir: Paso 1: constitución mínima. Si no pones estas cuatro reglas al inicio, la IA suele instalar librerías innecesarias o dejar validaciones incompletas.
Qué enfatizar: Son cuatro líneas, pero protegen todo el proyecto.
-->

---
layout: statement
---

# Cuatro preguntas de aclaración eliminan ambigüedades

<div class="mt-4 space-y-2.5 text-sm">
  <p>Le pedimos a la IA que pregunte de una en una antes de redactar <code>spec.md</code>:</p>
  <ul class="space-y-2 pt-1">
    <li v-click><strong>Duplicados:</strong> ¿qué ocurre si la URL ya existe? → <em>Se rechaza con aviso.</em></li>
    <li v-click><strong>Formato válido:</strong> ¿qué exigimos en una URL? → <em>Debe iniciar con <code>http://</code> o <code>https://</code>.</em></li>
    <li v-click><strong>Búsqueda:</strong> ¿exacta o parcial? → <em>Parcial e insensible a mayúsculas.</em></li>
    <li v-click><strong>Fuera de alcance:</strong> ¿cuentas o nube? → <em>No, queda fuera del MVP.</em></li>
  </ul>
</div>

<!--
Tiempo: 15 min
Qué decir: Hagamos estas cuatro preguntas en grupo. Sin responderlas ahora, el modelo adivinaría un comportamiento distinto cada vez.
Qué enfatizar: Aclarar antes cuesta cinco minutos; corregir después cuesta horas.
-->

---
layout: statement
---

# Tres requisitos en EARS definen el comportamiento de `study-links`

<div class="mt-3 space-y-2.5 text-xs">
  <div v-click class="rounded-xl border p-3" style="border-color: var(--accent-border); background-color: var(--surface);">
    <strong style="color: var(--accent);">RF-01 (Registrar):</strong> <em>Cuando</em> el usuario envíe una URL válida y una etiqueta, <em>el sistema debe</em> guardar el enlace y confirmar el registro.
  </div>
  <div v-click class="rounded-xl border p-3" style="border-color: var(--accent-2-border); background-color: var(--surface);">
    <strong style="color: var(--accent-2);">RF-02 (Errores):</strong> <em>Si</em> la URL está vacía, es inválida o ya existe, <em>entonces el sistema debe</em> rechazarla con un mensaje claro.
  </div>
  <div v-click class="rounded-xl border p-3" style="border-color: var(--accent-border); background-color: var(--surface);">
    <strong style="color: var(--accent);">RF-03 (Consultar):</strong> <em>Cuando</em> el usuario busque por texto o etiqueta, <em>el sistema debe</em> devolver las coincidencias o avisar si no hay resultados.
  </div>
</div>

<!--
Tiempo: 15 min
Qué decir: Así queda nuestra especificación en notación EARS en español. Observen que no menciona librerías ni archivos, solo comportamiento verificable.
Qué enfatizar: Cada requisito ya contiene sus propios casos de prueba.
-->

---
layout: statement
---

# El plan y las tareas parten el trabajo empezando por los tests

<div class="grid grid-cols-2 gap-5 mt-4 items-start">
  <CalloutBox type="concept" title="Plan técnico breve">
    Módulo de validación de URLs, almacenamiento local ligero y operaciones para guardar, listar y buscar.
  </CalloutBox>

```markdown
- [ ] T1: Tests de validación, duplicados y búsqueda
- [ ] T2: Implementar guardarEnlace()
- [ ] T3: Implementar listar() y buscar()
- [ ] T4: Conectar interfaz y verificar suite
```
</div>

<div class="mt-4">
  <CalloutBox type="takeaway" title="Pruebas primero">
    Escribimos los tests de <code>RF-01</code> a <code>RF-03</code> en rojo antes de implementar <code>T2</code>.
  </CalloutBox>
</div>

<!--
Tiempo: 10 min
Qué decir: Traducimos la spec a un plan técnico breve y lo dividimos en tareas de 15 minutos, empezando siempre por las pruebas.
Qué enfatizar: Si T2 falla, sabes exactamente qué tarea y qué requisito fallaron.
-->

---
layout: statement
---

# El prompt apunta a la spec y exige verificar cada caso límite

<div class="mt-3 space-y-3 text-sm">
```text
Lee constitution.md, spec.md y tasks.md de study-links.
Implementa únicamente T1 y T2.
Verifica URL vacía, formato inválido y duplicados (RF-02)
y ejecuta los tests al terminar.
```
  <CalloutBox type="takeaway" title="Verificación en vivo">
    Comprobamos que los tests fallen primero, luego pasen y que cada caso límite de <code>RF-02</code> responda como especifica EARS.
  </CalloutBox>
</div>

<!--
Tiempo: 10 min
Qué decir: Observen la diferencia de este prompt frente al vibe coding: apunta a archivos concretos, acota la tarea y exige ejecutar pruebas.
Qué enfatizar (recorte opcional): Si el tiempo apremia, ejecutar T1 y T2 en vivo y dejar T3/T4 como ejercicio guiado.
-->

---
layout: statement
---

# El método resuelve el problema planteado en el Acto 1

<div class="grid grid-cols-2 gap-5 mt-5">
  <CalloutBox type="antipattern" title="Sin método (Acto 1–2)">
    Un prompt genérico produce código rápido pero ambiguo, sin pruebas y frágil ante el primer cambio.
  </CalloutBox>
  <CalloutBox type="takeaway" title="Con SDD (Acto 3–4)">
    La especificación aclara dudas antes, el plan ordena el diseño y las pruebas demuestran que <code>study-links</code> cumple lo acordado.
  </CalloutBox>
</div>

<!--
Tiempo: 5 min
Qué decir: Cerramos el círculo narrativo: empezamos viendo por qué falla el vibe coding y terminamos demostrando que SDD resuelve exactamente ese problema en un proyecto real.
Qué enfatizar: Ustedes dirigen la ingeniería; la IA acelera la ejecución.
-->
