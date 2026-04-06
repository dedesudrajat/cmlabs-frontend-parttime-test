<template>
  <div>
    <!-- Search -->
    <div class="mb-8">
      <AtomsSearchBar v-model="search" placeholder="Search ingredients..." />
    </div>

    <!-- Count -->
    <p class="text-sm mb-4" style="color: #7A8C6E;">
      Showing <strong style="color: #3D2B1F;">{{ filtered.length }}</strong> ingredients
    </p>

    <!-- Empty state -->
    <div v-if="filtered.length === 0" class="text-center py-20">
      <p class="font-display text-2xl mb-2" style="color: #3D2B1F;">No ingredients found</p>
      <p class="text-sm" style="color: #7A8C6E;">Try a different search term</p>
    </div>

    <!-- Grid -->
    <div v-else class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
      <MoleculesIngredientCard
        v-for="(item, i) in filtered"
        :key="item.strIngredient"
        :ingredient="item"
        class="stagger-item animate-fade-up opacity-0"
        :style="`animation-fill-mode: forwards; animation-delay: ${Math.min(i * 0.04, 0.6)}s`"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{
  ingredients: { strIngredient: string }[]
}>()

const search = ref('')

const filtered = computed(() => {
  if (!search.value.trim()) return props.ingredients
  const q = search.value.toLowerCase()
  return props.ingredients.filter(i => i.strIngredient.toLowerCase().includes(q))
})
</script>
