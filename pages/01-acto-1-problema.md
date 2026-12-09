---
layout: act-divider
act: Acto 1
image: /illustrations/acto-1-problema.jpg
alt: Flujos geométricos de código dispersándose en múltiples direcciones sin alineación sobre fondo grafito
---

# Problema

La IA escribe código a gran velocidad, pero sin dirección clara solo multiplica la ambigüedad.

<!--
Tiempo: 3 min
Qué decir: Empezamos por el Acto 1: entender cuál es el problema real cuando programamos con inteligencia artificial sin método.
Qué enfatizar: El cuello de botella ya no es teclear rápido, sino saber qué pedir.
-->

---
layout: diagram
---

# La ingeniería ya separaba pensar de escribir código

<div class="my-auto">
  <FlujoClasico />
</div>

<!--
Tiempo: 6 min
Qué decir: En el flujo clásico siempre existieron requisitos y diseño antes del código. Con la IA, muchos desarrolladores saltaron directo a generar código desde la primera idea, dejando atrás la definición del problema.
Qué enfatizar: Saltarse los pasos 1 y 2 no acelera el proyecto; solo traslada la ambigüedad al código.
-->

---
layout: statement
---

# Karpathy llamó "vibe coding" a programar sin mirar el código

<div class="grid grid-cols-2 gap-6 mt-4 items-center">
  <div class="space-y-3 text-sm">
    <p>En febrero de 2025, Andrej Karpathy describió un estilo donde te dejas llevar por las respuestas del modelo y olvidas que el código existe <SourceTag id="S1" />.</p>
    <ul class="space-y-2">
      <li v-click>Funciona bien para prototipos desechables de fin de semana.</li>
      <li v-click>El problema aparece cuando intentas convertir ese prototipo en software mantenible.</li>
    </ul>
  </div>
  <CalloutBox type="concept" title="El verdadero cuello de botella">
    Cuando el modelo no sabe qué reglas debe cumplir, adivina. Y cada nueva petición vuelve a adivinar.
  </CalloutBox>
</div>

<!--
Tiempo: 6 min
Qué decir: El término vibe coding nació en 2025 para describir esa sensación de hablarle a la IA y aceptar lo que salga. Para explorar una idea es útil; para construir software serio, es un riesgo.
Qué enfatizar: El problema no es la IA; es pedirle soluciones sin haber definido el comportamiento esperado.
-->
