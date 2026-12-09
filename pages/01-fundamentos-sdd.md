# 1. Introducción al curso de SDD

<div class="mt-6 space-y-4">
  <CalloutBox type="concept" title="¿Por qué estamos aquí?">
    La IA puede escribir código en segundos, pero sin una guía clara también puede generar errores en segundos.
  </CalloutBox>

  <ul class="space-y-2 text-base text-slate-200 mt-4">
    <li v-click>Hoy no necesitas saber herramientas avanzadas de IA para empezar.</li>
    <li v-click>Aprenderás a pensar antes de pedirle código a un asistente.</li>
    <li v-click>Al terminar las 3 horas sabrás diseñar y construir un proyecto pequeño usando SDD.</li>
  </ul>
</div>

<!--
Tiempo: 5 min
Qué decir: Empecemos con lo básico. Muchos ya probaron pedirle código a ChatGPT o a un asistente en el editor. A veces funciona, pero cuando el proyecto crece todo se rompe.
Qué enfatizar: La diferencia no está en la herramienta de IA, sino en el método con el que trabajas con ella.
-->

---

# 2. ¿Qué es Spec-Driven Development?

<div class="grid grid-cols-2 gap-6 mt-6 items-center">
  <div class="space-y-3 text-sm text-slate-200">
    <p><strong>SDD</strong> significa <em>Desarrollo Guiado por Especificaciones</em>.</p>
    <ul class="space-y-2">
      <li v-click>Primero acordamos <strong>qué</strong> debe hacer el sistema y <strong>por qué</strong>.</li>
      <li v-click>Después diseñamos <strong>cómo</strong> se construirá.</li>
      <li v-click>Al final pedimos a la IA que implemente y verificamos contra lo acordado.</li>
    </ul>
  </div>
  <CalloutBox type="takeaway" title="Analogía simple">
    Nadie construye una casa pidiendo ladrillos al azar: primero haces los <strong>planos</strong> y revisas que cumplan lo que necesitas.
  </CalloutBox>
</div>

<!--
Tiempo: 6 min
Qué decir: Spec-Driven Development es simplemente escribir las reglas y el comportamiento esperado antes de generar código.
Qué enfatizar: La especificación es el contrato entre tú y la inteligencia artificial.
-->

---

# 3. El flujo de desarrollo clásico

```mermaid
flowchart LR
  A["1. Requisitos"] --> B["2. Diseño"]
  B --> C["3. Código"]
  C --> D["4. Pruebas"]
  D --> E["5. Entrega"]
```

<div class="mt-6 grid grid-cols-2 gap-4 text-sm">
  <CalloutBox type="concept" title="Lo que ya existe en ingeniería">
    El desarrollo clásico siempre separó pensar el problema de escribir código.
  </CalloutBox>
  <CalloutBox type="antipattern" title="El error con la IA">
    Al usar IA, muchos equipos saltaron directo al paso 3 (código) olvidando los pasos 1 y 2.
  </CalloutBox>
</div>

<!--
Tiempo: 6 min
Qué decir: En la carrera han visto el ciclo clásico: requisitos, diseño, implementación y pruebas. Con la llegada de la IA, mucha gente se saltó los primeros dos pasos y empezó a generar código directo en un chat.
Qué enfatizar: SDD recupera la ingeniería clásica y la adapta para trabajar a la velocidad de la IA.
-->

---

# 4. ¿Qué es *Vibe Coding*?

<div class="mt-4 space-y-4 text-sm text-slate-200">
  <p>Programar a base de <em>prompts</em> improvisados, aceptando código sin validar arquitectura ni requisitos.</p>
  <div class="grid grid-cols-2 gap-4 mt-4">
    <div class="rounded-xl border border-emerald-500/40 bg-emerald-950/25 p-4">
      <div class="font-bold text-emerald-300 mb-2">Al inicio parece genial</div>
      <ul class="space-y-1 text-xs">
        <li>• Prototipos en minutos</li>
        <li>• Sensación de velocidad</li>
        <li>• Cero documentación previa</li>
      </ul>
    </div>
    <div v-click class="rounded-xl border border-rose-500/40 bg-rose-950/25 p-4">
      <div class="font-bold text-rose-300 mb-2">Cuando crece, colapsa</div>
      <ul class="space-y-1 text-xs">
        <li>• La IA olvida decisiones anteriores</li>
        <li>• Arreglar un bug rompe otra parte</li>
        <li>• Nadie sabe qué debería hacer el sistema</li>
      </ul>
    </div>
  </div>
</div>

<!--
Tiempo: 6 min
Qué decir: El vibe coding funciona para un experimento de 10 minutos, pero no sirve para desarrollar software serio o entregar un proyecto real.
Qué enfatizar: Sin una spec escrita, cada nuevo prompt hace que la IA adivine lo que quieres.
-->

---

# *Vibe Coding* vs. SDD

| Aspecto | *Vibe Coding* | SDD (*Spec-Driven*) |
| :--- | :--- | :--- |
| **Punto de partida** | Prompt improvisado | Especificación clara (`spec.md`) |
| **Contexto de la IA** | Se pierde en el chat | Vive en archivos del repositorio |
| **Casos límite** | Se descubren tarde | Se aclaran antes de programar |
| **Verificación** | "Parece que funciona" | Criterios de aceptación medibles |
| **Trabajo en equipo** | Difícil de replicar | Cualquiera sigue la misma spec |

<!--
Tiempo: 6 min
Qué decir: Comparemos ambos enfoques. En SDD, el conocimiento no se queda atrapado en un chat efímero: queda guardado y versionado en el proyecto.
Qué enfatizar: Si cambias de herramienta o de compañero de equipo, la especificación sigue ahí.
-->

---

# 5. Los 3 tipos de SDD

<div class="mt-4 grid grid-cols-3 gap-4 text-xs">
  <div class="rounded-xl border border-cyan-500/50 bg-slate-900/80 p-4 space-y-2">
    <div class="text-sm font-bold text-cyan-300">1. Spec-First</div>
    <p class="text-slate-300">Escribes la spec antes de programar para guiar la primera versión.</p>
    <p class="text-slate-400"><em>Ideal para:</em> tareas nuevas y talleres como el de hoy.</p>
  </div>
  <div v-click class="rounded-xl border border-violet-500/50 bg-slate-900/80 p-4 space-y-2">
    <div class="text-sm font-bold text-violet-300">2. Spec-Anchored</div>
    <p class="text-slate-300">La spec vive y se actualiza junto con el código en cada cambio.</p>
    <p class="text-slate-400"><em>Ideal para:</em> proyectos reales en evolución.</p>
  </div>
  <div v-click class="rounded-xl border border-emerald-500/50 bg-slate-900/80 p-4 space-y-2">
    <div class="text-sm font-bold text-emerald-300">3. Spec-as-Source</div>
    <p class="text-slate-300">La spec es la fuente única; el código se regenera desde ella.</p>
    <p class="text-slate-400"><em>Ideal para:</em> flujos muy maduros y automatizados.</p>
  </div>
</div>

<div class="mt-5">
  <CalloutBox type="concept" title="¿Cuál usaremos hoy?">
    Empezaremos con <strong>Spec-First</strong> y lo conectaremos con <strong>Spec-Anchored</strong> en nuestra práctica.
  </CalloutBox>
</div>

<!--
Tiempo: 6 min
Qué decir: Existen tres niveles de madurez en SDD. Hoy empezamos por Spec-First porque es el más natural para aprender: especificar antes de picar código.
Qué enfatizar (recorte opcional): Si vamos justos de tiempo, resumir Spec-as-Source en una frase y centrarse en Spec-First.
-->
