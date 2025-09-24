import React from 'react';
import { X, Minus, Plus, Download, Eye, EyeOff, Trash2 } from 'lucide-react';
import { useCart } from '../contexts/CartContext';
import { usePantry } from '../contexts/PantryContext';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

const CartDrawer: React.FC<CartDrawerProps> = ({ isOpen, onClose }) => {
  const { state, dispatch } = useCart();
  const { isPantryMode, togglePantryMode, isInPantry } = usePantry();

  const updateQuantity = (id: string, change: number) => {
    const item = state.items.find(item => item.id === id);
    if (item) {
      const newQuantity = Math.max(1, item.quantity + change);
      dispatch({ type: 'UPDATE_QUANTITY', payload: { id, quantity: newQuantity } });
    }
  };

  const removeItem = (id: string, sourceRecipe: string) => {
    dispatch({ type: 'REMOVE_ITEM', payload: `${id}_${sourceRecipe}` });
  };

  const exportList = () => {
    const csvContent = "data:text/csv;charset=utf-8,Item,Quantity,Unit,Source Recipe,Price (₹)\n" +
      state.items.map(item => 
        `${item.name},${item.quantity},${item.unit},${item.sourceRecipe},${item.price || 0}`
      ).join('\n');
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', 'grocify_shopping_list.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const visibleItems = isPantryMode 
    ? state.items.filter(item => !isInPantry(item.id))
    : state.items;

  const visibleTotal = visibleItems.reduce((sum, item) => sum + (item.price || 0) * item.quantity, 0);

  return (
    <>
      {/* Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40"
          onClick={onClose}
        />
      )}
      
      {/* Drawer */}
      <div className={`fixed right-0 top-0 h-full w-96 bg-white shadow-xl z-50 transform transition-transform duration-300 ${
        isOpen ? 'translate-x-0' : 'translate-x-full'
      }`}>
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b">
            <div>
              <h2 className="text-xl font-bold text-gray-900">Shopping Cart</h2>
              <p className="text-gray-600 text-sm">{state.items.length} items</p>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-full"
            >
              <X className="h-5 w-5 text-gray-600" />
            </button>
          </div>

          {/* Pantry Mode Toggle */}
          <div className="px-6 py-3 border-b bg-gray-50">
            <button
              onClick={togglePantryMode}
              className="flex items-center gap-2 text-sm text-gray-600 hover:text-gray-800"
            >
              {isPantryMode ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              {isPantryMode ? 'Show All Items' : 'Hide Pantry Items'}
            </button>
            {isPantryMode && (
              <p className="text-xs text-gray-500 mt-1">
                Hiding {state.items.length - visibleItems.length} items you already own
              </p>
            )}
          </div>

          {/* Cart Items */}
          <div className="flex-1 overflow-y-auto p-6">
            {visibleItems.length === 0 ? (
              <div className="text-center py-8">
                <div className="text-gray-400 mb-4">
                  <svg className="mx-auto h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                  </svg>
                </div>
                <p className="text-gray-600">
                  {isPantryMode && state.items.length > 0 
                    ? 'All items are in your pantry!' 
                    : 'Your cart is empty'
                  }
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {visibleItems.map((item) => (
                  <div
                    key={`${item.id}_${item.sourceRecipe}`}
                    className="bg-white border border-gray-200 rounded-lg p-4"
                  >
                    <div className="flex justify-between items-start mb-2">
                      <div className="flex-1">
                        <h4 className="font-medium text-gray-900">{item.name}</h4>
                        <p className="text-sm text-gray-600">From: {item.sourceRecipe}</p>
                      </div>
                      <button
                        onClick={() => removeItem(item.id, item.sourceRecipe)}
                        className="text-red-500 hover:text-red-600 p-1"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <button
                          onClick={() => updateQuantity(item.id, -1)}
                          className="p-1 hover:bg-gray-100 rounded"
                          disabled={item.quantity <= 1}
                        >
                          <Minus className="h-4 w-4 text-gray-600" />
                        </button>
                        <span className="font-medium min-w-8 text-center">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.id, 1)}
                          className="p-1 hover:bg-gray-100 rounded"
                        >
                          <Plus className="h-4 w-4 text-gray-600" />
                        </button>
                        <select 
                          value={item.unit}
                          onChange={(e) => dispatch({ 
                            type: 'UPDATE_UNIT', 
                            payload: { id: item.id, unit: e.target.value }
                          })}
                          className="text-sm border border-gray-300 rounded px-2 py-1"
                        >
                          <option value="g"> </option>
                          <option value="kg">kg</option>
                          <option value="ml">ml</option>
                          <option value="l">l</option>
                          <option value="pcs">pcs</option>
                          
                        </select>
                      </div>
                      <p className="font-medium text-green-600">
                        ₹{((item.price || 0) * item.quantity).toFixed(0)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Footer */}
          {visibleItems.length > 0 && (
            <div className="border-t p-6 bg-gray-50">
              <div className="flex justify-between items-center mb-4">
                <span className="text-lg font-medium text-gray-900">Total</span>
                <span className="text-2xl font-bold text-green-600">
                  ₹{visibleTotal.toFixed(0)}
                </span>
              </div>
              
              <div className="space-y-3">
                <button
                  onClick={exportList}
                  className="w-full flex items-center justify-center gap-2 bg-gray-600 hover:bg-gray-700 text-white py-3 rounded-lg transition-colors"
                >
                  <Download className="h-5 w-5" />
                  Export List (CSV)
                </button>
                
                <button className="w-full bg-green-500 hover:bg-green-600 text-white py-3 rounded-lg font-medium transition-colors">
                  Proceed to Checkout
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default CartDrawer;