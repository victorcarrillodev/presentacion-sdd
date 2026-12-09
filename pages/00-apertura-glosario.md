---
layout: cover
kicker: Taller práctico · 3 horas · Ingeniería en Sistemas
image: /illustrations/portada.jpg
alt: Ilustración minimalista de un plano técnico geométrico transformándose en módulos de software estructurados sobre fondo grafito
---

# Spec-Driven Development

### De improvisar prompts a construir software verificable con IA

<div class="mt-4 text-base" style="color: var(--muted);">
  Víctor Manuel Carrillo Rojas · Taller de Ingeniería en Sistemas
</div>

<!--
Tiempo: 2 min
Qué decir: Bienvenidos al taller. Hoy recorreremos un camino paso a paso desde los conceptos básicos hasta construir un sistema real con IA usando Spec-Driven Development.
Qué enfatizar: No requieren experiencia previa; empezaremos poniendo a todos en el mismo vocabulario.
-->

---
layout: statement
---

<span class="slide-kicker">Sobre mí</span>

# Cinco años desarrollando sistemas en producción respaldan este taller

<div class="mt-3">
  <ProfileCard />
</div>

<!--
Tiempo: 4 min
Qué decir: Soy Víctor Manuel Carrillo Rojas, egresado de la Universidad UNIVER y desarrollador fullstack freelancer con más de 5 años de experiencia, incluyendo sistemas municipales en Tlaquepaque como Ordenamiento Territorial y Conciliación Bancaria.
Qué enfatizar: Lo que veremos hoy nace de problemas reales al programar con IA.
-->

---
layout: statement
---

<span class="slide-kicker">Ruta del taller · 180 minutos</span>

# Un camino lineal de los conceptos básicos a tu primer sistema con SDD

<div class="grid grid-cols-12 gap-6 items-center mt-2">
  <div class="col-span-7 space-y-2.5">
    <div class="rounded-xl border p-3" style="border-color: var(--border); background-color: var(--surface);">
      <strong style="color: var(--accent);">1. Bases y método (70 min)</strong>
      <div class="text-sm" style="color: var(--muted);">Glosario, SDD, vibe coding, 3 tipos, Markdown y Modo Plan</div>
    </div>
    <div class="rounded-xl border p-3" style="border-color: var(--border); background-color: var(--surface);">
      <strong style="color: var(--accent-2);">2. Pausa breve (5 min)</strong>
      <div class="text-sm" style="color: var(--muted);">Preguntas rápidas y preparación del entorno</div>
    </div>
    <div class="rounded-xl border p-3" style="border-color: var(--border); background-color: var(--surface);">
      <strong style="color: var(--accent);">3. Práctica <code>study-links</code> (75 min)</strong>
      <div class="text-sm" style="color: var(--muted);">8 pasos claros: del setup a la iteración</div>
    </div>
    <div class="rounded-xl border p-3" style="border-color: var(--border); background-color: var(--surface);">
      <strong style="color: var(--white);">4. Siguiente nivel, herramientas y cierre (30 min)</strong>
      <div class="text-sm" style="color: var(--muted);">Skills, subagentes, MCPs, stack diario y Q&amp;A</div>
    </div>
  </div>
  <div class="col-span-5 flex justify-center">
    <QrRepo label="Escanea para abrir el repositorio" />
  </div>
</div>

<!--
Tiempo: 3 min
Qué decir: Esta es la secuencia exacta de nuestras 3 horas. Escaneen el QR permanente para tener el repositorio a la mano.
Qué enfatizar: Todo está ordenado para que cada concepto prepare el siguiente.
-->

---
layout: statement
---

<span class="slide-kicker">Glosario · Parte 1</span>

# Cuatro términos básicos para entender cómo trabaja la IA

<div class="grid grid-cols-12 gap-7 items-center mt-2">
  <div class="col-span-6 space-y-3">
    <p><strong>Prompt:</strong> instrucción en texto que le das a un modelo de IA.</p>
    <p><strong>LLM:</strong> modelo de lenguaje capaz de leer, razonar y generar texto o código.</p>
    <p><strong>Contexto:</strong> toda la información que el modelo "ve" en esa conversación.</p>
    <p><strong>Agente:</strong> IA que además de responder puede leer archivos, editar código y correr comandos.</p>
  </div>
  <div class="col-span-6">
    <img
      src="/illustrations/glosario.jpg"
      alt="Constelación de tarjetas conceptuales y nodos geométricos interconectados representando un glosario técnico"
      class="w-full max-h-[370px] rounded-2xl border object-cover shadow-lg"
      style="border-color: var(--border);"
    >
  </div>
</div>

<!--
Tiempo: 3 min
Qué decir: Antes de hablar de SDD, alineemos cuatro palabras que escucharemos toda la sesión: prompt, LLM, contexto y agente.
Qué enfatizar: La diferencia clave es que un agente ejecuta acciones en tu proyecto, no solo chatea.
-->

---
layout: statement
---

<span class="slide-kicker">Glosario · Parte 2</span>

# Tres términos clave del desarrollo guiado por especificaciones

<div class="grid grid-cols-3 gap-5 mt-5">
  <CalloutBox type="concept" title="Spec (Especificación)">
    Documento claro que describe <strong>qué</strong> debe hacer el software y <strong>por qué</strong>, antes de programar.
  </CalloutBox>
  <CalloutBox type="takeaway" title="Markdown (.md)">
    Formato de texto plano con títulos, listas y código que entienden igual humanos y agentes.
  </CalloutBox>
  <CalloutBox type="concept" title="Notación EARS">
    Plantillas simples para escribir requisitos sin ambigüedades y fáciles de probar.
  </CalloutBox>
</div>

<!--
Tiempo: 3 min
Qué decir: Con estos tres conceptos ya tenemos el vocabulario completo: Spec, Markdown y EARS. Ahora sí entramos al corazón del taller.
Qué enfatizar: Ninguno requiere herramientas complejas; son archivos de texto claros.
-->
