import React, { useState } from 'react';
import { Calendar, ChefHat, Clock, Users, Sparkles } from 'lucide-react';
import { UserPreferences, MealPlanDay, Recipe } from '../types';
import { recipes } from '../data/recipes';

const MealPlanner: React.FC = () => {
  const [preferences, setPreferences] = useState<UserPreferences>({
    preferredCuisines: [],
    dietaryRestrictions: [],
    allergies: [],
    maxCookingTime: 60,
    servings: 4,
    budget: 1000,
  });

  const [mealPlan, setMealPlan] = useState<MealPlanDay[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);

  const cuisines = ['Indian', 'Italian', 'Thai', 'Chinese', 'Mexican', 'Japanese', 'French'];
  const restrictions = ['Vegetarian', 'Vegan', 'Gluten-Free', 'Dairy-Free', 'Nut-Free'];

  const generateMealPlan = async () => {
    setIsGenerating(true);

    setTimeout(() => {
      const plan: MealPlanDay[] = [];
      const today = new Date();

      for (let i = 0; i < 7; i++) {
        const date = new Date(today);
        date.setDate(date.getDate() + i);

        // Filter recipes based on preferences
        let availableRecipes = recipes.filter((recipe) => {
          if (preferences.preferredCuisines.length > 0 && !preferences.preferredCuisines.includes(recipe.cuisine)) {
            return false;
          }
          if (recipe.cookingTime > preferences.maxCookingTime) {
            return false;
          }
          return true;
        });

        if (availableRecipes.length === 0) {
          availableRecipes = recipes;
        }

        const getRandomRecipe = () => availableRecipes[Math.floor(Math.random() * availableRecipes.length)];

        plan.push({
          date: date.toISOString().split('T')[0],
          breakfast: getRandomRecipe(),
          lunch: getRandomRecipe(),
          dinner: getRandomRecipe(),
        });
      }

      setMealPlan(plan);
      setIsGenerating(false);
    }, 2000);
  };

  const estimatedCost = mealPlan.reduce((total, day) => {
    const dayTotal = [day.breakfast, day.lunch, day.dinner]
      .filter(Boolean)
      .reduce((daySum, recipe) => {
        return daySum + (recipe as Recipe).ingredients.reduce((recipeSum, ingredient) => {
          return recipeSum + ((ingredient.price || 30) * ingredient.quantity) / preferences.servings;
        }, 0);
      }, 0);
    return total + dayTotal;
  }, 0);

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">AI Meal Planner</h1>
        <p className="text-gray-600">Generate personalized meal plans based on your preferences</p>
      </div>

      {/* Preferences Form */}
      <div className="bg-white rounded-xl shadow-md p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Your Preferences</h2>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Preferred Cuisines */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Preferred Cuisines</label>
            <div className="flex flex-wrap gap-2">
              {cuisines.map((cuisine) => (
                <button
                  key={cuisine}
                  onClick={() =>
                    setPreferences((prev) => ({
                      ...prev,
                      preferredCuisines: prev.preferredCuisines.includes(cuisine)
                        ? prev.preferredCuisines.filter((c) => c !== cuisine)
                        : [...prev.preferredCuisines, cuisine],
                    }))
                  }
                  className={`px-3 py-1 rounded-full text-sm transition-colors ${
                    preferences.preferredCuisines.includes(cuisine)
                      ? 'bg-green-500 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {cuisine}
                </button>
              ))}
            </div>
          </div>

          {/* Dietary Restrictions */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Dietary Restrictions</label>
            <div className="flex flex-wrap gap-2">
              {restrictions.map((restriction) => (
                <button
                  key={restriction}
                  onClick={() =>
                    setPreferences((prev) => ({
                      ...prev,
                      dietaryRestrictions: prev.dietaryRestrictions.includes(restriction)
                        ? prev.dietaryRestrictions.filter((r) => r !== restriction)
                        : [...prev.dietaryRestrictions, restriction],
                    }))
                  }
                  className={`px-3 py-1 rounded-full text-sm transition-colors ${
                    preferences.dietaryRestrictions.includes(restriction)
                      ? 'bg-blue-500 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {restriction}
                </button>
              ))}
            </div>
          </div>

          {/* Max Cooking Time */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Max Cooking Time: {preferences.maxCookingTime} minutes
            </label>
            <input
              type="range"
              min={15}
              max={180}
              step={15}
              value={preferences.maxCookingTime}
              onChange={(e) =>
                setPreferences((prev) => ({
                  ...prev,
                  maxCookingTime: parseInt(e.target.value),
                }))
              }
              className="w-full"
            />
          </div>

          {/* Number of Servings */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Number of Servings</label>
            <select
              value={preferences.servings}
              onChange={(e) =>
                setPreferences((prev) => ({
                  ...prev,
                  servings: parseInt(e.target.value),
                }))
              }
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
            >
              {[1, 2, 4, 6, 8].map((s) => (
                <option key={s} value={s}>
                  {s} {s === 1 ? 'person' : 'people'}
                </option>
              ))}
            </select>
          </div>
        </div>

        <button
          onClick={generateMealPlan}
          disabled={isGenerating}
          className="mt-6 w-full bg-green-500 hover:bg-green-600 disabled:bg-gray-400 text-white py-3 px-6 rounded-lg flex items-center justify-center gap-2 text-lg font-medium transition-colors"
        >
          {isGenerating ? (
            <>
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
              Generating Your Meal Plan...
            </>
          ) : (
            <>
              <Sparkles className="h-5 w-5" />
              Generate AI Meal Plan
            </>
          )}
        </button>
      </div>

      {/* Generated Meal Plan */}
      {mealPlan.length > 0 && (
        <div className="space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="text-2xl font-bold text-gray-900">Your 7-Day Meal Plan</h2>
            <div className="text-right">
              <p className="text-sm text-gray-600">Estimated Cost</p>
              <p className="text-2xl font-bold text-green-600">₹{estimatedCost.toFixed(0)}</p>
            </div>
          </div>

          <div className="grid gap-4">
            {mealPlan.map((day) => {
              const date = new Date(day.date);
              const dayName = date.toLocaleDateString('en-US', { weekday: 'long' });
              const dateStr = date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });

              return (
                <div key={day.date} className="bg-white rounded-xl shadow-md p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <Calendar className="h-5 w-5 text-green-600" />
                    <h3 className="text-xl font-bold text-gray-900">
                      {dayName}, {dateStr}
                    </h3>
                  </div>

                  <div className="grid md:grid-cols-3 gap-4">
                    {['breakfast', 'lunch', 'dinner'].map((meal) => {
                      const mealData = day[meal as keyof MealPlanDay] as Recipe;
                      const color = meal === 'breakfast' ? 'orange-500' : meal === 'lunch' ? 'green-500' : 'purple-500';
                      return (
                        <div key={meal} className="border border-gray-200 rounded-lg p-4">
                          <h4 className={`font-semibold text-gray-900 mb-2 flex items-center gap-2`}>
                            <ChefHat className={`h-4 w-4 text-${color}`} />
                            {meal.charAt(0).toUpperCase() + meal.slice(1)}
                          </h4>
                          {mealData && (
                            <div>
                              <p className="font-medium">{mealData.name}</p>
                              <div className="flex items-center gap-4 text-sm text-gray-600 mt-1">
                                <span className="flex items-center gap-1">
                                  <Clock className="h-3 w-3" />
                                  {mealData.cookingTime}m
                                </span>
                                <span className="flex items-center gap-1">
                                  <Users className="h-3 w-3" />
                                  {preferences.servings}
                                </span>
                              </div>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="flex gap-4">
            <button className="flex-1 bg-green-500 hover:bg-green-600 text-white py-3 px-6 rounded-lg font-medium transition-colors">
              Add All Ingredients to Cart
            </button>
            <button className="flex-1 bg-gray-600 hover:bg-gray-700 text-white py-3 px-6 rounded-lg font-medium transition-colors">
              Export Meal Plan (PDF)
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default MealPlanner;
