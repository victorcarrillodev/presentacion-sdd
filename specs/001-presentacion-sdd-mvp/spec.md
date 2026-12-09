# Especificación 001 — Presentación del Taller de SDD (MVP)

> **Estado:** Reemplazada por [002-rediseno-profesional](../002-rediseno-profesional/spec.md) (histórico)  
> **Documento de gobierno:** [constitution.md](../../docs/constitution.md)

---

## 1. Contexto y Objetivo

### Contexto
Estudiantes universitarios de Ingeniería en Sistemas suelen utilizar asistentes de inteligencia artificial mediante *prompting ad-hoc* (*vibe coding*), obteniendo resultados inconsistentes, difíciles de mantener y sin trazabilidad. Al no contar con experiencia previa en metodologías estructuradas para desarrollo asistido por IA, necesitan una introducción clara, descriptiva y progresiva desde los conceptos más básicos.

### Objetivo
Crear una presentación didáctica y práctica para un taller presencial o síncrono de **3 horas** que guíe a los estudiantes desde los fundamentos básicos hasta la capacidad de programar con IA aplicando **Spec-Driven Development (SDD)**, tomando como referencia pedagógica la estructura de capítulos del curso de Brais Moure (*"El fin del Vibe Coding"* / `hello-sdd`) y culminando con la construcción guiada de un sistema rápido propio: **Gestor de Enlaces de Estudio (`study-links`)**.

---

## 2. Usuarios

| Rol | Descripción | Necesidad principal |
| :--- | :--- | :--- |
| **Estudiante (Audiencia)** | Estudiante universitario de Ingeniería en Sistemas con conocimientos básicos y sin experiencia previa en SDD ni flujos avanzados con IA. | Comprender conceptos básicos paso a paso, ver ejemplos claros sin sobrecarga de texto y aplicar SDD en un ejercicio guiado. |
| **Ponente / Instructor** | Autor del taller (Víctor Manuel Carrillo Rojas). | Contar con diapositivas visuales limpias, notas del orador detalladas para mantener el ritmo de las 3 horas, su perfil profesional y acceso rápido al repositorio para los asistentes. |

---

## 3. Historias de Usuario

- **HU-01:** Como **estudiante**, quiero entender con conceptos básicos qué es el flujo de desarrollo clásico, qué es el *vibe coding* y por qué falla en proyectos reales, para comprender el propósito de SDD antes de ver herramientas.
- **HU-02:** Como **estudiante**, quiero conocer los 3 tipos de SDD y los artefactos clave (constitución, especificación con criterios claros, reglas para agentes, habilidades y conectores externos) explicados de forma visual y descriptiva, para saber cómo se organiza un proyecto guiado por especificaciones.
- **HU-03:** Como **estudiante**, quiero seguir paso a paso un ejemplo práctico rápido (`study-links`: guardar, etiquetar, buscar y listar enlaces de estudio sin duplicados), para ser capaz de programar con IA usando SDD al finalizar el taller.
- **HU-04:** Como **estudiante**, quiero escanear un código QR permanente durante la sesión para acceder al repositorio oficial de la presentación y consultar el material después del taller.
- **HU-05:** Como **ponente**, quiero presentar mi perfil profesional y redes sociales al inicio o cierre de la sesión, y contar con notas del orador en cada diapositiva de contenido, para conducir el taller de 3 horas con fluidez.

---

## 4. Requisitos Funcionales

### RF-01: Portada, Perfil Profesional y Acceso al Repositorio
La presentación debe incluir una apertura y cierre institucional que identifiquen el taller, al ponente y el acceso al material.
- **Datos del perfil profesional del ponente:**
  - **Nombre:** Víctor Manuel Carrillo Rojas
  - **Rol:** Desarrollador Fullstack Freelancer (+5 años de experiencia)
  - **Formación:** Egresado de la Universidad UNIVER
  - **Experiencia destacada:** Desarrollo de sistemas para el Ayuntamiento de Tlaquepaque, incluyendo Ordenamiento Territorial (`ordenamiento.tlaquepaque.gob.mx`) y Conciliación Bancaria.
  - **Redes sociales:**
    - GitHub: `https://github.com/victorcarrillodev`
    - X: `https://x.com/victor_car_dev`
    - Instagram: `https://www.instagram.com/victorcarrillo079/`
    - Facebook: `https://www.facebook.com/manuel.carrillo.rojas`
