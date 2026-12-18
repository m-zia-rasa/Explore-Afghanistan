// Every string and all seed data for Explore Afghanistan lives here. Edit this
// file to rename the company, change tours, prices, reviews or contact details.
// Photos are referenced by key; the files themselves live in src/lib/images.ts.
import type { PhotoKey } from './lib/images'

export const BRAND = {
  name: 'Explore Afghanistan',
  fullName: 'Explore Afghanistan',
  tagline: 'Small-group and private journeys through Afghanistan',
  email: 'hello@exploreakghanistan.com',
  phone: '+93 70 123 4567',
  phoneHref: '+93701234567',
  address: 'Shar-e-Naw, Kabul, Afghanistan',
  hours: 'Sat to Thu, 9:00 to 17:00 Kabul time',
  licence: 'Licensed tour operator, Afghanistan Tourism Board no. 1287 (fictional)',
  social: [
    { label: 'Instagram', href: 'https://instagram.com/' },
    { label: 'Facebook', href: 'https://facebook.com/' },
    { label: 'LinkedIn', href: 'https://linkedin.com/' },
  ],
}

export const NAV = [
  { label: 'Home', to: '/' },
  { label: 'Destination', to: '/destinations', menu: true },
  { label: 'Tours', to: '/tours' },
  { label: 'Review', to: '/reviews' },
  { label: 'Contact', to: '/contact' },
] as const

// ---------------------------------------------------------------------------
// Home page copy

export const HOME = {
  heroWord: 'AFGHANISTAN',
  heroTitle: 'Small-group journeys through Afghanistan',
  heroLine: 'Mountain valleys at first light, ancient cities after the crowds leave, lakes that hold the sky. Every route planned by people who live here.',
  stats: [
    { value: '6k+', label: 'Happy Travelers' },
    { value: '120+', label: 'Custom Tours' },
    { value: '2k+', label: 'Hotel Stays Arranged' },
  ],
  discover: {
    eyebrow: 'Living heritage',
    title: 'Discover Afghanistan with Us',
    body: 'Thousands of years of history, one unhurried route. Our local guides take you from the Bamiyan valley to the citadel of Herat, at the hours when the light is best and the roads are quiet.',
  },
  statement: {
    lead: 'Explore the valleys, walk the old cities, and uncover ancient wonders with our expertly curated travel packages.',
    tail: 'Book your dream trip today!',
  },
  why: {
    eyebrow: 'Living heritage',
    title: 'Why Travel to Afghanistan?',
    body: 'Few places hold this much of the human story in a single mountain country. Add high valleys, sapphire lakes, desert nights under more stars than you have ever seen, and a famously warm welcome.',
    photoLabel: 'Architecture',
    cta: 'Explore More',
  },
  promises: {
    eyebrow: 'Travel with Explore Afghanistan',
    title: 'Planned in Kabul, not in a call centre',
    note: 'We are ensuring a smooth journey from first message to final airport transfer.',
    items: [
      { title: 'Trusted Network', body: 'Our own local guides, drivers and family-run guesthouses, many of whom have worked with us for years.' },
      { title: 'Exclusive Benefits', body: 'Early entry to heritage sites, private boats on the lakes and rooms we hold in peak season, at prices agreed directly with the owners.' },
      { title: 'Small Groups', body: 'Never more than 12 travellers, and a private option on every departure for families and couples.' },
      { title: 'Expand Your Reach', body: 'Go beyond Kabul and Bamiyan to the Wakhan Corridor, Panjshir and villages most visitors never see.' },
    ],
  },
  featured: {
    eyebrow: 'Signature tours',
    title: 'Journeys travellers book again',
    cta: 'See all tours',
  },
  places: {
    eyebrow: 'Where we go',
    title: 'From Kabul to the Wakhan',
  },
  reviews: {
    eyebrow: 'Traveller reviews',
    title: 'Rated 4.9 from 1,820 reviews',
    cta: 'Read every review',
  },
}

export const FOOTER = {
  ctaTitle: "Get exclusive offers on Afghanistan's best travel deals!",
  ctaBody: 'One email a month with new departures, early-booking prices and the odd story from the road.',
  columns: [
    {
      title: 'Explore',
      links: [
        { label: 'All tours', to: '/tours' },
        { label: 'Destinations', to: '/destinations' },
        { label: 'Reviews', to: '/reviews' },
        { label: 'Visa and entry', to: '/visa' },
        { label: 'Responsible travel', to: '/responsible' },
        { label: 'Stories', to: '/stories' },
        { label: 'Tailor-made trip', to: '/contact?type=custom' },
      ],
    },
    {
      title: 'Company',
      links: [
        { label: 'Contact', to: '/contact' },
        { label: 'My trips', to: '/trips' },
        { label: 'FAQ', to: '/contact#faq' },
        { label: 'Style guide', to: '/styleguide' },
      ],
    },
  ],
  legal: 'Explore Afghanistan. All rights reserved.',
  privacy: 'Privacy Policy',
}

// ---------------------------------------------------------------------------
// Destinations

