<template>
  <div>
    <!-- Hero Section -->
    <section class="relative overflow-hidden">
      <!-- Background decorative elements -->
      <div class="absolute inset-0 pointer-events-none">
        <div class="absolute top-10 right-10 w-64 h-64 rounded-full opacity-10" style="background-color: #C4622D; filter: blur(60px);"></div>
        <div class="absolute bottom-10 left-10 w-48 h-48 rounded-full opacity-10" style="background-color: #D4A843; filter: blur(50px);"></div>
      </div>

      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32 text-center relative">
        <!-- Tag -->
        <div class="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium mb-6" style="background-color: #F5E6D3; color: #C4622D;">
          <span>🍳</span>
          <span>TheMealDB API Explorer</span>
        </div>

        <!-- Heading -->
        <h1 class="font-display text-5xl md:text-7xl font-black leading-tight mb-6" style="color: #3D2B1F;">
          Discover<br />
          <span style="color: #C4622D; font-style: italic;">Delicious</span> Meals
        </h1>

        <p class="max-w-lg mx-auto text-lg mb-10" style="color: #7A8C6E;">
          Explore hundreds of ingredients and discover amazing recipes from around the world.
        </p>

        <div class="flex flex-col sm:flex-row gap-4 justify-center">
          <NuxtLink
            to="/ingredients"
            class="inline-flex items-center gap-2 px-8 py-4 rounded-xl text-white font-semibold text-sm transition-all hover:scale-105 active:scale-95"
            style="background-color: #C4622D;"
          >
            Browse Ingredients
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"/>
            </svg>
          </NuxtLink>
        </div>
      </div>
    </section>

    <!-- Feature Section -->
    <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div
          v-for="(feat, i) in features"
          :key="i"
          class="rounded-2xl p-6 animate-fade-up opacity-0"
          :style="`background-color: white; animation-delay: ${i * 0.1}s; animation-fill-mode: forwards;`"
        >
          <div class="text-3xl mb-3">{{ feat.icon }}</div>
          <h3 class="font-display text-lg font-bold mb-2" style="color: #3D2B1F;">{{ feat.title }}</h3>
          <p class="text-sm leading-relaxed" style="color: #7A8C6E;">{{ feat.desc }}</p>
        </div>
      </div>
    </section>

    <!-- Quick Preview of Ingredients -->
    <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
      <div class="flex items-center justify-between mb-8">
        <h2 class="font-display text-3xl font-bold" style="color: #3D2B1F;">Popular Ingredients</h2>
        <NuxtLink to="/ingredients" class="text-sm font-semibold flex items-center gap-1" style="color: #C4622D;">
          View All <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/></svg>
        </NuxtLink>
      </div>
      <div class="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-3">
        <MoleculesIngredientCard
          v-for="(item, i) in previewIngredients"
          :key="item.strIngredient"
          :ingredient="item"
          class="animate-fade-up opacity-0"
          :style="`animation-fill-mode: forwards; animation-delay: ${i * 0.05}s;`"
        />
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
const features = [
  { icon: '🥗', title: 'Browse Ingredients', desc: 'Explore a vast library of ingredients from all cuisines around the globe.' },
  { icon: '🍽️', title: 'Find Recipes', desc: 'Click any ingredient to discover all the delicious meals you can make with it.' },
  { icon: '📖', title: 'Detailed Instructions', desc: 'Get step-by-step cooking instructions, ingredients list and video tutorials.' },
]

const { fetchIngredients } = useMealApi()
const allIngredients = await fetchIngredients()
const previewIngredients = computed(() => allIngredients.slice(0, 16))

useHead({ title: 'MealApp - Discover Delicious Recipes' })
</script>
