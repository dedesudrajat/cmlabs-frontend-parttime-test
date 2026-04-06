const API_BASE = 'https://www.themealdb.com/api/json/v1/1'

export const useMealApi = () => {
  const fetchIngredients = async () => {
    const { data } = await useFetch(`${API_BASE}/list.php?i=list`)
    return data.value?.meals || []
  }

  const fetchMealsByIngredient = async (ingredient: string) => {
    const { data } = await useFetch(`${API_BASE}/filter.php?i=${ingredient}`)
    return data.value?.meals || []
  }

  const fetchMealDetail = async (id: string) => {
    const { data } = await useFetch(`${API_BASE}/lookup.php?i=${id}`)
    return data.value?.meals?.[0] || null
  }

  return {
    fetchIngredients,
    fetchMealsByIngredient,
    fetchMealDetail,
  }
}
