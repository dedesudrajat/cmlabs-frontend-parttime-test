<template>
  <nav class="flex items-center gap-2 text-sm mb-6 flex-wrap" style="color: #7A8C6E;">
    <NuxtLink to="/" class="hover:text-terracotta transition-colors flex items-center gap-1">
      <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/>
      </svg>
      Home
    </NuxtLink>
    <template v-for="(crumb, i) in crumbs" :key="i">
      <svg class="w-4 h-4 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/>
      </svg>
      <NuxtLink v-if="crumb.to" :to="crumb.to" class="hover:text-terracotta transition-colors">
        {{ crumb.label }}
      </NuxtLink>
      <span v-else class="truncate max-w-[180px]" style="color: #3D2B1F;">{{ crumb.label }}</span>
    </template>
  </nav>
</template>

<script setup lang="ts">
defineProps<{
  crumbs: { label: string; to?: string }[]
}>()
</script>