- **Criterios de aceptación (EARS):**
  - *La presentación debe* mostrar una diapositiva de portada con el título del taller, subtítulo orientado a SDD y contexto del curso.
  - *La presentación debe* incluir una sección con el perfil profesional del ponente, su trayectoria resumida y los enlaces a sus cuatro redes sociales.
  - *La presentación debe* mostrar un código QR estático que no caduque y dirija directamente a `https://github.com/victorcarrillodev/presentacion-sdd`.

### RF-02: Bloque Teórico Introductorio (Inspirado en capítulos de referencia)
La presentación debe explicar los fundamentos desde cero para audiencia sin conocimientos previos, siguiendo la progresión de capítulos de referencia:
1. Introducción al curso de SDD.
2. ¿Qué es Spec-Driven Development?
3. El flujo de desarrollo clásico.
4. *Vibe coding*: qué es y por qué no sirve para desarrollar en serio.
5. Los 3 tipos de SDD (*Spec-First*, *Spec-Anchored*, *Spec-as-Source*).
- **Criterios de aceptación (EARS):**
  - *Cuando* se presente cada capítulo teórico, *la presentación debe* introducir primero el problema o concepto básico antes de mostrar terminología técnica avanzada.
  - *La presentación debe* contrastar visualmente el flujo de *vibe coding* frente al flujo SDD.
  - *La presentación debe* explicar de forma descriptiva y diferenciada los 3 tipos de SDD con al menos un ejemplo de uso para cada uno.

### RF-03: Bloque de Artefactos y Ecosistema SDD
La presentación debe enseñar de manera general y comprensible los elementos que guían a un agente de IA en SDD: Constitución del proyecto, Especificación (el QUÉ y el POR QUÉ) con criterios de aceptación en notación EARS, Plan, Tareas, archivo de contexto para agentes, habilidades reutilizables (*skills*) y conectores de contexto externo (*MCPs*).
- **Criterios de aceptación (EARS):**
  - *La presentación debe* dedicar una secuencia clara a explicar el rol de cada artefacto dentro del ciclo *Constitución → Especificación → Plan → Tareas → Implementación y Verificación*.
  - *Cuando* se explique la notación EARS, *la presentación debe* incluir ejemplos sencillos en español adaptados a estudiantes universitarios.
  - *La presentación debe* mostrar la estructura pedagógica recomendada: problema real, concepto SDD, ejemplo concreto, anti-patrón común y conclusión práctica (*takeaway*).

### RF-04: Bloque Práctico Guiado — Sistema `study-links`
La presentación debe guiar la creación rápida de un **Gestor de Enlaces de Estudio (`study-links`)** aplicando el ciclo SDD completo dentro del taller de 3 horas.
- **Criterios de aceptación (EARS):**
  - *La presentación debe* definir claramente el alcance del ejercicio `study-links`: guardar enlaces de estudio con tema o etiqueta, buscarlos, listarlos y evitar duplicados o enlaces inválidos.
  - *Mientras* se desarrolla la parte práctica, *las diapositivas deben* mostrar paso a paso cómo pasar de la idea inicial a las preguntas de aclaración, la especificación, la planificación y la implementación asistida por IA.
  - *La presentación debe* incluir los casos límite y criterios de validación que los estudiantes deben verificar en su solución de `study-links`.

