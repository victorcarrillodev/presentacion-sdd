<template>
  <svg viewBox="0 0 920 310" class="w-full h-auto" role="img" aria-label="Los tres niveles de SDD: spec-first, spec-anchored y spec-as-source">
    <!-- Línea de madurez -->
    <line x1="60" y1="54" x2="860" y2="54" stroke="var(--border)" stroke-width="3" />
    <line x1="60" y1="54" x2="580" y2="54" stroke="var(--accent)" stroke-width="3" />
    <text x="460" y="30" text-anchor="middle" fill="var(--muted)" style="font-size: 12px; font-family: var(--font-mono)">
      NIVEL DE ADOPCIÓN DE LA ESPECIFICACIÓN
    </text>

    <g v-for="level in [
      {
        x: 30, cx: 165, badge: 'Nivel 1 · Taller hoy', title: 'Spec-First',
        l1: 'La spec se escribe antes', l2: 'de generar el código inicial.',
        active: true,
      },
      {
        x: 325, cx: 460, badge: 'Nivel 2 · Proyectos vivos', title: 'Spec-Anchored',
        l1: 'La spec evoluciona junto', l2: 'con el código en cada cambio.',
        active: true,
      },
      {
        x: 620, cx: 755, badge: 'Nivel 3 · Avanzado', title: 'Spec-as-Source',
        l1: 'Solo se edita la spec;', l2: 'el código se regenera desde ella.',
        active: false,
      },
    ]" :key="level.title">
      <circle :cx="level.cx" cy="54" r="9" :fill="level.active ? 'var(--accent)' : 'var(--surface-elevated)'" :stroke="level.active ? 'var(--accent)' : 'var(--muted)'" stroke-width="2" />
      <rect
        :x="level.x"
        y="90"
        width="270"
        height="175"
        rx="14"
        :fill="level.active ? 'var(--surface)' : 'var(--surface)'"
        :stroke="level.active ? 'var(--accent-border)' : 'var(--border)'"
        stroke-width="1.5"
      />
      <text :x="level.cx" y="122" text-anchor="middle" :fill="level.active ? 'var(--accent)' : 'var(--muted)'" style="font-size: 12px; font-family: var(--font-mono)">
        {{ level.badge }}
      </text>
      <text :x="level.cx" y="156" text-anchor="middle" fill="var(--text)" style="font-size: 20px; font-family: var(--font-title); font-weight: 700">
        {{ level.title }}
      </text>
      <text :x="level.cx" y="194" text-anchor="middle" fill="var(--muted)" style="font-size: 13px; font-family: var(--font-body)">
        {{ level.l1 }}
      </text>
      <text :x="level.cx" y="216" text-anchor="middle" fill="var(--muted)" style="font-size: 13px; font-family: var(--font-body)">
        {{ level.l2 }}
      </text>
    </g>
  </svg>
</template>
