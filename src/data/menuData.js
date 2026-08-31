const img = (id) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1000&q=80`;

export const menuCategories = ['Breakfast', 'Lunch', 'Dinner', 'Drinks'];

const menuItems = [
  {
    id: 1,
    name: 'Estate Breakfast Plate',
    category: 'Breakfast',
    price: 260,
    description: 'Eggs, injera, seasonal fruit, and estate-grown coffee.',
    image: img('photo-1525351484163-7529414344d8'),
    featured: true,
  },
  {
    id: 2,
    name: 'Ful Medames',
    category: 'Breakfast',
    price: 190,
    description: 'Slow-simmered fava beans, olive oil, chili, warm bread.',
    image: img('photo-1550367363-ea12860cc124'),
    featured: false,
  },
  {
    id: 3,
    name: 'Grilled Tibs Platter',
    category: 'Lunch',
    price: 400,
    description: 'Pan-seared beef, rosemary, onion, served with rice or injera.',
    image: img('photo-1544025162-d76694265947'),
    featured: true,
  },
  {
    id: 4,
    name: 'Garden Salad Bowl',
    category: 'Lunch',
    price: 220,
    description: 'Estate vegetables, herbs, lemon dressing, roasted seeds.',
    image: img('photo-1512621776951-a57141f2eefd'),
    featured: false,
  },
  {
    id: 5,
    name: 'Doro Wat',
    category: 'Dinner',
    price: 440,
    description: 'Traditional chicken stew, berbere, hard-boiled egg, injera.',
    image: img('photo-1604909052743-94e838986d24'),
    featured: true,
  },
  {
    id: 6,
    name: 'Grilled Trout, Terrace Style',
    category: 'Dinner',
    price: 420,
    description: 'Fresh trout, garlic butter, herbs, charcoal-grilled.',
    image: img('photo-1467003909585-2f8a72700288'),
    featured: false,
  },
  {
    id: 7,
    name: 'Origin Pour-Over',
    category: 'Drinks',
    price: 150,
    description: 'Single-origin estate coffee, hand-poured to order.',
    image: img('photo-1495474472287-4d71bcdd2085'),
    featured: true,
  },
  {
    id: 8,
    name: 'Ethiopian Buna Ceremony',
    category: 'Drinks',
    price: 260,
    description: 'Full traditional coffee ceremony for two, roasted tableside.',
    image: img('photo-1442512595331-e89e73853f31'),
    featured: true,
  },
];

export default menuItems;
