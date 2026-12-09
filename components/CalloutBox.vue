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
    wrapper: 'border-cyan-500/50 bg-cyan-950/35',
    badge: 'text-cyan-300',
    defaultTitle: 'Concepto clave',
  },
  antipattern: {
    wrapper: 'border-rose-500/50 bg-rose-950/35',
    badge: 'text-rose-300',
    defaultTitle: 'Anti-patrón común',
  },
  takeaway: {
    wrapper: 'border-emerald-500/50 bg-emerald-950/35',
    badge: 'text-emerald-300',
    defaultTitle: 'Takeaway',
  },
} as const

const current = computed(() => styleMap[props.type])
</script>

<template>
  <div :class="['rounded-xl border px-4 py-3 text-left text-sm shadow-sm', current.wrapper]">
    <div :class="['mb-1 text-xs font-bold uppercase tracking-wider', current.badge]">
      {{ title || current.defaultTitle }}
    </div>
    <div class="text-slate-100 leading-snug">
      <slot />
    </div>
  </div>
</template>
