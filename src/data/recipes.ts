import { Recipe } from '../types';

export const recipes: Recipe[] = [
  
    // ---------------- Western India ----------------
  {
  id: 'W1',
  name: 'Poha',
  cuisine: 'Indian',
  subRegion: 'Western India',
  cookingTime: 25,
  servings: 3,
  difficulty: 'Easy',
  description: 'A light and healthy breakfast made with flattened rice, onions, green chilies, and peanuts, garnished with coriander and lemon juice.',
  imageUrl: 'https://assets.telegraphindia.com/telegraph/0d4fba1b-13c9-4fdc-976c-5e8ce6eca5f3.jpg',
  
  
  ingredients: [
      { id: '1', name: 'Flattened rice (Poha)', quantity: 2, unit: 'cups', price: 40 },
      { id: '2', name: 'Onion', quantity: 1, unit: 'medium', price: 15 },
      { id: '3', name: 'Green chilies', quantity: 2, unit: 'pieces', price: 10 },
      { id: '4', name: 'Peanuts', quantity: 2, unit: 'tbsp', price: 20 },
      { id: '5', name: 'Mustard seeds', quantity: 1, unit: 'tsp', price: 5 },
      { id: '6', name: 'Turmeric powder', quantity: 1, unit: 'tsp', price: 5 },
      { id: '7', name: 'Curry leaves', quantity: 6, unit: 'leaves', price: 5 },
      { id: '8', name: 'Coriander leaves', quantity: 2, unit: 'tbsp', price: 5 },
      { id: '9', name: 'Lemon', quantity: 1, unit: 'piece', price: 10 },
      { id: '10', name: 'Oil', quantity: 2, unit: 'tbsp', price: 15 },
      { id: '11', name: 'Salt', quantity: 1, unit: 'tsp (to taste)', price: 2 }
    ],
    instructions: [
      'Rinse 2 cups poha in water, drain completely, sprinkle little salt and keep aside for 10 mins.',
      'Heat 2 tbsp oil in a pan, add mustard seeds, let them crackle.',
      'Add curry leaves, green chilies, and peanuts, fry until peanuts turn golden.',
      'Add chopped onion and sauté until soft and translucent.',
      'Mix in turmeric powder and gently add soaked poha with salt.',
      'Cook on low flame for 2–3 minutes, stirring lightly.',
      'Switch off flame, garnish with coriander leaves and squeeze lemon juice before serving.'
    ]
}
,
  {
  id: 'W2',
  name: 'Puran Poli',
  cuisine: 'Indian',
  subRegion: 'Western India',
  cookingTime: 90,
  servings: 6,
  difficulty: 'Hard',
  description: 'A traditional Maharashtrian sweet flatbread stuffed with a mixture of chana dal, jaggery, and spices.',
  imageUrl: 'https://zanzaneetkitchen.com/wp-content/uploads/2022/03/puranpoli1-1365x2048.jpg',
  
  ingredients: [
      { id: '1', name: 'Chana dal (Bengal gram)', quantity: 1, unit: 'cup', price: 60 },
      { id: '2', name: 'Jaggery (grated)', quantity: 1, unit: 'cup', price: 50 },
      { id: '3', name: 'Cardamom powder', quantity: 1, unit: 'tsp', price: 5 },
      { id: '4', name: 'Nutmeg powder (optional)', quantity: 1/4, unit: 'tsp', price: 5 },
      { id: '5', name: 'Wheat flour', quantity: 2, unit: 'cups', price: 40 },
      { id: '6', name: 'All-purpose flour (maida)', quantity: 1/2, unit: 'cup', price: 20 },
      { id: '7', name: 'Turmeric powder', quantity: 1/4, unit: 'tsp', price: 3 },
      { id: '8', name: 'Salt', quantity: 1/2, unit: 'tsp', price: 2 },
      { id: '9', name: 'Oil / Ghee', quantity: 3, unit: 'tbsp', price: 20 },
      
    ],
    instructions: [
      'Wash and cook 1 cup chana dal in enough water until soft but not mushy. Drain excess water.',
      'Add grated jaggery to cooked dal, cook on low flame till mixture thickens. Stir continuously to avoid sticking.',
      'Add cardamom powder and nutmeg powder, mix well. This filling is called \'Puran\'. Let it cool completely.',
      'For dough: mix wheat flour, maida, turmeric, salt, 2 tbsp oil/ghee, and water. Knead into soft pliable dough. Rest 30 mins.',
      'Divide dough into equal balls. Divide puran filling into same number of balls.',
      'Roll dough ball into small disc, place puran ball inside, seal edges, and gently roll into medium-sized poli (like chapati).',
      'Heat tawa, cook each poli on medium flame with ghee until golden brown spots appear on both sides.',
      'Serve hot with ghee or milk.'
    ]
}
,
    
  {
    id: 'W3',
    name: 'Dhokla',
    cuisine: 'Indian',
    subRegion: 'Western India',
    cookingTime: 30,
    servings: 4,
    difficulty: 'Easy',
    description: 'Steamed Gujarati snack made from gram flour batter.',
    imageUrl: 'https://www.desiblitz.com/wp-content/uploads/2019/10/7-Delicious-Types-of-Dhokla-to-Make-at-Home-chana.jpg',
    ingredients: [
      { id: '1', name: 'Gram flour (besan)', quantity: 1, unit: 'cup', price: 40 },
      { id: '2', name: 'Semolina (rava/sooji)', quantity: 2, unit: 'tbsp', price: 10 },
      { id: '3', name: 'Yogurt (curd)', quantity: 1/2, unit: 'cup', price: 20 },
      { id: '5', name: 'Green chilies (chopped)', quantity: 2, unit: 'pieces', price: 10 },
      { id: '6', name: 'Ginger paste', quantity: 1, unit: 'tsp', price: 5 },
      { id: '7', name: 'Turmeric powder', quantity: 1/4, unit: 'tsp', price: 3 },
      { id: '8', name: 'Salt', quantity: 1, unit: 'tsp (to taste)', price: 2 },
      { id: '9', name: 'Eno fruit salt (or baking soda)', quantity: 1, unit: 'tsp', price: 5 },
      { id: '10', name: 'Oil', quantity: 2, unit: 'tbsp', price: 15 },
      { id: '11', name: 'Mustard seeds', quantity: 1, unit: 'tsp', price: 5 },
      { id: '12', name: 'Curry leaves', quantity: 8, unit: 'leaves', price: 5 },
      { id: '13', name: 'Green chilies (slit)', quantity: 2, unit: 'pieces', price: 10 },
      { id: '14', name: 'Sugar', quantity: 1, unit: 'tsp', price: 2 },
      { id: '15', name: 'Lemon juice', quantity: 1, unit: 'tbsp', price: 5 },
      { id: '16', name: 'Coriander leaves (chopped)', quantity: 2, unit: 'tbsp', price: 5 }
    ],
    instructions: [
      'In a bowl, mix gram flour, semolina, yogurt, turmeric, salt, ginger paste, and chopped green chilies.',
      'Add water gradually to form a smooth thick batter. Rest for 15–20 minutes.',
      'Just before steaming, add Eno fruit salt and mix gently. Batter will become light and frothy.',
      'Grease a dhokla plate or thali with oil. Pour batter and steam for 15–20 minutes or until knife inserted comes out clean.',
      'Cool slightly, then cut dhokla into squares or diamonds.',
      'For tempering: heat oil in a pan, add mustard seeds, curry leaves, and slit green chilies. Let them splutter.',
      'Add 1/2 cup water, sugar, and lemon juice. Boil for 1–2 minutes, then pour evenly over dhokla pieces.',
      'Garnish with chopped coriander leaves and serve soft, spongy dhokla with green chutney.'
    ]
  },
  {
    id: 'W4',
    name: 'Vada Pav',
    cuisine: 'Indian',
    subRegion: 'Western India',
    cookingTime: 20,
    servings: 2,
    difficulty: 'Easy',
    description: 'Mumbai’s famous street food — spicy potato vada served in a pav with chutneys.',
    imageUrl: 'https://www.sugarspicenmore.com/wp-content/uploads/2021/05/Vada-Pav-6.jpg',
    
    ingredients: [
      { id: '1', name: 'Potatoes (boiled & mashed)', quantity: 3, unit: 'medium', price: 30 },
      { id: '2', name: 'Green chilies (chopped)', quantity: 2, unit: 'pieces', price: 10 },
      { id: '3', name: 'Ginger-garlic paste', quantity: 1, unit: 'tsp', price: 5 },
      { id: '4', name: 'Turmeric powder', quantity: 1/4, unit: 'tsp', price: 3 },
      { id: '5', name: 'Salt', quantity: 1, unit: 'tsp (to taste)', price: 2 },
      { id: '6', name: 'Coriander leaves (chopped)', quantity: 2, unit: 'tbsp', price: 5 },
      { id: '7', name: 'Gram flour (besan)', quantity: 1, unit: 'cup', price: 40 },
      { id: '8', name: 'Red chili powder', quantity: 1/2, unit: 'tsp', price: 5 },
      { id: '9', name: 'Baking soda (optional)', quantity: 1/8, unit: 'tsp', price: 2 },
      { id: '11', name: 'Pav buns', quantity: 6, unit: 'pieces', price: 40 },
      { id: '12', name: 'Dry garlic chutney', quantity: 3, unit: 'tbsp', price: 15 },
      { id: '13', name: 'Green chutney', quantity: 3, unit: 'tbsp', price: 15 },
      { id: '14', name: 'Tamarind chutney (optional)', quantity: 2, unit: 'tbsp', price: 10 }
    ],
    instructions: [
      'Boil and mash 3 medium potatoes. Heat 1 tbsp oil, sauté green chilies and ginger-garlic paste, add turmeric and salt.',
      'Mix this tempering into mashed potatoes with chopped coriander leaves. Shape mixture into lemon-sized balls.',
      'In a bowl, make batter with gram flour, red chili powder, salt, pinch of baking soda, and water to form thick coating batter.',
      'Dip each potato ball in batter and deep-fry in hot oil until golden and crisp. These are batata vadas.',
      'Slice pav buns, apply green chutney and dry garlic chutney (and tamarind chutney if using).',
      'Place one hot vada inside pav, press lightly.',
      'Serve vada pav hot with fried green chilies and extra chutney.'
    ]
  },
  {
    id: 'W5',
    name: 'Misal Pav',
    cuisine: 'Indian',
    subRegion: 'Western India',
    cookingTime: 45,
    servings: 3,
    difficulty: 'Medium',
    description: 'Spicy sprouted bean curry topped with farsan, served with pav.',
    imageUrl: 'https://img-global.cpcdn.com/recipes/01bc80f9b7ed1012/680x482cq70/misal-pav-recipe-main-photo.jpg',
    
       ingredients: [
      { id: '1', name: 'Sprouted moth beans (matki)', quantity: 2, unit: 'cups', price: 60 },
      { id: '2', name: 'Onion (finely chopped)', quantity: 2, unit: 'medium', price: 30 },
      { id: '3', name: 'Tomato (chopped)', quantity: 2, unit: 'medium', price: 30 },
      { id: '4', name: 'Green chilies (chopped)', quantity: 2, unit: 'pieces', price: 10 },
      { id: '5', name: 'Ginger-garlic paste', quantity: 1, unit: 'tsp', price: 5 },
      { id: '6', name: 'Turmeric powder', quantity: 1/2, unit: 'tsp', price: 3 },
      { id: '7', name: 'Red chili powder', quantity: 2, unit: 'tsp', price: 5 },
      { id: '8', name: 'Misal masala / Goda masala', quantity: 2, unit: 'tsp', price: 10 },
      { id: '9', name: 'Coriander powder', quantity: 1, unit: 'tsp', price: 5 },
      { id: '10', name: 'Cumin seeds', quantity: 1, unit: 'tsp', price: 5 },
      { id: '11', name: 'Mustard seeds', quantity: 1, unit: 'tsp', price: 5 },
      { id: '12', name: 'Oil', quantity: 3, unit: 'tbsp', price: 15 },
      { id: '13', name: 'Salt', quantity: 1, unit: 'tsp (to taste)', price: 2 },
      { id: '15', name: 'Coriander leaves (chopped)', quantity: 2, unit: 'tbsp', price: 5 },
      { id: '16', name: 'Farsan / sev', quantity: 1, unit: 'cup', price: 30 },
      { id: '17', name: 'Lemon', quantity: 1, unit: 'piece', price: 10 },
      { id: '18', name: 'Pav buns', quantity: 10, unit: 'pieces', price: 40 }
    ],
    instructions: [
      'Cook sprouted moth beans (matki) with water and a little salt until tender. Keep aside.',
      'Heat oil in a pan, add mustard seeds and cumin seeds, let them crackle.',
      'Add chopped onion, green chilies, and ginger-garlic paste. Sauté till onion turns golden.',
      'Add chopped tomatoes, turmeric, red chili powder, coriander powder, and misal masala. Cook till oil separates.',
      'Add cooked sprouts along with water to make a thin spicy curry (called \'Kat\'). Simmer 10–15 minutes.',
      'Adjust salt and spice level as per taste. Garnish with coriander leaves.',
      'To serve: in a bowl, add cooked sprouts mixture, top with chopped onions, farsan/sev, coriander, and lemon juice.',
      'Serve hot with pav buns and extra \'kat\' on the side.'
    ]
  },
  { 
  id: 'w6', 
  name: 'Pav Bhaji', 
  cuisine: 'Indian', 
  subRegion: 'Western India',
  cookingTime: 30, 
  servings: 4, 
  difficulty: 'Medium', 
  description: 'A popular Indian street food consisting of spicy mashed vegetables served with buttered pav (bread rolls).', 
  imageUrl: 'https://images.lifestyleasia.com/wp-content/uploads/sites/7/2023/06/16212155/sardar-pav-bhaji-1600x900.jpg?tr=w-1600', 
  ingredients: [ 
    { id: '1', name: 'Potatoes (boiled and mashed)', quantity: 2, unit: 'cups', price: 40 }, 
    { id: '2', name: 'Cauliflower (chopped)', quantity: 1, unit: 'cup', price: 30 }, 
    { id: '3', name: 'Green peas', quantity: 1/2, unit: 'cup', price: 20 }, 
    { id: '4', name: 'Carrot (chopped)', quantity: 1/2, unit: 'cup', price: 15 }, 
    { id: '5', name: 'Onion (chopped)', quantity: 1, unit: 'medium', price: 15 }, 
    { id: '6', name: 'Tomatoes (chopped)', quantity: 2, unit: 'medium', price: 25 }, 
    { id: '7', name: 'Pav bhaji masala', quantity: 2, unit: 'tbsp', price: 20 }, 
    { id: '8', name: 'Red chili powder', quantity: 1, unit: 'tsp', price: 5 }, 
    { id: '9', name: 'Salt', quantity: 1, unit: 'tsp', price: 2 }, 
    { id: '10', name: 'Butter', quantity: 3, unit: 'tbsp', price: 15 }, 
    { id: '11', name: 'Pav (bread rolls)', quantity: 8, unit: 'pcs', price: 60 }, 
    { id: '12', name: 'Lemon wedges', quantity: 2, unit: 'pcs', price: 5 }, 
    { id: '13', name: 'Coriander (chopped, for garnish)', quantity: 2, unit: 'tbsp', price: 5 } 
  ], 
  instructions: [ 
    'Boil and mash potatoes, cauliflower, peas, and carrot.', 
    'Heat butter in a pan, sauté onions until golden.', 
    'Add tomatoes, pav bhaji masala, red chili powder, and salt. Cook until tomatoes soften.', 
    'Add mashed vegetables and cook for 5-10 minutes, mashing further to form a smooth bhaji.', 
    'Toast pav with butter on a pan until golden brown.', 
    'Serve hot bhaji with buttered pav, garnish with chopped coriander and lemon wedges.' 
  ] 
}
,

  // ---------------- South India ----------------
  {
    id: 'S1',
    name: 'Hyderabadi Biryani',
    cuisine: 'Indian',
    subRegion: 'Southern India',
    cookingTime: 90,
    servings: 5,
    difficulty: 'Hard',
    description: 'Layered rice and meat dish cooked with spices, yogurt, and saffron.',
    imageUrl: 'https://myfoodstory.com/wp-content/uploads/2022/07/Chicken-Biryani-2.jpg',
    
    ingredients: [
      { id: '1', name: 'Basmati rice', quantity: 2, unit: 'cups', price: 120 },
      { id: '2', name: 'Chicken (cut into pieces)', quantity: 1., unit: '500g', price: 250 },
      { id: '3', name: 'Yogurt', quantity: 1/2, unit: 'cup', price: 30 },
      { id: '4', name: 'Onion (sliced)', quantity: 2, unit: 'medium', price: 20 },
      { id: '5', name: 'Tomato (chopped)', quantity: 2, unit: 'medium', price: 20 },
      { id: '6', name: 'Ginger-garlic paste', quantity: 2, unit: 'tsp', price: 10 },
      { id: '7', name: 'Green chilies', quantity: 3, unit: 'pieces', price: 10 },
      { id: '8', name: 'Mint leaves', quantity: 1/4, unit: 'cup', price: 15 },
      { id: '9', name: 'Coriander leaves', quantity: 1/4, unit: 'cup', price: 10 },
      { id: '10', name: 'Biryani masala', quantity: 2, unit: 'tbsp', price: 20 },
      { id: '11', name: 'Saffron', quantity: 1/4, unit: 'tsp', price: 50 },
      { id: '12', name: 'Ghee', quantity: 3, unit: 'tbsp', price: 20 },
      { id: '13', name: 'Salt', quantity: 1, unit: 'tsp', price: 2 },
      
    ],
    instructions: [
      'Wash and soak basmati rice for 30 minutes.',
      'Marinate chicken with yogurt, ginger-garlic paste, biryani masala, salt, and green chilies for 1 hour.',
      'Fry sliced onions in oil until golden brown, set aside half for garnish.',
      'Cook marinated chicken with tomatoes, mint, coriander, and some fried onions until partially cooked.',
      'Boil rice until 70% cooked, drain water.',
      'Layer partially cooked rice over chicken in a heavy-bottomed pot. Sprinkle saffron soaked in warm milk on top.',
      'Cover tightly, cook on low flame (dum) for 20–25 minutes.',
      'Garnish with remaining fried onions, mint, and coriander before serving.'
    ]
  },
  {
  id: 'S2',
  name: 'Dal Vada',
  cuisine: 'Indian',
  subRegion: 'Southern India',
  cookingTime: 40,
  servings: 4,
  difficulty: 'Medium',
  description: 'A crispy South Indian fritter made with chana dal, onions, and spices, deep-fried until golden brown.',
  imageUrl: 'https://images.herzindagi.info/image/2023/Jul/easy-Chana-dal-vada-recipe.jpg',

  ingredients: [
      { id: '1', name: 'Split black gram (urad dal)', quantity: 1, unit: 'cup', price: 50 },
      { id: '2', name: 'Green chilies', quantity: 2, unit: 'pieces', price: 10 },
      { id: '3', name: 'Ginger', quantity: 1, unit: 'tsp', price: 5 },
      { id: '4', name: 'Curry leaves', quantity: 6, unit: 'leaves', price: 5 },
      { id: '5', name: 'Salt', quantity: 1, unit: 'tsp', price: 2 },
    ],
    instructions: [
      'Soak urad dal for 4–5 hours, drain water.',
      'Grind dal coarsely with green chilies and ginger.',
      'Add chopped curry leaves and salt, mix well.',
      'Heat oil in a deep frying pan.',
      'Shape mixture into small balls or patties and deep-fry until golden brown.',
      'Serve hot with coconut chutney or sambar.'
    ]
},

  {
    id: 'S3',
    name: 'Appam with Stew',
    cuisine: 'Indian',
    subRegion: 'Southern India',
    cookingTime: 50,
    servings: 4,
    difficulty: 'Medium',
    description: 'Soft lacy pancakes served with coconut-based vegetable stew.',
    imageUrl: 'https://www.onionz.in/uploads/items/1c0c37d210a445efecc4f65de96d2147.jpg',
    
    ingredients: [
      { id: '1', name: 'Raw rice', quantity: 2, unit: 'cups', price: 40 },
      { id: '2', name: 'Cooked rice', quantity: 1/2, unit: 'cup', price: 10 },
      { id: '3', name: 'Grated coconut', quantity: 1, unit: 'cup', price: 30 },
      { id: '4', name: 'Yeast', quantity: 1, unit: 'tsp', price: 5 },
      { id: '5', name: 'Sugar', quantity: 1, unit: 'tsp', price: 2 },
      { id: '6', name: 'Salt', quantity: 1/2, unit: 'tsp', price: 2 },
      { id: '8', name: 'Vegetables (carrot, beans, potatoes)', quantity: 2, unit: 'cups', price: 30 },
      { id: '9', name: 'Coconut milk', quantity: 1, unit: 'cup', price: 20 },
      { id: '10', name: 'Green chilies', quantity: 2, unit: 'pieces', price: 5 },
      { id: '11', name: 'Ginger', quantity: 1, unit: 'tsp', price: 5 },
      { id: '12', name: 'Curry leaves', quantity: 5, unit: 'leaves', price: 5 },
      { id: '13', name: 'Salt', quantity: 1, unit: 'tsp', price: 2 },
      { id: '14', name: 'Oil', quantity: 2, unit: 'tbsp', price: 10 }
    ],
    instructions: [
      'Grind raw rice, cooked rice, and grated coconut with water to make a smooth batter.',
      'Add yeast, sugar, and salt, ferment for 6–8 hours.',
      'Heat appam pan, pour a ladle of batter, swirl to make thin edges and thick center, cover and cook.',
      'For stew: heat oil, sauté ginger, green chilies, curry leaves.',
      'Add chopped vegetables and salt, cook until tender.',
      'Add coconut milk, simmer for 5–10 minutes.',
      'Serve hot appams with vegetable stew.'
    ]
  },
  {
    id: 'S4',
    name: 'Idli with Sambar',
    cuisine: 'Indian',
    subRegion: 'Southern India',
    cookingTime: 40,
    servings: 4,
    difficulty: 'Easy',
    description: 'Steamed rice cakes served with lentil-based sambar and chutney.',
    imageUrl: 'https://i.redd.it/s1cpi05wsy551.jpg',
  
   ingredients: [
      { id: '1', name: 'Parboiled rice', quantity: 2, unit: 'cups', price: 40 },
      { id: '2', name: 'Split black gram (urad dal)', quantity: 1, unit: 'cup', price: 50 },
      { id: '3', name: 'Fenugreek seeds', quantity: 1, unit: 'tsp', price: 5 },
      { id: '4', name: 'Salt', quantity: 1, unit: 'tsp', price: 2 },
      { id: '6', name: 'Toor dal', quantity: 1, unit: 'cup', price: 30 },
      { id: '7', name: 'Tamarind paste', quantity: 2, unit: 'tbsp', price: 10 },
      { id: '8', name: 'Vegetables (carrot, beans, drumstick)', quantity: 2, unit: 'cups', price: 30 },
      { id: '9', name: 'Sambar powder', quantity: 2, unit: 'tbsp', price: 15 },
      { id: '10', name: 'Curry leaves', quantity: 5, unit: 'leaves', price: 5 },
      { id: '11', name: 'Oil', quantity: 2, unit: 'tbsp', price: 10 }
    ],
    instructions: [
      'Soak rice and urad dal (with fenugreek seeds) separately for 4–5 hours.',
      'Grind urad dal to fluffy batter, rice to slightly coarse batter, mix, add salt, ferment overnight.',
      'Pour batter into greased idli molds, steam for 10–12 minutes.',
      'For sambar: cook toor dal until soft, add tamarind paste, vegetables, sambar powder, and salt.',
      'Simmer 10–15 minutes, add curry leaves and a tempering of mustard seeds in oil.',
      'Serve idlis hot with sambar.'
    ]
  },{
    id: 'S5',
    name: 'Dosa with Sambar',
    cuisine: 'Indian',
    subRegion: 'Southern India',
    cookingTime: 60,
    servings: 4,
    difficulty: 'Medium',
    description: 'Crispy fermented crepe served with spicy lentil curry and coconut chutney.',
    imageUrl: 'https://images.pexels.com/photos/5560763/pexels-photo-5560763.jpeg',
       ingredients: [
      { id: '1', name: 'Parboiled rice', quantity: 2, unit: 'cups', price: 40 },
      { id: '2', name: 'Split black gram (urad dal)', quantity: 1/2, unit: 'cup', price: 50 },
      { id: '3', name: 'Fenugreek seeds', quantity: 1/2, unit: 'tsp', price: 5 },
      { id: '4', name: 'Salt', quantity: 1, unit: 'tsp', price: 2 },
      { id: '6', name: 'Toor dal', quantity: 1, unit: 'cup', price: 30 },
      { id: '7', name: 'Tamarind paste', quantity: 2, unit: 'tbsp', price: 10 },
      { id: '8', name: 'Vegetables (carrot, beans, drumstick)', quantity: 2, unit: 'cups', price: 30 },
      { id: '9', name: 'Sambar powder', quantity: 2, unit: 'tbsp', price: 15 },
      { id: '10', name: 'Curry leaves', quantity: 5, unit: 'leaves', price: 5 },
      { id: '11', name: 'Oil', quantity: 2, unit: 'tbsp', price: 10 }
    ],
    instructions: [
      'Soak rice and urad dal (with fenugreek seeds) separately for 4–5 hours.',
      'Grind urad dal to fluffy batter, rice to slightly coarse batter, mix, add salt, ferment overnight.',
      'Heat a non-stick pan or cast iron tawa, pour a ladle of batter, spread thin in circular motion, drizzle oil on edges.',
      'Cook until crisp and golden, fold and serve.',
      'Prepare sambar as mentioned for Idli, serve hot with dosas.'
    ]

  },
 
    // ---------------- Norther India ----------------
    {id: 'N1',
    name: 'Litti Chokha',
    cuisine: 'Indian',
    subRegion: 'Northern India',
    cookingTime: 60,
    servings: 4,
    difficulty: 'Medium',
    description: 'Traditional Bihari dish of wheat flour balls stuffed with spiced roasted gram flour (sattu), served with smoky mashed vegetables.',
    imageUrl: 'https://thumbs.dreamstime.com/b/litti-chokha-ou-nourriture-sattu-litty-indienne-de-bihari-122616084.jpg',
    
    ingredients: [
      { id: '1', name: 'Whole wheat flour', quantity: 2, unit: 'cups', price: 40 },
      { id: '2', name: 'Sattu (roasted gram flour)', quantity: 1, unit: 'cup', price: 50 },
      { id: '3', name: 'Mustard oil', quantity: 3, unit: 'tbsp', price: 20 },
      { id: '4', name: 'Onion', quantity: 1, unit: 'medium', price: 10 },
      { id: '5', name: 'Garlic', quantity: 4, unit: 'cloves', price: 5 },
      { id: '6', name: 'Green chili', quantity: 2, unit: 'pcs', price: 5 }
    ],
    instructions: [
      'Prepare stuffing with sattu, mustard oil, onion, garlic, and spices.',
      'Make dough from wheat flour and stuff with sattu mixture.',
      'Bake litti over coal or in oven until golden brown.',
      'Prepare chokha by roasting brinjal, tomato, and boiling potato. Mash with onion, chili, and mustard oil.',
      'Serve hot litti with chokha and ghee.'
    ]
  },
  {
    id: 'N2',
    name: 'Sattu Paratha',
    cuisine: 'Indian',
    subRegion: 'Northern India',
    cookingTime: 40,
    servings: 3,
    difficulty: 'Easy',
    description: 'Stuffed flatbread with spiced sattu filling, served with chutney or curd.',
    imageUrl: 'https://vaya.in/recipes/wp-content/uploads/2018/03/Sattu-Ka-Paratha.jpg',
    
    
    ingredients: [
      { id: '1', name: 'Wheat flour', quantity: 2, unit: 'cups', price: 40 },
      { id: '2', name: 'Sattu', quantity: 1, unit: 'cup', price: 50 },
      { id: '3', name: 'Green chili', quantity: 2, unit: 'pcs', price: 5 },
      { id: '4', name: 'Garlic', quantity: 4, unit: 'cloves', price: 5 },
      { id: '5', name: 'Mustard oil', quantity: 2, unit: 'tbsp', price: 15 }
    ],
    instructions: [
      'Mix sattu with green chili, garlic, salt, and mustard oil for filling.',
      'Prepare dough with wheat flour and water.',
      'Roll dough, stuff with sattu filling, and cook on tawa with ghee.',
      'Serve hot with chutney, pickle, or curd.'
    ]
  },
  {
    id: 'N3',
    name: 'Rogan Josh',
    cuisine: 'Indian',
    subRegion: 'Northern India',
    cookingTime: 90,
    servings: 4,
    difficulty: 'Hard',
    description: 'Aromatic Kashmiri curry made with tender lamb cooked in yogurt and spices.',
    imageUrl: 'https://www.licious.in/blog/wp-content/uploads/2019/07/Lamb-Rogan-Josh-1.jpg',
   
    ingredients: [
      { id: '1', name: 'Mutton (lamb)', quantity: 500, unit: 'g', price: 450 },
      { id: '2', name: 'Yogurt', quantity: 1, unit: 'cup', price: 25 },
      { id: '3', name: 'Onion', quantity: 2, unit: 'pcs', price: 20 },
      { id: '4', name: 'Ginger-garlic paste', quantity: 2, unit: 'tbsp', price: 15 },
      { id: '5', name: 'Kashmiri red chili powder', quantity: 2, unit: 'tsp', price: 10 }
    ],
    instructions: [
      'Heat oil and sauté onions until golden.',
      'Add ginger-garlic paste and spices.',
      'Add mutton pieces and cook until browned.',
      'Add yogurt and simmer until meat is tender.',
      'Garnish with coriander and serve with rice.'
    ]
  },
 
 
 {
  id: 'N4',
  name: 'Chole bhature',
  cuisine: 'Indian',
  subRegion: 'Northern India',
  cookingTime: 60,
  servings: 4,
  difficulty: 'Medium',
  description: 'A classic North Indian combination of spicy chickpea curry served with deep-fried wheat bread (puri).',
  imageUrl: 'https://static.vecteezy.com/system/resources/previews/015/933/726/non_2x/chole-bhature-is-a-north-indian-food-dish-a-combination-of-chana-masala-and-bhatura-or-puri-free-photo.jpg',
  
  ingredients: [
    { id: '1', name: 'Chickpeas (chole)', quantity: 2, unit: 'cups', price: 80 },
    { id: '2', name: 'Onion', quantity: 2, unit: 'medium', price: 30 },
    { id: '3', name: 'Tomatoes', quantity: 2, unit: 'medium', price: 30 },
    { id: '4', name: 'Ginger-garlic paste', quantity: 2, unit: 'tsp', price: 10 },
    { id: '5', name: 'Chole masala powder', quantity: 2, unit: 'tbsp', price: 20 },
    { id: '6', name: 'Wheat flour', quantity: 2, unit: 'cups', price: 40 },
    { id: '7', name: 'Oil', quantity: 3, unit: 'tbsp + for deep frying', price: 100 },
    { id: '8', name: 'Salt', quantity: 1, unit: 'tsp', price: 2 },
    { id: '9', name: 'Green chilies', quantity: 2, unit: 'pieces', price: 10 },
    { id: '10', name: 'Fresh coriander', quantity: 2, unit: 'tbsp', price: 5 }
  ],
  instructions: [
    'Soak chickpeas overnight and pressure cook until soft.',
    'Heat oil, sauté onions, ginger-garlic paste, and green chilies.',
    'Add tomatoes and cook until soft.',
    'Mix in chole masala and cooked chickpeas; simmer until thick.',
    'Knead wheat flour dough with water and salt; roll into small discs.',
    'Deep fry puris until golden and puffed.',
    'Serve hot chole with puris and garnish with coriander.'
  ]
},

  {
  id: 'I5',
  name: 'Pani Puri',
  cuisine: 'Indian',
  subRegion: 'North India',
  cookingTime: 30,
  servings: 4,
  difficulty: 'Medium',
  description: 'Crispy puris filled with spiced potato, chickpeas, and tangy flavored water.',
  imageUrl: 'https://travelfoodatlas.com/wp-content/uploads/2023/05/Pani-Puri-735x551.jpg',
 
  ingredients: [
    { id: '1', name: 'Puris', quantity:20, unit: 'pcs', price: 5 },
    { id: '2', name: 'Boiled potatoes (mashed)', quantity: 1, unit: 'cup', price: 20 },
    { id: '3', name: 'Boiled chickpeas', quantity: 1/2, unit: 'cup', price: 25 },
    { id: '4', name: 'Tamarind paste', quantity: 2, unit: 'tbsp', price: 20 },
    { id: '5', name: 'Mint leaves', quantity: 1/2, unit: 'cup', price: 15 },
    { id: '6', name: 'Coriander leaves', quantity: 2, unit: 'tbsp', price: 10 },
    { id: '7', name: 'Green chili', quantity: 1, unit: 'pcs', price: 5 },
    { id: '8', name: 'Cumin powder', quantity: 1/2, unit: 'tsp', price: 2 },
    { id: '9', name: 'Black salt', quantity: 1/2, unit: 'tsp', price: 2 },
    { id: '10', name: 'Regular salt', quantity: 1/4, unit: 'tsp', price: 1 },
    { id: '11', name: 'Water', quantity: 2, unit: 'cups', price: 0 }
  ],
  instructions: [
    'Prepare the spicy and tangy pani by blending mint leaves, coriander leaves, green chili, tamarind paste, cumin powder, black salt, regular salt, and water. Chill in the refrigerator.',
    'Mix boiled and mashed potatoes with boiled chickpeas, a pinch of salt, and cumin powder for the filling.',
    'Crack open the puris at the top and stuff them with the potato-chickpea mixture.',
    'Pour chilled flavored water into each puri just before serving.',
    'Serve immediately so puris stay crisp.'
  ]
}
,
  {
    id: 'N6',
    name: 'Amritsari Kulcha',
    cuisine: 'Indian',
    subRegion: 'Northern India',
    cookingTime: 60,
    servings: 3,
    difficulty: 'Medium',
    description: 'Stuffed flatbread made with refined flour and potato-onion filling, baked in tandoor.',
    imageUrl: 'https://b.zmtcdn.com/data/dish_photos/dbc/bb2bdc8cd57392829ab2b7e4620eadbc.jpg',
   
    ingredients: [
      { id: '1', name: 'Refined flour (maida)', quantity: 2, unit: 'cups', price: 40 },
      { id: '2', name: 'Potato', quantity: 2, unit: 'pcs', price: 20 },
      { id: '3', name: 'Onion', quantity: 1, unit: 'pcs', price: 10 },
      { id: '4', name: 'Green chili', quantity: 2, unit: 'pcs', price: 5 },
      { id: '5', name: 'Butter', quantity: 2, unit: 'tbsp', price: 15 }
    ],
    instructions: [
      'Prepare dough with maida and rest it.',
      'Make stuffing with boiled potatoes, onion, and chili.',
      'Stuff into dough, roll and bake in tandoor or oven.',
      'Serve with butter and chole.'
    ]
  },
  {
    id: 'N7',
    name: 'Butter Chicken',
    cuisine: 'Indian',
    subRegion: 'Northern India',
    cookingTime: 45,
    servings: 4,
    difficulty: 'Medium',
    description: 'Creamy and rich tomato-based curry with tender chicken pieces, perfect with naan or rice.',
    imageUrl: 'https://images.lifestyleasia.com/wp-content/uploads/sites/7/2022/08/18153506/best-butter-chicken-in-Delhi-1-1600x900.jpg',
   
    ingredients: [
      { id: '1', name: 'Chicken', quantity: 1, unit: '500g', price: 280 },
      { id: '2', name: 'Tomatoes', quantity: 1, unit: '400g', price: 40 },
      { id: '3', name: 'Heavy cream', quantity: 1, unit: '200ml', price: 60 },
      { id: '4', name: 'Butter', quantity: 1, unit: '50g', price: 25 },
      { id: '5', name: 'Ginger', quantity: 5, unit: 'g', price: 10 },
      { id: '6', name: 'Garlic', quantity: 5, unit: 'g', price: 8 },
      { id: '7', name: 'Garam masala', quantity: 5, unit: 'g', price: 15 }
    ],
    instructions: [
      'Marinate chicken pieces with yogurt, ginger-garlic paste, and spices for 30 minutes.',
      'Cook marinated chicken in a pan until golden brown.',
      'In the same pan, add butter and sauté onions until golden.',
      'Add tomato puree and cook until oil separates.',
      'Add cream, cooked chicken, and simmer for 10 minutes.',
      'Garnish with fresh coriander and serve hot with naan or rice.'
    ]
  },
  {
    id: 'N8',
    name: 'Dal Baati Churma',
    cuisine: 'Indian',
    subRegion: 'Northern India',
    cookingTime: 90,
    servings: 4,
    difficulty: 'Medium',
    description: 'Rajasthani classic – baked wheat balls served with spiced lentils and sweet crumb mixture.',
    imageUrl: 'https://recipes.timesofindia.com/thumb/55130267.cms?imgsize=208968&width=800&height=800',
    ingredients: [
      { id: '1', name: 'Wheat flour', quantity: 2, unit: 'cups', price: 40 },
      { id: '2', name: 'Toor dal', quantity: 1, unit: 'cup', price: 60 },
      { id: '3', name: 'Ghee', quantity: 5, unit: 'tbsp', price: 35 },
      { id: '4', name: 'Jaggery', quantity: 5, unit: 'g', price: 20 },
      { id: '5', name: 'Milk', quantity: 1, unit: 'cup', price: 20 }
    ],
    instructions: [
      'Prepare baati from wheat flour and bake.',
      'Cook dal with spices.',
      'Make churma by mixing crushed baati, ghee, and jaggery.',
      'Serve together hot.'
    ]
  },
 
  {
    id: 'N9',
    name: 'Momos',
    cuisine: 'Indian',
    subRegion: 'Northern India',
    cookingTime: 40,
    servings: 4,
    difficulty: 'Medium',
    description: 'Steamed dumplings filled with vegetables or meat, popular in Sikkim.',
    imageUrl: 'http://4.bp.blogspot.com/-BD6z0rLHgCQ/VBlZyMzRbdI/AAAAAAAAAL4/oAc_IiFGUyM/s1600/Veg-momos.jpg',
    
    ingredients: [
      { id: '1', name: 'All-purpose flour', quantity: 2, unit: 'cups', price: 40 },
      { id: '2', name: 'Cabbage', quantity: 1, unit: 'cup', price: 20 },
      { id: '3', name: 'Carrot', quantity: 1, unit: 'cup', price: 15 },
      { id: '4', name: 'Chicken or tofu', quantity: 1., unit: '200g', price: 150 },
      { id: '5', name: 'Ginger-garlic paste', quantity: 1, unit: 'tbsp', price: 10 }
    ],
    instructions: [
      'Prepare dough from flour and water.',
      'Mix filling with vegetables/meat and spices.',
      'Shape momos and steam for 10-15 minutes.',
      'Serve hot with chutney.'
    ]
  },
  { 
  id: 'N10', 
  name: 'Gulab Jamun', 
  cuisine: 'Indian', 
  subRegion: 'North India / All India', 
  cookingTime: 45, 
  servings: 4, 
  difficulty: 'Medium', 
  description: 'Soft and spongy deep-fried milk-based dumplings soaked in fragrant sugar syrup. A classic Indian dessert enjoyed nationwide.', 
  imageUrl: 'https://www.funfoodfrolic.com/wp-content/uploads/2020/07/Gulab-Jamun-Thumbnail.jpg', 
  ingredients: [ 
    { id: '1', name: 'Khoya (mawa)', quantity: 1, unit: 'cup', price: 150 }, 
    { id: '2', name: 'All-purpose flour', quantity: 2, unit: 'tbsp', price: 5 }, 
    { id: '3', name: 'Baking powder', quantity: 1/4, unit: 'tsp', price: 2 }, 
    { id: '4', name: 'Milk', quantity: 2, unit: 'tbsp', price: 5 }, 
    { id: '5', name: 'Sugar', quantity: 1, unit: 'cup', price: 20 }, 
    { id: '6', name: 'Water', quantity: 1/2, unit: 'cup', price: 0 }, 
    { id: '7', name: 'Cardamom powder', quantity: 1/4, unit: 'tsp', price: 5 }, 
    { id: '8', name: 'Ghee or oil (for frying)', quantity: 1, unit: 'cup', price: 20 }, 
    { id: '9', name: 'Rose water (optional)', quantity: 1, unit: 'tsp', price: 5 } 
  ], 
  instructions: [ 
    'Mix khoya, all-purpose flour, and baking powder to form a smooth dough.', 
    'Divide dough into small equal portions and roll into smooth balls.', 
    'Heat ghee or oil in a pan on low-medium heat.', 
    'Fry the balls slowly until golden brown.', 
    'Boil sugar and water to make sugar syrup, add cardamom powder and rose water.', 
    'Soak fried balls in warm sugar syrup for at least 30 minutes.', 
    'Serve warm or at room temperature.' 
  ] 
}
,
  
  
  // ---------------- Eastern India ----------------
  
  {
    id: 'E1',
    name: 'Chhena Poda',
    cuisine: 'Indian',
    subRegion: 'Eastern India',
    cookingTime: 60,
    servings: 4,
    difficulty: 'Medium',
    description: 'Baked dessert made with fresh chhena, sugar, and nuts.',
    imageUrl: 'https://www.vidhyashomecooking.com/wp-content/uploads/2020/11/chennapoda-683x1024.jpg',
    
   ingredients: [
      { id: '1', name: 'Fresh chhena (cottage cheese)', quantity: 2, unit: 'cups', price: 100 },
      { id: '2', name: 'Semolina (sooji)', quantity: 2, unit: 'tbsp', price: 10 },
      { id: '3', name: 'Sugar', quantity: 3/4, unit: 'cup', price: 30 },
      { id: '4', name: 'Cardamom powder', quantity: 1/2, unit: 'tsp', price: 5 },
      { id: '5', name: 'Cashew nuts (chopped)', quantity: 2, unit: 'tbsp', price: 20 },
      { id: '6', name: 'Raisins', quantity: 1, unit: 'tbsp', price: 10 },
      { id: '7', name: 'Ghee', quantity: 1, unit: 'tbsp', price: 15 }
    ],
    instructions: [
      'Mash fresh chhena until smooth.',
      'Mix with semolina, sugar, cardamom, cashews, and raisins.',
      'Grease a baking tin with ghee, spread sugar at the base and caramelize lightly.',
      'Pour the chhena mixture into the tin and level it.',
      'Bake at 180°C for 40–50 minutes until golden brown.',
      'Cool, demould, cut into pieces, and serve.'
    ]
  },
  {
    id: 'E2',
    name: 'Rasgola',
    cuisine: 'Indian',
    subRegion: 'Eastern India',
    cookingTime: 50,
    servings: 6,
    difficulty: 'Medium',
    description: 'Soft spongy chhena balls soaked in sugar syrup.',
    imageUrl: 'https://www.thespruceeats.com/thmb/LRHVkNnPFRGjN5LixQWD1C9Pnjw=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/rasgulla-indian-dessert-1957839-hero-01-7c3528a2d34a4f1b9248c7483a73d0a6.jpg',
   
    ingredients: [
      { id: '1', name: 'Fresh chhena (cottage cheese)', quantity: 2, unit: 'cups', price: 100 },
      { id: '2', name: 'Semolina (sooji)', quantity: 2, unit: 'tbsp', price: 10 },
      { id: '3', name: 'Sugar', quantity: 3/4, unit: 'cup', price: 30 },
      { id: '4', name: 'Cardamom powder', quantity: 1/2, unit: 'tsp', price: 5 },
      { id: '5', name: 'Cashew nuts (chopped)', quantity: 2, unit: 'tbsp', price: 20 },
      { id: '6', name: 'Raisins', quantity: 1, unit: 'tbsp', price: 10 },
      { id: '7', name: 'Ghee', quantity: 1, unit: 'tbsp', price: 15 }
    ],
    instructions: [
      'Mash fresh chhena until smooth.',
      'Mix with semolina, sugar, cardamom, cashews, and raisins.',
      'Grease a baking tin with ghee, spread sugar at the base and caramelize lightly.',
      'Pour the chhena mixture into the tin and level it.',
      'Bake at 180°C for 40–50 minutes until golden brown.',
      'Cool, demould, cut into pieces, and serve.'
    ]
  },
 
  {
    id: 'E3',
    name: 'Bengali Thali',
    cuisine: 'Indian',
    subRegion: 'Eastern India',
    cookingTime: 120,
    servings: 4,
    difficulty: 'Hard',
    description: 'Traditional Bengali meal with rice, dal, fish, vegetables, and sweets.',
    imageUrl: 'https://www.awesomecuisine.com/wp-content/uploads/2024/02/Bengali-Thali.jpg',

     ingredients: [
      { id: '1', name: 'Rice', quantity: 2, unit: 'cups', price: 40 },
      { id: '2', name: 'Moong dal', quantity: 1, unit: 'cup', price: 40 },
      { id: '3', name: 'Potatoes', quantity: 2, unit: 'medium', price: 20 },
      { id: '4', name: 'Fish (Rohu/Katla)', quantity: 1., unit: '500g', price: 250 },
      { id: '5', name: 'Mustard oil', quantity: 4, unit: 'tbsp', price: 20 },
      { id: '6', name: 'Turmeric powder', quantity: 1, unit: 'tsp', price: 5 },
      { id: '7', name: 'Panch phoron (Bengali 5-spice)', quantity: 1, unit: 'tsp', price: 5 },
      { id: '8', name: 'Vegetables (pumpkin, brinjal, etc.)', quantity: 2, unit: 'cups', price: 30 },
      { id: '9', name: 'Sweet (rosogolla/mishti doi)', quantity: 2, unit: 'pieces', price: 40 },
      { id: '10', name: 'Salt', quantity: 1, unit: 'tsp', price: 2 }
    ],
    instructions: [
      'Cook rice and keep warm.',
      'Dry roast moong dal slightly, then cook until soft and temper with ghee and spices.',
      'Fry fish pieces with turmeric and salt in mustard oil, prepare light mustard gravy.',
      'Fry and cook seasonal vegetables with panch phoron for a simple curry.',
      'Arrange thali with rice, dal, fish curry, vegetable curry, and sweet dish (rasgulla or mishti doi).',
      'Serve hot as a complete Bengali meal.'
    ]
  },

  


// ---------------- other ----------------
   
  {
    id: '1',
    name: 'Pad Thai',
    cuisine: 'Thai',
    cookingTime: 20,
    servings: 2,
    difficulty: 'Easy',
    description: 'Classic Thai stir-fried noodles with tamarind, fish sauce, and fresh herbs.',
    imageUrl: 'https://livewallpaperhd.com/wp-content/uploads/2017/11/Pad-Thai-Food-Wallpaper-HD.jpeg',
     ingredients: [
    { id: '1', name: 'Rice noodles', quantity: 1, unit: 'cup', price: 80 },
    { id: '2', name: 'Prawns', quantity: 1/2, unit: 'cup', price: 200 },
    { id: '3', name: 'Bean sprouts', quantity: 1/2, unit: 'cup', price: 30 },
    { id: '4', name: 'Peanuts (crushed)', quantity: 2, unit: 'tbsp', price: 40 },
    { id: '5', name: 'Egg', quantity: 1, unit: 'pcs', price: 10 },
    { id: '6', name: 'Fish sauce', quantity: 1, unit: 'tbsp', price: 25 },
    { id: '7', name: 'Tamarind paste', quantity: 2, unit: 'tsp', price: 20 },
    { id: '8', name: 'Green onions (chopped)', quantity: 2, unit: 'tbsp', price: 10 },
    { id: '9', name: 'Lime', quantity: 1, unit: 'pcs', price: 10 },
    { id: '10', name: 'Garlic (minced)', quantity: 1, unit: 'clove', price: 5 },
    { id: '11', name: 'Vegetable oil', quantity: 1, unit: 'tbsp', price: 5 }
  ],
  instructions: [
    'Soak rice noodles in warm water for 5–10 minutes until soft, then drain.',
    'Heat vegetable oil in a wok and sauté garlic.',
    'Add prawns and cook until pink.',
    'Push prawns to the side, crack in egg, and scramble lightly.',
    'Add noodles, fish sauce, and tamarind paste, then toss everything together.',
    'Mix in bean sprouts and chopped green onions.',
    'Serve hot with crushed peanuts and a lime wedge.'
  ]
  },
  {
    id: '2',
    name: 'Margherita Pizza',
    cuisine: 'Italian',
    cookingTime: 30,
    servings: 4,
    difficulty: 'Easy',
    description: 'Classic Italian pizza with tomato sauce, mozzarella, and fresh basil.',
    imageUrl: 'https://images.pexels.com/photos/315755/pexels-photo-315755.jpeg',
    
     ingredients: [
    { id: '1', name: 'Pizza dough', quantity: 1, unit: 'pcs', price: 60 },
    { id: '2', name: 'Tomato sauce', quantity: 1/2, unit: 'cup', price: 30 },
    { id: '3', name: 'Mozzarella cheese (shredded)', quantity: 1, unit: 'cup', price: 120 },
    { id: '4', name: 'Fresh basil leaves', quantity: 2, unit: 'tbsp', price: 15 },
    { id: '5', name: 'Olive oil', quantity: 1, unit: 'tbsp', price: 20 }
  ],
  instructions: [
    'Preheat oven to 250°C (480°F).',
    'Roll out pizza dough on a floured surface.',
    'Spread tomato sauce evenly over the dough.',
    'Add shredded mozzarella and drizzle with olive oil.',
    'Bake for 12–15 minutes until crust is golden and cheese melts.',
    'Top with fresh basil leaves before serving.'
  ]
  },
 
  {
    id: '3',
    name: 'Sweet and Sour Pork',
    cuisine: 'Chinese',
    cookingTime: 25,
    servings: 4,
    difficulty: 'Medium',
    description: 'https://img.freepik.com/premium-photo/picture-sweet-sour-pork_871710-36546.jpg',
    imageUrl: 'https://images.pexels.com/photos/2313686/pexels-photo-2313686.jpeg',
    
  ingredients: [
    { id: '1', name: 'Pork shoulder', quantity: 1, unit: 'cup', price: 320 },  // ~400g
    { id: '2', name: 'Bell peppers (chopped)', quantity: 1, unit: 'cup', price: 60 },
    { id: '3', name: 'Pineapple chunks', quantity: 1/2, unit: 'cup', price: 80 },
    { id: '4', name: 'Vinegar', quantity: 2, unit: 'tbsp', price: 15 },
    { id: '5', name: 'Sugar', quantity: 2, unit: 'tbsp', price: 10 },
    { id: '6', name: 'Soy sauce', quantity: 1, unit: 'tbsp', price: 25 },
    { id: '7', name: 'Cornstarch', quantity: 2, unit: 'tbsp', price: 5 },
    { id: '8', name: 'Vegetable oil', quantity: 2, unit: 'tbsp', price: 15 }
  ],
  instructions: [
    'Cut pork into bite-sized pieces and coat with cornstarch.',
    'Heat 1 tbsp vegetable oil in a pan and deep fry pork pieces until golden and crispy. Set aside.',
    'In the same pan, heat remaining oil and stir-fry bell peppers and pineapple chunks for 2–3 minutes.',
    'Mix vinegar, sugar, and soy sauce in a small bowl to make the sauce.',
    'Add pork back into the pan and pour the sauce over. Toss until well coated.',
    'Serve hot with steamed rice.'
  ]
  },
  {
    id: '4',
    name: 'Chicken Tacos',
    cuisine: 'Mexican',
    cookingTime: 20,
    servings: 4,
    difficulty: 'Easy',
    description: 'Spiced chicken in soft tortillas with fresh salsa and avocado.',
    imageUrl: 'https://lavista.hk/wp-content/uploads/Chicken-Tacos.png',
    ingredients: [
    { id: '1', name: 'Chicken thighs (boneless, chopped)', quantity: 2, unit: 'cups', price: 250 }, // ~500g
    { id: '2', name: 'Tortillas', quantity: 8, unit: 'pcs', price: 60 },
    { id: '3', name: 'Avocado', quantity: 1, unit: 'cup', price: 100 }, // ~1 large avocado
    { id: '4', name: 'Tomatoes (diced)', quantity: 1, unit: 'cup', price: 25 },
    { id: '5', name: 'Onion (diced)', quantity: 1/2, unit: 'cup', price: 15 },
    { id: '6', name: 'Lime', quantity: 2, unit: 'pcs', price: 20 },
    { id: '7', name: 'Cumin powder', quantity: 1, unit: 'tsp', price: 5 },
    { id: '8', name: 'Paprika', quantity: 1, unit: 'tsp', price: 5 },
    { id: '9', name: 'Chili powder', quantity: 1/2, unit: 'tsp', price: 5 },
    { id: '10', name: 'Salt', quantity: 1/2, unit: 'tsp', price: 2 },
    { id: '11', name: 'Olive oil', quantity: 1, unit: 'tbsp', price: 10 }
  ],
  instructions: [
    'Mix chicken with cumin, paprika, chili powder, and salt.',
    'Heat olive oil in a pan and cook chicken until fully cooked and slightly browned.',
    'Warm tortillas in a dry pan or oven.',
    'Prepare salsa by combining diced tomatoes, diced onion, and mashed avocado.',
    'Assemble tacos by placing chicken on tortillas and topping with salsa.',
    'Serve with lime wedges on the side.'
  ]
  },
  { 
  id: '5', 
  name: 'Pasta Arrabiata', 
  cuisine: 'Italian', 
  cookingTime: 25, 
  servings: 2, 
  difficulty: 'Easy', 
  description: 'Spicy Italian pasta with a tangy tomato-based sauce, flavored with garlic, chili, and herbs. A favorite in Indian restaurants.', 
  imageUrl: 'https://www.rouses.com/wp-content/uploads/2018/03/Arrabiata.jpg', 
  ingredients: [ 
    { id: '1', name: 'Penne pasta', quantity: 2, unit: 'cups', price: 80 }, 
    { id: '2', name: 'Tomato puree', quantity: 1.5, unit: 'cups', price: 50 }, 
    { id: '3', name: 'Onion (chopped)', quantity: 1/2, unit: 'cup', price: 15 }, 
    { id: '4', name: 'Garlic (minced)', quantity: 4, unit: 'cloves', price: 10 }, 
    { id: '5', name: 'Red chili flakes', quantity: 1, unit: 'tsp', price: 5 }, 
    { id: '6', name: 'Olive oil', quantity: 2, unit: 'tbsp', price: 15 }, 
    { id: '7', name: 'Basil leaves (fresh or dried)', quantity: 1, unit: 'tbsp', price: 10 }, 
    { id: '8', name: 'Salt', quantity: 1, unit: 'tsp', price: 2 }, 
    { id: '9', name: 'Black pepper', quantity: 1/2, unit: 'tsp', price: 5 } 
  ], 
  instructions: [ 
    'Cook pasta in salted boiling water until al dente. Drain and set aside.', 
    'Heat olive oil in a pan, sauté garlic and onion until golden.', 
    'Add tomato puree, chili flakes, salt, and black pepper. Cook for 10 minutes until sauce thickens.', 
    'Add basil leaves and mix well.', 
    'Toss cooked pasta into the sauce and coat evenly.', 
    'Serve hot with extra chili flakes or grated cheese if desired.' 
  ] 
},{ 
  id: '6', 
  name: 'Tiramisu', 
  cuisine: 'Italian', 
  cookingTime: 35, 
  servings: 4, 
  difficulty: 'Medium', 
  description: 'Classic Italian dessert made with layers of coffee-soaked ladyfingers, mascarpone cream, and cocoa powder. Very popular in Indian cafes and restaurants.', 
  imageUrl: 'https://www.rouses.com/wp-content/uploads/2018/03/Tiramisu-585178794.jpg', 
  ingredients: [ 
    { id: '1', name: 'Ladyfinger biscuits', quantity: 20, unit: 'pcs', price: 120 }, 
    { id: '2', name: 'Mascarpone cheese', quantity: 1.5, unit: 'cups', price: 250 }, 
    { id: '3', name: 'Whipped cream', quantity: 1, unit: 'cup', price: 80 }, 
    { id: '4', name: 'Egg yolks', quantity: 3, unit: 'pcs', price: 30 }, 
    { id: '5', name: 'Sugar', quantity: 1/2, unit: 'cup', price: 20 }, 
    { id: '6', name: 'Strong brewed coffee (cooled)', quantity: 1, unit: 'cup', price: 10 }, 
    { id: '7', name: 'Cocoa powder', quantity: 2, unit: 'tbsp', price: 10 }, 
    { id: '8', name: 'Coffee liqueur (optional)', quantity: 2, unit: 'tbsp', price: 50 } 
  ], 
  instructions: [ 
    'Whisk egg yolks with sugar until pale and thick.', 
    'Fold in mascarpone cheese and gently mix with whipped cream.', 
    'Dip ladyfinger biscuits quickly into coffee (mixed with liqueur if using).', 
    'Layer biscuits at the base of a serving dish.', 
    'Spread mascarpone mixture over biscuits.', 
    'Repeat layers and finish with cream on top.', 
    'Dust generously with cocoa powder.', 
    'Refrigerate for at least 4-5 hours before serving.' 
  ] 
}
,{ 
  id: '7', 
  name: 'Bruschetta', 
  cuisine: 'Italian', 
  cookingTime: 15, 
  servings: 4, 
  difficulty: 'Easy', 
  description: 'Grilled bread rubbed with garlic, topped with fresh tomatoes, basil, and olive oil. A light and popular Italian starter.', 
  imageUrl: 'https://www.thespruceeats.com/thmb/nx89Z6BLT1WEPQGXAXZn-XY-Fh4=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/how-to-make-bruschetta-2020459-hero-01-15950eb2b852461abc9cfbbf536382dd.jpg', 
  ingredients: [ 
    { id: '1', name: 'Baguette slices', quantity: 8, unit: 'pcs', price: 60 }, 
    { id: '2', name: 'Tomatoes (diced)', quantity: 1, unit: 'cup', price: 30 }, 
    { id: '3', name: 'Garlic cloves', quantity: 2, unit: 'pcs', price: 5 }, 
    { id: '4', name: 'Olive oil', quantity: 2, unit: 'tbsp', price: 15 }, 
    { id: '5', name: 'Fresh basil leaves', quantity: 6, unit: 'pcs', price: 10 }, 
    { id: '6', name: 'Salt', quantity: 1/2, unit: 'tsp', price: 2 }, 
    { id: '7', name: 'Black pepper', quantity: 1/4, unit: 'tsp', price: 2 } 
  ], 
  instructions: [ 
    'Toast or grill baguette slices until crisp.', 
    'Rub warm bread with garlic cloves.', 
    'Mix diced tomatoes, chopped basil, olive oil, salt, and pepper.', 
    'Spoon tomato mixture over bread slices.', 
    'Serve immediately as a fresh starter.' 
  ] 
}
,{ 
  id: '8', 
  name: 'Churros with Chocolate Sauce', 
  cuisine: 'Mexican', 
  cookingTime: 25, 
  servings: 4, 
  difficulty: 'Medium', 
  description: 'Crispy fried dough sticks coated in sugar and cinnamon, served with rich chocolate dipping sauce.', 
  imageUrl: 'https://img.freepik.com/premium-photo/jayaaccgpt-churros-with-chocolate-sauce-spain-churros-are-fried-34928d9bbe1147c0b9e17acce12c6910-copy_1077802-762.jpg', 
  ingredients: [ 
    { id: '1', name: 'All-purpose flour', quantity: 1, unit: 'cup', price: 20 }, 
    { id: '2', name: 'Water', quantity: 1, unit: 'cup', price: 0 }, 
    { id: '3', name: 'Butter', quantity: 2, unit: 'tbsp', price: 10 }, 
    { id: '4', name: 'Sugar', quantity: 2, unit: 'tbsp', price: 5 }, 
    { id: '5', name: 'Salt', quantity: 1/4, unit: 'tsp', price: 2 }, 
    { id: '6', name: 'Vegetable oil (for frying)', quantity: 2, unit: 'cups', price: 20 }, 
    { id: '7', name: 'Cinnamon powder', quantity: 1, unit: 'tsp', price: 5 }, 
    { id: '8', name: 'Chocolate (for sauce)', quantity: 100, unit: 'g', price: 50 }, 
    { id: '9', name: 'Milk (for chocolate sauce)', quantity: 1/2, unit: 'cup', price: 5 } 
  ], 
  instructions: [ 
    'Boil water with butter, sugar, and salt.', 
    'Add flour and stir until dough forms a ball.', 
    'Heat oil in a pan for frying.', 
    'Pipe dough into hot oil and fry until golden brown.', 
    'Mix sugar and cinnamon; coat fried churros.', 
    'Melt chocolate with milk to make sauce.', 
    'Serve churros warm with chocolate sauce.' 
  ] 
},
{ 
  id: '9', 
  name: 'Guacamole with Tortilla Chips', 
  cuisine: 'Mexican', 
  cookingTime: 10, 
  servings: 4, 
  difficulty: 'Easy', 
  description: 'Creamy avocado dip with tomatoes, onions, lime, and cilantro served with crunchy tortilla chips.', 
  imageUrl: 'https://www.servedfromscratch.com/wp-content/uploads/2014/06/tortillachips-1024x683.jpg', 
  ingredients: [ 
    { id: '1', name: 'Avocados', quantity: 2, unit: 'pcs', price: 100 }, 
    { id: '2', name: 'Tomatoes (diced)', quantity: 1/2, unit: 'cup', price: 20 }, 
    { id: '3', name: 'Onion (diced)', quantity: 1/4, unit: 'cup', price: 10 }, 
    { id: '4', name: 'Lime', quantity: 1, unit: 'pcs', price: 10 }, 
    { id: '5', name: 'Cilantro (chopped)', quantity: 2, unit: 'tbsp', price: 5 }, 
    { id: '6', name: 'Salt', quantity: 1/2, unit: 'tsp', price: 2 }, 
    { id: '7', name: 'Tortilla chips', quantity: 1, unit: 'cup', price: 30 } 
  ], 
  instructions: [ 
    'Mash avocados in a bowl.', 
    'Mix in diced tomatoes, onion, lime juice, chopped cilantro, and salt.', 
    'Serve immediately with tortilla chips.' 
  ] 
},
{ 
  id: '10', 
  name: 'Vegetable Spring Rolls', 
  cuisine: 'Chinese', 
  cookingTime: 20, 
  servings: 4, 
  difficulty: 'Easy', 
  description: 'Crispy rolls filled with a mix of vegetables, served with sweet chili sauce. A popular Chinese starter in India.', 
  imageUrl: 'https://dirtydishesmessykisses.com/wp-content/uploads/2024/11/vegetable-spring-rolls-recipe-1730420603.jpg', 
  ingredients: [ 
    { id: '1', name: 'Spring roll wrappers', quantity: 8, unit: 'pcs', price: 60 }, 
    { id: '2', name: 'Cabbage (shredded)', quantity: 1, unit: 'cup', price: 20 }, 
    { id: '3', name: 'Carrot (julienned)', quantity: 1/2, unit: 'cup', price: 10 }, 
    { id: '4', name: 'Bell pepper (thinly sliced)', quantity: 1/2, unit: 'cup', price: 15 }, 
    { id: '5', name: 'Soy sauce', quantity: 1, unit: 'tbsp', price: 5 }, 
    { id: '6', name: 'Cornstarch slurry', quantity: 1, unit: 'tsp', price: 2 }, 
    { id: '7', name: 'Vegetable oil (for frying)', quantity: 1, unit: 'cup', price: 20 } 
  ], 
  instructions: [ 
    'Mix all vegetables with soy sauce and cornstarch slurry.', 
    'Place a spoonful of filling in spring roll wrappers and roll tightly.', 
    'Heat oil in a pan and deep-fry rolls until golden and crispy.', 
    'Serve hot with sweet chili sauce.' 
  ] 
}
,
{ 
  id: '11', 
  name: 'Kung Pao Chicken', 
  cuisine: 'Chinese', 
  cookingTime: 25, 
  servings: 4, 
  difficulty: 'Medium', 
  description: 'Spicy stir-fried chicken with peanuts, bell peppers, and a savory sauce. A classic Chinese dish widely enjoyed in India.', 
  imageUrl: 'https://www.foodandwine.com/thmb/JQgpeTY-m0Zi_cVSzjaUu97Mbdo=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/kung-pao-chicken-FT-RECIPE0321-56db796f7f94439a8482c6832c41af27.jpg', 
  ingredients: [ 
    { id: '1', name: 'Chicken breast (diced)', quantity: 500, unit: 'g', price: 250 }, 
    { id: '2', name: 'Bell peppers (diced)', quantity: 1, unit: 'cup', price: 20 }, 
    { id: '3', name: 'Onion (diced)', quantity: 1/2, unit: 'cup', price: 15 }, 
    { id: '4', name: 'Garlic (minced)', quantity: 3, unit: 'cloves', price: 5 }, 
    { id: '5', name: 'Ginger (minced)', quantity: 1, unit: 'tsp', price: 5 }, 
    { id: '6', name: 'Roasted peanuts', quantity: 1/4, unit: 'cup', price: 25 }, 
    { id: '7', name: 'Soy sauce', quantity: 2, unit: 'tbsp', price: 10 }, 
    { id: '8', name: 'Vinegar', quantity: 1, unit: 'tbsp', price: 5 }, 
    { id: '9', name: 'Cornstarch', quantity: 1, unit: 'tsp', price: 2 }, 
    { id: '10', name: 'Chili flakes', quantity: 1, unit: 'tsp', price: 5 }, 
    { id: '11', name: 'Oil for stir-frying', quantity: 2, unit: 'tbsp', price: 10 } 
  ], 
  instructions: [ 
    'Mix chicken with 1 tsp cornstarch and a little soy sauce.', 
    'Heat oil in a wok and stir-fry garlic, ginger, and chicken until lightly browned.', 
    'Add bell peppers, onion, soy sauce, vinegar, and chili flakes.', 
    'Cook until vegetables are tender-crisp and chicken is cooked through.', 
    'Add roasted peanuts, toss, and serve hot.' 
  ] 
}
,{ 
  id: '12', 
  name: 'Fortune Cookies', 
  cuisine: 'Chinese', 
  cookingTime: 30, 
  servings: 4, 
  difficulty: 'Medium', 
  description: 'Crispy, sweet cookies with a small paper fortune inside. A fun dessert often served in Chinese restaurants.', 
  imageUrl: 'https://png.pngtree.com/thumb_back/fh260/background/20230906/pngtree-three-fortune-cookies-are-shown-against-white-background-image_13317714.jpg', 
  ingredients: [ 
    { id: '1', name: 'All-purpose flour', quantity: 1/2, unit: 'cup', price: 10 }, 
    { id: '2', name: 'Sugar', quantity: 1/2, unit: 'cup', price: 5 }, 
    { id: '3', name: 'Egg whites', quantity: 2, unit: 'pcs', price: 15 }, 
    { id: '4', name: 'Butter (melted)', quantity: 2, unit: 'tbsp', price: 10 }, 
    { id: '5', name: 'Vanilla extract', quantity: 1, unit: 'tsp', price: 5 }, 
    { id: '6', name: 'Salt', quantity: 1/4, unit: 'tsp', price: 2 } 
  ], 
  instructions: [ 
    'Preheat oven to 180°C (350°F).', 
    'Whisk egg whites with sugar, vanilla, and salt until frothy.', 
    'Fold in melted butter and flour to make a smooth batter.', 
    'Drop small spoonfuls onto a baking sheet and spread into thin circles.', 
    'Bake for 8-10 minutes until edges are golden.', 
    'Quickly fold cookies with a fortune paper inside while warm.', 
    'Let cool and serve.' 
  ] 
}
,{ 
  id: '13', 
  name: 'Tom Yum Soup', 
  cuisine: 'Thai', 
  cookingTime: 25, 
  servings: 4, 
  difficulty: 'Medium', 
  description: 'A hot and sour Thai soup with shrimp, lemongrass, lime leaves, and chili. A classic starter from Thailand.', 
  imageUrl: 'https://cosmoappliances.com/wp-content/uploads/2023/04/Tom-Yum-Soup-Recipe-1024x683.png', 
  ingredients: [ 
    { id: '1', name: 'Shrimp', quantity: 250, unit: 'g', price: 200 }, 
    { id: '2', name: 'Lemongrass stalks', quantity: 2, unit: 'pcs', price: 20 }, 
    { id: '3', name: 'Kaffir lime leaves', quantity: 4, unit: 'pcs', price: 15 }, 
    { id: '4', name: 'Galangal slices', quantity: 4, unit: 'pcs', price: 15 }, 
    { id: '5', name: 'Mushrooms', quantity: 1, unit: 'cup', price: 30 }, 
    { id: '6', name: 'Thai chili', quantity: 2, unit: 'pcs', price: 5 }, 
    { id: '7', name: 'Fish sauce', quantity: 2, unit: 'tbsp', price: 10 }, 
    { id: '8', name: 'Lime juice', quantity: 2, unit: 'tbsp', price: 10 }, 
    { id: '9', name: 'Coriander (for garnish)', quantity: 2, unit: 'tbsp', price: 5 } 
  ], 
  instructions: [ 
    'Boil water with lemongrass, kaffir lime leaves, and galangal for 5 minutes.', 
    'Add mushrooms and shrimp, cook until shrimp turns pink.', 
    'Add fish sauce, lime juice, and chopped Thai chili.', 
    'Remove from heat and garnish with fresh coriander.', 
    'Serve hot as a starter.' 
  ] 
},{ 
  id: '14', 
  name: 'Mango Sticky Rice', 
  cuisine: 'Thai', 
  cookingTime: 35, 
  servings: 2, 
  difficulty: 'Medium', 
  description: 'Sweet sticky rice served with ripe mango slices and coconut milk. A traditional Thai dessert.', 
  imageUrl: 'https://bkkfoodie.com/wp-content/uploads/2020/11/cca10d4c31e1aab0dfc4ae6f8564bcd4.jpg', 
  ingredients: [ 
    { id: '1', name: 'Sticky rice', quantity: 1/2, unit: 'cup', price: 20 }, 
    { id: '2', name: 'Coconut milk', quantity: 1/2, unit: 'cup', price: 30 }, 
    { id: '3', name: 'Sugar', quantity: 2, unit: 'tbsp', price: 5 }, 
    { id: '4', name: 'Salt', quantity: 1/4, unit: 'tsp', price: 2 }, 
    { id: '5', name: 'Ripe mango', quantity: 1, unit: 'pcs', price: 50 } 
  ], 
  instructions: [ 
    'Soak sticky rice for 30 minutes and steam until soft.', 
    'Mix coconut milk with sugar and salt, heat gently.', 
    'Pour half of the coconut milk over cooked sticky rice and let it absorb.', 
    'Slice mango and serve alongside sticky rice.', 
    'Drizzle remaining coconut milk on top before serving.' 
  ] 
}
,{ 
  id: '17', 
  name: 'Edamame', 
  cuisine: 'Japanese', 
  cookingTime: 10, 
  servings: 2, 
  difficulty: 'Easy', 
  description: 'Steamed young soybeans lightly salted. A healthy and popular Japanese starter.', 
  imageUrl: 'https://www.thespruceeats.com/thmb/lZ4pvRqA4BGq3auCE9q81KGW8U8=/5320x3547/filters:fill(auto,1)/spicy-edamame-soy-beans-2031549-hero-01-5c290a9cc9e77c0001ce2af0.jpg', 
  ingredients: [ 
    { id: '1', name: 'Edamame (in pods)', quantity: 1, unit: 'cup', price: 60 }, 
    { id: '2', name: 'Salt', quantity: 1/2, unit: 'tsp', price: 2 }, 
    { id: '3', name: 'Water', quantity: 2, unit: 'cups', price: 0 } 
  ], 
  instructions: [ 
    'Boil water in a pot and add salt.', 
    'Add edamame pods and cook for 5 minutes.', 
    'Drain and sprinkle with extra salt if desired.', 
    'Serve warm as a starter.' 
  ] 
}
,{ 
  id: '18', 
  name: 'Chicken Teriyaki', 
  cuisine: 'Japanese', 
  cookingTime: 25, 
  servings: 2, 
  difficulty: 'Medium', 
  description: 'Juicy chicken glazed with a sweet and savory teriyaki sauce, served with rice. A classic Japanese main dish.', 
  imageUrl: 'http://www.cookingclassy.com/wp-content/uploads/2012/11/slow+cooker+chicken+teriyaki2.jpg', 
  ingredients: [ 
    { id: '1', name: 'Chicken thighs (boneless)', quantity: 250, unit: 'g', price: 200 }, 
    { id: '2', name: 'Soy sauce', quantity: 3, unit: 'tbsp', price: 10 }, 
    { id: '3', name: 'Mirin', quantity: 2, unit: 'tbsp', price: 15 }, 
    { id: '4', name: 'Sugar', quantity: 1, unit: 'tbsp', price: 5 }, 
    { id: '5', name: 'Sake (optional)', quantity: 1, unit: 'tbsp', price: 10 }, 
    { id: '6', name: 'Oil for cooking', quantity: 1, unit: 'tbsp', price: 5 } 
  ], 
  instructions: [ 
    'Mix soy sauce, mirin, sugar, and sake to make teriyaki sauce.', 
    'Heat oil in a pan and cook chicken until browned on both sides.', 
    'Pour sauce over chicken and cook until sauce thickens and chicken is glazed.', 
    'Serve hot with steamed rice.' 
  ] 
}
,{ 
  id: '19', 
  name: 'Mochi', 
  cuisine: 'Japanese', 
  cookingTime: 40, 
  servings: 4, 
  difficulty: 'Medium', 
  description: 'Soft and chewy Japanese rice cakes often filled with sweet red bean paste. A popular dessert.', 
  imageUrl: 'https://tse1.mm.bing.net/th/id/OIP.yA6LAdo0zaBzf8bQtK1xMwHaHa?pid=Api&P=0&h=180', 
  ingredients: [ 
    { id: '1', name: 'Glutinous rice flour', quantity: 1, unit: 'cup', price: 40 }, 
    { id: '2', name: 'Sugar', quantity: 1/4, unit: 'cup', price: 5 }, 
    { id: '3', name: 'Water', quantity: 1/2, unit: 'cup', price: 0 }, 
    { id: '4', name: 'Cornstarch (for dusting)', quantity: 2, unit: 'tbsp', price: 2 }, 
    { id: '5', name: 'Red bean paste (anko)', quantity: 1/2, unit: 'cup', price: 50 } 
  ], 
  instructions: [ 
    'Mix glutinous rice flour, sugar, and water to form a smooth batter.', 
    'Steam the mixture for 20 minutes until cooked.', 
    'Dust a surface with cornstarch and shape steamed mochi into small rounds.', 
    'Fill each mochi with a spoonful of red bean paste.', 
    'Seal and shape into balls. Serve chilled or at room temperature.' 
  ] },
{ 
  id: '20', 
  name: 'Vanilla Cake', 
  cuisine: 'Indian', 
  subRegion: 'Western India /North India/all india', 
  cookingTime: 60, 
  servings: 8, 
  difficulty: 'Medium', 
  description: 'Soft and fluffy vanilla-flavored cake, perfect for celebrations or tea time.', 
  imageUrl: 'https://tse4.mm.bing.net/th/id/OIP.QRAmwwS7Nr6E7nghdiO7SwHaE8?pid=Api&P=0&h=180', 
  ingredients: [ 
    { id: '1', name: 'All-purpose flour', quantity: 1.5, unit: 'cups', price: 30 }, 
    { id: '2', name: 'Sugar', quantity: 1, unit: 'cup', price: 20 }, 
    { id: '3', name: 'Butter', quantity: 1/2, unit: 'cup', price: 50 }, 
    { id: '4', name: 'Eggs', quantity: 3, unit: 'pcs', price: 30 }, 
    { id: '5', name: 'Milk', quantity: 1/2, unit: 'cup', price: 10 }, 
    { id: '6', name: 'Vanilla extract', quantity: 1, unit: 'tsp', price: 10 }, 
    { id: '7', name: 'Baking powder', quantity: 1.5, unit: 'tsp', price: 5 }, 
    { id: '8', name: 'Salt', quantity: 1/4, unit: 'tsp', price: 2 } 
  ], 
  instructions: [ 
    'Preheat oven to 180°C (350°F) and grease a cake pan.', 
    'Cream butter and sugar together until fluffy.', 
    'Add eggs one at a time, mixing well.', 
    'Add vanilla extract and mix.', 
    'Sift flour, baking powder, and salt together, then gradually add to the wet mixture.', 
    'Add milk and mix until smooth.', 
    'Pour batter into the cake pan and bake for 30-35 minutes or until a toothpick comes out clean.', 
    'Allow cake to cool before serving or frosting.' 
  ] 
},{ 
  id: '26', 
  name: 'Chocolate Ice Cream', 
  cuisine: 'Indian', 
  subRegion: 'Western India /North India/all india', 
  cookingTime: 240, 
  servings: 4, 
  difficulty: 'Medium', 
  description: 'Rich and creamy chocolate ice cream, perfect for dessert lovers.', 
  imageUrl: 'https://tse2.mm.bing.net/th/id/OIP.qNSe4-_AtRWdtDJVj31X7wHaF7?pid=Api&P=0&h=180', 
  ingredients: [ 
    { id: '1', name: 'Full-fat milk', quantity: 2, unit: 'cups', price: 50 }, 
    { id: '2', name: 'Heavy cream', quantity: 1, unit: 'cup', price: 80 }, 
    { id: '3', name: 'Sugar', quantity: 3/4, unit: 'cup', price: 20 }, 
    { id: '4', name: 'Cocoa powder', quantity: 1/2, unit: 'cup', price: 40 }, 
    { id: '5', name: 'Vanilla extract', quantity: 1, unit: 'tsp', price: 10 }, 
    { id: '6', name: 'Salt', quantity: 1/4, unit: 'tsp', price: 2 } 
  ], 
  instructions: [ 
    'In a saucepan, heat milk, sugar, and cocoa powder until sugar dissolves. Do not boil.', 
    'Remove from heat and let it cool slightly.', 
    'Whip the heavy cream until soft peaks form.', 
    'Combine the milk mixture with whipped cream, vanilla extract, and salt.', 
    'Pour into a container and freeze for at least 4 hours, stirring every 30 minutes for smooth texture.', 
    'Serve chilled.' 
  ] 
}


    
    ]