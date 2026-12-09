<template>
  <div class="slidev-layout diagram-layout flex flex-col h-full pb-12">
    <slot />
  </div>
</template>

<style scoped>
.diagram-layout :deep(h1) {
  font-size: 1.75rem;
  margin-bottom: 0.85rem;
}
</style>
