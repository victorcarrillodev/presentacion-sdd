<template>
  <svg viewBox="0 0 920 300" class="w-full h-auto" role="img" aria-label="Ciclo de vida SDD: Constitution, Spec, Plan, Tasks e Implementación con bucle de verificación">
    <defs>
      <marker id="c-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
      </marker>
      <marker id="c-arrow-pink" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent-2)" />
      </marker>
    </defs>

    <g v-for="(node, i) in [
      { x: 20, t: '1. Constitution', s: 'Reglas base' },
      { x: 200, t: '2. Spec', s: 'Qué y por qué' },
      { x: 380, t: '3. Plan', s: 'Cómo técnico' },
      { x: 560, t: '4. Tasks', s: 'Pasos pequeños' },
      { x: 740, t: '5. Código', s: 'Tests primero' },
    ]" :key="node.t">
      <rect :x="node.x" y="75" width="155" height="92" rx="12" fill="var(--surface)" stroke="var(--accent-border)" stroke-width="1.5" />
      <text :x="node.x + 77" y="114" text-anchor="middle" fill="var(--accent)" style="font-size: 14px; font-family: var(--font-title); font-weight: 700">
        {{ node.t }}
      </text>
      <text :x="node.x + 77" y="140" text-anchor="middle" fill="var(--muted)" style="font-size: 12px; font-family: var(--font-body)">
        {{ node.s }}
      </text>
      <line v-if="i < 4" :x1="node.x + 155" y1="121" :x2="node.x + 178" y2="121" stroke="var(--accent)" stroke-width="2" marker-end="url(#c-arrow)" />
    </g>

    <!-- Bucle de verificación hacia Spec -->
    <path
      d="M 817 167 L 817 225 L 277 225 L 277 172"
      fill="none"
      stroke="var(--accent-2)"
      stroke-width="2"
      stroke-dasharray="6 4"
      marker-end="url(#c-arrow-pink)"
    />
    <rect x="405" y="208" width="290" height="32" rx="16" fill="var(--surface-elevated)" stroke="var(--accent-2-border)" />
    <text x="550" y="229" text-anchor="middle" fill="var(--accent-2)" style="font-size: 12px; font-family: var(--font-mono); font-weight: 600">
      Verificación contra criterios EARS
    </text>
  </svg>
</template>
