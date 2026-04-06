<template>
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
    <!-- Breadcrumb -->
    <AtomsBreadcrumb :crumbs="[{ label: 'Ingredients', to: '/ingredients' }, { label: ingredient }]" />

    <!-- Header -->
    <div class="flex flex-col sm:flex-row sm:items-center gap-6 mb-10">
      <!-- Ingredient image -->
      <div class="flex-shrink-0 w-24 h-24 rounded-2xl overflow-hidden shadow-md" style="background-color: #3D2B1F;">
        <img
          :src="`https://www.themealdb.com/images/ingredients/${encodeURIComponent(ingredient)}-Small.png`"
          :alt="ingredient"
          class="w-full h-full object-cover"
        />
      </div>
      <div>
        <p class="text-sm font-medium mb-1" style="color: #7A8C6E;">Ingredient</p>
        <h1 class="font-display text-4xl md:text-5xl font-black" style="color: #3D2B1F;">
          {{ ingredient }}
        </h1>
        <p class="text-sm mt-1" style="color: #7A8C6E;">
          Explore all meals made with {{ ingredient }}
        </p>
      </div>
    </div>

    <!-- Loading -->
    <div v-if="pending" class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 lg:gap-6">
      <AtomsSkeletonCard v-for="i in 8" :key="i" />
    </div>

    <!-- Error -->
    <div v-else-if="error" class="text-center py-20">
      <p class="font-display text-2xl mb-2" style="color: #C4622D;">Failed to load meals</p>
      <button @click="refresh()" class="mt-4 px-6 py-2 rounded-xl text-white text-sm" style="background-color: #C4622D;">
        Retry
      </button>
    </div>

    <!-- Empty -->
    <div v-else-if="!data?.meals?.length" class="text-center py-20">
      <p class="font-display text-2xl mb-2" style="color: #3D2B1F;">No meals found</p>
      <p class="text-sm" style="color: #7A8C6E;">No recipes available for this ingredient.</p>
    </div>

    <!-- Meal list -->
    <OrganismsMealList v-else :meals="data.meals" />
  </div>
</template>

<script setup lang="ts">
const route = useRoute()
const ingredient = computed(() => decodeURIComponent(route.params.ingredient as string))
const config = useRuntimeConfig()

const { data, pending, error, refresh } = await useLazyFetch(
  () => `${config.public.apiBase}/filter.php?i=${encodeURIComponent(ingredient.value)}`
)

useHead(() => ({ title: `${ingredient.value} Meals - MealApp` }))
</script>
