import React from 'react';
import { ShoppingCart, Calendar, Menu, Utensils } from 'lucide-react';
import { useCart } from '../contexts/CartContext';

interface NavigationProps {
  onLogoClick: () => void;
  onCartClick: () => void;
  onMealPlannerClick: () => void;
  currentView: string;
}

const Navigation: React.FC<NavigationProps> = ({
  onLogoClick,
  onCartClick,
  onMealPlannerClick,
  currentView
}) => {
  const { state } = useCart();

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div 
            className="flex items-center space-x-2 cursor-pointer hover:opacity-80 transition-opacity"
            onClick={onLogoClick}
          >
            <div className="bg-green-500 p-2 rounded-full">
              <Utensils className="h-6 w-6 text-white" />
            </div>
            <span className="text-2xl font-bold text-gray-900">Grocify</span>
          </div>

          {/* Navigation Items */}
          <div className="flex items-center space-x-6">
            {/* Meal Planner */}
            <button
              onClick={onMealPlannerClick}
              className={`flex items-center space-x-1 px-3 py-2 rounded-lg transition-colors ${
                currentView === 'meal-planner'
                  ? 'bg-green-100 text-green-700'
                  : 'text-gray-600 hover:text-green-600 hover:bg-green-50'
              }`}
            >
              <Calendar className="h-5 w-5" />
              <span className="hidden sm:inline">Meal Planner</span>
            </button>

            {/* Shopping Cart */}
            <button
              onClick={onCartClick}
              className="relative flex items-center space-x-1 px-3 py-2 rounded-lg text-gray-600 hover:text-green-600 hover:bg-green-50 transition-colors"
            >
              <ShoppingCart className="h-5 w-5" />
              <span className="hidden sm:inline">Cart</span>
              {state.items.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-green-500 text-white text-xs rounded-full h-6 w-6 flex items-center justify-center">
                  {state.items.length}
                </span>
              )}
            </button>

            {/* Menu */}
            <button className="p-2 rounded-lg text-gray-600 hover:text-green-600 hover:bg-green-50 transition-colors">
              <Menu className="h-5 w-5" />
            </button>
         
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;