/*
  Places to visit around Moonlit Homestay (Joladalu, Chikkamagaluru).
  Road distances are from the homestay (13.3216514, 75.6982087), worked out on the real road network (OpenStreetMap
  routing, Dec 2026) and rounded. Places marked approx: true were placed from nearby landmarks, so their pin and
  distance are close but not exact. The "Directions" buttons open Google Maps from the homestay to the place by name.
  To add a place: copy one block, give it a new id, its lat/lng, km, category and text.
*/

export const HOME = { lat: 13.3216514, lng: 75.6982087, name: 'Moonlit Homestay' };

export const CATEGORIES = [
  { id: 'all', label: 'All', short: 'All' },
  { id: 'peak', label: 'Peaks & viewpoints', short: 'Peaks' },
  { id: 'falls', label: 'Waterfalls', short: 'Falls' },
  { id: 'lake', label: 'Lakes & wildlife', short: 'Lakes' },
  { id: 'temple', label: 'Temples & heritage', short: 'Temples' },
];

export const PLACES = [
  { id: 'hirekolale', short: 'Hirekolale Lake', cat: 'lake', name: 'Hirekolale Lake', km: 10, approx: true, lat: 13.333, lng: 75.735, time: '1–2 hours',
    q: 'Hirekolale Lake, Chikkamagaluru',
    text: 'A calm lake with the Mullayanagiri hills rising behind it. Our favourite for sunrise or a quiet evening.' },
  { id: 'mullayanagiri', short: 'Mullayanagiri', cat: 'peak', name: 'Mullayanagiri & Seethalayanagiri', km: 27, lat: 13.390972, lng: 75.72139, time: 'Half day',
    q: 'Mullayanagiri Peak, Karnataka', tip: 'Online booking needed',
    text: "Karnataka's highest peak at about 1,930 m. Drive most of the way up, then climb the last steps to the summit temple." },
  { id: 'jhari', short: 'Jhari Falls', cat: 'falls', name: 'Jhari (Buttermilk) Falls', km: 33, approx: true, lat: 13.401, lng: 75.744, time: 'Half day',
    q: 'Jhari Waterfalls, Chikkamagaluru', tip: 'Last stretch by local jeep',
    text: 'Water spreads over the rocks in a thin white sheet, which is why locals call it the buttermilk falls. Pool at the base.' },
  { id: 'ayyanakere', short: 'Ayyanakere Lake', cat: 'lake', name: 'Ayyanakere Lake', km: 35, lat: 13.443014, lng: 75.879976, time: 'Half day',
    q: 'Ayyanakere Lake, Karnataka',
    text: 'A centuries-old lake at the eastern foot of the Baba Budan hills, with mountains on three sides.' },
  { id: 'bababudangiri', short: 'Baba Budangiri', cat: 'peak', name: 'Baba Budangiri (Datta Peeta)', km: 38, lat: 13.421, lng: 75.763, time: 'Half day',
    q: 'Baba Budangiri, Karnataka', tip: 'Online booking needed',
    text: 'The hill shrine honoured by Hindus and Muslims alike, named after the saint who brought coffee to India.' },
  { id: 'manikyadhara', short: 'Manikyadhara', cat: 'falls', name: 'Manikyadhara Falls', km: 40, approx: true, lat: 13.430, lng: 75.773, time: '1–2 hours',
    q: 'Manikyadhara Falls, Karnataka', tip: 'Pair it with Baba Budangiri',
    text: '"Stream of pearls": a sacred waterfall near Baba Budangiri, reached by about 200 steps down.' },
  { id: 'belavadi', short: 'Belavadi', cat: 'temple', name: 'Veera Narayana Temple, Belavadi', km: 40, lat: 13.281972, lng: 75.996083, time: '1–2 hours',
    q: 'Veera Narayana Temple, Belavadi',
    text: 'A quiet Hoysala masterpiece with all three of its towers intact, and far fewer crowds than Belur.' },
  { id: 'bhadra', short: 'Bhadra Reserve', cat: 'lake', name: 'Bhadra Tiger Reserve', km: null, near: 'On our road', approx: true, lat: 13.5645, lng: 75.6, time: 'Half day',
    q: 'Bhadra Wildlife Sanctuary, Karnataka', tip: 'Book the safari in advance',
    text: 'Jungle safaris through a tiger reserve. The road to its Honnala entry runs through Joladalu and Mallandur, right past us.' },
  { id: 'belur', short: 'Belur', cat: 'temple', name: 'Chennakeshava Temple, Belur', km: 45, lat: 13.16293, lng: 75.860593, time: 'Half day',
    q: 'Chennakeshava Temple, Belur', tip: 'UNESCO World Heritage',
    text: 'The 12th-century Hoysala temple whose stone carvings look like lace. Part of a UNESCO World Heritage Site since 2023.' },
  { id: 'halebidu', short: 'Halebidu', cat: 'temple', name: 'Hoysaleswara Temple, Halebidu', km: 46, lat: 13.212453, lng: 75.994072, time: 'Half day',
    q: 'Hoysaleswara Temple, Halebidu', tip: 'UNESCO World Heritage',
    text: 'A twin Shiva temple wrapped in endless carved friezes, once the Hoysala capital. 16 km from Belur.' },
  { id: 'kemmangundi', short: 'Kemmangundi', cat: 'peak', name: 'Kemmangundi & Z Point', km: 54, lat: 13.547, lng: 75.758, time: 'Full day',
    q: 'Kemmangundi, Karnataka',
    text: 'An old hill station with gardens and valley views. A steep 45-minute walk leads up to Z Point.' },
  { id: 'hebbe', short: 'Hebbe Falls', cat: 'falls', name: 'Hebbe Falls', km: 56, lat: 13.54139, lng: 75.725, time: 'Full day',
    q: 'Hebbe Falls, Karnataka', tip: 'Jeep ride + short walk',
    text: 'A 168 m waterfall in two tiers inside a coffee estate near Kemmangundi. Combine it with Z Point.' },
  { id: 'sringeri', short: 'Sringeri', cat: 'temple', name: 'Sringeri Sharada Peetham', km: 81, lat: 13.416519, lng: 75.251972, time: 'Full day',
    q: 'Sringeri Sharada Peetham',
    text: 'A riverside temple town on the Tunga, home to the first monastery founded by Adi Shankara.' },
  { id: 'horanadu', short: 'Horanadu', cat: 'temple', name: 'Annapoorneshwari Temple, Horanadu', km: 92, lat: 13.2705, lng: 75.3414, time: 'Full day',
    q: 'Annapoorneshwari Temple, Horanadu', tip: 'Pair it with Sringeri',
    text: 'The temple of the goddess of food, deep in the Western Ghats. Every visitor is served a meal.' },
];

