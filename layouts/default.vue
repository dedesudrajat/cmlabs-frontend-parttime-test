<template>
  <div class="min-h-screen" style="background-color: #FAF7F2;">
    <!-- Navbar -->
    <nav class="fixed top-0 left-0 right-0 z-50 border-b" style="background-color: #FAF7F2; border-color: #e8ddd0;">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex items-center justify-between h-16">
          <!-- Logo -->
          <NuxtLink to="/" class="flex items-center gap-2 group">
            <div class="w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-bold" style="background-color: #C4622D;">
              M
            </div>
            <span class="font-display text-xl font-bold" style="color: #3D2B1F;">
              MealApp
            </span>
          </NuxtLink>

          <!-- Desktop Nav -->
          <div class="hidden md:flex items-center gap-8">
            <NuxtLink to="/" class="nav-link text-sm font-medium transition-colors" style="color: #3D2B1F;" active-class="!text-terracotta">
              Home
            </NuxtLink>
            <NuxtLink to="/ingredients" class="nav-link text-sm font-medium transition-colors" style="color: #3D2B1F;" active-class="!text-terracotta">
              Ingredients
            </NuxtLink>
          </div>

          <!-- Mobile menu button -->
          <button @click="mobileOpen = !mobileOpen" class="md:hidden p-2 rounded-lg" style="color: #3D2B1F;">
            <svg v-if="!mobileOpen" class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"/>
            </svg>
            <svg v-else class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
            </svg>
          </button>
        </div>
      </div>

      <!-- Mobile nav -->
      <div v-if="mobileOpen" class="md:hidden border-t px-4 py-3 flex flex-col gap-3" style="background-color: #FAF7F2; border-color: #e8ddd0;">
        <NuxtLink to="/" @click="mobileOpen = false" class="text-sm font-medium py-1" style="color: #3D2B1F;">Home</NuxtLink>
        <NuxtLink to="/ingredients" @click="mobileOpen = false" class="text-sm font-medium py-1" style="color: #3D2B1F;">Ingredients</NuxtLink>
      </div>
    </nav>

    <!-- Main content -->
    <main class="pt-16">
      <slot />
    </main>

    <!-- Footer -->
    <footer class="mt-20 border-t py-10 text-center" style="border-color: #e8ddd0;">
      <p class="font-display text-2xl font-bold mb-1" style="color: #3D2B1F;">MealApp</p>
      <p class="text-sm" style="color: #7A8C6E;">Powered by TheMealDB API</p>
    </footer>
  </div>
</template>

<script setup lang="ts">
const mobileOpen = ref(false)
const route = useRoute()
watch(route, () => { mobileOpen.value = false })
</script>

<style scoped>
.nav-link:hover { color: #C4622D; }
</style>
