import React, { useState } from 'react';
import { Search, Filter } from 'lucide-react';

interface SearchBarProps {
  onSearch: (query: string, cuisine?: string) => void;
}

const SearchBar: React.FC<SearchBarProps> = ({ onSearch }) => {
  const [query, setQuery] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [selectedCuisine, setSelectedCuisine] = useState('');
  const [maxCookingTime, setMaxCookingTime] = useState('');

  const cuisines = [
    'Indian', 'Italian', 'Thai', 'American', 'Chinese', 
    'Mexican', 'French', 'Japanese', 'Greek', 'Spanish'
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(query, selectedCuisine);
  };

  const clearFilters = () => {
    setSelectedCuisine('');
    setMaxCookingTime('');
    onSearch(query);
  };

  return (
    <div className="w-full max-w-2xl mx-auto">
      <form onSubmit={handleSubmit} className="relative">
        <div className="flex items-center bg-white rounded-full shadow-lg border border-gray-200 overflow-hidden">
          <div className="flex-1 flex items-center px-4">
            <Search className="h-5 w-5 text-gray-400 mr-3" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search for recipes, cuisines, or ingredients..."
              className="w-full py-4 text-gray-900 placeholder-gray-500 focus:outline-none"
            />
          </div>
          
          <button
            type="button"
            onClick={() => setShowFilters(!showFilters)}
            className={`px-4 py-4 border-l border-gray-200 transition-colors ${
              selectedCuisine || maxCookingTime ? 'text-green-600 bg-green-50' : 'text-gray-600 hover:text-green-600'
            }`}
          >
            <Filter className="h-5 w-5" />
          </button>
          
          <button
            type="submit"
            className="bg-green-500 hover:bg-green-600 text-white px-8 py-4 transition-colors"
          >
            Search
          </button>
        </div>
      </form>

      {/* Filters Panel */}
      {showFilters && (
        <div className="mt-4 bg-white rounded-lg shadow-lg border border-gray-200 p-6">
          <div className="flex flex-wrap gap-4 mb-4">
            <div className="flex-1 min-w-48">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Cuisine Type
              </label>
              <select
                value={selectedCuisine}
                onChange={(e) => setSelectedCuisine(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
              >
                <option value="">All Cuisines</option>
                {cuisines.map(cuisine => (
                  <option key={cuisine} value={cuisine}>{cuisine}</option>
                ))}
              </select>
            </div>
            
            <div className="flex-1 min-w-48">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Max Cooking Time
              </label>
              <select
                value={maxCookingTime}
                onChange={(e) => setMaxCookingTime(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
              >
                <option value="">Any Duration</option>
                <option value="15">Under 15 minutes</option>
                <option value="30">Under 30 minutes</option>
                <option value="60">Under 1 hour</option>
                <option value="120">Under 2 hours</option>
              </select>
            </div>
          </div>
          
          <div className="flex justify-between items-center">
            <button
              type="button"
              onClick={clearFilters}
              className="text-gray-600 hover:text-gray-800 text-sm underline"
            >
              Clear all filters
            </button>
            
            <button
              onClick={() => onSearch(query, selectedCuisine)}
              className="bg-green-500 hover:bg-green-600 text-white px-6 py-2 rounded-md transition-colors"
            >
              Apply Filters
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default SearchBar;