---
layout: act-divider
act: Bloque 1 · Fundamentos
image: /illustrations/acto-1-problema.jpg
alt: Flujos geométricos de código dispersándose en múltiples direcciones sin alineación sobre fondo grafito
---

# Fundamentos de SDD

Por qué escribir código rápido con IA no basta si no definimos primero qué construir.

<!--
Tiempo: 2 min
Qué decir: Con el glosario listo, empezamos los fundamentos: qué es SDD, por qué falla el vibe coding, los tres tipos de SDD, Markdown y cómo se trabaja en el día a día.
Qué enfatizar: Cada tema nos prepara directamente para la práctica.
-->

---
layout: statement
---

<span class="slide-kicker">Qué es el SDD</span>

# La especificación es el contrato compartido entre tú y la IA

<div class="grid grid-cols-12 gap-7 items-center mt-2">
  <div class="col-span-6 space-y-3">
    <p><strong>Spec-Driven Development (SDD)</strong> consiste en escribir una especificación clara antes de generar código con IA <SourceTag id="S2" />.</p>
    <ul class="space-y-2 pl-5">
      <li>Tú defines el <strong>qué</strong> y el <strong>por qué</strong>.</li>
      <li>La IA propone el <strong>cómo</strong> y ejecuta tareas acotadas.</li>
      <li>Las pruebas confirman que el resultado cumple el contrato.</li>
    </ul>
  </div>
  <div class="col-span-6">
    <img
      src="/illustrations/metafora-contrato.jpg"
      alt="Dos entidades geométricas conectadas por un plano central luminoso que representa el contrato de especificación"
      class="w-full max-h-[370px] rounded-2xl border object-cover shadow-lg"
      style="border-color: var(--border);"
    >
  </div>
</div>

<!--
Tiempo: 5 min
Qué decir: En SDD no le pides a la IA que adivine. Acuerdas primero el comportamiento en un documento que ambos pueden leer y verificar.
Qué enfatizar: El valor del ingeniero está en definir y validar el contrato.
-->

---
layout: diagram
---

<span class="slide-kicker">Qué es el SDD · Contexto de ingeniería</span>

# La ingeniería clásica ya separaba pensar de escribir código

<div class="my-auto">
  <FlujoClasico />
</div>

<!--
Tiempo: 5 min
Qué decir: La ingeniería de software siempre separó requisitos y diseño de la programación. La IA facilitó saltarse los dos primeros pasos, y ahí nacen los problemas.
Qué enfatizar: SDD recupera esa disciplina adaptada a agentes de IA.
-->

---
layout: statement
---

<span class="slide-kicker">Vibe coding</span>

# Karpathy llamó "vibe coding" a programar sin mirar el código

<div class="grid grid-cols-12 gap-7 items-center mt-2">
  <div class="col-span-6 space-y-3">
    <p>En febrero de 2025, Andrej Karpathy describió dejarse llevar por el modelo y olvidar que el código existe <SourceTag id="S1" />.</p>
    <CalloutBox type="antipattern" title="Por qué no sirve para desarrollar en serio">
      Sirve para prototipos desechables, pero sin contrato el modelo adivina reglas y rompe funciones existentes al crecer.
    </CalloutBox>
  </div>
  <div class="col-span-6">
    <img
      src="/illustrations/acto-2-fallo.jpg"
      alt="Torre geométrica de bloques inclinándose y agrietándose en su parte superior por falta de cimientos"
      class="w-full max-h-[370px] rounded-2xl border object-cover shadow-lg"
      style="border-color: var(--border);"
    >
  </div>
</div>

<!--
Tiempo: 5 min
Qué decir: El término vibe coding nació para describir prototipos rápidos donde aceptas todo lo que genera el chat. El problema llega cuando intentas mantener ese sistema.
Qué enfatizar: Velocidad sin dirección produce deuda técnica acelerada.
-->

---
layout: diagram
---

<span class="slide-kicker">Vibe coding vs. SDD</span>

# Un prompt suelto pierde contexto; una spec lo conserva

<div class="my-auto">
  <VibeVsSdd />
</div>

<!--
Tiempo: 5 min
Qué decir: Comparen ambos recorridos. En el superior todo depende de un chat efímero; en el inferior cada decisión queda versionada y verificable.
Qué enfatizar: El contexto que vive en archivos no se pierde al cerrar la ventana.
-->

---
layout: statement
---

<span class="slide-kicker">Por qué falla el vibe coding</span>