export type Destination = {
  slug: string
  name: string
  region: string
  photo: PhotoKey
  summary: string
  intro: string
  bestTime: string
  gettingThere: string
  highlights: { title: string; body: string }[]
}

export const DESTINATIONS: Destination[] = [
  {
    slug: 'kabul',
    name: 'Kabul',
    region: 'Central Afghanistan',
    photo: 'cairo',
    summary: 'The capital’s old city, Babur’s Gardens and the National Museum.',
    intro: 'A city of mountains and markets. Start in the old city lanes, climb to the Bala Hissar for the view, and end the day among the terraces of Babur’s Gardens.',
    bestTime: 'April to June and September to October',
    gettingThere: 'Kabul International Airport, 20 minutes from the city centre',
    highlights: [
      { title: 'Babur’s Gardens', body: 'Terraced gardens on the slopes above the city, restored and peaceful.' },
      { title: 'National Museum', body: 'A deep collection of Afghan heritage from the Bronze Age to the present.' },
      { title: 'Old city bazaar', body: 'Spice stalls, carpet shops and the craft lanes of the old city.' },
      { title: 'Bala Hissar view', body: 'The citadel hill with a wide view over Kabul and the surrounding mountains.' },
    ],
  },
  {
    slug: 'bamiyan',
    name: 'Bamiyan',
    region: 'Central Highlands',
    photo: 'abuSimbel',
    summary: 'The great Buddha niches, the valley and the lakes of Band-e-Amir nearby.',
    intro: 'A wide green valley under the Hindu Kush. The empty niches of the giant Buddhas still shape the cliff, and a short drive away the lakes of Band-e-Amir hold the sky.',
    bestTime: 'May to September',
    gettingThere: 'By road from Kabul (about 4 hours) or a short flight',
    highlights: [
      { title: 'Buddha niches', body: 'The colossal niches carved into the cliff, a UNESCO World Heritage site.' },
      { title: 'Shahr-e Gholghola', body: 'The ruined city of sighs on the hill above the valley.' },
      { title: 'Band-e-Amir day trip', body: 'A short drive to the sapphire lakes held by natural dams.' },
      { title: 'Hazara villages', body: 'Painted houses, home cooking and the warm welcome of the valley.' },
    ],
  },
  {
    slug: 'herat',
    name: 'Herat',
    region: 'Western Afghanistan',
    photo: 'temple',
    summary: 'The citadel, the Friday Mosque and the minarets of the Musalla complex.',
    intro: 'Afghanistan’s most cultured city. The old citadel watches over a Friday Mosque of deep blue tile, and the Musalla minarets lean over gardens that once held a great academy.',
    bestTime: 'April to June and September to November',
    gettingThere: 'Herat International Airport, or by road from Kabul',
    highlights: [
      { title: 'Citadel of Herat', body: 'The restored Qala Ikhtyaruddin, with views over the old city.' },
      { title: 'Friday Mosque', body: 'Deep blue tilework and a courtyard of carved stone.' },
      { title: 'Musalla Minarets', body: 'The leaning minarets of Gawhar Shad’s madrasa.' },
      { title: 'Old city bazaar', body: 'Brass, glass and the craft traditions of the west.' },
    ],
  },
  {
    slug: 'mazar',
    name: 'Mazar-i-Sharif',
    region: 'Northern Afghanistan',
    photo: 'philae',
    summary: 'The Blue Mosque, the old city of Balkh and Nowruz celebrations.',
    intro: 'The Blue Mosque glows at the heart of the city, and a short drive away lies Balkh, one of the oldest cities in the world, with its ancient walls and green shrines.',
    bestTime: 'March to May and September to October',
    gettingThere: 'Mazar-i-Sharif International Airport',
    highlights: [
      { title: 'Blue Mosque', body: 'The shrine of Hazrat Ali, covered in cobalt and turquoise tile.' },
      { title: 'Balkh ruins', body: 'Ancient walls, green shrines and the silence of an old city.' },
      { title: 'Nowruz festival', body: 'Spring celebrations with flowers, music and family gatherings.' },
      { title: 'Craft bazaars', body: 'Carpets, jewellery and the work of local artisans.' },
    ],
  },
  {
    slug: 'panjshir',
    name: 'Panjshir Valley',
    region: 'Northeastern Afghanistan',
    photo: 'whiteDesert',
    summary: 'A green valley under high peaks, with mountain villages and rivers.',
    intro: 'A narrow valley of emerald fields and fast rivers, walled by the Hindu Kush. Walk mountain villages, visit the tomb of the Lion of Panjshir, and breathe the clean air.',
    bestTime: 'May to September',
    gettingThere: 'By road from Kabul (about 2 hours)',
    highlights: [
      { title: 'Panjshir River', body: 'Fast, clear water running the length of the valley.' },
      { title: 'Mountain villages', body: 'Stone houses, terraced fields and slow afternoons.' },
      { title: 'Tomb of Ahmad Shah Massoud', body: 'The resting place of the Lion of Panjshir, above the valley.' },
      { title: 'Hiking trails', body: 'Walks from gentle valley paths to high ridge routes.' },
    ],
  },
  {
    slug: 'band-e-amir',
    name: 'Band-e-Amir',
    region: 'Central Highlands',
    photo: 'redSea',
    summary: 'A chain of deep blue lakes held by natural dams of travertine.',
    intro: 'Afghanistan’s first national park. A string of sapphire lakes held back by natural travertine dams, set in red cliffs at over 2,900 metres.',
    bestTime: 'June to September',
    gettingThere: 'By road from Bamiyan (about 1 hour)',
    highlights: [
      { title: 'Band-e Haibat lake', body: 'The largest lake, deep blue and still.' },
      { title: 'Travertine dams', body: 'Natural dams of calcium carbonate, unique in the world.' },
      { title: 'Swimming (summer)', body: 'A brave dip in cold, clear water on warm days.' },
      { title: 'Picnic spots', body: 'Quiet places to sit and watch the light change on the cliffs.' },
    ],
  },
  {
    slug: 'wakhan',
    name: 'Wakhan Corridor',
    region: 'Northeastern Afghanistan',
    photo: 'dunes',
    summary: 'The roof of the world: Pamir peaks, high passes and nomad camps.',
    intro: 'A narrow strip of land between towering ranges. Walk high passes, meet Kyrgyz nomads in their summer pastures and sleep under more stars than you have ever seen.',
    bestTime: 'June to September',
    gettingThere: 'By road from Kabul via Faizabad (long journey) or by air to Faizabad',
    highlights: [
      { title: 'Pamir peaks', body: 'Snow-capped giants on every horizon.' },
      { title: 'Kyrgyz nomad camps', body: 'Yurts, horses and a way of life unchanged for centuries.' },
      { title: 'High passes', body: 'Walks that cross into the sky.' },
      { title: 'Wildlife', body: 'Ibex, Marco Polo sheep and the quiet of the high country.' },
    ],
  },
]

