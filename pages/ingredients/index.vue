<template>
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
    <!-- Header -->
    <div class="mb-10">
      <h1 class="font-display text-4xl md:text-5xl font-black mb-3" style="color: #3D2B1F;">
        All Ingredients
      </h1>
      <p class="text-base" style="color: #7A8C6E;">
        Browse all available ingredients and discover the meals you can make with them.
      </p>
    </div>

    <!-- Loading -->
    <div v-if="pending" class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
      <AtomsSkeletonCard v-for="i in 24" :key="i" />
    </div>

    <!-- Error -->
    <div v-else-if="error" class="text-center py-20">
      <p class="font-display text-2xl mb-2" style="color: #C4622D;">Failed to load ingredients</p>
      <button @click="refresh()" class="mt-4 px-6 py-2 rounded-xl text-white text-sm" style="background-color: #C4622D;">
        Retry
      </button>
    </div>

    <!-- List -->
    <OrganismsIngredientList v-else :ingredients="data?.meals || []" />
  </div>
</template>

<script setup lang="ts">
const config = useRuntimeConfig()

const { data, pending, error, refresh } = await useLazyFetch(
  `${config.public.apiBase}/list.php?i=list`
)

useHead({ title: 'Ingredients - MealApp' })
</script>