# Cuatro puntos donde el prompting improvisado colapsa al escalar

| Punto crítico | Sin método (*vibe coding*) | Con SDD |
| :--- | :--- | :--- |
| **Ambigüedad** | El modelo inventa reglas no pedidas | Se aclaran dudas antes de codificar |
| **Memoria** | El chat largo olvida decisiones | Reglas fijas en archivos del repo |
| **Regresiones** | Arreglar algo rompe otra pantalla | Pruebas automáticas contra criterios EARS |
| **Equipo** | Cada persona obtiene resultados distintos | Una sola fuente de verdad compartida |

<!--
Tiempo: 4 min
Qué decir: Estos cuatro síntomas aparecen en cualquier proyecto real que intenta crecer solo con prompts sueltos.
Qué enfatizar (recorte opcional): Destacar Ambigüedad y Regresiones si el grupo va justo de tiempo.
-->

---
layout: diagram
---

<span class="slide-kicker">Los 3 tipos de SDD</span>

# Una spec puede nacer, vivir o convertirse en el código fuente

<div class="my-auto">
  <TresTiposSdd />
</div>

<div class="mt-2 text-sm text-right" style="color: var(--muted);">
  Taxonomía de niveles SDD según Birgitta Böckeler <SourceTag id="S2" />
</div>

<!--
Tiempo: 4 min
Qué decir: Existen tres niveles de madurez en SDD. Veamos cada uno en detalle con su flujo y ejemplo concreto.
Qué enfatizar: No todos los proyectos necesitan el nivel 3; lo importante es elegir bien.
-->

---
layout: statement
---

<span class="slide-kicker">Tipo 1 · Spec-First</span>

# Spec-First guía la primera versión antes de escribir código

<div class="grid grid-cols-12 gap-6 items-center mt-2">
  <div class="col-span-6 space-y-3">
    <p>Escribes la especificación para diseñar e implementar una funcionalidad nueva; al terminar, el código sigue su curso normal <SourceTag id="S2" />.</p>
    <CalloutBox type="concept" title="Ejemplo real">
      Crear una CLI nueva desde cero (como <code>study-links</code> hoy en el taller).
    </CalloutBox>
  </div>
  <div class="col-span-6">

```bash
# 1. Crear spec antes del código
specs/001-study-links/spec.md

# 2. Pedir implementación guiada
$ agente "Lee spec.md y construye el MVP"

# 3. Resultado: código + tests alineados
✓ src/links.ts  ✓ tests/links.test.ts
```

  </div>
</div>

<!--
Tiempo: 4 min
Qué decir: Spec-First es el punto de entrada ideal. Escribes la spec antes de picar código para que la primera versión nazca limpia.
Qué enfatizar: Es el nivel que aplicaremos primero en nuestra práctica.
-->

---
layout: statement
---

<span class="slide-kicker">Tipo 2 · Spec-Anchored</span>

# Spec-Anchored mantiene viva la spec en cada cambio del producto

<div class="grid grid-cols-12 gap-6 items-center mt-2">
  <div class="col-span-6 space-y-3">
    <p>La spec permanece en el repositorio y se actualiza cada vez que cambia un requisito o se añade una función <SourceTag id="S2" />.</p>
    <CalloutBox type="takeaway" title="Ejemplo real">
      Este mismo repositorio: pasamos de <code>001</code> → <code>002</code> → <code>003</code> actualizando la spec primero.
    </CalloutBox>
  </div>
  <div class="col-span-6">

```bash
# 1. Nuevo requisito: exportar enlaces
$ edit specs/002-exportar/spec.md

# 2. Planificar e implementar el cambio
$ agente "Aplica spec 002 sin romper RF-01"

# 3. Spec y tests evolucionan juntos
✓ 34 tests pass (0 regresiones)
```

  </div>
</div>

<!--
Tiempo: 4 min
Qué decir: Spec-Anchored es el estándar más práctico para proyectos reales en equipo: nunca cambias el comportamiento sin actualizar la spec.
Qué enfatizar: Evita que la documentación quede obsoleta a la semana siguiente.
-->

---
layout: statement
---

<span class="slide-kicker">Tipo 3 · Spec-as-Source</span>

# Spec-as-Source convierte la spec en el único archivo que editas

