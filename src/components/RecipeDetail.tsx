import React from 'react';
import { ArrowLeft, Clock, Users, ShoppingCart, Play } from 'lucide-react';
import { Recipe } from '../types';
import { useCart } from '../contexts/CartContext';

interface RecipeDetailProps {
  recipe: Recipe;
  onBack: () => void;
}

const RecipeDetail: React.FC<RecipeDetailProps> = ({ recipe, onBack }) => {
  const { dispatch } = useCart();

  const addIngredientToCart = (ingredient: any) => {
    dispatch({
      type: 'ADD_ITEM',
      payload: {
        ...ingredient,
        sourceRecipe: recipe.name,
        recipeId: recipe.id,
        price: ingredient.price || Math.floor(Math.random() * 50) + 10
      }
    });
  };

  const addAllToCart = () => {
    recipe.ingredients.forEach(ingredient => {
      addIngredientToCart(ingredient);
    });
  };

  return (
    <div className="max-w-4xl mx-auto">
      {/* Header */}
      <div className="mb-6">
        <button
          onClick={onBack}
          className="flex items-center text-gray-600 hover:text-gray-800 mb-4"
        >
          <ArrowLeft className="h-5 w-5 mr-2" />
          Back to recipes
        </button>
        
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Recipe Image/Video */}
          <div className="lg:w-1/2">
            <div className="relative aspect-[4/3] rounded-xl overflow-hidden">
              <img
                src={recipe.imageUrl}
                alt={recipe.name}
                className="w-full h-full object-cover"
              />
              {recipe.videoUrl && (
  <button className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-30 hover:bg-opacity-20 transition-all">
    <div className="bg-white rounded-full p-4 hover:scale-110 transition-transform">
      <Play className="h-8 w-8 text-green-500" />
    </div>
  </button>
)}

            </div>
          </div>

          {/* Recipe Info */}
          <div className="lg:w-1/2">
            <h1 className="text-3xl font-bold text-gray-900 mb-4">{recipe.name}</h1>
            
            <p className="text-gray-600 mb-6">{recipe.description}</p>
            
            {/* Meta Info */}
            <div className="flex flex-wrap gap-6 mb-6">
              <div className="flex items-center text-gray-600">
                <Clock className="h-5 w-5 mr-2" />
                <span>{recipe.cookingTime} minutes</span>
              </div>
              <div className="flex items-center text-gray-600">
                <Users className="h-5 w-5 mr-2" />
                <span>Serves {recipe.servings}</span>
              </div>
              <div className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium">
                {recipe.difficulty}
              </div>
              <div className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">
                {recipe.subRegion || recipe.cuisine}
              </div>
            </div>

            {/* Add All to Cart */}
            <button
              onClick={addAllToCart}
              className="w-full bg-green-500 hover:bg-green-600 text-white py-3 px-6 rounded-lg flex items-center justify-center gap-2 text-lg font-medium transition-colors mb-8"
            >
              <ShoppingCart className="h-5 w-5" />
              Add All Ingredients to Cart
            </button>
          </div>
        </div>
      </div>

      {/* Content Sections */}
      <div className="grid lg:grid-cols-2 gap-8">
        {/* Ingredients */}
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Ingredients</h2>
          <div className="space-y-3">
            {recipe.ingredients.map((ingredient, index) => (
              <div
                key={index}
                className="bg-white rounded-lg border border-gray-200 p-4 hover:shadow-sm transition-shadow"
              >
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <h4 className="font-medium text-gray-900">{ingredient.name}</h4>
                    <p className="text-sm text-gray-600">
                      {ingredient.quantity} {ingredient.unit}
                    </p>
                  </div>
                  <div className="text-right mr-4">
                    <p className="font-medium text-green-600">
                      ₹{ingredient.price || Math.floor(Math.random() * 50) + 10}
                    </p>
                  </div>
                  <button
                    onClick={() => addIngredientToCart(ingredient)}
                    className="bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded-md text-sm transition-colors"
                  >
                    Add
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Instructions */}
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Instructions</h2>
          <div className="space-y-4">
            {recipe.instructions.map((step, index) => (
              <div key={index} className="flex gap-4">
                <div className="flex-shrink-0 w-8 h-8 bg-green-500 text-white rounded-full flex items-center justify-center text-sm font-medium">
                  {index + 1}
                </div>
                <p className="text-gray-700 leading-relaxed pt-1">{step}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default RecipeDetail;