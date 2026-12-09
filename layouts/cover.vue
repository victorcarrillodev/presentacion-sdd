<script setup lang="ts">
defineProps<{
  image?: string
  alt?: string
  kicker?: string
}>()
</script>

<template>
  <div class="slidev-layout cover-layout grid grid-cols-12 gap-8 items-center h-full">
    <div class="col-span-6 flex flex-col justify-center">
      <div
        v-if="kicker"
        class="inline-flex items-center gap-2 self-start rounded-full border px-3.5 py-1.5 text-xs font-semibold uppercase tracking-widest mb-5"
        style="border-color: var(--accent-border); background-color: var(--accent-soft); color: var(--accent);"
      >
        <span class="w-2 h-2 rounded-full" style="background-color: var(--accent);" />
        {{ kicker }}
      </div>
      <slot />
    </div>
    <div class="col-span-6 flex items-center justify-center">
      <div
        v-if="image"
        class="w-full rounded-2xl border overflow-hidden shadow-2xl"
        style="border-color: var(--border); background-color: var(--surface);"
      >
        <img
          :src="image"
          :alt="alt || 'Ilustración principal de la portada de Spec-Driven Development'"
          class="w-full max-h-[430px] block object-cover"
        >
      </div>
    </div>
  </div>
</template>

<style scoped>
.cover-layout :deep(h1) {
  font-size: 3rem;
  line-height: 1.06;
  border-bottom: none;
  padding-bottom: 0;
  margin-bottom: 1rem;
}

.cover-layout :deep(h1::after) {
  display: none;
}

.cover-layout :deep(h3) {
  font-size: 1.45rem;
  font-weight: 500;
  color: var(--muted);
  margin-bottom: 1.5rem;
}
</style>