### RF-05: Densidad Visual y Notas del Orador
Cada diapositiva debe mantener una carga cognitiva baja para facilitar la comprensión de principiantes y asistir al ponente.
- **Criterios de aceptación (EARS):**
  - *La presentación debe* limitar cada diapositiva a una idea principal, con un máximo de 5 a 7 puntos breves (o hasta ~6 líneas de texto) y fragmentos de código cortos o revelados de forma progresiva.
  - *La presentación debe* priorizar esquemas, comparativas y diagramas visuales frente a párrafos extensos.
  - *La presentación debe* incluir notas del orador en toda diapositiva de contenido con qué explicar, qué enfatizar y referencia de tiempo para ajustar el taller a 3 horas (180 minutos), siguiendo esta distribución:
    - **Bloque teórico (fundamentos + ecosistema SDD):** 85 minutos.
    - **Pausa intermedia (preguntas / descanso):** 5 minutos.
    - **Bloque práctico guiado (`study-links` con SDD):** 80 minutos.
    - **Cierre y preguntas y respuestas (Q&A) final:** 10 minutos.

---

## 5. Requisitos No Funcionales

- **RNF-01 (Idioma):** Todo el contenido visible y las notas del orador deben redactarse en español, conservando términos técnicos estándar en inglés solo cuando aporten claridad (*Spec-Driven Development*, *vibe coding*, *prompt*, *CLI*, *MCP*, *skill*).
- **RNF-02 (Legibilidad en proyección):** El contraste, la tipografía y el tamaño de diagramas y ejemplos deben ser legibles en un aula o proyector sin que ningún elemento quede cortado, solapado o requiera desplazamiento vertical.
- **RNF-03 (Coherencia y verificabilidad):** Todos los ejemplos de especificaciones, reglas para agentes y comandos mostrados deben ser realistas y consistentes entre sí.
- **RNF-04 (Permanencia del QR):** El código QR hacia el repositorio debe generarse como enlace directo y estático (sin acortadores temporales ni servicios con expiración).

---

## 6. Casos Límite

1. **Estudiante sin experiencia previa con IA o metodología:** Si un asistente desconoce por completo qué es un *prompt* o una especificación, las primeras diapositivas deben cubrir el concepto desde cero sin asumir vocabulario previo.
2. **Desfase de tiempo en el taller de 3 horas:** Si la parte teórica o práctica toma más tiempo del previsto, las notas del orador deben indicar qué ejemplos o profundizaciones pueden resumirse sin romper el flujo principal.
3. **Contenido extenso en un mismo tema:** Si un concepto o ejemplo supera los límites visuales de una diapositiva, debe dividirse en múltiples diapositivas o revelarse por pasos para evitar desbordamiento visual.
4. **Enlace del QR en proyector:** Si los estudiantes escanean el QR desde el fondo del aula, el código debe tener suficiente tamaño, contraste y margen silencioso (*quiet zone*) para leerse correctamente.

---

## 7. Fuera de Alcance (MVP)

Quedan explícitamente fuera de esta primera versión:
- Publicación o alojamiento web en producción de la presentación.
- Widgets interactivos complejos o editores de código ejecutables embebidos dentro de las diapositivas.
- Grabación en video, locución automatizada o subtítulos.
- Traducción a otros idiomas distintos del español.
- Implementación completa del código del proyecto `study-links` dentro de este documento de especificación (solo se especifica el material de la presentación que lo guía).

---

## 8. Criterios de Finalización

Esta especificación se considerará implementada y lista cuando:
1. Existan todas las diapositivas correspondientes a los bloques definidos (portada/perfil/QR, bloque teórico por capítulos, bloque de artefactos SDD y guía práctica de `study-links`).
2. Todas las diapositivas de contenido incluyan sus notas del orador en español y tiempos orientativos que sumen el taller de 3 horas.
3. Ninguna diapositiva presente desbordamiento visual, texto cortado ni solapamientos al renderizarse.
4. El código QR haya sido probado y apunte de forma permanente al repositorio oficial.
5. La compilación final del proyecto de presentación se complete sin errores.

---

## 9. Dudas Abiertas `[NECESITA ACLARACIÓN]`

*Sin dudas abiertas pendientes. Todas las aclaraciones iniciales fueron resueltas.*
