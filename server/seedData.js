// Seed data — the single source of truth for the dev fallback and for
// `npm run seed`. The Watamu entries below are copied verbatim from the
// original src/data.js (May–June 2022 coastal trip): titles, dates,
// descriptions and Google Maps links are unchanged. Do not invent or
// rewrite them.
//
// Lelan, Eldoret and Nairobi are name/location-only placeholders.
// No dates, descriptions or photos are invented for them — Lesley fills
// those in through the Add Place / Add Stop form.

const places = [
  {
    name: 'Watamu',
    region: 'Kilifi County',
    country: 'Kenya',
    description:
      'Coastal Kenya trip, 27 May – 4 June 2022. Seven stops from the original travel journal.',
    coverImageUrl: 'watamubeach.jpg',
    googleMapsUrl:
      'https://www.google.com/maps/place/Watamu/@-3.3425465,40.0274159,14z',
    isPlaceholder: false,
  },
  {
    name: 'Lelan',
    region: '',
    country: 'Kenya',
    description: '',
    coverImageUrl: '',
    googleMapsUrl: '',
    isPlaceholder: true,
  },
  {
    name: 'Eldoret',
    region: 'Uasin Gishu County',
    country: 'Kenya',
    description: '',
    coverImageUrl: '',
    googleMapsUrl: '',
    isPlaceholder: true,
  },
  {
    name: 'Nairobi',
    region: 'Nairobi County',
    country: 'Kenya',
    description: '',
    coverImageUrl: '',
    googleMapsUrl: '',
    isPlaceholder: true,
  },
];

