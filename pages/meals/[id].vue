<template>
  <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
    <!-- Loading -->
    <div v-if="pending" class="animate-pulse">
      <div class="skeleton h-6 w-48 rounded-full mb-8"></div>
      <div class="skeleton h-12 w-3/4 rounded-xl mb-6"></div>
      <div class="grid md:grid-cols-2 gap-10">
        <div class="skeleton aspect-square rounded-2xl"></div>
        <div class="space-y-3">
          <div class="skeleton h-4 rounded-full w-full"></div>
          <div class="skeleton h-4 rounded-full w-5/6"></div>
          <div class="skeleton h-4 rounded-full w-4/6"></div>
        </div>
      </div>
    </div>

    <!-- Error -->
    <div v-else-if="error || !meal" class="text-center py-20">
      <p class="font-display text-2xl mb-2" style="color: #C4622D;">Meal not found</p>
      <NuxtLink to="/ingredients" class="mt-4 inline-block px-6 py-2 rounded-xl text-white text-sm" style="background-color: #C4622D;">
        Back to Ingredients
      </NuxtLink>
    </div>

    <!-- Content -->
    <div v-else class="animate-fade-in">
      <!-- Breadcrumb -->
      <AtomsBreadcrumb :crumbs="breadcrumbs" />

      <!-- Title -->
      <div class="mb-8">
        <span
          v-if="meal.strArea"
          class="inline-block text-xs font-semibold px-3 py-1 rounded-full mb-3"
          style="background-color: #F5E6D3; color: #C4622D;"
        >
          {{ meal.strArea }} Cuisine
        </span>
        <h1 class="font-display text-4xl md:text-5xl font-black leading-tight" style="color: #3D2B1F;">
          {{ meal.strMeal }}
        </h1>
        <div class="flex flex-wrap gap-2 mt-3">
          <span
            v-if="meal.strCategory"
            class="text-xs font-medium px-3 py-1 rounded-full border"
            style="border-color: #e8ddd0; color: #7A8C6E;"
          >
            {{ meal.strCategory }}
          </span>
        </div>
      </div>

      <!-- Main content grid -->
      <div class="grid md:grid-cols-2 gap-10 mb-12">
        <!-- Image -->
        <div class="rounded-2xl overflow-hidden shadow-lg aspect-square">
          <img
            :src="meal.strMealThumb"
            :alt="meal.strMeal"
            class="w-full h-full object-cover"
          />
        </div>

        <!-- Instructions -->
        <div>
          <h2 class="font-display text-2xl font-bold mb-4" style="color: #3D2B1F;">Instructions</h2>
          <div class="text-sm leading-relaxed space-y-3" style="color: #5a5a5a;">
            <p v-for="(para, i) in instructionParagraphs" :key="i">{{ para }}</p>
          </div>
        </div>
      </div>

      <!-- Recipes / Ingredients -->
      <div class="rounded-2xl p-6 md:p-8 mb-10" style="background-color: white;">
        <h2 class="font-display text-2xl font-bold mb-6" style="color: #3D2B1F;">Recipes</h2>
        <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
          <div
            v-for="(item, i) in ingredients"
            :key="i"
            class="flex items-center gap-2 p-3 rounded-xl"
            style="background-color: #FAF7F2;"
          >
            <img
              :src="`https://www.themealdb.com/images/ingredients/${encodeURIComponent(item.ingredient)}-Small.png`"
              :alt="item.ingredient"
              class="w-10 h-10 object-contain flex-shrink-0"
            />
            <div class="min-w-0">
              <p class="text-xs font-semibold truncate" style="color: #3D2B1F;">{{ item.ingredient }}</p>
              <p class="text-xs" style="color: #7A8C6E;">{{ item.measure || '—' }}</p>
            </div>
          </div>
        </div>
      </div>

      <!-- YouTube Tutorial -->
      <div v-if="youtubeEmbedId" class="mb-10">
        <h2 class="font-display text-2xl font-bold mb-6 text-center" style="color: #3D2B1F;">Tutorials</h2>
        <div class="rounded-2xl overflow-hidden shadow-lg aspect-video">
          <iframe
            :src="`https://www.youtube.com/embed/${youtubeEmbedId}`"
            :title="`${meal.strMeal} Tutorial`"
            class="w-full h-full"
            frameborder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowfullscreen
          ></iframe>
        </div>
      </div>

      <!-- Back button -->
      <div class="text-center">
        <button @click="$router.back()" class="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold transition-all hover:scale-105" style="background-color: #F5E6D3; color: #C4622D;">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/>
          </svg>
          Back to Meals
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const route = useRoute()
const mealId = route.params.id as string
const config = useRuntimeConfig()

const { data, pending, error } = await useLazyFetch(
  `${config.public.apiBase}/lookup.php?i=${mealId}`
)

const meal = computed(() => data.value?.meals?.[0] || null)

const instructionParagraphs = computed(() => {
  if (!meal.value?.strInstructions) return []
  return meal.value.strInstructions
    .split(/\r?\n+/)
    .map((p: string) => p.trim())
    .filter((p: string) => p.length > 0)
})

const ingredients = computed(() => {
  if (!meal.value) return []
  const list = []
  for (let i = 1; i <= 20; i++) {
    const ingredient = meal.value[`strIngredient${i}`]
    const measure = meal.value[`strMeasure${i}`]
    if (ingredient && ingredient.trim()) {
      list.push({ ingredient: ingredient.trim(), measure: measure?.trim() || '' })
    }
  }
  return list
})

const youtubeEmbedId = computed(() => {
  const url = meal.value?.strYoutube
  if (!url) return null
  const match = url.match(/(?:v=|youtu\.be\/)([^&\s]+)/)
  return match ? match[1] : null
})

const breadcrumbs = computed(() => {
  const crumbs: { label: string; to?: string }[] = [
    { label: 'Ingredients', to: '/ingredients' }
  ]
  if (meal.value?.strIngredient1) {
    crumbs.push({
      label: meal.value.strIngredient1,
      to: `/ingredients/${encodeURIComponent(meal.value.strIngredient1)}`
    })
  }
  if (meal.value) {
    crumbs.push({ label: meal.value.strMeal })
  }
  return crumbs
})

useHead(() => ({ title: meal.value ? `${meal.value.strMeal} - MealApp` : 'Meal Detail - MealApp' }))
</script>
