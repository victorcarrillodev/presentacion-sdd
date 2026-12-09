# Spec-Driven Development (SDD) — Conferencia de 3 Horas

Presentación interactiva en HTML basada en **Reveal.js 5.1.0** (con todos los assets locales para funcionar 100% sin conexión), diseñada para una conferencia técnica de **3 horas (180 minutos / 42 diapositivas)**.

## Contenido

- **Apertura (10 min):** Agenda y tesis central.
- **Bloque 1 (25 min):** Cómo trabajábamos con TDD, las 3 leyes, *Red → Green → Refactor*, fortalezas, fricciones y el quiebre con los LLMs.
- **Bloque 2 (25 min):** ¿Qué es el Vibe Coding?, dónde brilla y el *Muro del 80%* en producción.
- **Bloque 3 (20 min):** TDD (Chicago vs Londres) y variantes `*DD` (BDD, ATDD, DDD, Contract-Driven) convergiendo en SDD.
- **Pausa (10 min):** Temporizador interactivo en pantalla.
- **Bloque 4 (35 min):** Flujo SDD (`constitution.md`, `spec.md`, `/clarify`, `plan.md`, `tasks.md`) e integración con TDD.
- **Bloque 5 (30 min):** Ejemplo completo *End-to-End* (**ConfPass**) y manejo de cambios sin *Spec Drift*.
- **Bloque 6 (25 min):** Anti-patrones, proyectos *legacy*, taller práctico en parejas (15 min), checklist de adopción y Q&A.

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
