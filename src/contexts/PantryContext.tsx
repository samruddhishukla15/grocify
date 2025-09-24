import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Ingredient } from '../types';

interface PantryContextType {
  pantryItems: Ingredient[];
  isPantryMode: boolean;
  addToPantry: (item: Ingredient) => void;
  removeFromPantry: (id: string) => void;
  togglePantryMode: () => void;
  isInPantry: (id: string) => boolean;
}

const PantryContext = createContext<PantryContextType | null>(null);

export const PantryProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [pantryItems, setPantryItems] = useState<Ingredient[]>([
    { id: '1', name: 'Rice', quantity: 2, unit: 'kg', price: 120 },
    { id: '2', name: 'Onions', quantity: 1, unit: 'kg', price: 40 },
    { id: '3', name: 'Tomatoes', quantity: 1, unit: '500g', price: 30 },
    { id: '4', name: 'Ginger', quantity: 1, unit: 'g', price: 25 },
    { id: '5', name: 'Garlic', quantity: 1, unit: '250g', price: 35 },
  ]);
  const [isPantryMode, setIsPantryMode] = useState(false);

  const addToPantry = (item: Ingredient) => {
    setPantryItems(prev => {
      const existingIndex = prev.findIndex(p => p.id === item.id);
      if (existingIndex >= 0) {
        const updated = [...prev];
        updated[existingIndex].quantity += item.quantity;
        return updated;
      }
      return [...prev, item];
    });
  };

  const removeFromPantry = (id: string) => {
    setPantryItems(prev => prev.filter(item => item.id !== id));
  };

  const togglePantryMode = () => {
    setIsPantryMode(prev => !prev);
  };

  const isInPantry = (id: string) => {
    return pantryItems.some(item => item.id === id);
  };

  return (
    <PantryContext.Provider value={{
      pantryItems,
      isPantryMode,
      addToPantry,
      removeFromPantry,
      togglePantryMode,
      isInPantry
    }}>
      {children}
    </PantryContext.Provider>
  );
};

export const usePantry = () => {
  const context = useContext(PantryContext);
  if (!context) {
    throw new Error('usePantry must be used within PantryProvider');
  }
  return context;
};