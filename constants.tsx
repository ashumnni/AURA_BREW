
import { MenuItem } from './types';

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'c1',
    name: 'Single Origin Espresso',
    description: 'Notes of dark chocolate and bright berry with a silky crema.',
    price: 4.50,
    category: 'Coffee',
    image: 'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: 'c2',
    name: 'Oat Milk Honey Latte',
    description: 'Our signature espresso with creamy oat milk and local wildflower honey.',
    price: 6.25,
    category: 'Coffee',
    image: 'https://images.unsplash.com/photo-1541167760496-162955ed8a9f?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: 't1',
    name: 'Emerald Matcha',
    description: 'Ceremonial grade matcha whisked to perfection with subtle nutty notes.',
    price: 5.75,
    category: 'Tea',
    image: 'https://images.unsplash.com/photo-1515823064-d6e0c04616a7?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: 'p1',
    name: 'Almond Twice-Baked Croissant',
    description: 'Flaky layers filled with house-made almond frangipane.',
    price: 5.50,
    category: 'Pastries',
    image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: 'b1',
    name: 'Truffle Avocado Toast',
    description: 'Sourdough, smashed avocado, poached egg, and truffle oil drizzle.',
    price: 14.00,
    category: 'Brunch',
    image: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: 'c3',
    name: 'Cascara Cold Brew',
    description: '24-hour steeped coffee cherry infusion with a hint of citrus.',
    price: 5.25,
    category: 'Coffee',
    image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&q=80&w=400'
  }
];

export const ROASTING_PROCESS = [
  {
    title: "Ethical Sourcing",
    tagline: "The Origin",
    description: "We work directly with farmers in Sidama, Ethiopia and Huila, Colombia. Every cherry is hand-picked at its peak of 22% sugar content to ensure natural sweetness.",
    image: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?auto=format&fit=crop&q=80&w=800",
    detail: "Direct Trade • 90+ Score"
  },
  {
    title: "Precision Roasting",
    tagline: "The Transformation",
    description: "Using our Loring Smart Roaster, we apply heat through pure convection. This preserves the delicate floral acids that traditional drum roasters often scorch.",
    image: "https://images.unsplash.com/photo-1521199458375-1b947815f9df?auto=format&fit=crop&q=80&w=800",
    detail: "Zero Carbon Emission"
  },
  {
    title: "Artisanal Brewing",
    tagline: "The Experience",
    description: "Whether it is a 36g espresso pull or a slow V60 pour-over, we calibrate our grinders three times daily to match the atmospheric humidity of the shop.",
    image: "https://images.unsplash.com/photo-1544787210-2211d74fc282?auto=format&fit=crop&q=80&w=800",
    detail: "Barista Calibrated"
  }
];

export const CAFE_INFO = {
  address: '123 Artisan Way, Roastery District',
  phone: '(555) 123-4567',
  hours: [
    { day: 'Mon - Fri', time: '7:00 AM - 7:00 PM' },
    { day: 'Sat - Sun', time: '8:00 AM - 8:00 PM' }
  ]
};
