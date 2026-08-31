const img = (id, w = 1000) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

const rooms = [
  {
    id: 1,
    name: 'Garden View Room',
    price: 2400,
    size: '28 m²',
    guests: 2,
    beds: '1 Queen Bed',
    description:
      'A calm, light-filled room overlooking the coffee garden, with a private balcony.',
    amenities: ['Free Wi-Fi', 'Garden View', 'Breakfast Included', 'Hot Water'],
    image: img('photo-1611892440504-42a792e24d32'),
  },
  {
    id: 2,
    name: 'Coffee Estate Suite',
    price: 3800,
    size: '42 m²',
    guests: 3,
    beds: '1 King Bed + Sofa',
    description:
      'Our signature suite with a sitting area, deep soaking tub, and estate views.',
    amenities: ['Free Wi-Fi', 'Estate View', 'Breakfast Included', 'Mini Bar'],
    image: img('photo-1590490360182-c33d57733427'),
    featured: true,
  },
  {
    id: 3,
    name: 'Family Cottage',
    price: 4600,
    size: '58 m²',
    guests: 5,
    beds: '2 Queen Beds',
    description:
      'A standalone cottage with its own porch — ideal for families travelling together.',
    amenities: ['Free Wi-Fi', 'Private Porch', 'Breakfast Included', 'Extra Beds'],
    image: img('photo-1595576508898-0ad5c879a061'),
  },
  {
    id: 4,
    name: 'Deluxe Twin Room',
    price: 2100,
    size: '26 m²',
    guests: 2,
    beds: '2 Single Beds',
    description:
      'A bright, comfortable room for friends or colleagues travelling together.',
    amenities: ['Free Wi-Fi', 'Courtyard View', 'Breakfast Included', 'Work Desk'],
    image: img('photo-1590490360182-c33d57733427'),
  },
];

export default rooms;
