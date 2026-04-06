<template>
  <div>
    <!-- Search -->
    <div class="mb-8">
      <AtomsSearchBar v-model="search" placeholder="Search meals..." />
    </div>

    <!-- Count -->
    <p class="text-sm mb-4" style="color: #7A8C6E;">
      Showing <strong style="color: #3D2B1F;">{{ filtered.length }}</strong> meals
    </p>

    <!-- Empty state -->
    <div v-if="filtered.length === 0" class="text-center py-20">
      <p class="font-display text-2xl mb-2" style="color: #3D2B1F;">No meals found</p>
      <p class="text-sm" style="color: #7A8C6E;">Try a different search term</p>
    </div>

    <!-- Grid -->
    <div v-else class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 lg:gap-6">
      <MoleculesMealCard
        v-for="(meal, i) in filtered"
        :key="meal.idMeal"
        :meal="meal"
        class="stagger-item animate-fade-up opacity-0"
        :style="`animation-fill-mode: forwards; animation-delay: ${Math.min(i * 0.05, 0.6)}s`"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{
  meals: { idMeal: string; strMeal: string; strMealThumb: string }[]
}>()

const search = ref('')

const filtered = computed(() => {
  if (!search.value.trim()) return props.meals
  const q = search.value.toLowerCase()
  return props.meals.filter(m => m.strMeal.toLowerCase().includes(q))
})
</script>
