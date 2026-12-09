---
layout: act-divider
act: Acto 3
image: /illustrations/acto-3-metodo.jpg
alt: Plano técnico de precisión con capas y módulos geométricos interconectados en simetría
---

# Método

Spec-Driven Development convierte la intención en un contrato verificable.

<!--
Tiempo: 3 min
Qué decir: Pasamos al Acto 3: el método. Aquí veremos cómo se organiza SDD en la práctica y qué herramientas reales de la industria lo están adoptando.
Qué enfatizar: Cada pieza tiene una razón de ser muy concreta.
-->

---
layout: statement
---

# La especificación es el contrato entre tú y la IA

<div class="grid grid-cols-12 gap-6 mt-4 items-center">
  <div class="col-span-7 space-y-3 text-sm">
    <p>SDD significa escribir una especificación clara antes de generar código con IA, convirtiéndola en la fuente de verdad compartida <SourceTag id="S2" />.</p>
    <ul class="space-y-2">
      <li v-click>El humano define el <strong>qué</strong> y el <strong>por qué</strong>.</li>
      <li v-click>La IA propone el <strong>cómo</strong> y ejecuta tareas pequeñas.</li>
      <li v-click>Las pruebas validan que el código cumple el contrato.</li>
    </ul>
  </div>
  <div class="col-span-5">
    <img
      src="/illustrations/metafora-contrato.jpg"
      alt="Dos entidades geométricas conectadas por un plano central luminoso que representa el contrato de especificación"
      class="w-full rounded-xl border object-cover"
      style="border-color: var(--border);"
    >
  </div>
</div>

<!--
Tiempo: 6 min
Qué decir: En lugar de pedir código y cruzar los dedos, acordamos primero qué debe hacer el sistema. Ese acuerdo escrito es el contrato.
Qué enfatizar: El valor del ingeniero está en definir y validar ese contrato.
-->

---
layout: diagram
---

# Una spec puede nacer, vivir o convertirse en el código fuente

<div class="my-auto">
  <TresTiposSdd />
</div>

<div class="mt-2 text-xs text-right" style="color: var(--muted);">
  Taxonomía de niveles SDD según Birgitta Böckeler <SourceTag id="S2" />
</div>

<!--
Tiempo: 6 min
Qué decir: No todos los equipos usan SDD al mismo nivel. Spec-First es ideal para empezar; Spec-Anchored mantiene viva la spec en proyectos reales; Spec-as-Source es el nivel más automatizado.
Qué enfatizar: En el taller usaremos Spec-First y lo conectaremos con Spec-Anchored.
-->

---
layout: diagram
---

# El ciclo SDD separa reglas, requisitos, diseño y tareas

<div class="my-auto">
  <CicloSdd />
</div>

<div class="mt-2 text-xs text-right" style="color: var(--muted);">
  Flujo adoptado por herramientas como GitHub Spec Kit y Kiro <SourceTag id="S3" /> <SourceTag id="S4" />
</div>

<!--
Tiempo: 6 min
Qué decir: Tanto GitHub Spec Kit como Kiro convergen en esta idea: separar constitución, requisitos, diseño técnico y tareas ejecutables antes de implementar.
Qué enfatizar: La línea punteada rosa es clave: al final siempre verificamos contra la spec.
-->

---
layout: diagram
---

# Cada artefacto responde una pregunta distinta del proyecto

<div class="my-auto">
  <MapaArtefactos />
</div>

<!--
Tiempo: 5 min
Qué decir: Aquí tienen el mapa completo. La regla es no mezclar responsabilidades: en spec.md no van frameworks ni rutas de archivos; eso vive en plan.md.
Qué enfatizar: Mantener estos documentos pequeños y enfocados facilita que la IA no se pierda.
-->

---
layout: statement
---

# La notación EARS elimina la ambigüedad en los requisitos

