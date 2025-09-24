import React from 'react';
import { CuisineCategory } from '../types';

interface CuisineCategoriesProps {
  onCuisineSelect: (cuisine: string) => void;
}

const CuisineCategories: React.FC<CuisineCategoriesProps> = ({ onCuisineSelect }) => {
  const cuisineCategories: CuisineCategory[] = [
    {
    name: 'Indian',
    image: 'https://www.wamc1950.com/wp-content/uploads/2023/03/north-indian-cuisine.jpg',
    count: 50,
    subRegions: ['Northern India', 'Southern India', 'Western India', 'Eastern India']
  },
    {
      name: 'Italian',
      image: 'https://www.expertreviewsbestricecooker.com/wp-content/uploads/2024/10/iTalian-cuisine.webp',
      count: 30,
    },
    {
      name: 'Thai',
      image: 'https://imageproxy.wolt.com/venue/60a63ea08c30be67e17052b9/75663a4e-bf9e-11eb-9e09-e2c9ab8c61d9_thai_cuisine_close_up_4.jpg?w=600',
      count: 18,
    },
    {
      name: 'Chinese',
      image: 'https://www.antonio-carluccio.com/wp-content/uploads/2020/05/Chinese-Dishes-1536x1053.jpg',
      count: 24,
    },
    {
      name: 'Mexican',
      image: 'https://www.lacademie.com/wp-content/uploads/2022/07/cuisine-mexico-768x576.jpg',
      count: 15,
    },
    {
      name: 'Japanese',
      image: 'https://eatbook.sg/wp-content/uploads/2015/08/P8213245.jpg',
      count: 12,
    },
    {
      name: 'French',
      image: 'https://images.squarespace-cdn.com/content/v1/5e484ab628c78d6f7e602d73/ed0014f1-d978-4514-91ce-56310c7f2d0d/food-in-nice-france-min.jpeg',
      count: 20,
    },
    {
      name: 'Greek',
      image: 'https://i.pinimg.com/originals/0b/ae/93/0bae937cd49c5b5183abaf988ab21769.jpg',
      count: 10,
    },
  ];

  const indianSubRegions = [
    { name: 'Northern India', count: 15, examples: 'Butter Chicken, Rogan Josh, Dal Baati' },
    { name: 'Southern India', count: 12, examples: 'Dosa, Sambar, Hyderabadi Biryani'},
    { name: 'Western India', count: 18, examples: 'Vada Pav, Dhokla, Fish Curry'  },
    { name: 'Eastern India', count: 17, examples: 'Kosha Mangsho, Masor Tenga, Chhena Poda'  },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Browse by Cuisine</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {cuisineCategories.map((cuisine) => (
            <button
              key={cuisine.name}
              onClick={() => onCuisineSelect(cuisine.name)}
              className="group relative overflow-hidden rounded-xl aspect-square hover:transform hover:scale-105 transition-all duration-200 shadow-md hover:shadow-lg"
            >
              <img
                src={cuisine.image}
                alt={cuisine.name}
                className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity"
              />
              <div className="absolute inset-0 bg-black bg-opacity-20 group-hover:bg-opacity-10 transition-all" />
              <div className="absolute inset-0 flex flex-col justify-center items-center text-white p-4">
                <h3 className="font-bold text-lg mb-1">{cuisine.name}</h3>
                <p className="text-sm opacity-90">{cuisine.count} recipes</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Indian Subregions */}
      <div>
        <h3 className="text-xl font-bold text-gray-900 mb-4">Explore Indian Cuisine</h3>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {indianSubRegions.map((region) => (
            <button
              key={region.name}
              onClick={() => onCuisineSelect(region.name)}
              className="bg-white rounded-lg border border-gray-200 p-4 hover:shadow-md transition-all duration-200 hover:border-green-300 text-left group"
            >
              <div className="flex justify-between items-start mb-2">
                <h4 className="font-semibold text-gray-900 group-hover:text-green-600 transition-colors">
                  {region.name}
                </h4>
                <span className="text-sm text-gray-500 bg-gray-100 px-2 py-1 rounded-full">
                  {region.count}
                </span>
              </div>
              <p className="text-sm text-gray-600 leading-relaxed">
                {region.examples}
              </p>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CuisineCategories;
