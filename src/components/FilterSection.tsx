import React from 'react';

interface FilterSectionProps {
  onCategorySelect: (category: string) => void;
  selectedCategory: string;
}

const categories = [
  'Beef', 'Chicken', 'Dessert', 'Lamb', 'Miscellaneous', 
  'Pasta', 'Pork', 'Seafood', 'Side', 'Starter', 
  'Vegan', 'Vegetarian', 'Breakfast', 'Goat'
];

function FilterSection({ onCategorySelect, selectedCategory }: FilterSectionProps) {
  return (
    <div className="mt-4 p-4 bg-white/60 rounded-xl backdrop-blur-sm">
      <h3 className="text-sm font-medium text-gray-700 mb-3">Filter by category:</h3>
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => onCategorySelect('')}
          className={`px-3 py-1.5 rounded-full text-sm transition-colors ${
            selectedCategory === ''
              ? 'bg-orange-500 text-white'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          All
        </button>
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => onCategorySelect(category)}
            className={`px-3 py-1.5 rounded-full text-sm transition-colors ${
              selectedCategory === category
                ? 'bg-orange-500 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            {category}
          </button>
        ))}
      </div>
    </div>
  );
}

export default FilterSection;