// ---------------------------------------------------------------------------
// Tours

export const TOUR_STYLES = ['Culture', 'Adventure', 'Family', 'Heritage', 'Trekking'] as const
export type TourStyle = (typeof TOUR_STYLES)[number]

export type Tour = {
  slug: string
  title: string
  summary: string
  days: number
  price: number
  rating: number
  reviews: number
  groupMax: number
  style: TourStyle
  pace: 'Easy' | 'Moderate' | 'Active'
  destinations: string[]
  photo: PhotoKey
  gallery: PhotoKey[]
  route: string
  highlights: string[]
  itinerary: { title: string; body: string }[]
  included: string[]
  excluded: string[]
  /** Departures leave every n days on this weekday (0 = Sunday). */
  departs: { weekday: number; every: 7 | 14 }
  badge?: string
}

export const TOURS: Tour[] = [
  {
    slug: 'classic-afghanistan',
    title: 'Classic Afghanistan: Kabul to Mazar',
    summary: 'Twelve days across the heart of the country: Kabul, Bamiyan, Herat and Mazar-i-Sharif.',
    days: 12,
    price: 2650,
    rating: 4.9,
    reviews: 480,
    groupMax: 12,
    style: 'Culture',
    pace: 'Moderate',
    destinations: ['kabul', 'bamiyan', 'herat', 'mazar'],
    photo: 'abuSimbel',
    gallery: ['abuSimbel', 'cairo', 'temple', 'philae'],
    route: 'Kabul, Bamiyan, Herat, Mazar-i-Sharif',
    badge: 'Best seller',
    highlights: ['Bamiyan valley at dawn', 'Three nights in Herat’s old city', 'Blue Mosque at Mazar', 'National Museum with a local guide'],
    itinerary: [
      { title: 'Arrive in Kabul', body: 'Met at the airport and driven to your hotel in Shar-e-Naw. Welcome dinner.' },
      { title: 'Kabul old city', body: 'Bazaar lanes, the National Museum and Babur’s Gardens in the late light.' },
      { title: 'Bala Hissar', body: 'The citadel hill with a wide view, then a slow afternoon.' },
      { title: 'Drive to Bamiyan', body: 'Across the mountains to the green valley. Check in to a guesthouse.' },
      { title: 'Buddha niches', body: 'Walk the niches at first light, then Shahr-e Gholghola above the valley.' },
      { title: 'Band-e-Amir', body: 'A day at the sapphire lakes, picnic by the water.' },
      { title: 'Fly to Herat', body: 'The citadel and the Friday Mosque in the golden hour.' },
      { title: 'Musalla minarets', body: 'The leaning minarets and the old city bazaar.' },
      { title: 'Herat at leisure', body: 'A slow day among the craft lanes and gardens.' },
      { title: 'Fly to Mazar', body: 'The Blue Mosque at dusk and dinner in the old city.' },
      { title: 'Balkh', body: 'The ancient walls and green shrines of Balkh.' },
      { title: 'Depart', body: 'Transfer to Mazar airport for your flight home.' },
    ],
    included: ['11 nights in hand-picked hotels and guesthouses', 'All breakfasts, 6 lunches, 5 dinners', 'Domestic flights Kabul to Herat and Herat to Mazar', 'Local guide throughout', 'All entry tickets on the itinerary', 'Airport transfers'],
    excluded: ['International flights', 'Afghanistan visa', 'Travel insurance', 'Tips for drivers'],
    departs: { weekday: 6, every: 7 },
  },
  {
    slug: 'bamiyan-and-band-e-amir',
    title: 'Bamiyan & Band-e-Amir Lakes',
    summary: 'Six days in the central highlands: the Buddha niches and the sapphire lakes.',
    days: 6,
    price: 1290,
    rating: 4.9,
    reviews: 312,
    groupMax: 10,
    style: 'Adventure',
    pace: 'Moderate',
    destinations: ['bamiyan', 'band-e-amir'],
    photo: 'redSea',
    gallery: ['redSea', 'abuSimbel', 'whiteDesert', 'dunes'],
    route: 'Bamiyan, Band-e-Amir',
    badge: 'Under the stars',
    highlights: ['Buddha niches at sunrise', 'Band-e-Amir lakes', 'Hazara village dinner', 'High valley walks'],
    itinerary: [
      { title: 'Arrive in Bamiyan', body: 'Drive or fly from Kabul, check in to a guesthouse.' },
      { title: 'Buddha niches', body: 'Walk the niches at first light, then Shahr-e Gholghola.' },
      { title: 'Band-e-Amir', body: 'A full day at the sapphire lakes, picnic by the water.' },
      { title: 'Valley walk', body: 'A gentle walk among the villages of the valley.' },
      { title: 'Hazara dinner', body: 'An evening meal with a local family.' },
      { title: 'Depart', body: 'Drive back to Kabul for your flight home.' },
    ],
    included: ['5 nights in a guesthouse', 'Breakfast daily, 3 lunches, 2 dinners', 'Local guide', 'Entry tickets', 'Transfers'],
    excluded: ['Flights', 'Visa', 'Travel insurance'],
    departs: { weekday: 1, every: 7 },
  },
  {
    slug: 'herat-silk-road',
    title: 'Herat & the Silk Road',
    summary: 'Five days in Afghanistan’s most cultured city and its ancient citadel.',
    days: 5,
    price: 1180,
    rating: 4.8,
    reviews: 201,
    groupMax: 12,
    style: 'Heritage',
    pace: 'Easy',
    destinations: ['herat'],
    photo: 'temple',
    gallery: ['temple', 'cairo', 'dunes'],
    route: 'Herat, Musalla, old city',
    highlights: ['Citadel of Herat', 'Friday Mosque at dusk', 'Musalla minarets', 'Craft bazaar'],
    itinerary: [
      { title: 'Arrive in Herat', body: 'Transfer to your hotel near the old city.' },
      { title: 'Citadel', body: 'The Qala Ikhtyaruddin and its museum.' },
      { title: 'Friday Mosque', body: 'Deep blue tilework in the late light.' },
      { title: 'Musalla and bazaar', body: 'The leaning minarets and the craft lanes.' },
      { title: 'Depart', body: 'Transfer to Herat airport.' },
    ],
    included: ['4 nights in a heritage hotel', 'Breakfast daily, 2 lunches', 'Local guide', 'Entry tickets', 'Transfers'],
    excluded: ['Flights', 'Visa', 'Travel insurance'],
    departs: { weekday: 4, every: 7 },
  },
  {
    slug: 'kabul-long-weekend',
    title: 'Kabul Long Weekend',
    summary: 'Four days for the old city, Babur’s Gardens and the National Museum.',
    days: 4,
    price: 790,
    rating: 4.8,
    reviews: 340,
    groupMax: 8,
    style: 'Culture',
    pace: 'Easy',
    destinations: ['kabul'],
    photo: 'cairo',
    gallery: ['cairo', 'temple', 'dunes'],
    route: 'Kabul old city, Babur’s Gardens',
    highlights: ['Private guide and driver', 'National Museum', 'Babur’s Gardens', 'Old city bazaar evening'],
    itinerary: [
      { title: 'Arrive', body: 'Airport pickup, hotel in Shar-e-Naw, dinner.' },
      { title: 'Old city and museum', body: 'Bazaar lanes and the National Museum.' },
      { title: 'Babur’s Gardens', body: 'A morning in the terraced gardens, afternoon free.' },
      { title: 'Depart', body: 'A slow breakfast and transfer to the airport.' },
    ],
    included: ['3 nights in a city hotel', 'Daily breakfast, 2 lunches', 'Private guide and driver', 'Entry tickets', 'Airport transfers'],
    excluded: ['Flights', 'Visa', 'Dinners', 'Travel insurance'],
    departs: { weekday: 3, every: 7 },
  },
  {
    slug: 'panjshir-trek',
    title: 'Panjshir Valley Trek',
    summary: 'Five days walking mountain villages and rivers in the Panjshir Valley.',
    days: 5,
    price: 980,
    rating: 4.9,
    reviews: 178,
    groupMax: 10,
    style: 'Trekking',
    pace: 'Active',
    destinations: ['panjshir'],
    photo: 'whiteDesert',
    gallery: ['whiteDesert', 'dunes', 'cairo'],
    route: 'Panjshir valley, mountain villages',
    badge: 'On foot',
    highlights: ['Mountain village walks', 'Panjshir River', 'Tomb of Massoud', 'Local homestays'],
    itinerary: [
      { title: 'To Panjshir', body: 'Drive from Kabul into the valley, check in to a guesthouse.' },
      { title: 'Valley walk', body: 'A gentle walk along the river and through the villages.' },
      { title: 'High ridge', body: 'A ridge walk with views over the Hindu Kush.' },
      { title: 'Massoud’s tomb', body: 'Visit the resting place above the valley.' },
      { title: 'Depart', body: 'Drive back to Kabul for your flight home.' },
    ],
    included: ['4 nights in guesthouses', 'All meals in the valley', 'Local guide', 'Transfers'],
    excluded: ['Sleeping bag (rent for US$10)', 'Tips', 'Travel insurance'],
    departs: { weekday: 5, every: 7 },
  },
  {
    slug: 'mazar-and-balkh',
    title: 'Mazar & Ancient Balkh',
    summary: 'Five days in the north: the Blue Mosque and the ruins of Balkh.',
    days: 5,
    price: 1050,
    rating: 4.8,
    reviews: 156,
    groupMax: 12,
    style: 'Heritage',
    pace: 'Easy',
    destinations: ['mazar'],
    photo: 'philae',
    gallery: ['philae', 'temple', 'cairo'],
    route: 'Mazar-i-Sharif, Balkh',
    highlights: ['Blue Mosque at dusk', 'Balkh ancient walls', 'Nowruz traditions', 'Craft bazaar'],
    itinerary: [
      { title: 'Arrive in Mazar', body: 'Transfer to your hotel near the Blue Mosque.' },
      { title: 'Blue Mosque', body: 'The shrine of Hazrat Ali and its courtyard.' },
      { title: 'Balkh', body: 'The ancient walls and green shrines.' },
      { title: 'Craft bazaar', body: 'Carpets, jewellery and local work.' },
      { title: 'Depart', body: 'Transfer to Mazar airport.' },
    ],
    included: ['4 nights in a city hotel', 'Breakfast daily, 2 dinners', 'Local guide', 'Entry tickets', 'Transfers'],
    excluded: ['Flights', 'Visa', 'Travel insurance'],
    departs: { weekday: 2, every: 7 },
  },
  {
    slug: 'family-afghanistan',
    title: 'Family Afghanistan Adventure',
    summary: 'Nine days built for families: Kabul, Bamiyan and Band-e-Amir.',
    days: 9,
    price: 2290,
    rating: 4.9,
    reviews: 92,
    groupMax: 16,
    style: 'Family',
    pace: 'Easy',
    destinations: ['kabul', 'bamiyan', 'band-e-amir'],
    photo: 'felucca',
    gallery: ['felucca', 'cairo', 'abuSimbel', 'redSea'],
    route: 'Kabul, Bamiyan, Band-e-Amir',
    badge: 'Ages 6+',
    highlights: ['Craft workshop for kids', 'Camel ride near Bamiyan', 'Lakeside picnic', 'Family-friendly guides'],
    itinerary: [
      { title: 'Arrive in Kabul', body: 'Pickup and a relaxed afternoon.' },
      { title: 'Kabul', body: 'Museum with a family-friendly guide, then Babur’s Gardens.' },
      { title: 'To Bamiyan', body: 'Drive to the valley, check in to a guesthouse.' },
      { title: 'Buddha niches', body: 'A gentle walk and a picnic with a view.' },
      { title: 'Band-e-Amir', body: 'A day at the lakes, with a boat ride.' },
      { title: 'Valley day', body: 'Village visit and a craft workshop for children.' },
      { title: 'Return to Kabul', body: 'Drive back to Kabul.' },
      { title: 'Free day', body: 'A slow day and a farewell dinner.' },
      { title: 'Depart', body: 'Transfer to the airport.' },
    ],
    included: ['8 nights in family rooms', 'Breakfast daily, 5 lunches', 'Family-specialist guide', 'Entry tickets', 'Transfers'],
    excluded: ['International flights', 'Visa', 'Travel insurance'],
    departs: { weekday: 6, every: 14 },
  },
  {
    slug: 'wakhan-corridor',
    title: 'Wakhan Corridor Expedition',
    summary: 'Ten days along the roof of the world, among Pamir peaks and nomad camps.',
    days: 10,
    price: 3490,
    rating: 4.9,
    reviews: 64,
    groupMax: 8,
    style: 'Trekking',
    pace: 'Active',
    destinations: ['wakhan'],
    photo: 'dunes',
    gallery: ['dunes', 'whiteDesert', 'balloons'],
    route: 'Wakhan Corridor, Pamir peaks',
    badge: 'High country',
    highlights: ['Pamir peaks', 'Kyrgyz nomad camps', 'High passes', 'Wildlife watching'],
    itinerary: [
      { title: 'To Faizabad', body: 'Fly from Kabul to Faizabad, drive into the corridor.' },
      { title: 'Enter the Wakhan', body: 'First views of the Pamir range.' },
      { title: 'Nomad camp', body: 'Visit a Kyrgyz summer camp and share tea.' },
      { title: 'High pass walk', body: 'A day walk to a high pass.' },
      { title: 'Wildlife day', body: 'Look for ibex and Marco Polo sheep.' },
      { title: 'Village visit', body: 'A slow day in a riverside village.' },
      { title: 'Another pass', body: 'A second high walk.' },
      { title: 'Return', body: 'Drive back toward Faizabad.' },
      { title: 'Faizabad', body: 'A rest day and a local market.' },
      { title: 'Depart', body: 'Fly back to Kabul and home.' },
    ],
    included: ['9 nights in guesthouses and camps', 'All meals in the corridor', 'Local guide and 4x4', 'Camping gear', 'Park fees'],
    excluded: ['Sleeping bag (rent for US$15)', 'Tips', 'Travel insurance', 'Flights to Faizabad (arranged)'],
    departs: { weekday: 0, every: 14 },
  },
]

