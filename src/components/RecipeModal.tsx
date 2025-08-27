import React from 'react';
import { X, Heart, Clock, Users, ChefHat } from 'lucide-react';
import { RecipeDetail } from '../types/recipe';

interface RecipeModalProps {
  recipe: RecipeDetail;
  isFavorite: boolean;
  onClose: () => void;
  onToggleFavorite: () => void;
}

function RecipeModal({ recipe, isFavorite, onClose, onToggleFavorite }: RecipeModalProps) {
  const ingredients = [];
  const measurements = [];
  
  // Extract ingredients and measurements
  for (let i = 1; i <= 20; i++) {
    const ingredient = recipe[`strIngredient${i}` as keyof RecipeDetail];
    const measurement = recipe[`strMeasure${i}` as keyof RecipeDetail];
    
    if (ingredient && ingredient.trim()) {
      ingredients.push(ingredient);
      measurements.push(measurement || '');
    }
  }

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-gray-100 p-4 flex items-center justify-between">
          <h2 className="text-xl font-bold text-gray-900 pr-8">{recipe.strMeal}</h2>
          <div className="flex items-center space-x-2">
            <button
              onClick={onToggleFavorite}
              className="p-2 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <Heart
                className={`h-5 w-5 ${
                  isFavorite ? 'text-red-500 fill-red-500' : 'text-gray-400'
                }`}
              />
            </button>
            <button
              onClick={onClose}
              className="p-2 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <X className="h-5 w-5 text-gray-500" />
            </button>
          </div>
        </div>

        <div className="p-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Image and basic info */}
            <div>
              <img
                src={recipe.strMealThumb}
                alt={recipe.strMeal}
                className="w-full aspect-square object-cover rounded-xl shadow-lg"
              />
              
              <div className="mt-4 flex flex-wrap gap-2">
                {recipe.strCategory && (
                  <span className="bg-orange-50 text-orange-700 px-3 py-1 rounded-full text-sm font-medium">
                    {recipe.strCategory}
                  </span>
                )}
                {recipe.strArea && (
                  <span className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-sm font-medium">
                    {recipe.strArea}
                  </span>
                )}
                {recipe.strTags && (
                  <span className="bg-green-50 text-green-700 px-3 py-1 rounded-full text-sm font-medium">
                    Quick & Easy
                  </span>
                )}
              </div>
            </div>

            {/* Ingredients and Instructions */}
            <div className="space-y-6">
              {/* Ingredients */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                  <ChefHat className="h-5 w-5 mr-2 text-orange-500" />
                  Ingredients
                </h3>
                <ul className="space-y-2">
                  {ingredients.map((ingredient, index) => (
                    <li
                      key={index}
                      className="flex items-center bg-gray-50 rounded-lg p-3"
                    >
                      <span className="w-2 h-2 bg-orange-500 rounded-full mr-3 flex-shrink-0"></span>
                      <span className="font-medium mr-2">{measurements[index]}</span>
                      <span>{ingredient}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Instructions */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Instructions</h3>
                <div className="prose prose-sm max-w-none">
                  <p className="text-gray-700 leading-relaxed whitespace-pre-line">
                    {recipe.strInstructions}
                  </p>
                </div>
              </div>

              {/* YouTube Link */}
              {recipe.strYoutube && (
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Video Tutorial</h3>
                  <a
                    href={recipe.strYoutube}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center space-x-2 text-red-600 hover:text-red-700 font-medium"
                  >
                    <span>Watch on YouTube</span>
                    <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                    </svg>
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default RecipeModal;