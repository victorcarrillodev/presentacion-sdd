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
  <div
    class="inline-flex flex-col items-center gap-2 rounded-xl border p-4 shadow-lg"
    style="border-color: var(--border); background-color: var(--surface);"
  >
    <div class="rounded-lg p-2.5 shadow-inner" style="background-color: var(--white);">
      <img
        src="/qr-repo.svg"
        :alt="`Código QR hacia ${url}`"
        :class="[sizeClass, 'block select-none']"
      >
    </div>
    <span class="text-xs font-semibold" style="color: var(--accent);">
      {{ label }}
    </span>
    <a
      :href="url"
      target="_blank"
      rel="noopener noreferrer"
      class="text-[11px] underline underline-offset-2"
      style="color: var(--muted);"
    >
      {{ url }}
    </a>
  </div>
</template>
