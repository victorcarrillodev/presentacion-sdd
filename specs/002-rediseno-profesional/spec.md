# Especificación 002 — Rediseño Profesional de la Presentación del Taller de SDD

> **Estado:** Reemplazada por [003-narrativa-y-presencia-visual](../003-narrativa-y-presencia-visual/spec.md) (histórico)  
> **Reemplaza a:** [001-presentacion-sdd-mvp](../001-presentacion-sdd-mvp/spec.md) (la 001 queda como histórico)  
> **Documento de gobierno:** [constitution.md](../../docs/constitution.md)

---

## 1. Contexto y Objetivo

### Contexto
La versión entregada con la spec 001 cumple los requisitos funcionales (180 min, perfil, QR, práctica `study-links`), pero el resultado se percibe poco maduro para un contexto profesional:
- **Contenido:** abundan títulos genéricos del tipo "¿Qué es X?", analogías simples y afirmaciones sin respaldo.
- **Apariencia:** el diseño es genérico (tema por defecto), sin identidad propia.
- **Gráficos:** los diagramas son cajas básicas y casi no hay material visual que refuerce las ideas.

### Objetivo
Reemplazar la presentación por una versión de **aspecto corporativo y con identidad propia**, con una **narrativa sólida**, **contenido riguroso y verificable** y **material gráfico profesional**. Se conservan el público (estudiantes de Ingeniería en Sistemas sin conocimientos previos), la duración (180 min), el perfil del ponente, el QR permanente y el caso práctico `study-links`.

---

## 2. Usuarios

| Rol | Descripción | Necesidad principal |
| :--- | :--- | :--- |
| **Estudiante** | Universitario de Ingeniería en Sistemas, sin experiencia en SDD. | Entender el problema, el método y su evidencia sin sentirse ante material infantil ni sobrecargado. |
| **Ponente** | Víctor Manuel Carrillo Rojas. | Una presentación que proyecte profesionalismo, con un hilo narrativo claro y respaldo para sus afirmaciones. |

---

## 3. Historias de Usuario

- **HU-01:** Como **ponente**, quiero una identidad visual coherente (paleta y tipografía) para que la presentación se vea corporativa y reconocible como mía.
- **HU-02:** Como **estudiante**, quiero seguir una historia con un hilo conductor (problema → fallo → método → prueba) para entender por qué importa SDD y no solo qué es.
- **HU-03:** Como **estudiante**, quiero diagramas e ilustraciones claros que expliquen visualmente los conceptos clave para retenerlos mejor que con texto.
- **HU-04:** Como **ponente**, quiero que cada afirmación relevante tenga una fuente verificable para defenderla ante preguntas.
- **HU-05:** Como **estudiante**, quiero material legible desde el fondo del aula para poder seguir el taller sin esfuerzo.

---

## 4. Requisitos Funcionales

### RF-01: Identidad visual corporativa
Estilo **corporativo moderno** con fondo oscuro grafito, acento verde esmeralda y acento secundario rosa para énfasis y alertas.
- *La presentación debe* aplicar una paleta única y consistente: grafito `#111418` (fondo), esmeralda `#10B981` (acento principal) y rosa `#F472B6` (acento secundario).
- *La presentación debe* usar una familia tipográfica de títulos distintiva (**Space Grotesk**), una de cuerpo legible y una monoespaciada para código.
- *La presentación debe* mantener la misma composición base (márgenes, jerarquía de títulos, pie de página) en todas las diapositivas.
- *Cuando* se reutilice un mismo tipo de contenido (cita, alerta, definición, comparativa), *la presentación debe* mostrarlo con el mismo estilo visual.

### RF-02: Narrativa con hilo conductor
La presentación debe contar una historia en cuatro actos: **Problema → Fallo → Método → Prueba**.
- *La presentación debe* organizar el bloque teórico y la práctica en esos cuatro actos, con una diapositiva separadora por acto.
- *La presentación debe* titular cada diapositiva con una **afirmación** que exprese su idea (por ejemplo, "Un prompt no es una especificación") y no con una etiqueta genérica.
- *Cuando* se introduzca un concepto nuevo, *la presentación debe* enlazarlo con el problema que resuelve.
- *La presentación debe* terminar el bloque práctico demostrando que el método resolvió el problema planteado al inicio.

### RF-03: Rigor y verificabilidad del contenido
- *La presentación debe* respaldar con una fuente verificable cada dato, cifra o afirmación sobre la industria.
- *La presentación debe* incluir solo fuentes que hayan sido verificadas y aprobadas por el ponente antes de su inclusión.
- *Si* una afirmación no tiene fuente verificable, *entonces la presentación debe* omitirla o presentarla explícitamente como opinión del ponente.
- *La presentación debe* incluir una diapositiva final de **referencias** con todas las fuentes citadas.
- *La presentación debe* sustituir las analogías simples por ejemplos reales de proyectos, herramientas o prácticas de la industria.
- *La presentación debe* conservar y actualizar la referencia al curso de Brais Moure como una fuente más, sin depender de ella como estructura única.

