<script setup lang="ts">
defineProps<{
  act?: string
  image?: string
  alt?: string
}>()
</script>

<template>
  <div class="slidev-layout act-divider-layout grid grid-cols-12 gap-8 items-center h-full">
    <div class="col-span-6 flex flex-col justify-center">
      <div
        v-if="act"
        class="text-sm font-mono font-bold uppercase tracking-widest mb-3"
        style="color: var(--accent);"
      >
        {{ act }}
      </div>
      <slot />
    </div>
    <div class="col-span-6 flex items-center justify-center">
      <div
        v-if="image"
        class="w-full rounded-2xl border overflow-hidden shadow-xl"
        style="border-color: var(--border); background-color: var(--surface);"
      >
        <img
          :src="image"
          :alt="alt || 'Ilustración conceptual del bloque'"
          class="w-full max-h-[430px] block object-cover"
        >
      </div>
    </div>
  </div>
</template>

<style scoped>
.act-divider-layout :deep(h1) {
  font-size: 2.75rem;
  line-height: 1.08;
  border-bottom: none;
  padding-bottom: 0;
  margin-bottom: 0.9rem;
}

.act-divider-layout :deep(h1::after) {
  display: none;
}

.act-divider-layout :deep(p) {
  font-size: 1.25rem;
  color: var(--muted);
}
</style>
