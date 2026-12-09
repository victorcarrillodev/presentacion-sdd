---
layout: act-divider
act: Acto 2
image: /illustrations/acto-2-fallo.jpg
alt: Torre geométrica de bloques inclinándose y agrietándose en su parte superior por falta de cimientos
---

# Fallo

El *vibe coding* acelera el primer borrador, pero colapsa cuando el sistema crece.

<!--
Tiempo: 4 min
Qué decir: En el Acto 2 veremos exactamente dónde y por qué falla el prompting improvisado cuando salimos del ejemplo de cinco minutos.
Qué enfatizar: La velocidad inicial es engañosa si después pasas horas depurando regresiones.
-->

---
layout: diagram
---

# Un prompt suelto pierde contexto; una spec lo conserva

<div class="my-auto">
  <VibeVsSdd />
</div>

<!--
Tiempo: 8 min
Qué decir: Comparen ambos carriles. En el carril superior, cada arreglo rompe otra parte porque el chat pierde el hilo. En el inferior, la intención y las pruebas viven en el repositorio.
Qué enfatizar: La diferencia clave es dónde reside la memoria del proyecto: en un chat efímero o en artefactos versionados.
-->

---
layout: statement
---

# El *vibe coding* falla en cuatro puntos críticos al escalar

| Punto de fallo | Qué ocurre sin método | Cómo lo evita SDD |
| :--- | :--- | :--- |
| **Ambigüedad** | El modelo asume reglas no pedidas | Preguntas de aclaración antes de codificar |
| **Contexto** | Se diluye en conversaciones largas | Archivos versionados en el repo |
| **Regresiones** | Arreglar un caso rompe otro | Criterios verificables y tests primero |
| **Equipo** | Cada persona pide algo distinto | Una misma fuente de verdad |

<!--
Tiempo: 8 min
Qué decir: Estos son los cuatro síntomas típicos que verán en proyectos universitarios o laborales cuando trabajan solo a base de prompts improvisados.
Qué enfatizar (recorte opcional): Si vamos justos de tiempo, enfocarse en Ambigüedad y Regresiones.
-->
