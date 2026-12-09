<template>
  <svg viewBox="0 0 920 340" class="w-full h-auto" role="img" aria-label="Comparativa entre el flujo de vibe coding y Spec-Driven Development">
    <defs>
      <marker id="v-arrow-pink" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent-2)" />
      </marker>
      <marker id="v-arrow-green" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
      </marker>
    </defs>

    <!-- Carril Vibe Coding -->
    <text x="24" y="42" fill="var(--accent-2)" style="font-size: 14px; font-family: var(--font-title); font-weight: 700">
      VIBE CODING (Prompting ad-hoc)
    </text>
    <g v-for="(item, i) in [
      { x: 24, t: 'Prompt suelto', s: 'Intención ambigua' },
      { x: 248, t: 'Código rápido', s: 'Sin contrato' },
      { x: 472, t: 'Parche tras parche', s: 'Pierde contexto' },
      { x: 696, t: 'Deuda y fallos', s: 'Difícil de mantener' },
    ]" :key="item.t">
      <rect :x="item.x" y="58" width="194" height="76" rx="12" fill="var(--accent-2-soft)" stroke="var(--accent-2-border)" stroke-width="1.5" />
      <text :x="item.x + 97" y="90" text-anchor="middle" fill="var(--text)" style="font-size: 14px; font-family: var(--font-title); font-weight: 700">{{ item.t }}</text>
      <text :x="item.x + 97" y="114" text-anchor="middle" fill="var(--muted)" style="font-size: 12px; font-family: var(--font-body)">{{ item.s }}</text>
      <line v-if="i < 3" :x1="item.x + 194" y1="96" :x2="item.x + 222" y2="96" stroke="var(--accent-2)" stroke-width="2" marker-end="url(#v-arrow-pink)" />
    </g>

    <!-- Carril SDD -->
    <text x="24" y="196" fill="var(--accent)" style="font-size: 14px; font-family: var(--font-title); font-weight: 700">
      SPEC-DRIVEN DEVELOPMENT (SDD)
    </text>
    <g v-for="(item, i) in [
      { x: 24, t: 'Spec + EARS', s: 'Qué y por qué claros' },
      { x: 248, t: 'Plan técnico', s: 'Arquitectura y límites' },
      { x: 472, t: 'Tareas atómicas', s: 'Pasos verificables' },
      { x: 696, t: 'Código + Tests', s: 'Trazable y robusto' },
    ]" :key="item.t">
      <rect :x="item.x" y="212" width="194" height="76" rx="12" fill="var(--accent-soft)" stroke="var(--accent-border)" stroke-width="1.5" />
      <text :x="item.x + 97" y="244" text-anchor="middle" fill="var(--text)" style="font-size: 14px; font-family: var(--font-title); font-weight: 700">{{ item.t }}</text>
      <text :x="item.x + 97" y="268" text-anchor="middle" fill="var(--muted)" style="font-size: 12px; font-family: var(--font-body)">{{ item.s }}</text>
      <line v-if="i < 3" :x1="item.x + 194" y1="250" :x2="item.x + 222" y2="250" stroke="var(--accent)" stroke-width="2" marker-end="url(#v-arrow-green)" />
    </g>
  </svg>
</template>
