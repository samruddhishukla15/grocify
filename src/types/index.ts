export interface Ingredient {
  id: string;
  name: string;
  quantity: number;
  unit: string;
  price?: number;
  inPantry?: boolean;
}

export interface Recipe {
  id: string;
  name: string;
  cuisine: string;
  subRegion?: string;
  cookingTime: number;
  servings: number;
  imageUrl: string;
  videoUrl?: string;
  ingredients: Ingredient[];
  instructions: string[];
  difficulty: 'Easy' | 'Medium' | 'Hard';
  description: string;
}

export interface CartItem extends Ingredient {
  sourceRecipe: string;
  recipeId: string;
}

export interface CuisineCategory {
  name: string;
  color: string;
  count: number;
  subRegions?: string[];
}

export interface MealPlanDay {
  date: string;
  breakfast?: Recipe;
  lunch?: Recipe;
  dinner?: Recipe;
  snacks?: Recipe[];
}

export interface UserPreferences {
  preferredCuisines: string[];
  dietaryRestrictions: string[];
  allergies: string[];
  maxCookingTime: number;
  servings: number;
  budget?: number;
}