<template>
  <NuxtLink
    :to="`/ingredients/${encodeURIComponent(ingredient.strIngredient)}`"
    class="ingredient-card group relative block rounded-2xl overflow-hidden cursor-pointer"
    style="background-color: #3D2B1F;"
  >
    <!-- Ingredient image from MealDB CDN -->
    <div class="aspect-square relative overflow-hidden">
      <img
        :src="`https://www.themealdb.com/images/ingredients/${encodeURIComponent(ingredient.strIngredient)}-Small.png`"
        :alt="ingredient.strIngredient"
        class="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all duration-500"
        @error="handleImgError"
      />
      <!-- Gradient overlay -->
      <div class="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
      <!-- Name -->
      <div class="absolute bottom-0 left-0 right-0 p-3">
        <p class="text-white text-sm font-semibold text-center leading-tight">
          {{ ingredient.strIngredient }}
        </p>
      </div>
    </div>
  </NuxtLink>
</template>

<script setup lang="ts">
defineProps<{
  ingredient: { strIngredient: string }
}>()

const handleImgError = (e: Event) => {
  const img = e.target as HTMLImageElement
  img.src = `https://www.themealdb.com/images/ingredients/${encodeURIComponent(img.alt)}.png`
}
</script>
