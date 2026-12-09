<template>
  <footer
    v-if="$nav.currentLayout !== 'cover' && $nav.currentLayout !== 'act-divider'"
    class="pointer-events-none fixed bottom-0 left-0 right-0 flex items-center justify-between px-13 py-3 text-xs border-t"
    style="background-color: var(--bg); border-color: var(--border); color: var(--muted);"
  >
    <div class="flex items-center gap-2">
      <span class="inline-block w-2 h-2 rounded-full" style="background-color: var(--accent);" />
      <span class="font-medium" style="color: var(--text);">Spec-Driven Development</span>
      <span>· Víctor Manuel Carrillo Rojas</span>
    </div>
    <div class="font-mono">
      {{ $nav.currentPage }} / {{ $nav.total }}
    </div>
  </footer>
</template>
