import React from 'react';
import { Clock, Play, ShoppingCart } from 'lucide-react';
import { Recipe } from '../types';
import { useCart } from '../contexts/CartContext';

interface RecipeCardProps {
  recipe: Recipe;
  onClick: () => void;
}

const RecipeCard: React.FC<RecipeCardProps> = ({ recipe, onClick }) => {
  const { dispatch } = useCart();

  const addAllToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    recipe.ingredients.forEach(ingredient => {
      dispatch({
        type: 'ADD_ITEM',
        payload: {
          ...ingredient,
          sourceRecipe: recipe.name,
          recipeId: recipe.id,
          price: ingredient.price || Math.floor(Math.random() * 50) + 10
        }
      });
    });
  };

  const getCuisineColor = (cuisine: string) => {
    const colors: { [key: string]: string } = {
      'Indian': 'bg-orange-100 text-orange-800',
      'Italian': 'bg-red-100 text--800',
      'Thai': 'bg-yellow-100 text-yellow-800',
      'Chinese': 'bg-red-100 text-red-800',
      'Mexican': 'bg-green-100 text-green-800',
      'Japanese': 'bg-pink-100 text-pink-800',
      'French': 'bg-purple-100 text-purple-800',
      'Greek': 'bg-blue-100 text-blue-800',
      'American': 'bg-gray-100 text-gray-800',
      'Spanish': 'bg-orange-100 text-orange-800',
    };
    return colors[cuisine] || 'bg-gray-100 text-gray-800';
  };

  return (
    <div 
      className="bg-black rounded-xl shadow-md hover:shadow-lg transition-all duration-200 overflow-hidden cursor-pointer group"
      onClick={onClick}
    >
      {/* Recipe Image */}
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={recipe.imageUrl}
          alt={recipe.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
        />
        
        {/* Video Indicator */}
        {recipe.videoUrl && (
  <div className="absolute top-3 left-3 bg-black bg-opacity-60 rounded-full p-2">
    <Play className="h-4 w-4 text-white" />
  </div>
)}

        
        {/* Cuisine Tag */}
        <div className="absolute top-3 right-3">
          <span className={`px-2 py-1 text-xs font-medium rounded-full ${getCuisineColor(recipe.cuisine)}`}>
            {recipe.subRegion || recipe.cuisine}
          </span>
        </div>
      </div>

      {/* Recipe Info */}
      <div className="p-4">
        <h3 className="font-semibold text-gray-900 mb-2 group-hover:text-green-600 transition-colors">
          {recipe.name}
        </h3>
        
        <p className="text-sm text-gray-600 mb-3 line-clamp-2">
          {recipe.description}
        </p>
        
        {/* Meta Info */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center text-gray-500 text-sm">
            <Clock className="h-4 w-4 mr-1" />
            <span>{recipe.cookingTime} min</span>
          </div>
          <div className="text-sm text-gray-500">
            Serves {recipe.servings}
          </div>
          <div className="text-sm font-medium text-green-600">
            {recipe.difficulty}
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <button
            onClick={addAllToCart}
            className="flex-1 bg-green-500 hover:bg-green-600 text-white text-sm px-4 py-2 rounded-lg flex items-center justify-center gap-2 transition-colors"
          >
            <ShoppingCart className="h-4 w-4" />
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default RecipeCard;