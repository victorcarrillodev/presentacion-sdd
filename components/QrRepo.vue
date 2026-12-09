<script setup lang="ts">
withDefaults(
  defineProps<{
    url?: string
    label?: string
    sizeClass?: string
  }>(),
  {
    url: 'https://github.com/victorcarrillodev/presentacion-sdd',
    label: 'Repositorio oficial del taller',
    sizeClass: 'w-44 h-44',
  },
)
</script>

<template>
  <div class="inline-flex flex-col items-center gap-2 rounded-xl border border-slate-700/80 bg-slate-900/85 p-4 shadow-lg">
    <div class="rounded-lg bg-white p-2.5 shadow-inner">
      <img
        src="/qr-repo.svg"
        :alt="`Código QR hacia ${url}`"
        :class="[sizeClass, 'block select-none']"
      >
    </div>
    <span class="text-xs font-semibold text-cyan-300">
      {{ label }}
    </span>
    <a
      :href="url"
      target="_blank"
      rel="noopener noreferrer"
      class="text-[11px] text-slate-300 underline decoration-slate-500 underline-offset-2 hover:text-cyan-300"
    >
      {{ url }}
    </a>
  </div>
</template>
