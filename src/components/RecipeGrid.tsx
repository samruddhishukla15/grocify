import React, { useState, useMemo } from 'react';
import { Recipe } from '../types';
import RecipeCard from './RecipeCard';

interface RecipeGridProps {
  recipes: Recipe[];
  onRecipeSelect: (recipe: Recipe) => void;
  searchQuery: string;
  selectedCuisine: string;
}

const RecipeGrid: React.FC<RecipeGridProps> = ({ 
  recipes, 
  onRecipeSelect, 
  searchQuery, 
  selectedCuisine 
}) => {
  const [sortOption, setSortOption] = useState("relevance");

  // Sorting logic
  const sortedRecipes = useMemo(() => {
    let sorted = [...recipes];
    switch (sortOption) {
      case "timeLow":
        sorted.sort((a, b) => a.cookingTime - b.cookingTime);
        break;
      case "timeHigh":
        sorted.sort((a, b) => b.cookingTime - a.cookingTime);
        break;
      case "difficulty":
        sorted.sort((a, b) => a.difficulty.localeCompare(b.difficulty));
        break;
      default:
        break; // relevance = original order
    }
    return sorted;
  }, [recipes, sortOption]);

  return (
    <div className="space-y-6">
      {/* Results Header */}
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">
            {searchQuery 
              ? `Results for "${searchQuery}"` 
              : selectedCuisine 
                ? `${selectedCuisine} Cuisine` 
                : 'All Recipes'}
          </h2>
          <p className="text-gray-600 mt-1">
            Found {recipes.length} recipe{recipes.length !== 1 ? 's' : ''}
          </p>
        </div>
        
        {/* Sort Options */}
        <div className="mt-4 sm:mt-0">
          <label htmlFor="sortOptions" className="sr-only">Sort recipes</label>
          <select
            id="sortOptions"
            value={sortOption}
            onChange={(e) => setSortOption(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
          >
            <option value="relevance">Sort by Relevance</option>
            <option value="timeLow">Cooking Time (Low to High)</option>
            <option value="timeHigh">Cooking Time (High to Low)</option>
            <option value="difficulty">Difficulty Level</option>
          </select>
        </div>
      </div>

      {/* Recipe Grid */}
      {sortedRecipes.length > 0 ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {sortedRecipes.map((recipe) => (
            <RecipeCard
              key={recipe.id}
              recipe={recipe}
              onClick={() => onRecipeSelect(recipe)}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <div className="text-gray-400 mb-4">
            <svg 
              className="mx-auto h-12 w-12" 
              fill="none" 
              viewBox="0 0 24 24" 
              stroke="currentColor"
              aria-hidden="true"
            >
              <path 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                strokeWidth={2} 
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" 
              />
            </svg>
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">No recipes found</h3>
          <p className="text-gray-600">
            Try adjusting your search terms or filters to find what you're looking for.
          </p>
        </div>
      )}
    </div>
  );
};

export default RecipeGrid;