<div class="grid grid-cols-12 gap-6 items-center mt-2">
  <div class="col-span-6 space-y-3">
    <p>Los humanos solo modifican la especificación; los agentes regeneran el código completo a partir de ella <SourceTag id="S2" />.</p>
    <CalloutBox type="antipattern" title="Cuándo usarlo">
      Solo en flujos muy maduros con pruebas exhaustivas; requiere alta confianza en la regeneración.
    </CalloutBox>
  </div>
  <div class="col-span-6">

```bash
# 1. Solo el humano edita la spec
$ edit specs/api-pagos.spec.md

# 2. El agente regenera el código fuente
$ sdd-build specs/api-pagos.spec.md

# 3. El código generado no se edita a mano
→ generated/api-pagos/ (verificado)
```

  </div>
</div>

<!--
Tiempo: 4 min
Qué decir: En Spec-as-Source la spec es literalmente el código fuente de alto nivel. Es el enfoque más ambicioso, explorado por plataformas como Tessl.
Qué enfatizar: Para aprender hoy, dominemos Spec-First y Spec-Anchored.
-->

---
layout: statement
---

<span class="slide-kicker">Markdown</span>

# Markdown es el idioma común entre personas y agentes de IA

<div class="grid grid-cols-12 gap-7 items-center mt-2">
  <div class="col-span-6 space-y-3">
    <p>Es texto plano ligero, legible sin programas especiales y perfecto para comparar cambios en Git.</p>

```markdown
## RF-01: Guardar enlace
- **Cuando** llegue una URL válida,
  el sistema debe guardarla.
- **Si** ya existe, debe rechazarla.
```

  </div>
  <div class="col-span-6">
    <img
      src="/illustrations/markdown.jpg"
      alt="Documento estructurado plano que conecta simultáneamente un plano humano y un núcleo de inteligencia artificial"
      class="w-full max-h-[370px] rounded-2xl border object-cover shadow-lg"
      style="border-color: var(--border);"
    >
  </div>
</div>

<!--
Tiempo: 5 min
Qué decir: ¿Por qué no usamos Word o PDF para especificaciones? Porque un agente lee Markdown al instante, consume pocos tokens y Git puede versionar cada línea.
Qué enfatizar: Con encabezados, listas y bloques de código tienes todo lo que necesitas.
-->

---
layout: statement
---

<span class="slide-kicker">Cómo se trabaja con SDD</span>

# `AGENTS.md`, `specs/` y el Modo Plan ordenan el trabajo del agente

<div class="grid grid-cols-12 gap-7 items-center mt-2">
  <div class="col-span-6 space-y-3">
    <p><strong><code>AGENTS.md</code>:</strong> "README para agentes" con comandos, estilo y reglas fijas del repo <SourceTag id="S6" />.</p>
    <p><strong><code>specs/</code>:</strong> guarda qué construir y sus criterios antes de tocar código <SourceTag id="S3" /> <SourceTag id="S4" />.</p>
    <p><strong>Modo Plan:</strong> obliga al agente a proponer su diseño y pedir aprobación antes de editar.</p>
  </div>
  <div class="col-span-6">
    <img
      src="/illustrations/modo-plan.svg"
      alt="Capas isométricas de plano técnico alineadas verticalmente antes de iniciar la ejecución"
      class="w-full max-h-[370px] rounded-2xl border object-cover shadow-lg"
      style="border-color: var(--border);"
    >
  </div>
</div>

<!--
Tiempo: 4 min
Qué decir: Esta tríada es el corazón del día a día: AGENTS.md le da memoria, specs/ le da el objetivo y el Modo Plan evita que modifique archivos a ciegas.
Qué enfatizar: Nunca dejes que el agente escriba código grande sin revisar primero su plan.
-->

---
layout: diagram
---

<span class="slide-kicker">Flujo completo SDD</span>

# El ciclo SDD conecta reglas, requisitos, diseño, tareas y pruebas

<div class="my-auto">
  <CicloSdd />
</div>

<!--
Tiempo: 2 min
Qué decir: Así se unen todas las piezas que acabamos de ver en un ciclo cerrado con verificación.
Qué enfatizar: Siempre cerramos verificando contra los criterios EARS de la spec.
-->

---
layout: diagram
---

<span class="slide-kicker">Mapa de archivos</span>

# Cada artefacto responde una pregunta distinta del proyecto

<div class="my-auto">
  <MapaArtefactos />
</div>

<!--
Tiempo: 2 min
Qué decir: Guarden esta imagen mental: un archivo por responsabilidad. Tomamos 5 minutos de pausa y pasamos a construir study-links paso a paso.
Qué enfatizar: No mezclar decisiones de código dentro de spec.md.
-->
