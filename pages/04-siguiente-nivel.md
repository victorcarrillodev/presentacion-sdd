---
layout: act-divider
act: Bloque 3 · El siguiente nivel (15 min)
image: /illustrations/siguiente-nivel.svg
alt: Núcleo orquestador de inteligencia artificial conectado a tres nodos de skills, subagentes y conectores MCP
---

# El siguiente nivel

Cómo escalar tu flujo SDD combinando *Skills*, Subagentes y conectores MCP.

<!--
Tiempo: 3 min
Qué decir: Ya dominan el flujo base de SDD. Ahora veamos las tres piezas que llevan el trabajo con agentes al siguiente nivel: Skills, Subagentes y MCPs.
Qué enfatizar: No necesitan usarlas el primer día, pero conocerlas les abre un panorama enorme.
-->

---
layout: statement
---

<span class="slide-kicker">Siguiente nivel · Skills</span>

# Las *Skills* enseñan procedimientos reutilizables bajo demanda

<div class="grid grid-cols-12 gap-6 items-center mt-3">
  <div class="col-span-6 space-y-3">
    <p>Son manuales cortos en Markdown guardados en <code>.agents/skills/</code> que el agente carga solo cuando los necesita.</p>
    <CalloutBox type="concept" title="Ventaja clave">
      No saturan la memoria del agente en cada chat, pero aseguran que siempre siga el mismo estándar.
    </CalloutBox>
  </div>
  <div class="col-span-6">

```text
.agents/skills/
├── slidev/SKILL.md
└── spec-driven-development/SKILL.md
```

  </div>
</div>

<!--
Tiempo: 4 min
Qué decir: Piensen en una Skill como un manual de procedimientos que el agente consulta únicamente cuando va a hacer esa tarea específica.
Qué enfatizar: En este mismo repo instalamos skills de Slidev y de SDD.
-->

---
layout: statement
---

<span class="slide-kicker">Siguiente nivel · Subagentes</span>

# Los subagentes delegan tareas especializadas sin ensuciar tu contexto

<div class="grid grid-cols-3 gap-5 mt-5">
  <CalloutBox type="concept" title="Investigación">
    Explora repositorios o documentación extensa y devuelve solo un resumen limpio.
  </CalloutBox>
  <CalloutBox type="takeaway" title="Generación visual">
    Crea ilustraciones o activos en paralelo mientras el agente principal avanza código.
  </CalloutBox>
  <CalloutBox type="concept" title="Revisión y QA">
    Audita pruebas, seguridad o criterios de la spec con una mirada independiente.
  </CalloutBox>
</div>

<!--
Tiempo: 4 min
Qué decir: Cuando un solo chat intenta investigar, diseñar, programar y revisar todo, se llena de ruido. Los subagentes trabajan en su propio contexto y regresan solo el resultado.
Qué enfatizar: Las ilustraciones de esta presentación se generaron en paralelo con subagentes.
-->

---
layout: statement
---

<span class="slide-kicker">Siguiente nivel · MCPs</span>

# Los MCPs conectan al agente con documentación y herramientas reales

<div class="grid grid-cols-2 gap-6 mt-5">
  <CalloutBox type="concept" title="Context7 MCP">
    Consulta documentación actualizada de librerías y frameworks para evitar que el modelo invente APIs obsoletas.
  </CalloutBox>
  <CalloutBox type="takeaway" title="Playwright MCP">
    Abre un navegador real, navega tu aplicación y toma capturas para validar que la interfaz no se rompa.
  </CalloutBox>
</div>

<!--
Tiempo: 4 min
Qué decir: MCP significa Model Context Protocol. Es un enchufe estándar para que el agente consulte fuentes reales en vez de depender solo de lo que memorizó al entrenarse.
Qué enfatizar: Context7 y Playwright son dos de los más útiles para empezar.
-->
