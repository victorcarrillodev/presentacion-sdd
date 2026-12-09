<script setup lang="ts">
interface SocialLink {
  label: string
  handle: string
  url: string
}

withDefaults(
  defineProps<{
    name?: string
    role?: string
    education?: string
    highlights?: string[]
    socials?: SocialLink[]
  }>(),
  {
    name: 'Víctor Manuel Carrillo Rojas',
    role: 'Desarrollador Fullstack Freelancer · +5 años de experiencia',
    education: 'Egresado de la Universidad UNIVER',
    highlights: () => [
      'Ayuntamiento de Tlaquepaque: Ordenamiento Territorial (ordenamiento.tlaquepaque.gob.mx)',
      'Ayuntamiento de Tlaquepaque: Sistema de Conciliación Bancaria',
    ],
    socials: () => [
      { label: 'GitHub', handle: 'victorcarrillodev', url: 'https://github.com/victorcarrillodev' },
      { label: 'X', handle: '@victor_car_dev', url: 'https://x.com/victor_car_dev' },
      { label: 'Instagram', handle: '@victorcarrillo079', url: 'https://www.instagram.com/victorcarrillo079/' },
      { label: 'Facebook', handle: 'manuel.carrillo.rojas', url: 'https://www.facebook.com/manuel.carrillo.rojas' },
    ],
  },
)
</script>

<template>
  <div
    class="rounded-xl border p-5 text-left shadow-lg"
    style="border-color: var(--border); background-color: var(--surface);"
  >
    <div class="flex flex-col gap-1 border-b pb-3" style="border-color: var(--border);">
      <h3 class="m-0 text-xl font-bold" style="color: var(--accent); font-family: var(--font-title);">
        {{ name }}
      </h3>
      <p class="m-0 text-sm font-medium" style="color: var(--text);">
        {{ role }}
      </p>
      <p class="m-0 text-xs" style="color: var(--muted);">
        {{ education }}
      </p>
    </div>

    <ul class="my-3 space-y-1.5 pl-4 text-sm" style="color: var(--text);">
      <li v-for="item in highlights" :key="item">
        {{ item }}
      </li>
    </ul>

    <div class="mt-3 grid grid-cols-2 gap-2 border-t pt-3 text-xs" style="border-color: var(--border);">
      <a
        v-for="social in socials"
        :key="social.label"
        :href="social.url"
        target="_blank"
        rel="noopener noreferrer"
        class="flex items-center justify-between rounded-lg border px-3 py-1.5 no-underline transition"
        style="border-color: var(--border); background-color: var(--surface-elevated); color: var(--text);"
      >
        <span class="font-semibold" style="color: var(--accent);">{{ social.label }}</span>
        <span class="truncate pl-2" style="color: var(--muted);">{{ social.handle }}</span>
      </a>
    </div>
  </div>
</template>