### RF-04: Diagramas profesionales
- *La presentación debe* incluir diagramas diseñados a medida (no cajas genéricas) al menos para: el ciclo de vida SDD, el contraste *vibe coding* vs. SDD, el mapa de artefactos del proyecto y los 3 tipos de SDD.
- *La presentación debe* mostrar en cada diagrama solo los elementos necesarios para su idea, con etiquetas legibles a distancia.
- *La presentación debe* usar la paleta definida en RF-01 en todos los diagramas.

### RF-05: Ilustraciones de apoyo
- *La presentación debe* incluir entre 8 y 10 ilustraciones conceptuales de estilo uniforme: portada, 4 separadores de acto (Problema, Fallo, Método, Prueba) y 3 metáforas visuales clave.
- *La presentación debe* usar un solo estilo ilustrativo coherente con la paleta de RF-01.
- *La presentación no debe* usar imágenes con texto incrustado, logotipos de terceros ni retratos de personas reales.

### RF-06: Estructura y tiempos
- *La presentación debe* mantener la distribución de 180 min: 85 min de teoría, 5 min de pausa, 80 min de práctica y 10 min de cierre y Q&A.
- *La presentación debe* conservar el perfil del ponente y las cuatro redes sociales, y mostrar el QR permanente a `https://github.com/victorcarrillodev/presentacion-sdd` en apertura, pausa y cierre.
- *La presentación debe* conservar la práctica `study-links` con su recorrido completo (constitución → aclaraciones → spec con EARS → plan y tareas → implementación y verificación).
- *La presentación debe* incluir notas del orador en cada diapositiva de contenido, con tiempo estimado.

### RF-07: Densidad visual
- *La presentación debe* limitar cada diapositiva a una idea principal, con texto breve y soporte gráfico dominante.
- *Si* un tema requiere más texto del permitido, *entonces la presentación debe* dividirlo en más diapositivas o revelarlo progresivamente.

---

## 5. Requisitos No Funcionales

- **RNF-01 (Idioma):** Contenido y notas en español, con términos técnicos estándar en inglés cuando aporten claridad.
- **RNF-02 (Legibilidad en proyección):** Tamaños de texto, contraste y diagramas legibles desde el fondo de un aula, sin recortes, solapamientos ni scroll.
- **RNF-03 (Funcionamiento sin conexión):** La presentación debe verse idéntica sin acceso a internet, incluidas tipografías e ilustraciones.
- **RNF-04 (Accesibilidad básica):** El contraste texto/fondo debe cumplir al menos el nivel AA y las imágenes deben tener texto alternativo.
- **RNF-05 (Peso razonable):** Las ilustraciones deben estar optimizadas para que el repositorio y la presentación carguen con fluidez.
- **RNF-06 (Mantenibilidad):** Los estilos de identidad deben definirse en un solo lugar, para cambiar la paleta o la tipografía sin tocar cada diapositiva.

---

## 6. Casos Límite

1. **Falta de internet en el aula:** todo el material gráfico y tipográfico debe estar disponible localmente.
2. **Proyector de bajo contraste:** el verde esmeralda y el rosa sobre grafito deben mantenerse distinguibles; no se debe depender solo del color para transmitir significado.
3. **Fuente no verificable:** si una cifra o cita no puede comprobarse, se elimina o se marca como opinión.
4. **Ilustración con defectos:** si una imagen generada tiene texto ilegible, artefactos o estilo distinto al resto, se descarta y se regenera.
5. **Retraso en el taller:** las notas siguen indicando qué contenido puede resumirse sin romper el hilo narrativo.

---

## 7. Fuera de Alcance

- Animaciones complejas, vídeo o audio embebido.
- Logotipo o marca institucional (la identidad se limita a paleta y tipografía).
- Publicación o alojamiento web de la presentación.
- Traducción a otros idiomas.
- Cambios en el contenido pedagógico de `study-links` más allá de mejorar su presentación.

---

## 8. Criterios de Finalización

1. La presentación anterior queda reemplazada y la spec 001 marcada como histórica.
2. Todas las diapositivas aplican la identidad definida en RF-01 sin excepciones.
3. Existe la estructura de 4 actos con sus separadores y títulos en forma de afirmación.
4. Toda afirmación relevante tiene fuente y existe la diapositiva de referencias.
5. Los cuatro diagramas de RF-04 y las ilustraciones de RF-05 están incluidos y se ven correctamente.
6. Los tiempos suman 180 min y cada diapositiva de contenido tiene notas del orador.
7. La exportación a imágenes no muestra desbordamientos y la revisión visual aprueba legibilidad y contraste.
8. Las pruebas automatizadas y la compilación pasan sin errores.

---

## 9. Dudas Abiertas

*Sin dudas abiertas.* Decisiones tomadas:

- **Constitución:** enmendada el 2026-12-09 (arts. 2.2, 3 y 6) para permitir diagramas a medida y tema propio; ver el registro de enmiendas en [constitution.md](../../docs/constitution.md).
- **Fuentes de la industria:** se investigan en la fase de plan, a partir de documentación oficial y fuentes primarias. El ponente aprueba la lista y solo se incluye lo verificado.
- **Ilustraciones:** entre 8 y 10 (portada, 4 separadores de acto y 3 metáforas clave).
