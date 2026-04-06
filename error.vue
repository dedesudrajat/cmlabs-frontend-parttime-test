<template>
  <NuxtLayout>
    <div class="min-h-[70vh] flex flex-col items-center justify-center text-center px-4">
      <p class="font-display text-8xl font-black mb-4" style="color: #C4622D;">
        {{ error.statusCode }}
      </p>
      <h1 class="font-display text-3xl font-bold mb-3" style="color: #3D2B1F;">
        {{ error.statusCode === 404 ? 'Page Not Found' : 'Something went wrong' }}
      </h1>
      <p class="text-sm mb-8 max-w-sm" style="color: #7A8C6E;">
        {{ error.statusCode === 404
          ? "The page you're looking for doesn't exist."
          : error.message || 'An unexpected error occurred.' }}
      </p>
      <NuxtLink
        to="/"
        class="px-8 py-3 rounded-xl text-white text-sm font-semibold transition-all hover:scale-105"
        style="background-color: #C4622D;"
      >
        Go Home
      </NuxtLink>
    </div>
  </NuxtLayout>
</template>

<script setup lang="ts">
defineProps<{ error: { statusCode: number; message?: string } }>()
</script>
