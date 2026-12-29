export const TRIP_CATEGORIES = [
  'Mountain',
  'Coastal',
  'Cultural',
  'Culinary',
  'Expedition',
  'City',
];

export const sampleTrips = [
  {
    id: 'kyoto-autumn-2025',
    title: 'Misty Morning Tea in Arashiyama',
    place: 'Kyoto',
    country: 'Japan',
    startDate: '2025-11-04',
    endDate: '2025-11-12',
    category: 'Cultural',
    rating: 5,
    isFavorite: true,
    coverImage: '/images/trips/kyoto-cover.svg',
    gallery: [
      '/images/trips/kyoto-cover.svg',
      '/images/trips/kyoto-bamboo.svg',
      '/images/trips/kyoto-temple.svg',
    ],
    description:
      'Eight quiet days wandering cedar temples, bamboo groves at dawn, and lantern-lit alleys in Gion.',
    moments: 'Sharing roasted hojicha with a ceramicist near Philosopher’s Path.',
    story:
      'Arriving in Kyoto just as the maples turned deep crimson felt like stepping into a hand-painted scroll. Before 6:30 a.m., the bamboo stalks in Arashiyama creaked softly in the cold mist without another soul in sight. Every afternoon slowed to the rhythm of temple bells, moss gardens, and small wooden teahouses tucked behind stone walls.',
  },
  {
    id: 'dolomites-ridge-2025',
    title: 'High Passes of the Dolomites',
    place: 'Val Gardena',
    country: 'Italy',
    startDate: '2025-09-14',
    endDate: '2025-09-21',
    category: 'Mountain',
    rating: 5,
    isFavorite: true,
    coverImage: '/images/trips/dolomites-cover.svg',
    gallery: [
      '/images/trips/dolomites-cover.svg',
      '/images/trips/dolomites-hut.svg',
    ],
    description:
      'Traversing limestone spires, alpine meadows, and timber rifugi along the Alta Via trails.',
    moments: 'Alpenglow turning Seceda’s jagged ridge rose-gold at dusk.',
    story:
      'At two thousand meters above sea level, the air smells of pine resin and wet limestone. Mornings began with espresso in a warm rifugio before climbing switchbacks above the cloud line. By late afternoon, cowbells echoed across emerald pastures while the pale Dolomite towers caught the last amber light.',
  },
  {
    id: 'amalfi-coast-2025',
    title: 'Lemon Groves Above the Tyrrhenian',
    place: 'Ravello',
    country: 'Italy',
    startDate: '2025-06-08',
    endDate: '2025-06-14',
    category: 'Coastal',
    rating: 4,
    isFavorite: false,
    coverImage: '/images/trips/ravello-cover.svg',
    gallery: ['/images/trips/ravello-cover.svg'],
    description:
      'Cliffside footpaths, terraced citrus orchards, and late-evening ferries between pastel harbours.',
    moments: 'A string quartet rehearsal drifting through Villa Cimbrone’s gardens.',
    story:
      'High above the coast in Ravello, the sea stretches out like hammered silver. Stepping down ancient stone stairways lined with lemon pergolas led us to quiet coves where wooden boats bobbed over clear turquoise water.',
  },
  {
    id: 'oaxaca-markets-2024',
    title: 'Smoke, Mole & Marigolds in Oaxaca',
    place: 'Oaxaca de Juárez',
    country: 'Mexico',
    startDate: '2024-10-28',
    endDate: '2024-11-05',
    category: 'Culinary',
    rating: 5,
    isFavorite: true,
    coverImage: '/images/trips/oaxaca-cover.svg',
    gallery: ['/images/trips/oaxaca-cover.svg'],
    description:
      'Tracing heirloom corn, wood-fired mezcal palenques, and vibrant courtyard markets.',
    moments: 'Watching weavers dye wool with cochineal and wild marigold petals.',
    story:
      'Oaxaca wakes early to the aroma of toasted cacao and woodsmoke. From bustling morning markets overflowing with chilies and fresh herbs to quiet afternoons in adobe courtyards, every meal carried centuries of craft and memory.',
  },
  {
    id: 'patagonia-fjord-2024',
    title: 'Granite Towers at the End of the World',
    place: 'Torres del Paine',
    country: 'Chile',
    startDate: '2024-03-03',
    endDate: '2024-03-11',
    category: 'Expedition',
    rating: 5,
    isFavorite: false,
    coverImage: '/images/trips/patagonia-cover.svg',
    gallery: ['/images/trips/patagonia-cover.svg'],
    description:
      'Fierce southern winds, glacial turquoise lakes, and granite monoliths rising from the steppe.',
    moments: 'First light hitting the three granite spires after a 4 a.m. ascent.',
    story:
      'Patagonia humbles every itinerary. Within an hour, sleet gave way to blazing sun and a double rainbow arched over Lake Pehoé. Walking beneath condors and ancient lenga forests reminded us how vast and untamed the southern hemisphere remains.',
  },
  {
    id: 'lisbon-tram-2024',
    title: 'Tiled Facades & Atlantic Light',
    place: 'Lisbon',
    country: 'Portugal',
    startDate: '2024-05-12',
    endDate: '2024-05-17',
    category: 'City',
    rating: 4,
    isFavorite: false,
    coverImage: '/images/trips/lisbon-cover.svg',
    gallery: ['/images/trips/lisbon-cover.svg'],
    description:
      'Seven hills of azulejo tiles, sunlit miradouros, and late-night fado drifting from Alfama.',
    moments: 'Warm pastel de nata eaten on a limestone wall overlooking the Tagus.',
    story:
      'Lisbon’s beauty lives in its textures: weathered blue-and-white tiles, polished cobblestone waves, and the golden Atlantic reflection off the Tagus River every evening at six.',
  },
];
