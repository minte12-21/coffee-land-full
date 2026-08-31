const img = (id, w = 900) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

const gallery = [
  { id: 1, src: img('photo-1571896349842-33c89424de2d'), alt: 'Hotel exterior surrounded by coffee trees', tall: true },
  { id: 2, src: img('photo-1611892440504-42a792e24d32'), alt: 'Bright guest room with garden view' },
  { id: 3, src: img('photo-1445019980597-93fa8acb246c'), alt: 'Outdoor terrace seating among greenery' },
  { id: 4, src: img('photo-1466978913421-dad2ebd01d17'), alt: 'Coffee cherries drying in the sun' },
  { id: 5, src: img('photo-1590490360182-c33d57733427'), alt: 'Elegant hotel suite interior', tall: true },
  { id: 6, src: img('photo-1414235077428-338989a2e8c0'), alt: 'Breakfast spread on the terrace' },
  { id: 7, src: img('photo-1521401830884-6c03c1c87ebb'), alt: 'Swimming pool surrounded by gardens' },
  { id: 8, src: img('photo-1449158743715-0a90ebb6d2d8'), alt: 'Coffee estate hillside at sunrise' },
];

export default gallery;
