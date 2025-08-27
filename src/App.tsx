import React, { useState, useEffect } from 'react';
import { Search, Clock, Users, ChefHat, Heart, Shuffle, Filter } from 'lucide-react';
import SearchSection from './components/SearchSection';
import RecipeGrid from './components/RecipeGrid';
import RecipeModal from './components/RecipeModal';
import FilterSection from './components/FilterSection';
import { Recipe, RecipeDetail } from './types/recipe';
import { searchByIngredient, getRecipeDetails, getRandomRecipes, filterByCategory } from './services/api';

function App() {
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [selectedRecipe, setSelectedRecipe] = useState<RecipeDetail | null>(null);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [favorites, setFavorites] = useState<string[]>([]);
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    // Load favorites from localStorage
    const savedFavorites = localStorage.getItem('recipe-favorites');
    if (savedFavorites) {
      setFavorites(JSON.parse(savedFavorites));
    }
    // Load some random recipes on initial load
    handleRandomRecipes();
  }, []);

  const handleSearch = async (ingredient: string) => {
    if (!ingredient.trim()) return;
    
    setLoading(true);
    setSearchTerm(ingredient);
    try {
      const results = await searchByIngredient(ingredient);
      setRecipes(results);
    } catch (error) {
      console.error('Search failed:', error);
      setRecipes([]);
    } finally {
      setLoading(false);
    }
  };

  const handleCategoryFilter = async (category: string) => {
    setLoading(true);
    setSelectedCategory(category);
    try {
      const results = await filterByCategory(category);
      setRecipes(results);
    } catch (error) {
      console.error('Category filter failed:', error);
      setRecipes([]);
    } finally {
      setLoading(false);
    }
  };

  const handleRandomRecipes = async () => {
    setLoading(true);
    setSearchTerm('');
    setSelectedCategory('');
    try {
      const results = await getRandomRecipes();
      setRecipes(results);
    } catch (error) {
      console.error('Random recipes failed:', error);
      setRecipes([]);
    } finally {
      setLoading(false);
    }
  };

  const handleRecipeClick = async (recipe: Recipe) => {
    try {
      const details = await getRecipeDetails(recipe.idMeal);
      setSelectedRecipe(details);
    } catch (error) {
      console.error('Failed to get recipe details:', error);
    }
  };

  const toggleFavorite = (recipeId: string) => {
    const newFavorites = favorites.includes(recipeId)
      ? favorites.filter(id => id !== recipeId)
      : [...favorites, recipeId];
    
    setFavorites(newFavorites);
    localStorage.setItem('recipe-favorites', JSON.stringify(newFavorites));
  };

  const getActiveSearchText = () => {
    if (searchTerm) return `Recipes with "${searchTerm}"`;
    if (selectedCategory) return `${selectedCategory} recipes`;
    return 'Random recipe inspiration';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-red-50 to-pink-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-orange-100 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-3">
              <div className="bg-gradient-to-br from-orange-500 to-red-500 p-2 rounded-xl">
                <ChefHat className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Recipe Ideas</h1>
                <p className="text-sm text-gray-600">Perfect for busy professionals</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-2">
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="flex items-center space-x-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
              >
                <Filter className="h-4 w-4" />
                <span className="hidden sm:inline">Filters</span>
              </button>
              
              <button
                onClick={handleRandomRecipes}
                className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-lg hover:from-orange-600 hover:to-red-600 transition-all transform hover:scale-105"
              >
                <Shuffle className="h-4 w-4" />
                <span className="hidden sm:inline">Surprise Me</span>
              </button>
            </div>
          </div>

          <SearchSection onSearch={handleSearch} />
          
          {showFilters && (
            <FilterSection
              onCategorySelect={handleCategoryFilter}
              selectedCategory={selectedCategory}
            />
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-2">
            {getActiveSearchText()}
          </h2>
          <p className="text-gray-600">
            {recipes.length} recipe{recipes.length !== 1 ? 's' : ''} found
          </p>
        </div>

        <RecipeGrid
          recipes={recipes}
          loading={loading}
          favorites={favorites}
          onRecipeClick={handleRecipeClick}
          onToggleFavorite={toggleFavorite}
        />
      </main>

      {/* Recipe Detail Modal */}
      {selectedRecipe && (
        <RecipeModal
          recipe={selectedRecipe}
          isFavorite={favorites.includes(selectedRecipe.idMeal)}
          onClose={() => setSelectedRecipe(null)}
          onToggleFavorite={() => toggleFavorite(selectedRecipe.idMeal)}
        />
      )}
    </div>
  );
}

export default App;