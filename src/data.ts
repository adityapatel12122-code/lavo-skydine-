import { MenuItem } from './types';

export const DEFAULT_MENU: MenuItem[] = [
  {
    id: 'm1',
    name: 'Galouti Kebab Nawabi',
    description: 'Lucknow style melt-in-the-mouth smoked minced lamb patties, royal spice blend, saffron parotta coin.',
    price: '₹525',
    category: 'Starters',
    isPopular: true,
    tags: ['Chef Special', 'Traditional']
  },
  {
    id: 'm2',
    name: 'Saffron Paneer Tikka',
    description: 'Velvet cottage cheese cubes marinated in Kashmiri saffron & organic cashew butter, tandoor roasted.',
    price: '₹415',
    category: 'Starters',
    tags: ['Vegetarian', 'Gluten Free']
  },
  {
    id: 'm3',
    name: 'Achari Mushroom Duet',
    description: 'Jumbo button mushrooms stuffed with processed spiced cheese, tempered pickle paste sear.',
    price: '₹395',
    category: 'Starters',
    tags: ['Vegetarian']
  },
  {
    id: 'm4',
    name: 'Awadhi Dry Fruit Samosa',
    description: 'Saffron pastry pockets crisp-fried, stuffed with spiced potato mash, cashews, raisins.',
    price: '₹285',
    category: 'Starters',
  },
  {
    id: 'm5',
    name: 'Lalitpur Royal Shahi Rogan Josh',
    description: 'Slow-braised tender lamb shank in an aromatic sauce of Kashmiri red pepper, dried ginger, yogurt.',
    price: '₹695',
    category: 'Main Course',
    isPopular: true,
    tags: ['Signature']
  },
  {
    id: 'm6',
    name: 'Lucknowi Dum Biryani',
    description: 'Long grain aged basmati cooked in clay dum pot, layered with saffron chicken, gulab jal, wild cloves.',
    price: '₹585',
    category: 'Main Course',
    tags: ['Classic']
  },
  {
    id: 'm7',
    name: 'Paneer Lababdar',
    description: 'Smoked cottage cheese blocks simmered in dense buttered onion-tomato jam, fresh sweet basil oil.',
    price: '₹445',
    category: 'Main Course',
    tags: ['Vegetarian']
  },
  {
    id: 'm8',
    name: 'Daal Bukhara (18-Hour)',
    description: 'Traditional slow-cooked black lentils simmered overnight, finished with heavy cream and home-churned butter.',
    price: '₹375',
    category: 'Main Course',
    tags: ['Vegetarian', 'Popular']
  },
  {
    id: 'm9',
    name: 'Royal Golden Elixir',
    description: 'Saffron reduction, fresh lemon extract, cardamom syrup, gold dust rimmed crystal flute.',
    price: '₹295',
    category: 'Mocktails',
    isPopular: true,
    tags: ['Gold Label']
  },
  {
    id: 'm10',
    name: 'Lalitpur Sunset Sparkler',
    description: 'Organic hibiscus tea syrup, hand-torn fresh mint leaves, ginger beer, clear ice spheres.',
    price: '₹245',
    category: 'Mocktails',
    tags: ['Refreshing']
  },
  {
    id: 'm11',
    name: 'Cucumber Basil Tonic',
    description: 'Crushed english pepper cucumber, sweet basil shrub, sparkling botanical tonic water.',
    price: '₹225',
    category: 'Mocktails',
  },
  {
    id: 'm12',
    name: 'Shahi Tukda Saffron Gold',
    description: 'Double-fried brioche steep-soaked in cardamom rabri, premium roasted pistachios, 24k silver vark.',
    price: '₹345',
    category: 'Desserts',
    isPopular: true,
    tags: ['Royal Elite']
  },
  {
    id: 'm13',
    name: 'Kesari Baked Rasgulla',
    description: 'Kolkata sponge balls baked under a thick crust of spiced rabri in clay bowls.',
    price: '₹295',
    category: 'Desserts',
    tags: ['Vegetarian']
  },
  {
    id: 'm14',
    name: 'Smoked Charcoal Cardamom Kulfi',
    description: 'Chilled home-frozen whole milk reduction with organic wood charcoal notes, silver crumbles.',
    price: '₹275',
    category: 'Desserts',
    tags: ['Chef Signature']
  }
];

export function getMenuItems(): MenuItem[] {
  try {
    const stored = localStorage.getItem('lavo_menu');
    if (stored) {
      return JSON.parse(stored);
    }
  } catch (error) {
    console.error('Failed to load menu items', error);
  }
  return DEFAULT_MENU;
}

export function saveMenuItems(items: MenuItem[]): void {
  try {
    localStorage.setItem('lavo_menu', JSON.stringify(items));
  } catch (error) {
    console.error('Failed to save menu items', error);
  }
}
