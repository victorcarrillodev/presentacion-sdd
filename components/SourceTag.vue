<script setup lang="ts">
defineProps<{
  id: string
  label?: string
}>()
</script>

<template>
  <span
    class="inline-flex items-center rounded px-1.5 py-0.5 text-[11px] font-mono font-semibold align-middle ml-1 border"
    style="border-color: var(--accent-border); background-color: var(--accent-soft); color: var(--accent);"
    :title="label || `Fuente ${id}`"
  >
    [{{ id }}]
  </span>
</template>
