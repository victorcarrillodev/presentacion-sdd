<script setup lang="ts">
import { computed } from 'vue'

const props = withDefaults(
  defineProps<{
    type?: 'concept' | 'antipattern' | 'takeaway'
    title?: string
  }>(),
  {
    type: 'concept',
    title: undefined,
  },
)

const styleMap = {
  concept: {
    boxStyle: 'border-color: var(--accent-border); background-color: var(--accent-soft);',
    badgeStyle: 'color: var(--accent);',
    defaultTitle: 'Principio',
  },
  antipattern: {
    boxStyle: 'border-color: var(--accent-2-border); background-color: var(--accent-2-soft);',
    badgeStyle: 'color: var(--accent-2);',
    defaultTitle: 'Riesgo / Anti-patrón',
  },
  takeaway: {
    boxStyle: 'border-color: var(--border); background-color: var(--surface);',
    badgeStyle: 'color: var(--accent);',
    defaultTitle: 'Conclusión',
  },
} as const

const current = computed(() => styleMap[props.type])
</script>

<template>
  <div class="rounded-xl border px-4 py-3 text-left text-sm shadow-sm" :style="current.boxStyle">
    <div
      class="mb-1 text-xs font-bold uppercase tracking-wider"
      :style="`${current.badgeStyle} font-family: var(--font-title);`"
    >
      {{ title || current.defaultTitle }}
    </div>
    <div class="leading-snug" style="color: var(--text);">
      <slot />
    </div>
  </div>
</template>