// faint place-name labels on the map (not stops)
export const TOWNS = [
  { name: 'Chikkamagaluru', lat: 13.3161, lng: 75.772 },
  { name: 'Baba Budan hills', lat: 13.47, lng: 75.69, ridge: true },
];

export const DAYS = [
  { label: 'Day 1', title: 'The hills', km: 'about 85 km loop', stops: ['hirekolale', 'mullayanagiri', 'jhari', 'bababudangiri', 'manikyadhara'],
    end: 'Back home for dinner and the campfire' },
  { label: 'Day 2', title: 'Hoysala heritage', km: 'about 115 km loop', stops: ['belavadi', 'halebidu', 'belur'],
    end: 'Back by evening' },
];

export const MORE_DAYS = 'Staying longer? Spend a day at Kemmangundi, Z Point and Hebbe Falls, or take the temple trail to Sringeri and Horanadu.';

export const directions = (p) =>
  `https://www.google.com/maps/dir/?api=1&origin=${HOME.lat},${HOME.lng}&destination=${encodeURIComponent(p.q)}&travelmode=driving`;

// map projection (true positions, equirectangular, corrected for latitude)
export const VIEW = { w: 1000, h: 572, lng0: 75.18, lng1: 76.06, lat0: 13.12, lat1: 13.61 };
export const project = (lat, lng) => ({
  x: ((lng - VIEW.lng0) / (VIEW.lng1 - VIEW.lng0)) * VIEW.w,
  y: ((VIEW.lat1 - lat) / (VIEW.lat1 - VIEW.lat0)) * VIEW.h,
});
// pixels per km on this map (for the distance rings)
export const PX_PER_KM = VIEW.w / ((VIEW.lng1 - VIEW.lng0) * 111.32 * Math.cos((13.36 * Math.PI) / 180));
