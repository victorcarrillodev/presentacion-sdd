<script setup lang="ts">
interface SocialLink {
  id: 'github' | 'x' | 'instagram' | 'facebook'
  label: string
  handle: string
  url: string
}

withDefaults(
  defineProps<{
    compact?: boolean
    name?: string
    role?: string
    education?: string
    highlights?: string[]
    socials?: SocialLink[]
  }>(),
  {
    compact: false,
    name: 'Víctor Manuel Carrillo Rojas',
    role: 'Desarrollador Fullstack Freelancer · +5 años de experiencia',
    education: 'Egresado de la Universidad UNIVER',
    highlights: () => [
      'Ayuntamiento de Tlaquepaque: Ordenamiento Territorial (ordenamiento.tlaquepaque.gob.mx)',
      'Ayuntamiento de Tlaquepaque: Sistema de Conciliación Bancaria',
    ],
    socials: () => [
      { id: 'github', label: 'GitHub', handle: 'victorcarrillodev', url: 'https://github.com/victorcarrillodev' },
      { id: 'x', label: 'X', handle: '@victor_car_dev', url: 'https://x.com/victor_car_dev' },
      { id: 'instagram', label: 'Instagram', handle: '@victorcarrillo079', url: 'https://www.instagram.com/victorcarrillo079/' },
      { id: 'facebook', label: 'Facebook', handle: 'manuel.carrillo.rojas', url: 'https://www.facebook.com/manuel.carrillo.rojas' },
    ],
  },
)
</script>

<template>
  <div
    v-if="!compact"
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
        class="flex items-center gap-2.5 rounded-lg border px-3 py-2 no-underline transition"
        style="border-color: var(--border); background-color: var(--surface-elevated); color: var(--white);"
      >
        <svg v-if="social.id === 'github'" viewBox="0 0 24 24" class="w-4 h-4 shrink-0" fill="currentColor" style="color: var(--white);" aria-hidden="true">
          <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.57.1.78-.25.78-.55 0-.27-.01-1.17-.02-2.12-3.2.69-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 5.8 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.38-5.26 5.67.41.36.78 1.06.78 2.14 0 1.55-.01 2.79-.01 3.17 0 .31.21.66.79.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
        </svg>
        <svg v-else-if="social.id === 'x'" viewBox="0 0 24 24" class="w-4 h-4 shrink-0" fill="currentColor" style="color: var(--white);" aria-hidden="true">
          <path d="M18.9 2H22l-6.77 7.74L23.2 22h-6.25l-4.9-6.4L6.45 22H3.34l7.24-8.28L2.9 2h6.41l4.43 5.85L18.9 2Zm-1.1 18h1.73L8.36 3.9H6.5L17.8 20Z" />
        </svg>
        <svg v-else-if="social.id === 'instagram'" viewBox="0 0 24 24" class="w-4 h-4 shrink-0" fill="currentColor" style="color: var(--white);" aria-hidden="true">
          <path d="M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2Zm0 1.8A3.95 3.95 0 0 0 3.8 7.75v8.5a3.95 3.95 0 0 0 3.95 3.95h8.5a3.95 3.95 0 0 0 3.95-3.95v-8.5a3.95 3.95 0 0 0-3.95-3.95h-8.5Zm9.65 1.45a1.15 1.15 0 1 1 0 2.3 1.15 1.15 0 0 1 0-2.3ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 1.8A3.2 3.2 0 1 0 12 15.2 3.2 3.2 0 0 0 12 8.8Z" />
        </svg>
        <svg v-else viewBox="0 0 24 24" class="w-4 h-4 shrink-0" fill="currentColor" style="color: var(--white);" aria-hidden="true">
          <path d="M13.5 22v-8.2h2.75l.41-3.2H13.5V8.56c0-.93.26-1.56 1.59-1.56h1.7V4.14c-.3-.04-1.3-.14-2.48-.14-2.45 0-4.13 1.5-4.13 4.25v2.35H7.4v3.2h2.78V22h3.32Z" />
        </svg>
        <span class="font-semibold" style="color: var(--white);">{{ social.label }}</span>
        <span class="ml-auto truncate pl-2" style="color: var(--muted);">{{ social.handle }}</span>
      </a>
    </div>
  </div>

  <div v-else class="grid grid-cols-2 gap-3 text-sm">
    <a
      v-for="social in socials"
      :key="social.label"
      :href="social.url"
      target="_blank"
      rel="noopener noreferrer"
      class="flex items-center gap-3 rounded-xl border px-4 py-3 no-underline shadow-sm transition"
      style="border-color: var(--border); background-color: var(--surface); color: var(--white);"
    >
      <svg v-if="social.id === 'github'" viewBox="0 0 24 24" class="w-6 h-6 shrink-0" fill="currentColor" style="color: var(--white);" aria-hidden="true">
        <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.57.1.78-.25.78-.55 0-.27-.01-1.17-.02-2.12-3.2.69-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 5.8 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.38-5.26 5.67.41.36.78 1.06.78 2.14 0 1.55-.01 2.79-.01 3.17 0 .31.21.66.79.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
      </svg>
      <svg v-else-if="social.id === 'x'" viewBox="0 0 24 24" class="w-6 h-6 shrink-0" fill="currentColor" style="color: var(--white);" aria-hidden="true">
        <path d="M18.9 2H22l-6.77 7.74L23.2 22h-6.25l-4.9-6.4L6.45 22H3.34l7.24-8.28L2.9 2h6.41l4.43 5.85L18.9 2Zm-1.1 18h1.73L8.36 3.9H6.5L17.8 20Z" />
      </svg>
      <svg v-else-if="social.id === 'instagram'" viewBox="0 0 24 24" class="w-6 h-6 shrink-0" fill="currentColor" style="color: var(--white);" aria-hidden="true">
        <path d="M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2Zm0 1.8A3.95 3.95 0 0 0 3.8 7.75v8.5a3.95 3.95 0 0 0 3.95 3.95h8.5a3.95 3.95 0 0 0 3.95-3.95v-8.5a3.95 3.95 0 0 0-3.95-3.95h-8.5Zm9.65 1.45a1.15 1.15 0 1 1 0 2.3 1.15 1.15 0 0 1 0-2.3ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 1.8A3.2 3.2 0 1 0 12 15.2 3.2 3.2 0 0 0 12 8.8Z" />
      </svg>
      <svg v-else viewBox="0 0 24 24" class="w-6 h-6 shrink-0" fill="currentColor" style="color: var(--white);" aria-hidden="true">
        <path d="M13.5 22v-8.2h2.75l.41-3.2H13.5V8.56c0-.93.26-1.56 1.59-1.56h1.7V4.14c-.3-.04-1.3-.14-2.48-.14-2.45 0-4.13 1.5-4.13 4.25v2.35H7.4v3.2h2.78V22h3.32Z" />
      </svg>
      <div class="flex flex-col text-left min-w-0">
        <span class="font-bold text-sm" style="color: var(--white);">{{ social.label }}</span>
        <span class="text-xs truncate" style="color: var(--muted);">{{ social.handle }}</span>
      </div>
    </a>
  </div>
</template>
