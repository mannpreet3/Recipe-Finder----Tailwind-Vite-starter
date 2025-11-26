import type { Recipe } from './types'

// Simple fetch wrapper for TheMealDB (public API)
export async function fetchRecipes(query: string): Promise<Recipe[]> {
  // TheMealDB search API
  const q = encodeURIComponent(query)
  const url = `https://www.themealdb.com/api/json/v1/1/search.php?s=${q}`
  const res = await fetch(url)
  if (!res.ok) throw new Error('Network response was not ok')
  const data = await res.json()
  const meals = data.meals ?? []
  return meals.map((m: any) => ({
    id: m.idMeal,
    title: m.strMeal,
    image: m.strMealThumb,
    readyInMin: Math.floor(Math.random() * 60) + 10, // TheMealDB may not have ready time; fake for demo
    vegetarian: m.strMeal.toLowerCase().includes('veg') || m.strMeal.toLowerCase().includes('vegetarian'),
    // Flatten a simple ingredient list
    ingredients: Array.from({ length: 12 }, (_, i) => m[`strIngredient${i + 1}`]).filter(Boolean),
    instructions: m.strInstructions,
  }))
}
