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
Tiempo: 3 min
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

<span class="slide-kicker">Glosario · Parte 1 · IA y agentes</span>

# Cuatro conceptos clave para entender modelos y agentes de IA

<div class="grid grid-cols-12 gap-7 items-center mt-2">
  <div class="col-span-6 space-y-3">
    <p><strong>Modelo (LLM):</strong> el "cerebro" de IA que lee, razona y genera texto o código (ej. Claude, GPT, Gemini).</p>
    <p><strong>Agente:</strong> sistema que usa un modelo y además puede leer archivos, editar código y correr comandos.</p>
    <p><strong>Prompt:</strong> instrucción en texto que le das al modelo o agente.</p>
    <p><strong>Contexto:</strong> toda la información que la IA "ve" en esa sesión.</p>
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
Tiempo: 2 min
Qué decir: Antes de hablar de SDD, alineemos cuatro palabras que escucharemos toda la sesión: prompt, LLM, contexto y agente.
Qué enfatizar: La diferencia clave es que un agente ejecuta acciones en tu proyecto, no solo chatea.
-->

---
layout: statement
---

<span class="slide-kicker">Glosario · Parte 2 · Entorno base</span>

# Tres herramientas esenciales donde vive y corre tu código

<div class="grid grid-cols-3 gap-5 mt-5">
  <CalloutBox type="concept" title="Terminal (CLI)">
    Pantalla de texto donde escribes comandos directos para ejecutar programas, pruebas y agentes.
  </CalloutBox>
  <CalloutBox type="takeaway" title="Git">
    Sistema local de control de versiones: guarda un historial de cada cambio y te deja volver atrás.
  </CalloutBox>
  <CalloutBox type="concept" title="GitHub">
    Plataforma en la nube para alojar tus repositorios de Git, colaborar en equipo y compartir código.
  </CalloutBox>
</div>

<!--
Tiempo: 2 min
Qué decir: Para trabajar con agentes de IA necesitamos ubicar estas tres piezas: la terminal para ejecutar comandos, Git para guardar versiones sin miedo a romper nada, y GitHub para respaldar y compartir el repositorio.
Qué enfatizar: Git vive en tu computadora; GitHub es donde lo subes y colaboras.
-->

---
layout: statement
---

<span class="slide-kicker">Glosario · Parte 3 · Ecosistema SDD</span>

# Cinco conceptos clave que estructuran el trabajo con agentes

<div class="grid grid-cols-3 gap-4 mt-3">
  <CalloutBox type="concept" title="Spec">
    Documento que define <strong>qué</strong> construimos y <strong>por qué</strong> antes de programar.
  </CalloutBox>
  <CalloutBox type="takeaway" title="Markdown (.md)">
    Texto plano con estructura simple que leen igual personas y agentes.
  </CalloutBox>
  <CalloutBox type="concept" title="EARS">
    Plantillas claras para redactar requisitos sin ambigüedades.
  </CalloutBox>
</div>

<div class="grid grid-cols-2 gap-4 mt-4">
  <CalloutBox type="takeaway" title="Skills">
    Manuales reutilizables en Markdown que enseñan procedimientos exactos al agente bajo demanda.
  </CalloutBox>
  <CalloutBox type="concept" title="MCPs">
    Conectores estándar que enlazan al agente con herramientas externas como documentación o navegador.
  </CalloutBox>
</div>

<!--
Tiempo: 3 min
Qué decir: Con estos cinco términos cerramos el glosario: Spec, Markdown y EARS para definir el proyecto, y Skills junto con MCPs para darle habilidades y herramientas reales al agente.
Qué enfatizar: Ahora todos hablamos el mismo idioma; entramos de lleno a SDD.
-->
