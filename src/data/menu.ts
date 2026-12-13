import type { DemoImageKey } from './images';

export type MenuCategoryId =
  | 'cakes'
  | 'pastries'
  | 'burgers'
  | 'shakes'
  | 'coffee';

export interface MenuCategory {
  id: MenuCategoryId;
  label: string;
  shortLabel: string;
}

export interface MenuItem {
  id: string;
  name: string;
  category: MenuCategoryId;
  description: string;
  diet: 'veg' | 'nonveg';
  image: DemoImageKey;
  price: null; // Never invent prices; UI always displays "Ask on WhatsApp"
  popular?: boolean;
}

export const MENU_CATEGORIES: MenuCategory[] = [
  { id: 'cakes', label: 'Cakes', shortLabel: 'Cakes' },
  { id: 'pastries', label: 'Pastries & Desserts', shortLabel: 'Pastries' },
  { id: 'burgers', label: 'Burgers & Fast Food', shortLabel: 'Burgers' },
  { id: 'shakes', label: 'Shakes & Cold Drinks', shortLabel: 'Shakes' },
  { id: 'coffee', label: 'Coffee & Iced Tea', shortLabel: 'Coffee & Tea' },
];

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'red-velvet-cake',
    name: 'Red Velvet Cake',
    category: 'cakes',
    description: 'Soft red cocoa sponge layered with smooth sweet cream cheese frosting.',
    diet: 'veg',
    image: 'redVelvet',
    price: null,
    popular: true,
  },
  {
    id: 'custom-theme-cake',
    name: 'Custom Theme Celebration Cake',
    category: 'cakes',
    description: 'Bespoke birthday or anniversary cakes crafted to match your theme and flavours.',
    diet: 'veg',
    image: 'customVehicleCake',
    price: null,
  },
  {
    id: 'cheesecake-slice',
    name: 'Cheesecake Slice',
    category: 'pastries',
    description: 'Creamy baked cheesecake on a buttery biscuit base.',
    diet: 'veg',
    image: 'cheesecake',
    price: null,
    popular: true,
  },
  {
    id: 'classic-burger-fries',
    name: 'Classic Burger & Fries',
    category: 'burgers',
    description: 'Crispy spiced veggie patty in a toasted bun served with hot salted fries.',
    diet: 'veg',
    image: 'burgerFries',
    price: null,
    popular: true,
  },
  {
    id: 'thick-chocolate-shake',
    name: 'Thick Chocolate Shake',
    category: 'shakes',
    description: 'Chilled ice cream and rich chocolate blended into a thick, creamy shake.',
    diet: 'veg',
    image: 'chocolateShake',
    price: null,
    popular: true,
  },
  {
    id: 'peach-iced-tea',
    name: 'Peach Iced Tea',
    category: 'coffee',
    description: 'Chilled brewed tea shaken with sweet, fruity peach flavour over ice.',
    diet: 'veg',
    image: 'peachIcedTea',
    price: null,
    popular: true,
  },
  {
    id: 'iced-americano',
    name: 'Iced Americano',
    category: 'coffee',
    description: 'Freshly pulled espresso poured over cold water and ice for a crisp coffee hit.',
    diet: 'veg',
    image: 'icedAmericano',
    price: null,
    popular: true,
  },
];