<p class="text-xs mb-3" style="color: var(--muted);">
  Mavin et al. (IEEE RE 2009): cláusulas en orden fijo para requisitos verificables <SourceTag id="S5" />.
</p>

| Patrón | Estructura | Ejemplo |
| :--- | :--- | :--- |
| **Ubicuo** | *El sistema debe...* | *El sistema debe* listar los enlaces. |
| **Evento** | *Cuando [x], el sistema debe...* | *Cuando* llegue una URL, *el sistema debe* validarla. |
| **Estado** | *Mientras [x], el sistema debe...* | *Mientras* esté vacía, *el sistema debe* guiar. |
| **Error** | *Si [x], entonces el sistema debe...* | *Si* ya existe, *entonces el sistema debe* rechazarla. |

<!--
Tiempo: 6 min
Qué decir: EARS nació en ingeniería de sistemas críticos y hoy lo usan herramientas modernas como Kiro. Con solo cuatro plantillas en español convierten un deseo vago en un requisito comprobable.
Qué enfatizar: Cada fila se puede traducir directamente a un caso de prueba.
-->

---
layout: statement
---

# Cada sesión con un agente empieza sin memoria

<div class="grid grid-cols-12 gap-6 mt-4 items-center">
  <div class="col-span-7 space-y-3 text-sm">
    <p><code>AGENTS.md</code> es un formato abierto en Markdown ("README para agentes") que concentra comandos, estilo y reglas del repositorio <SourceTag id="S6" />.</p>
    <div class="grid grid-cols-2 gap-3 text-xs pt-1">
      <CalloutBox type="concept" title="Skills">
        Manuales reutilizables que la IA carga bajo demanda para tareas concretas.
      </CalloutBox>
      <CalloutBox type="takeaway" title="MCPs">
        Conectores estándar a herramientas externas, como Context7 (docs) o Playwright (navegador).
      </CalloutBox>
    </div>
  </div>
  <div class="col-span-5">
    <img
      src="/illustrations/metafora-memoria.jpg"
      alt="Nodo de inteligencia artificial recibiendo contexto ordenado desde un manual estructurado"
      class="w-full rounded-xl border object-cover"
      style="border-color: var(--border);"
    >
  </div>
</div>

<!--
Tiempo: 5 min
Qué decir: Si abren una nueva conversación con un agente, no recuerda nada de ayer. AGENTS.md le da el contexto fijo; las Skills le enseñan procedimientos; los MCPs le dan acceso a documentación o navegador real.
Qué enfatizar (recorte opcional): Si falta tiempo, resumir Skills y MCPs en una frase cada uno.
-->

---
layout: statement
---

# Un método claro vale más que diez prompts improvisados

<div class="grid grid-cols-12 gap-6 mt-4 items-center">
  <div class="col-span-7 space-y-3">
    <CalloutBox type="antipattern" title="Qué evitar al aplicar SDD">
      Mezclar decisiones de código en <code>spec.md</code> o pedirle al agente que implemente todo sin dividir en tareas.
    </CalloutBox>
    <CalloutBox type="takeaway" title="Listos para la práctica">
      Con <code>constitution</code>, <code>spec</code> (EARS), <code>plan</code> y <code>tasks</code> tenemos todo para construir <code>study-links</code> <SourceTag id="S7" />.
    </CalloutBox>
  </div>
  <div class="col-span-5">
    <img
      src="/illustrations/metafora-tareas.jpg"
      alt="Secuencia de bloques modulares encajando paso a paso sobre una ruta lineal"
      class="w-full rounded-xl border object-cover"
      style="border-color: var(--border);"
    >
  </div>
</div>

<!--
Tiempo: 3 min
Qué decir: Cerramos el bloque teórico con esta idea: tareas pequeñas y verificables. Tomamos 5 minutos de pausa y pasamos al taller práctico.
Qué enfatizar: Recordar el curso de referencia de MoureDev (hello-sdd) como material complementario.
-->
