const img = (id) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=200&q=80`;

const testimonials = [
  {
    id: 1,
    name: 'Ruth Alemu',
    role: 'Addis Ababa',
    rating: 5,
    quote:
      'Waking up to the smell of coffee drying in the sun outside our room was unforgettable. The terrace breakfast is not to be missed.',
    avatar: img('photo-1489424731084-a5d8b219a5bb'),
  },
  {
    id: 2,
    name: 'James Whitfield',
    role: 'Visiting from London',
    rating: 5,
    quote:
      'A genuinely restful stay — quiet rooms, warm staff, and the outdoor seating area under the trees was our favorite spot every evening.',
    avatar: img('photo-1500648767791-00dcc994a43e'),
  },
  {
    id: 3,
    name: 'Betelhem Fikru',
    role: 'Jimma',
    rating: 4,
    quote:
      'Beautifully kept grounds and a suite that felt more like a private cottage. We booked two extra nights on arrival.',
    avatar: img('photo-1544005313-94ddf0286df2'),
  },
  {
    id: 4,
    name: 'Samuel Kebede',
    role: 'Bonga',
    rating: 5,
    quote:
      'Proud to have a place like this in our town — proper hospitality, and the coffee tour they arrange is worth doing twice.',
    avatar: img('photo-1472099645785-5658abf4ff4e'),
  },
];

export default testimonials;