export const ADD_ONS = [
  { id: 'guide', label: 'Private guide for your party', price: 320 },
  { id: 'insurance', label: 'Flexible cancellation cover', price: 95 },
] as const

export const ROOM_TYPES = [
  { id: 'shared', label: 'Twin or double', note: 'Share a room', supplement: 0 },
  { id: 'single', label: 'Single room', note: '+25% of the tour price', supplement: 0.25 },
] as const

// ---------------------------------------------------------------------------
// Reviews

export type Review = {
  id: string
  name: string
  from: string
  tour: string
  rating: number
  date: string
  title: string
  body: string
}

export const REVIEWS: Review[] = [
  { id: 'r1', name: 'Hannah K.', from: 'Leeds, UK', tour: 'classic-afghanistan', rating: 5, date: '2026-10-21', title: 'Bamiyan at first light', body: 'Our guide had us at the niches at seven. By the time the coaches arrived we were already at lunch. Every day had a moment like that.' },
  { id: 'r2', name: 'Marco D.', from: 'Turin, Italy', tour: 'bamiyan-and-band-e-amir', rating: 5, date: '2026-10-08', title: 'Quietest week of my life', body: 'Six travellers, a crew who learned our names on day one, and swimming in Band-e-Amir off a travertine dam. I would go again tomorrow.' },
  { id: 'r3', name: 'Priya S.', from: 'Toronto, Canada', tour: 'wakhan-corridor', rating: 5, date: '2026-09-29', title: 'More stars than sky', body: 'The camp was simple and perfect. Dinner by the fire, then lying on the grass with the Milky Way overhead.' },
  { id: 'r4', name: 'James & Ruth O.', from: 'Denver, USA', tour: 'family-afghanistan', rating: 5, date: '2026-09-14', title: 'Our kids still talk about the lakes', body: 'Pacing was spot on for a nine- and twelve-year-old. Pools of calm water every afternoon saved us.' },
  { id: 'r5', name: 'Léa M.', from: 'Lyon, France', tour: 'mazar-and-balkh', rating: 4, date: '2026-08-30', title: 'Mazar is the soul of the north', body: 'The Blue Mosque at dusk was the best moment of the trip. The Balkh start is very early, but worth it.' },
  { id: 'r6', name: 'Tom W.', from: 'Melbourne, Australia', tour: 'panjshir-trek', rating: 5, date: '2026-08-11', title: 'The valley was the cherry on top', body: 'Five days felt unhurried. We walked seven villages and never felt rushed.' },
  { id: 'r7', name: 'Aisha B.', from: 'Dubai, UAE', tour: 'kabul-long-weekend', rating: 5, date: '2026-07-26', title: 'A perfect first taste', body: 'Private guide, cool car, a hotel with the mountains out of the window. Exactly what we needed on a short break.' },
  { id: 'r8', name: 'Sven L.', from: 'Malmö, Sweden', tour: 'bamiyan-and-band-e-amir', rating: 4, date: '2026-07-09', title: 'Lakes and a valley', body: 'Swimming straight off the travertine dam was unreal. The high pass walk is hard work, so bring layers.' },
  { id: 'r9', name: 'Grace N.', from: 'Nairobi, Kenya', tour: 'classic-afghanistan', rating: 5, date: '2026-06-18', title: 'Faultless from start to finish', body: 'Every transfer on time, every hotel lovely. Our guide Yasmin made the history come alive.' },
  { id: 'r10', name: 'Daniel R.', from: 'Madrid, Spain', tour: 'herat-silk-road', rating: 5, date: '2026-05-30', title: 'Worth every penny', body: 'Herat stops where the big groups cannot. The citadel and the Musalla minarets were highlights.' },
]

