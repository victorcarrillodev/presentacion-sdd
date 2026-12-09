<script setup lang="ts">
interface ToolItem {
  name: string
  category: string
  glyph: string
}

const tools: ToolItem[] = [
  { name: 'Codex', category: 'Agente CLI', glyph: '>_'},
  { name: 'ChatGPT', category: 'Modelo / Chat', glyph: 'AI' },
  { name: 'Claude', category: 'Modelo / Agente', glyph: 'CL' },
  { name: 'Pi', category: 'Agente CLI', glyph: 'π' },
  { name: 'OpenCode', category: 'Agente Open Source', glyph: '{}' },
  { name: 'Antigravity', category: 'Agente / Entorno', glyph: 'AG' },
  { name: 'VS Code', category: 'Editor IDE', glyph: '</>' },
  { name: 'Neovim', category: 'Editor Terminal', glyph: 'NV' },
  { name: 'Herd Desktop', category: 'Entorno Local', glyph: 'HD' },
]
</script>

<template>
  <div class="grid grid-cols-3 gap-4 mt-3">
    <div
      v-for="tool in tools"
      :key="tool.name"
      class="flex items-center gap-4 rounded-xl border px-4 py-3.5 shadow-md"
      style="border-color: var(--border); background-color: var(--surface);"
    >
      <div
        class="w-12 h-12 rounded-xl border flex items-center justify-center shrink-0 font-mono font-bold text-lg"
        style="border-color: var(--accent-border); background-color: var(--surface-elevated); color: var(--white);"
      >
        {{ tool.glyph }}
      </div>
      <div class="flex flex-col min-w-0">
        <span class="font-bold text-base truncate" style="color: var(--white); font-family: var(--font-title);">
          {{ tool.name }}
        </span>
        <span class="text-xs font-mono" style="color: var(--accent);">
          {{ tool.category }}
        </span>
      </div>
    </div>
  </div>
</template>
