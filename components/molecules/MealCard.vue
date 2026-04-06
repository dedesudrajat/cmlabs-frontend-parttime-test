<template>
  <NuxtLink
    :to="`/meals/${meal.idMeal}`"
    class="meal-card group block rounded-2xl overflow-hidden shadow-sm"
    style="background-color: white;"
  >
    <!-- Image -->
    <div class="relative aspect-square overflow-hidden">
      <img
        :src="meal.strMealThumb"
        :alt="meal.strMeal"
        class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        loading="lazy"
      />
      <div class="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      <!-- Overlay title on hover -->
      <div class="absolute bottom-0 left-0 right-0 p-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
        <p class="text-white text-xs font-medium text-center">View Recipe →</p>
      </div>
    </div>
    <!-- Name -->
    <div class="p-3">
      <p class="text-sm font-semibold leading-snug line-clamp-2" style="color: #3D2B1F;">
        {{ meal.strMeal }}
      </p>
    </div>
  </NuxtLink>
</template>

<script setup lang="ts">
defineProps<{
  meal: { idMeal: string; strMeal: string; strMealThumb: string }
}>()
</script>