export const RATING_SUMMARY = { average: 4.9, total: 1820, breakdown: [1560, 195, 42, 15, 8] }

// ---------------------------------------------------------------------------
// FAQ and contact

export const FAQ = [
  { q: 'Is Afghanistan safe to visit right now?', a: 'Safety comes first. We follow official government travel advice every day and we only run trips in regions we know well. If official advice says not to travel, we move your departure or refund it in full. Always check your own government\u2019s advice before you book: the UK Foreign, Commonwealth & Development Office (gov.uk/foreign-travel-advice/afghanistan), the US State Department (travel.state.gov), and Australia\u2019s Smartraveller (smartraveller.gov.au). Our guides carry phones on every route and our Kabul office is reachable 24 hours a day on +93 70 123 4567.' },
  { q: 'Do I need a visa?', a: 'Most nationalities need a visa in advance. See our visa and entry requirements page for steps, documents and official links. We send a visa checklist with your booking confirmation and can advise on the process.' },
  { q: 'When is the best time to go?', a: 'May to October is ideal for the highlands and the Wakhan. Spring and autumn are best for Kabul and Herat. Winter is cold in the mountains but quiet, with lower prices.' },
  { q: 'How big are the groups?', a: 'No more than 12 on most tours, and as few as 8 on the Kabul weekend. Every tour can also run privately for your own party.' },
  { q: 'What deposit do you take?', a: 'A 20% deposit holds your place; the balance is due 60 days before departure. This demo site takes no payment.' },
  { q: 'Can you plan a tailor-made trip?', a: 'Yes. Tell us your dates and interests on the contact page and a planner in our Kabul office will reply within one working day.' },
]