// Stops belong to a place by the place's `name` here (seed.js resolves
// names to MongoDB ids). `imageUrl` is a local filename from src/images/
// for the Watamu entries — the frontend maps known filenames to the
// bundled images, and uses full URLs as-is.
const stopsByPlace = {
  Watamu: [
    {
      title: 'SGR Terminus Mombasa ',
      location: 'Kenya',
      googleMapsUrl:
        'https://www.google.com/maps/place/Mombasa+SGR+Terminus/@-4.0216777,39.5770327,17z/data=!3m1!4b1!4m5!3m4!1s0x1840721a71a06723:0x99b51a0e1017e16f!8m2!3d-4.0216831!4d39.5792214',
      startDate: '4 June, 2022',
      endDate: '4 June, 2022',
      description:
        "We were at the Mombasa SGR Terminus waiting to board the 10:00 p.m. train back to Nairobi after the 3:00 p.m. one had left us. Just a little sight seeing as we tried to make use of the loads of time we now had. P/S We weren't that late coz we saw the train for a whole 10mins before it left ...the attendants just didn't care for the money we had already paid.",
      imageUrl: 'sgr.jpg',
    },
    {
      title: 'Turtle Bay Resort',
      location: 'Watamu',
      googleMapsUrl:
        'https://www.google.com/maps/place/Turtle+Bay+Beach+Resort+Watamu/@-3.3627688,40.0018842,17z/data=!3m1!4b1!4m8!3m7!1s0x181581c9baf81a97:0x98abf1e0a596fdd3!5m2!4m1!1i2!8m2!3d-3.3627742!4d40.0040729',
      startDate: '31 May, 2022',
      endDate: '31 May, 2022',
      description:
        "We got a day pass to chill in Turtle Bay Resort and enjoy what they had to offer. We were four, my brother[Cedric] and two friends[Kibiwot and Kibenon]. My team[Kibenon and I] got hammered like 16 - 2 in a two player table tennis competition.Cedric and Kibiwot are still high on that victory, you have to let it go some time😏",
      imageUrl: 'turtlebay.jpg',
    },
    {
      title: 'Vasco Da Gamma Pillar',
      location: 'Malindi',
      googleMapsUrl:
        'https://www.google.com/maps/place/Vasco+da+Gama+Pillar/@-3.223625,40.1276701,17z/data=!3m1!4b1!4m5!3m4!1s0x18158fe9ff7ab31d:0xf8454c635ce9a508!8m2!3d-3.2236304!4d40.1298588',
      startDate: '3 June, 2022',
      endDate: '3 June, 2022',
      description:
        "A tour of Malindi, got to see their Marine Park and their greatest tourist attraction site or not ... I ain't got a clue, The Vasco Da Gamma Pillar. The sunset makes that site shine",
      imageUrl: 'vascodagamma.jpg',
    },
    {
      title: 'Crab Shack Dabaso',
      location: 'Dabaso',
      googleMapsUrl:
        'https://www.google.com/maps/place/Crab+Shack+Dabaso,+Mida+Creek/@-3.3452492,39.9844632,17z/data=!3m1!4b1!4m5!3m4!1s0x1815807ba0b7981b:0xe46669b312d2dfdb!8m2!3d-3.3452546!4d39.9889479',
      startDate: '31 May, 2022',
      endDate: '31 May, 2022',
      description:
        "A tour of the mangrooves in Mida Creek. A lovely place, quiet enough to be the start of a horror scene. The photo credits go to Kibi ..too bad the occupants of the canoe may never see it 💀",
      imageUrl: 'crabshack.jpg',
    },
    {
      title: 'Watamu Sunrise Villa',
      location: 'Watamu',
      googleMapsUrl:
        'https://www.google.com/maps/place/Watamu+Sunrise+Villa/@-3.3428025,40.0304596,17.25z/data=!4m16!1m7!3m6!1s0x1815804ea287a975:0xe64095fb8f409740!2sWatamu!3b1!8m2!3d-3.3425465!4d40.0274159!3m7!1s0x1815811d48ff37ff:0xb8453135105734d4!5m2!4m1!1i2!8m2!3d-3.3426328!4d40.0346346',
      startDate: '27 May, 2022',
      endDate: '4 June, 2022',
      description:
        "We booked a 7-day stay at Watamu Sunrise Villa for our vacay of the Coastal Region. The owner Efi is a great host even though we lost her bag in Mombasa ... not the best tenants but she took it well ... or not ☠️(you'll never know)",
      imageUrl: 'juavilla.jpg',
    },
    {
      title: 'Papa Remo Beach',
      location: 'Watamu',
      googleMapsUrl:
        'https://www.google.com/maps/place/Papa+Remo+Beach/@-3.3465641,40.0302801,17z/data=!3m1!4b1!4m5!3m4!1s0x181581ec83b8fd7f:0x2888e3143b277f2!8m2!3d-3.3465688!4d40.0324881',
      startDate: '28 May, 2022',
      endDate: '31 May, 2022',
      description:
        "Awesome beach !! Went here everytime we got a chance. Went swimming during the high tides around noon and played soccer in sand the morning. This time my team was victorius, we battered my brother and Kibi 8 - 2. They never accepted we play another match. LOSERS!!",
      imageUrl: 'watamubeach.jpg',
    },
    {
      title: 'Gede Ruins',
      location: 'Gede',
      googleMapsUrl:
        'https://www.google.com/maps/place/Gede+Ruins+Malindi...+Snake+Park/@-3.3100148,40.0127186,17z/data=!4m12!1m6!3m5!1s0x181580d6ec9ae955:0x9ad1e7b3f93f7e55!2sGede+Ruins!8m2!3d-3.3100202!4d40.0172033!3m4!1s0x0:0xf08cb5c48c9fb927!8m2!3d-3.3097009!4d40.0164295',
      startDate: '3 June, 2022',
      endDate: '3 June, 2022',
      description:
        "One of the highlights of the vacation. The most informative tour guide ever. Got a tour of the ruins which stands strong (a modern cafe built near the ruins looks older than the 500-year-old ruin). Got to meet and feed Philipo - that guy in the picture next to me",
      imageUrl: 'philipo.jpg',
    },
  ],
  Lelan: [],
  Eldoret: [],
  Nairobi: [],
};

module.exports = { places, stopsByPlace };
