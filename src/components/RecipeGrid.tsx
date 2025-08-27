import React from 'react';
import { Heart, Clock, Users } from 'lucide-react';
import { Recipe } from '../types/recipe';

interface RecipeGridProps {
  recipes: Recipe[];
  loading: boolean;
  favorites: string[];
  onRecipeClick: (recipe: Recipe) => void;
  onToggleFavorite: (recipeId: string) => void;
}

function RecipeGrid({ recipes, loading, favorites, onRecipeClick, onToggleFavorite }: RecipeGridProps) {
  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {Array.from({ length: 8 }).map((_, index) => (
          <div key={index} className="bg-white rounded-xl shadow-sm overflow-hidden animate-pulse">
            <div className="aspect-square bg-gray-200"></div>
            <div className="p-4">
              <div className="h-4 bg-gray-200 rounded mb-2"></div>
              <div className="h-3 bg-gray-200 rounded w-2/3"></div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (recipes.length === 0) {
    return (
      <div className="text-center py-16">
        <div className="bg-white rounded-xl shadow-sm p-8 max-w-md mx-auto">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Clock className="h-8 w-8 text-gray-400" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">No recipes found</h3>
          <p className="text-gray-600">Try searching for different ingredients or browse categories.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {recipes.map((recipe) => (
        <div
          key={recipe.idMeal}
          className="bg-white rounded-xl shadow-sm hover:shadow-lg transition-all duration-200 overflow-hidden cursor-pointer transform hover:scale-[1.02] group"
          onClick={() => onRecipeClick(recipe)}
        >
          <div className="relative aspect-square overflow-hidden">
            <img
              src={recipe.strMealThumb}
              alt={recipe.strMeal}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
            />
            <button
              onClick={(e) => {
                e.stopPropagation();
                onToggleFavorite(recipe.idMeal);
              }}
              className="absolute top-3 right-3 p-2 bg-white/90 backdrop-blur-sm rounded-full hover:bg-white transition-colors"
            >
              <Heart
                className={`h-4 w-4 ${
                  favorites.includes(recipe.idMeal)
                    ? 'text-red-500 fill-red-500'
                    : 'text-gray-600 hover:text-red-500'
                }`}
              />
            </button>
          </div>
          
          <div className="p-4">
            <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2 group-hover:text-orange-600 transition-colors">
              {recipe.strMeal}
            </h3>
            
            <div className="flex items-center justify-between text-sm text-gray-500">
              <span className="bg-orange-50 text-orange-700 px-2 py-1 rounded-full text-xs font-medium">
                {recipe.strCategory || 'Main Course'}
              </span>
              <span className="bg-green-50 text-green-700 px-2 py-1 rounded-full text-xs font-medium">
                {recipe.strArea || 'International'}
              </span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default RecipeGrid;