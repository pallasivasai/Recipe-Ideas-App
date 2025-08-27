import { Recipe, RecipeDetail } from '../types/recipe';

const BASE_URL = 'https://www.themealdb.com/api/json/v1/1';

export async function searchByIngredient(ingredient: string): Promise<Recipe[]> {
  const response = await fetch(`${BASE_URL}/filter.php?i=${encodeURIComponent(ingredient)}`);
  
  if (!response.ok) {
    throw new Error('Failed to search recipes');
  }
  
  const data = await response.json();
  return data.meals || [];
}

export async function getRecipeDetails(id: string): Promise<RecipeDetail> {
  const response = await fetch(`${BASE_URL}/lookup.php?i=${id}`);
  
  if (!response.ok) {
    throw new Error('Failed to get recipe details');
  }
  
  const data = await response.json();
  
  if (!data.meals || data.meals.length === 0) {
    throw new Error('Recipe not found');
  }
  
  return data.meals[0];
}

export async function getRandomRecipes(count: number = 12): Promise<Recipe[]> {
  const promises = Array.from({ length: count }, () =>
    fetch(`${BASE_URL}/random.php`)
      .then(res => res.json())
      .catch(() => null)
  );
  
  const results = await Promise.all(promises);
  const recipes = results
    .filter(result => result && result.meals && result.meals[0])
    .map(result => result.meals[0]);
  
  return recipes;
}

export async function filterByCategory(category: string): Promise<Recipe[]> {
  const response = await fetch(`${BASE_URL}/filter.php?c=${encodeURIComponent(category)}`);
  
  if (!response.ok) {
    throw new Error('Failed to filter by category');
  }
  
  const data = await response.json();
  return data.meals || [];
}

export async function searchByName(name: string): Promise<Recipe[]> {
  const response = await fetch(`${BASE_URL}/search.php?s=${encodeURIComponent(name)}`);
  
  if (!response.ok) {
    throw new Error('Failed to search by name');
  }
  
  const data = await response.json();
  return data.meals || [];
}