export const CONTACT = {
  eyebrow: 'Talk to a planner',
  title: 'Plan your Afghanistan journey',
  body: 'Ask about a tour, or tell us what you have in mind and we will build a route around you. A planner in our Kabul office replies within one working day.',
  topics: ['A tour on the website', 'A tailor-made trip', 'A booking I have made', 'Something else'] as const,
  budgets: ['Under $1,500', '$1,500 to $3,000', '$3,000 to $5,000', 'Over $5,000'] as const,
}

export const COUNTRIES = ['Afghanistan', 'United States', 'United Kingdom', 'Canada', 'Australia', 'Germany', 'France', 'Italy', 'Spain', 'Netherlands', 'United Arab Emirates', 'India', 'Other'] as const

export const VISA = {
  eyebrow: 'Before you travel',
  title: 'Visa and entry requirements for Afghanistan',
  body: 'Most travellers need a visa before they arrive. Rules change often, so always confirm with an official source before you book flights. We send a visa checklist with your booking confirmation and can advise on the process.',
  note: 'This page is general guidance, not legal advice. Check the official sources below for the latest rules.',
  steps: [
    { title: 'Check if you need a visa', body: 'Most nationalities require a visa in advance. A few neighbouring countries have different arrangements. Check your own government\u2019s travel advice and the Afghan embassy for your nationality.' },
    { title: 'Apply at an Afghan embassy or consulate', body: 'Apply in person or by post at the Afghan embassy or consulate that covers your country of residence. Processing times vary, so apply at least four to six weeks before travel.' },
    { title: 'Prepare your documents', body: 'A valid passport, a completed application form, passport photos, proof of accommodation and flights, and sometimes an invitation letter. See the list below.' },
    { title: 'Receive your visa', body: 'Visas are usually stamped into your passport. Carry a printed copy of your itinerary and hotel bookings when you travel.' },
    { title: 'On arrival', body: 'Keep your passport and visa with you at all times. Register with your hotel on arrival. Our guides meet you at the airport and help with any questions.' },
  ],
  documents: [
    'Passport valid for at least six months beyond your stay',
    'Completed visa application form',
    'Two recent passport photographs',
    'Proof of accommodation (hotel booking or invitation letter)',
    'Return or onward flight booking',
    'Travel insurance that covers Afghanistan',
    'Proof of funds for your stay',
  ],
  links: [
    { label: 'UK FCDO travel advice for Afghanistan', href: 'https://www.gov.uk/foreign-travel-advice/afghanistan' },
    { label: 'US State Department travel advice', href: 'https://travel.state.gov/content/travel/en/traveladvisories/traveladvisories/afghanistan-travel-advisory.html' },
    { label: 'Australia Smartraveller', href: 'https://www.smartraveller.gov.au/destinations/asia/afghanistan' },
    { label: 'Afghan Ministry of Foreign Affairs', href: 'https://mfa.gov.af' },
  ],
  tips: [
    'Your passport must have blank pages for the visa and entry stamps.',
    'Carry printed copies of your visa, itinerary and hotel bookings.',
    'Tell your bank you are travelling so your cards work.',
    'Keep digital copies of all documents in cloud storage.',
  ],
} as const
export const RESPONSIBLE = {
  eyebrow: 'Travel that gives back',
  title: 'Responsible travel and community impact',
  body: 'We plan trips that keep money in the communities you visit. Your booking supports local guides, drivers and family-run guesthouses, not distant call centres.',
  pillars: [
    { title: 'Local guides', body: 'Every tour is led by guides who live in the region. They know the history, the roads and the people. We pay fair wages and work with the same guides year after year.' },
    { title: 'Family-run guesthouses', body: 'We book small, locally owned guesthouses wherever possible. Owners host you, cook for you and share their home. Your stay pays a family, not a chain.' },
    { title: 'Local drivers and crews', body: 'Drivers, cooks and porters are hired from the area we travel through. Jobs stay local, and skills pass to the next generation.' },
    { title: 'Heritage and nature', body: 'We follow site rules, limit group size and avoid fragile places in peak season. We brief every traveller on respectful behaviour at shrines, mosques and villages.' },
    { title: 'Fair prices, direct deals', body: 'We agree prices directly with owners. There are no hidden mark-ups. More of what you pay reaches the people who make your trip happen.' },
    { title: 'Small groups', body: 'Never more than 12 travellers. Smaller groups are easier on hosts, on roads and on the places we visit.' },
  ],
  commitments: [
    'We never displace local businesses for our own profit.',
    'We ask permission before photographing people or homes.',
    'We do not remove objects from heritage sites.',
    'We leave campsites as we found them.',
    'We publish our supplier list to travellers on request.',
  ],
  note: 'Travel changes places. We try to make sure the change is for the better. If you see us fall short, write to hello@exploreakghanistan.com and we will fix it.',
} as const

