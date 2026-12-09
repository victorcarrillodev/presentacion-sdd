<template>
  <svg viewBox="0 0 920 300" class="w-full h-auto" role="img" aria-label="Flujo de desarrollo clásico frente al salto del vibe coding">
    <defs>
      <marker id="arrow-muted" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--muted)" />
      </marker>
      <marker id="arrow-pink" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent-2)" />
      </marker>
    </defs>

    <!-- Salto del vibe coding -->
    <path
      d="M 100 120 C 180 25, 380 25, 460 120"
      fill="none"
      stroke="var(--accent-2)"
      stroke-width="2.5"
      stroke-dasharray="7 5"
      marker-end="url(#arrow-pink)"
    />
    <rect x="195" y="10" width="170" height="30" rx="15" fill="var(--surface)" stroke="var(--accent-2-border)" />
    <text x="280" y="30" text-anchor="middle" fill="var(--accent-2)" style="font-size: 13px; font-family: var(--font-mono); font-weight: 600">
      Salto del vibe coding
    </text>

    <!-- 5 pasos clásicos -->
    <g v-for="(step, idx) in [
      { x: 25, label: '1. Requisitos', sub: 'El qué', active: false },
      { x: 205, label: '2. Diseño', sub: 'El cómo', active: false },
      { x: 385, label: '3. Código', sub: 'Implementación', active: true },
      { x: 565, label: '4. Pruebas', sub: 'Verificación', active: false },
      { x: 745, label: '5. Entrega', sub: 'Producción', active: false },
    ]" :key="step.label">
      <rect
        :x="step.x"
        y="125"
        width="150"
        height="88"
        rx="12"
        :fill="step.active ? 'var(--accent-soft)' : 'var(--surface)'"
        :stroke="step.active ? 'var(--accent)' : 'var(--border)'"
        stroke-width="1.5"
      />
      <text
        :x="step.x + 75"
        y="162"
        text-anchor="middle"
        :fill="step.active ? 'var(--accent)' : 'var(--text)'"
       style="font-size: 15px; font-family: var(--font-title); font-weight: 700">
        {{ step.label }}
      </text>
      <text
        :x="step.x + 75"
        y="188"
        text-anchor="middle"
        fill="var(--muted)"
       style="font-size: 12px; font-family: var(--font-body)">
        {{ step.sub }}
      </text>
      <line
        v-if="idx < 4"
        :x1="step.x + 150"
        y1="169"
        :x2="step.x + 178"
        y2="169"
        stroke="var(--muted)"
        stroke-width="2"
        marker-end="url(#arrow-muted)"
      />
    </g>

    <!-- Nota inferior -->
    <text x="460" y="262" text-anchor="middle" fill="var(--muted)" style="font-size: 13px; font-family: var(--font-body)">
      Omitir 1 y 2 obliga al modelo a adivinar reglas, bordes y arquitectura.
    </text>
  </svg>
</template>
