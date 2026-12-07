// Room types and prices (from the client, Dec 2026). Every room card and room page reads from here.
// Prices are per person; "with food" includes breakfast and dinner.
export const ROOMS = [
  {
    slug: 'couple-room',
    name: 'Couple Room',
    cat: 'Room',
    photo: 'WhatsApp_Image_2026-11-28_at_10.41.08_PM.jpg', photoW: 1280, photoH: 597, sizes: [480, 720, 960, 1280],
    guests: 'Up to 2 guests',
    guestsShort: 'Max 2',
    withFood: 1500,
    stayOnly: 1000,
    minimum: 2000,
    count: '2 couple rooms',
    blurb: 'A quiet, private room for two with an attached bathroom, fresh linen and misty views of the estate.',
    details: [
      'A calm, private room for couples in our two-storey family homestay, with fresh linen, slow mornings and misty views over the plantation.',
      'Stay with breakfast and dinner cooked at home, or choose a stay-only booking.',
    ],
    features: ['For 1–2 guests', 'Attached bathroom', 'Breakfast & dinner, veg and non-veg (with food plan)', 'Campfire, music & games'],
  },
  {
    slug: 'family-room',
    name: 'Family Room',
    cat: 'Room',
    photo: 'WhatsApp_Image_2026-11-28_at_10.41.06_PM.jpg', photoW: 1600, photoH: 747, sizes: [480, 720, 960, 1280, 1600],
    guests: '3 to 4 guests',
    guestsShort: '3–4 guests',
    withFood: 1400,
    stayOnly: 900,
    minimum: 2700,
    count: '2 family rooms',
    blurb: 'A roomy, bright room with an attached bathroom, for families of three or four.',
    details: [
      'A bright, spacious room for families, with comfortable beds and fresh linen on the quiet upper floor of the homestay.',
      'Stay with breakfast and dinner cooked at home, or choose a stay-only booking.',
    ],
    features: ['For 3–4 guests in one room', 'Attached bathroom', 'Breakfast & dinner, veg and non-veg (with food plan)', 'Campfire, music & games'],
  },
  {
    slug: 'dormitory',
    name: 'Dormitory',
    cat: 'Dorm',
    photo: 'WhatsApp_Image_2026-11-28_at_10.41.07_PM.jpg', photoW: 1600, photoH: 746, sizes: [480, 720, 960, 1280, 1600],
    guests: '6 to 15 guests',
    guestsShort: '6–15 guests',
    withFood: 1300,
    stayOnly: 800,
    minimum: 4800,
    count: '1 dormitory',
    blurb: 'One large dormitory for up to 15 guests, with two separate bathrooms, made for groups, friends and trips.',
    details: [
      'A spacious shared dormitory with comfortable beds, made for groups of friends, families travelling together and group trips.',
      'Stay with breakfast and dinner cooked at home, or choose a stay-only booking.',
    ],
    features: ['For 6–15 guests', '2 separate bathrooms', 'Breakfast & dinner, veg and non-veg (with food plan)', 'Campfire, music & games'],
  },
];

export const inr = (n) => '₹' + n.toLocaleString('en-IN');
export const FROM_PRICE = Math.min(...ROOMS.map((r) => r.withFood));

// What the food plan includes (from the client)
export const MEALS = {
  breakfast: 'Two kinds of breakfast every morning',
  dinner: 'Veg and non-veg dinner: chicken dry and chicken curry, roti / ghee rice / kadubu, rice, rasam, curd and a sweet',
};
export const ACTIVITIES = ['Campfire', 'Music', 'Games'];
