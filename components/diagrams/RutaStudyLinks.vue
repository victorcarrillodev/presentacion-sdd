<template>
  <svg viewBox="0 0 920 280" class="w-full h-auto" role="img" aria-label="Recorrido práctico de study-links en 5 pasos">
    <defs>
      <marker id="r-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
      </marker>
    </defs>

    <g v-for="(step, i) in [
      { x: 20, n: 'PASO 1', t: 'Constitución', s: '4 reglas base' },
      { x: 200, n: 'PASO 2', t: 'Aclarar dudas', s: 'URLs y duplicados' },
      { x: 380, n: 'PASO 3', t: 'Spec + EARS', s: 'RF-01 a RF-03' },
      { x: 560, n: 'PASO 4', t: 'Plan y Tasks', s: 'Tests primero' },
      { x: 740, n: 'PASO 5', t: 'Verificación', s: 'Criterios EARS' },
    ]" :key="step.n">
      <rect :x="step.x" y="70" width="155" height="120" rx="12" fill="var(--surface)" stroke="var(--accent-border)" stroke-width="1.5" />
      <text :x="step.x + 77" y="100" text-anchor="middle" fill="var(--accent)" style="font-size: 11px; font-family: var(--font-mono); font-weight: 700">
        {{ step.n }}
      </text>
      <text :x="step.x + 77" y="132" text-anchor="middle" fill="var(--text)" style="font-size: 15px; font-family: var(--font-title); font-weight: 700">
        {{ step.t }}
      </text>
      <text :x="step.x + 77" y="160" text-anchor="middle" fill="var(--muted)" style="font-size: 12px; font-family: var(--font-body)">
        {{ step.s }}
      </text>
      <line v-if="i < 4" :x1="step.x + 155" y1="130" :x2="step.x + 178" y2="130" stroke="var(--accent)" stroke-width="2" marker-end="url(#r-arrow)" />
    </g>

    <text x="460" y="238" text-anchor="middle" fill="var(--muted)" style="font-size: 13px; font-family: var(--font-body)">
      Proyecto práctico: study-links · Gestor de enlaces de estudio (80 min)
    </text>
  </svg>
</template>
