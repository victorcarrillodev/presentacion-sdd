# Tareas 001 — Presentación del Taller de SDD (MVP)

> **Especificación:** [spec.md](./spec.md)  
> **Plan Técnico:** [plan.md](./plan.md)  
> **Constitución:** [constitution.md](../../docs/constitution.md)

Lista de tareas atómicas (máx. 20–30 min cada una) ordenadas por dependencia.

---

## Fase 1: Infraestructura Base y Assets

- [ ] **T-01 — Inicializar proyecto Slidev y dependencias de QA visual** *(~20 min)*
  - **Cubre:** Infraestructura del Plan, `RNF-02`
  - **Descripción:** Crear `package.json` con Slidev y `playwright-chromium` usando `pnpm`, configurando los scripts `dev`, `build` y `export`.
  - **Hecho cuando:** `pnpm install` finaliza sin errores y `pnpm exec slidev --version` responde correctamente en terminal.

- [ ] **T-02 — Generar código QR estático permanente hacia el repositorio** *(~15 min)*
  - **Cubre:** `RF-01`, `RNF-04`
  - **Descripción:** Generar `public/qr-repo.svg` de forma local y determinista apuntando directamente a `https://github.com/victorcarrillodev/presentacion-sdd` (sin acortadores externos), con margen silencioso (*quiet zone*) adecuado.
  - **Hecho cuando:** El archivo `public/qr-repo.svg` existe, es un SVG válido y al escanearlo abre exactamente `https://github.com/victorcarrillodev/presentacion-sdd`.

- [ ] **T-03 — Crear componentes Vue reutilizables** *(~25 min)*
  - **Cubre:** `RF-01`, `RF-03`, `RNF-02`
  - **Descripción:** Implementar `components/ProfileCard.vue`, `components/QrRepo.vue` y `components/CalloutBox.vue` (variantes `concept`, `antipattern`, `takeaway`) con estilos UnoCSS de alto contraste en modo oscuro.
  - **Hecho cuando:** Los 3 componentes existen en `components/`, no presentan errores de sintaxis Vue/Vite y aceptan sus props esperadas.

- [ ] **T-04 — Configurar `slides.md` como punto de entrada global** *(~15 min)*
  - **Cubre:** `RF-01`, `RF-05`, `RNF-01`, `RNF-02`
  - **Descripción:** Crear `slides.md` con el *headmatter* del taller (título, tema oscuro, `aspectRatio: 16/9`, `lineNumbers: true`) e importaciones `src:` hacia los archivos de `pages/`.
  - **Hecho cuando:** `slides.md` referencia los 6 módulos de `pages/` en orden y define la configuración global de Slidev.

---

## Fase 2: Redacción de Módulos de Diapositivas

- [ ] **T-05 — Redactar `pages/00-apertura-perfil.md` (10 min)** *(~20 min)*
  - **Cubre:** `RF-01`, `RF-05`, `RNF-01`
  - **Descripción:** Crear las slides de portada, perfil profesional de Víctor Manuel Carrillo Rojas (UNIVER, +5 años Fullstack Freelancer, sistemas del Ayuntamiento de Tlaquepaque y sus 4 redes sociales) y agenda de 180 min con `QrRepo.vue` y notas del orador.
  - **Hecho cuando:** El archivo contiene las 3 slides planificadas, cada slide de contenido tiene bloque `<!-- ... -->` y los tiempos suman 10 minutos.

- [ ] **T-06 — Redactar `pages/01-fundamentos-sdd.md` (35 min)** *(~30 min)*
  - **Cubre:** `RF-02`, `RF-05`, `RNF-01`, `RNF-02`
  - **Descripción:** Redactar desde cero los capítulos inspirados en el curso de referencia: introducción al SDD, qué es SDD, flujo clásico (diagrama Mermaid), *vibe coding* vs. SDD (comparativa visual) y los 3 tipos de SDD (*Spec-First*, *Spec-Anchored*, *Spec-as-Source*), respetando límites de densidad y notas del orador.
  - **Hecho cuando:** Todas las slides cumplen ≤7 bullets / ≤6 líneas, incluyen al menos un diagrama Mermaid y comparativa visual, y sus notas del orador suman 35 minutos.

