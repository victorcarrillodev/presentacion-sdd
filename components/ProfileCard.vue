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
  <div class="rounded-xl border border-slate-700/80 bg-slate-900/85 p-5 text-left shadow-lg">
    <div class="flex flex-col gap-1 border-b border-slate-700/70 pb-3">
      <h3 class="m-0 text-xl font-bold text-cyan-300">
        {{ name }}
      </h3>
      <p class="m-0 text-sm font-medium text-slate-200">
        {{ role }}
      </p>
      <p class="m-0 text-xs text-slate-400">
        {{ education }}
      </p>
    </div>

    <ul class="my-3 space-y-1.5 pl-4 text-sm text-slate-200">
      <li v-for="item in highlights" :key="item">
        {{ item }}
      </li>
    </ul>

    <div class="mt-3 grid grid-cols-2 gap-2 border-t border-slate-700/70 pt-3 text-xs">
      <a
        v-for="social in socials"
        :key="social.label"
        :href="social.url"
        target="_blank"
        rel="noopener noreferrer"
        class="flex items-center justify-between rounded-lg border border-slate-700/60 bg-slate-800/70 px-3 py-1.5 text-slate-200 no-underline transition hover:border-cyan-400/70 hover:text-cyan-300"
      >
        <span class="font-semibold text-cyan-300">{{ social.label }}</span>
        <span class="truncate pl-2 text-slate-300">{{ social.handle }}</span>
      </a>
    </div>
  </div>
</template>