export type Story = {
  slug: string
  title: string
  date: string
  author: string
  tag: string
  photo: PhotoKey
  excerpt: string
  body: string[]
}

export const STORIES: Story[] = [
  {
    slug: 'bamiyan-at-first-light',
    title: 'Bamiyan at first light',
    date: '2026-10-21',
    author: 'Yasmin, local guide',
    tag: 'Heritage',
    photo: 'cairo',
    excerpt: 'Why we reach the Buddha niches before the coaches, and what the valley looks like when it is still ours.',
    body: [
      'The Bamiyan valley is quietest at seven in the morning. The cliffs catch the first sun and the niches glow before the day warms.',
      'We bring our travellers here early so they can stand alone in front of the niches. By the time the coaches arrive, we are already at lunch in a family guesthouse.',
      'This is not a trick. It is respect for the place and for the people who live around it. Small groups, early starts, and a pace that lets the valley breathe.',
    ],
  },
  {
    slug: 'herat-and-the-silk-road',
    title: 'Herat and the Silk Road',
    date: '2026-09-14',
    author: 'Rahim, trip planner',
    tag: 'Culture',
    photo: 'temple',
    excerpt: 'A walk through the citadel, the Friday Mosque and the minarets of the Musalla complex.',
    body: [
      'Herat holds more of the Silk Road story than any other Afghan city. The citadel walls, the Friday Mosque tilework and the leaning minarets of the Musalla complex each tell a chapter.',
      'We walk slowly. Our guide explains the tile patterns and the trade routes that brought them here. There is time to sit and watch the light change.',
      'Herat is best in spring and autumn. The city is warm, the crowds are small and the evenings are long.',
    ],
  },
  {
    slug: 'band-e-amir-swimming',
    title: 'Swimming in Band-e-Amir',
    date: '2026-08-30',
    author: 'Marco, traveller',
    tag: 'Trip report',
    photo: 'philae',
    excerpt: 'Six travellers, a travertine dam and water so blue it looks painted.',
    body: [
      'Band-e-Amir is a chain of deep blue lakes held by natural dams of travertine. The water is cold and clear and the colour is unreal.',
      'We swam straight off the dam. Our crew learned our names on day one and cooked by the fire at night. Six travellers, no rush.',
      'The high pass walk is hard work. Bring layers and a sense of humour. The view from the top is worth every step.',
    ],
  },
  {
    slug: 'wakhan-corridor-stars',
    title: 'More stars than sky in the Wakhan',
    date: '2026-09-29',
    author: 'Priya, traveller',
    tag: 'Trip report',
    photo: 'dunes',
    excerpt: 'A simple camp, dinner by the fire and the Milky Way overhead.',
    body: [
      'The Wakhan Corridor is the roof of the world. Pamir peaks, high passes and nomad camps. Nights are cold and the sky is huge.',
      'Our camp was simple and perfect. Dinner by the fire, then lying on the grass with the Milky Way overhead. No light, no noise, no hurry.',
      'This is the trip for people who want to be far from everything. Go in summer, when the passes are open and the days are long.',
    ],
  },
  {
    slug: 'kabul-old-city',
    title: "A morning in Kabul's old city",
    date: '2026-07-26',
    author: 'Aisha, traveller',
    tag: 'Culture',
    photo: 'cairo',
    excerpt: 'Spice stalls, carpet shops and the craft lanes of the old city.',
    body: [
      "Kabul is a city of mountains and markets. Start in the old city lanes, climb to the Bala Hissar for the view, and end the day among the terraces of Babur's Gardens.",
      'Our private guide kept the pace slow. We drank tea in a carpet shop and learned how the patterns are made. The National Museum holds a deep collection of Afghan heritage.',
      'A short break is enough to feel the city. We stayed three nights and left wanting more.',
    ],
  },
]