- [ ] **T-07 — Redactar `pages/02-artefactos-ecosistema.md` (40 min)** *(~30 min)*
  - **Cubre:** `RF-03`, `RF-05`, `RNF-01`, `RNF-03`
  - **Descripción:** Explicar el ciclo completo (`Constitution → Spec → Plan → Tasks → Implementación`), notación EARS en español con ejemplos sencillos, `AGENTS.md`, *skills*, *MCPs* (Context7 y Playwright), anti-patrones y *takeaway* con `CalloutBox.vue`.
  - **Hecho cuando:** Cada artefacto tiene su secuencia clara sin bloques de código >15 líneas visibles, hay ejemplos EARS en español y las notas del orador suman 40 minutos.

- [ ] **T-08 — Redactar `pages/03-pausa-preguntas.md` (5 min)** *(~10 min)*
  - **Cubre:** `RF-01`, `RF-05`, `RNF-01`
  - **Descripción:** Crear la slide de transición intermedia para 5 minutos de descanso/preguntas rápidas antes del bloque práctico, mostrando `QrRepo.vue`.
  - **Hecho cuando:** La slide existe con `QrRepo.vue` visible y notas del orador indicando el tiempo de 5 minutos.

- [ ] **T-09 — Redactar `pages/04-practica-study-links.md` (80 min)** *(~30 min)*
  - **Cubre:** `RF-04`, `RF-05`, `RNF-01`, `RNF-03`
  - **Descripción:** Construir la guía paso a paso del sistema rápido `study-links`: presentación del reto, constitución mínima, preguntas de aclaración, `spec.md` con EARS (`v-click`), `plan.md` y `tasks.md`, implementación asistida por IA y verificación de casos límite (duplicados, URL vacía/inválida).
  - **Hecho cuando:** El flujo completo de `study-links` está cubierto con ejemplos realistas y progresivos, e incluye notas del orador cuyos tiempos suman 80 minutos.

- [ ] **T-10 — Redactar `pages/05-cierre-qa.md` (10 min)** *(~15 min)*
  - **Cubre:** `RF-01`, `RF-05`, `RNF-01`, `RNF-04`
  - **Descripción:** Crear la slide de resumen accionable para estudiantes y la slide final de Q&A con `ProfileCard.vue` y `QrRepo.vue`.
  - **Hecho cuando:** Ambas slides existen en español, muestran perfil, 4 redes y QR permanente, y sus notas del orador suman 10 minutos.

---

## Fase 3: Verificación y Quality Gates

- [ ] **T-11 — Auditoría de notas, tiempos (180 min) y compilación limpia** *(~20 min)*
  - **Cubre:** `RF-05`, `RNF-01`, `RNF-03`
  - **Descripción:** Revisar que todas las slides de contenido tengan notas `<!-- ... -->`, confirmar que la suma de tiempos sea `85 + 5 + 80 + 10 = 180 min` y ejecutar `pnpm build`.
  - **Hecho cuando:** `pnpm build` termina con código de salida `0` sin errores y la auditoría confirma 100% de cobertura de notas y tiempos.

- [ ] **T-12 — QA visual con Playwright (cero *overflow* y escaneo de QR)** *(~25 min)*
  - **Cubre:** `RNF-02`, `RNF-04`, Criterios de Finalización
  - **Descripción:** Exportar las diapositivas a PNG/PDF con Slidev + `playwright-chromium` o inspeccionarlas en `http://localhost:3030` para detectar texto cortado, scroll vertical no intencionado, solapamientos o diagramas ilegibles; corregir cualquier ajuste necesario.
  - **Hecho cuando:** Todas las slides exportadas/renderizadas se ven completas sin *overflow* ni solapamientos, y `pnpm build` vuelve a pasar con código `0` tras cualquier ajuste final.
