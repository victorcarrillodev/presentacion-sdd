# Spec-Driven Development (SDD) — Presentación

Presentación interactiva en HTML basada en **Reveal.js 5.1.0** (con todos los assets locales para funcionar 100% sin conexión), diseñada para una sesión técnica de **180 minutos (46 diapositivas)** por **Víctor Manuel Carrillo Rojas**.

Basada en buenas prácticas de ingeniería de pruebas, variantes `*DD` y el enfoque práctico de [`mouredev/hello-sdd`](https://github.com/mouredev/hello-sdd) y el directo [*El fin del Vibe Coding*](https://www.youtube.com/live/5HaOxAAA5qI).

## Contenido

- **Apertura (10 min):** Agenda y tesis central.
- **Bloque 1 (20 min):** Cómo trabajábamos con TDD, las 3 leyes, *Red → Green → Refactor*, fortalezas, punto ciego y quiebre con LLMs.
- **Bloque 2 (20 min):** ¿Qué es el Vibe Coding?, dónde sirve y el *Muro del 80%* en producción.
- **Bloque 3 (20 min):** TDD (Chicago vs Londres), BDD, ATDD, DDD, Contract-Driven y puente desde el SDLC clásico (7 fases) hacia SDD.
- **Pausa (10 min):** Temporizador interactivo en pantalla.
- **Bloque 4 (45 min):** Qué es y qué NO es SDD, los 3 tipos (*Spec-First*, *Spec-Anchored*, *Spec-as-Source*), `constitution.md`, `AGENTS.md`, `spec.md`, **notación EARS**, clarificación QA, `plan.md`, `tasks.md`, los 8 prompts esenciales e integración SDD + TDD.
- **Bloque 5 (30 min):** Práctica End-to-End con **`habits-cli`** (`RF-1`..`RF-11` en EARS, `plan.md`, `tasks.md`, TDD con `pytest`, validación `RF por RF` y flujo de cambio).
- **Bloque 6 (25 min):** El siguiente nivel (bucle del agente, Modo Plan, Skills reutilizables), anti-patrones, adopción en *legacy*, taller práctico en parejas (15 min), checklist y Q&A.

## Cómo abrirla localmente

Para habilitar la **Vista de Ponente** (notas + cronómetro) sin restricciones de `file://` en el navegador, sirve la carpeta con Python:

```bash
python3 -m http.server 8000
```

Abre `http://localhost:8000` en tu navegador.

## Atajos de teclado

- `S` — Abrir vista de ponente (notas y tiempo)
- `O` — Vista general de todas las diapositivas
- `F` — Pantalla completa
- `Alt` + `Click` — Zoom en cualquier zona o diagrama
