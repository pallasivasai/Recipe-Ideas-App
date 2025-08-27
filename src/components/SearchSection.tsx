import React, { useState } from 'react';
import { Search, Clock, Users } from 'lucide-react';

interface SearchSectionProps {
  onSearch: (ingredient: string) => void;
}

const quickIngredients = ['chicken', 'beef', 'pasta', 'rice', 'salmon', 'vegetables'];

function SearchSection({ onSearch }: SearchSectionProps) {
  const [ingredient, setIngredient] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (ingredient.trim()) {
      onSearch(ingredient.trim());
    }
  };

  const handleQuickSearch = (quickIngredient: string) => {
    setIngredient(quickIngredient);
    onSearch(quickIngredient);
  };

  return (
    <div className="space-y-4">
      {/* Search Form */}
      <form onSubmit={handleSubmit} className="relative">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
          <input
            type="text"
            value={ingredient}
            onChange={(e) => setIngredient(e.target.value)}
            placeholder="What ingredients do you have? (e.g., chicken, pasta, tomatoes)"
            className="w-full pl-12 pr-4 py-4 text-lg border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent bg-white shadow-sm"
          />
          <button
            type="submit"
            disabled={!ingredient.trim()}
            className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-gradient-to-r from-orange-500 to-red-500 text-white px-6 py-2 rounded-lg hover:from-orange-600 hover:to-red-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
          >
            Search
          </button>
        </div>
      </form>

      {/* Quick Search Options */}
      <div>
        <p className="text-sm font-medium text-gray-700 mb-2">Quick ingredient search:</p>
        <div className="flex flex-wrap gap-2">
          {quickIngredients.map((quickIngredient) => (
            <button
              key={quickIngredient}
              onClick={() => handleQuickSearch(quickIngredient)}
              className="px-4 py-2 bg-white border border-orange-200 text-orange-700 rounded-full hover:bg-orange-50 hover:border-orange-300 transition-colors capitalize text-sm"
            >
              {quickIngredient}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default SearchSection;