<template>
  <div class="slidev-layout statement-layout flex flex-col h-full pb-12">
    <slot />
  </div>
</template>

<style scoped>
.statement-layout :deep(h1) {
  font-size: 1.85rem;
  margin-bottom: 1.15rem;
}
</style>
