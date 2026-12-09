<template>
  <svg viewBox="0 0 920 320" class="w-full h-auto" role="img" aria-label="Mapa de artefactos SDD y la pregunta que responde cada archivo">
    <g v-for="(item, idx) in [
      { y: 20, file: 'constitution.md', q: '¿Qué reglas no se negocian?', desc: 'Principios de calidad, idioma y límites del proyecto.' },
      { y: 78, file: 'spec.md', q: '¿Qué construimos y por qué?', desc: 'Historias, requisitos EARS, casos límite y fuera de alcance.' },
      { y: 136, file: 'plan.md', q: '¿Cómo lo diseñamos?', desc: 'Arquitectura, decisiones técnicas y estrategia de pruebas.' },
      { y: 194, file: 'tasks.md', q: '¿En qué orden lo ejecutamos?', desc: 'Tareas atómicas con criterio verificable.' },
      { y: 252, file: 'AGENTS.md', q: '¿Cómo trabaja la IA aquí?', desc: 'Comandos, reglas de repo y protección de specs.' },
    ]" :key="item.file">
      <rect x="24" :y="item.y" width="210" height="46" rx="10" fill="var(--accent-soft)" stroke="var(--accent-border)" stroke-width="1.5" />
      <text x="129" :y="item.y + 28" text-anchor="middle" fill="var(--accent)" style="font-size: 14px; font-family: var(--font-mono); font-weight: 700">
        {{ item.file }}
      </text>

      <line x1="234" :y1="item.y + 23" x2="270" :y2="item.y + 23" stroke="var(--border)" stroke-width="2" />

      <rect x="270" :y="item.y" width="626" height="46" rx="10" fill="var(--surface)" stroke="var(--border)" stroke-width="1.5" />
      <text x="290" :y="item.y + 28" fill="var(--text)" style="font-size: 14px; font-family: var(--font-title); font-weight: 700">
        {{ item.q }}
      </text>
      <text x="530" :y="item.y + 28" fill="var(--muted)" style="font-size: 12px; font-family: var(--font-body)">
        {{ item.desc }}
      </text>
    </g>
  </svg>
</template>
