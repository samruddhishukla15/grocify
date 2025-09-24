import React, { useState } from 'react';
import { CartProvider } from './contexts/CartContext';
import { PantryProvider } from './contexts/PantryContext';
import Navigation from './components/Navigation';
import SearchBar from './components/SearchBar';
import CuisineCategories from './components/CuisineCategories';
import RecipeGrid from './components/RecipeGrid';
import RecipeDetail from './components/RecipeDetail';
import CartDrawer from './components/CartDrawer';
import MealPlanner from './components/MealPlanner';
import { recipes } from './data/recipes';
import { Recipe } from './types';

function App() {
  const [currentView, setCurrentView] = useState<'home' | 'recipes' | 'detail' | 'meal-planner'>('home');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCuisine, setSelectedCuisine] = useState('');
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [filteredRecipes, setFilteredRecipes] = useState(recipes);

  const handleSearch = (query: string, cuisine: string = '') => {
    setSearchQuery(query);
    setSelectedCuisine(cuisine);
    
    let filtered = recipes;
    
    if (query) {
      filtered = filtered.filter(recipe => 
        recipe.name.toLowerCase().includes(query.toLowerCase()) ||
        recipe.cuisine.toLowerCase().includes(query.toLowerCase()) ||
        recipe.ingredients.some(ing => ing.name.toLowerCase().includes(query.toLowerCase()))
      );
    }
    
    if (cuisine) {
      filtered = filtered.filter(recipe => 
        recipe.cuisine.toLowerCase() === cuisine.toLowerCase() ||
        (recipe.subRegion && recipe.subRegion.toLowerCase() === cuisine.toLowerCase())
      );
    }
    
    setFilteredRecipes(filtered);
    setCurrentView('recipes');
  };

  const handleRecipeSelect = (recipe: Recipe) => {
    setSelectedRecipe(recipe);
    setCurrentView('detail');
  };

  const handleBackToHome = () => {
    setCurrentView('home');
    setSearchQuery('');
    setSelectedCuisine('');
    setFilteredRecipes(recipes);
  };

  const renderCurrentView = () => {
    switch (currentView) {
      case 'detail':
        return selectedRecipe ? (
          <RecipeDetail 
            recipe={selectedRecipe} 
            onBack={() => setCurrentView('recipes')}
          />
        ) : null;
      case 'recipes':
        return (
          <RecipeGrid 
            recipes={filteredRecipes}
            onRecipeSelect={handleRecipeSelect}
            searchQuery={searchQuery}
            selectedCuisine={selectedCuisine}
          />
        );
      case 'meal-planner':
        return <MealPlanner />;
      default:
        return (
          <div className="space-y-8">
            <div className="text-center py-12">
              <h1 className="text-4xl font-bold text-gray-900 mb-4">
                Discover Amazing Recipes
              </h1>
              <p className="text-xl text-gray-600 mb-8">
                Find recipes, plan meals, and create smart shopping lists
              </p>
              <SearchBar onSearch={handleSearch} />
            </div>
            <CuisineCategories onCuisineSelect={(cuisine) => handleSearch('', cuisine)} />
          </div>
        );
    }
  };

  return (
    <CartProvider>
      <PantryProvider>
        <div className="min-h-screen bg-gray-50">
          <Navigation 
            onLogoClick={handleBackToHome}
            onCartClick={() => setIsCartOpen(true)}
            onMealPlannerClick={() => setCurrentView('meal-planner')}
            currentView={currentView}
          />
          
          <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {renderCurrentView()}
          </main>
          
          <CartDrawer 
            isOpen={isCartOpen}
            onClose={() => setIsCartOpen(false)}
          />
        </div>
      </PantryProvider>
    </CartProvider>
  );
}

export default App;