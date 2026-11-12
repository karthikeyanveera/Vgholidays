import { Destination } from "./types";

export const destinations: Destination[] = [
  // NORTH INDIA
  {
    id: "manali",
    name: "Manali",
    state: "Himachal Pradesh",
    region: "North India",
    tagline: "Himalayan Snow Peaks & Pine Valleys",
    description:
      "Perched in the Beas River valley, Manali offers breathtaking snow-capped peaks of Rohtang Pass, cedar forests, adventure sports in Solang, and tranquil old stone villages.",
    startingPrice: 14999,
    bestTimeToVisit: "October to June (Snow: Dec-Feb)",
    popularActivities: [
      "Solang Valley paragliding",
      "Rohtang Pass snow drive",
      "Old Manali cafe exploration",
      "Jogini Waterfall trek",
    ],
    image:
      "https://images.unsplash.com/photo-1605649487212-47bdab064df7?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1605649487212-47bdab064df7?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1593181629936-11c609b8db9b?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1586375300773-8384e3e4916f?auto=format&fit=crop&w=1200&q=80",
    ],
    coordinates: {
      lat: 32.2432,
      lng: 77.1892,
      xPercent: 37,
      yPercent: 19,
    },
    highlights: ["Rohtang Pass", "Solang Valley", "Hadimba Temple", "Atal Tunnel"],
    rating: 4.8,
    reviewCount: 342,
  },
  {
    id: "kashmir",
    name: "Kashmir Valley",
    state: "Jammu & Kashmir",
    region: "North India",
    tagline: "Paradise on Earth & Tranquil Dal Lake",
    description:
      "Drift gently on hand-carved Shikaras across the mirrored waters of Dal Lake, stroll Mughal gardens in Srinagar, and gaze at snow-clad alpine meadows of Gulmarg and Pahalgam.",
    startingPrice: 19499,
    bestTimeToVisit: "March to October (Snow: Dec-Feb)",
    popularActivities: [
      "Dal Lake Shikara ride & houseboat stay",
      "Gulmarg Gondola cable car ride",
      "Betaab Valley exploration",
      "Kashmiri saffron & wazwan culinary tour",
    ],
    image:
      "https://images.unsplash.com/photo-1566837945700-30057527ade0?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1566837945700-30057527ade0?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1598091383021-15ddea10925d?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1595815771614-ade9d652a65d?auto=format&fit=crop&w=1200&q=80",
    ],
    coordinates: {
      lat: 34.0837,
      lng: 74.7973,
      xPercent: 32,
      yPercent: 12,
    },
    highlights: ["Dal Lake Houseboats", "Gulmarg Gondola", "Pahalgam Valley", "Mughal Gardens"],
    rating: 4.9,
    reviewCount: 520,
  },
  {
    id: "ladakh",
    name: "Ladakh",
    state: "Ladakh",
    region: "North India",
    tagline: "Land of High Passes & Turquoise Pangong Tso",
    description:
      "A high-altitude moonscape of stark granite cliffs, ancient cliff-top Buddhist monasteries, double-humped camel dunes in Nubra, and the shimmering azure waters of Pangong Lake.",
    startingPrice: 28999,
    bestTimeToVisit: "May to September",
    popularActivities: [
      "Pangong Tso sunrise gazing",
      "Khardung La high-pass traverse",
      "Nubra Valley sand dunes safari",
      "Thiksey Monastery morning chants",
    ],
    image:
      "https://images.unsplash.com/photo-1581793745862-99fde7fa73d2?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1581793745862-99fde7fa73d2?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1506197603052-3cc9c3a201bd?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1590766940554-634a7ed41450?auto=format&fit=crop&w=1200&q=80",
    ],
    coordinates: {
      lat: 34.1526,
      lng: 77.5771,
      xPercent: 38,
      yPercent: 8,
    },
    highlights: ["Pangong Tso", "Nubra Valley", "Khardung La", "Thiksey Monastery"],
    rating: 4.9,
    reviewCount: 418,
  },
  {
    id: "shimla",
    name: "Shimla",
    state: "Himachal Pradesh",
    region: "North India",
    tagline: "Queen of the Hills & Colonial Heritage",
    description:
      "The historic summer capital of British India with its scenic Ridge, mock-Tudor Christ Church, pine-covered slopes of Kufri, and the heritage UNESCO Toy Train route.",
    startingPrice: 11999,
    bestTimeToVisit: "March to June & December to February",
    popularActivities: [
      "Walk on The Ridge and Mall Road",
      "Kalka-Shimla Toy Train journey",
      "Kufri mountain view & horse trails",
      "Viceregal Lodge heritage walk",
    ],
    image:
      "https://images.unsplash.com/photo-1597074866923-dc0589150358?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1597074866923-dc0589150358?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1562670652-e5947bddb335?auto=format&fit=crop&w=1200&q=80",
    ],
    coordinates: {
      lat: 31.1048,
      lng: 77.1734,
      xPercent: 36,
      yPercent: 21,
    },
    highlights: ["The Ridge", "Mall Road", "Kufri", "Jakhu Temple"],
    rating: 4.7,
    reviewCount: 280,
  },
  {
    id: "rishikesh",
    name: "Rishikesh",
    state: "Uttarakhand",
    region: "North India",
    tagline: "Yoga Capital & Sacred Himalayan Foothills",
    description:
      "Where the emerald holy Ganga descends from the Garhwal Himalayas into the plains, surrounded by forested ashrams, suspension bridges, thrilling white-water rafting, and Ganga Aarti.",
    startingPrice: 8999,
    bestTimeToVisit: "September to April",
    popularActivities: [
      "White water river rafting in Ganga",
      "Triveni Ghat evening Ganga Aarti",
      "Beatles Ashram exploration",
      "Cliff jumping and riverside camping",
    ],
    image:
      "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1626083049103-60fcf1e2920f?auto=format&fit=crop&w=1200&q=80",
    ],
    coordinates: {
      lat: 30.0869,
      lng: 78.2676,
      xPercent: 40,
      yPercent: 24,
    },
    highlights: ["Laxman Jhula", "Ram Jhula", "Triveni Ghat Aarti", "Shivpuri Camps"],
    rating: 4.7,
    reviewCount: 310,
  },

  // RAJASTHAN
  {
    id: "jaipur",
    name: "Jaipur",
    state: "Rajasthan",
    region: "Rajasthan",
    tagline: "The Pink City of Maharajas & Forts",
    description:
      "Immerse yourself in regal grandeur at the honeycomb facade of Hawa Mahal, the amber ramparts of Amer Fort, the astronomical wonders of Jantar Mantar, and vibrant bazaars.",
    startingPrice: 9999,
    bestTimeToVisit: "October to March",
    popularActivities: [
      "Amer Fort hilltop ascent & light show",
      "Hawa Mahal & City Palace photography",
      "Johari Bazaar gemstone & textile shopping",
      "Chokhi Dhani traditional Rajasthani dinner",
    ],
    image:
      "https://images.unsplash.com/photo-1603262110263-fb010d6e75dc?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1603262110263-fb010d6e75dc?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1617854818583-09e7f077a156?auto=format&fit=crop&w=1200&q=80",
    ],
    coordinates: {
      lat: 26.9124,
      lng: 75.7873,
      xPercent: 35,
      yPercent: 33,
    },
    highlights: ["Hawa Mahal", "Amer Fort", "City Palace", "Nahargarh Sunset"],
    rating: 4.8,
    reviewCount: 490,
  },
  {
    id: "udaipur",
    name: "Udaipur",
    state: "Rajasthan",
    region: "Rajasthan",
    tagline: "City of Lakes & White Marble Palaces",
    description:
      "A fairytale oasis framed by the Aravalli Hills, where marble palaces float on Lake Pichola, ornate courtyards echo with Rajput lore, and sunsets cast golden reflections.",
    startingPrice: 13999,
    bestTimeToVisit: "September to March",
    popularActivities: [
      "Sunset boat cruise on Lake Pichola",
      "City Palace museum tour",
      "Bagore Ki Haveli Dharohar folk dance",
      "Monsoon Palace panoramic viewpoint",
    ],
    image:
      "https://images.unsplash.com/photo-1615836245337-f5b9b2303f10?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1615836245337-f5b9b2303f10?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1591557304122-91a9244634f1?auto=format&fit=crop&w=1200&q=80",
    ],
    coordinates: {
      lat: 24.5854,
      lng: 73.7125,
      xPercent: 32,
      yPercent: 41,
    },
    highlights: ["City Palace", "Lake Pichola", "Jag Mandir", "Saheliyon Ki Bari"],
    rating: 4.9,
    reviewCount: 388,
  },
  {
    id: "jaisalmer",
    name: "Jaisalmer",
    state: "Rajasthan",
    region: "Rajasthan",
    tagline: "Golden City & The Thar Desert Dunes",
    description:
      "Rising like a mirage out of the Thar Desert, the living golden-sandstone fort of Jaisalmer holds intricate Jain temples, havelis, and nights under starlit dunes at Sam.",
    startingPrice: 12499,
    bestTimeToVisit: "October to March",
    popularActivities: [
      "Sam Sand Dunes camel safari & jeep dune bashing",
      "Stargazing & folk music desert camping",
      "Jaisalmer Golden Fort walk",
      "Patwon Ki Haveli architecture study",
    ],
    image:
      "https://images.unsplash.com/photo-1577717903315-1691ae25ab3f?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1577717903315-1691ae25ab3f?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1589308078059-be1415eab4c3?auto=format&fit=crop&w=1200&q=80",
    ],
    coordinates: {
      lat: 26.9157,
      lng: 70.9083,
      xPercent: 21,
      yPercent: 32,
    },
    highlights: ["Jaisalmer Fort", "Sam Sand Dunes", "Patwon Ki Haveli", "Gadisar Lake"],
    rating: 4.8,
    reviewCount: 295,
  },
  {
    id: "jodhpur",
    name: "Jodhpur",
    state: "Rajasthan",
    region: "Rajasthan",
    tagline: "The Sun City & The Blue City of Marwar",
    description:
      "Guarded by the colossal Mehrangarh Fort perched on a cliff 400 feet high, Jodhpur bewitches visitors with its maze of indigo-blue painted lanes, stepwells, and royal cenotaphs.",
    startingPrice: 10999,
    bestTimeToVisit: "October to March",
    popularActivities: [
      "Mehrangarh Fort zip-lining & rampart walk",
      "Blue city photography in Navchokiya",
      "Toorji Ka Jhalra stepwell cafe visit",
      "Jaswant Thada marble memorial walk",
    ],
    image:
      "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1596701062351-8c2c14d1fdd1?auto=format&fit=crop&w=1200&q=80",
    ],
    coordinates: {
      lat: 26.2389,
      lng: 73.0243,
      xPercent: 28,
      yPercent: 35,
    },
    highlights: ["Mehrangarh Fort", "Umaid Bhawan", "Jaswant Thada", "Blue City Streets"],
    rating: 4.7,
    reviewCount: 265,
  },

  // SOUTH INDIA
  {
    id: "kerala-alleppey",
    name: "Alleppey",
    state: "Kerala",
    region: "South India",
    tagline: "Venice of the East & Backwater Houseboats",
    description:
      "Glide on handcrafted wooden Kettuvallam houseboats through serene lagoons, paddy fields fringed with coconut palms, and peaceful village canals while relishing fresh Karimeen.",
    startingPrice: 15999,
    bestTimeToVisit: "September to March",
    popularActivities: [
      "Overnight luxury houseboat cruise",
      "Kayaking in narrow village canals",
      "Sunset at Alleppey Beach and lighthouse",
      "Authentic Kerala Ayurvedic rejuvenation massage",
    ],
    image:
      "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1506461883276-594a12b11cf3?auto=format&fit=crop&w=1200&q=80",
    ],
    coordinates: {
      lat: 9.4981,
      lng: 76.3388,
      xPercent: 37,
      yPercent: 88,
    },
    highlights: ["Backwater Houseboats", "Vembanad Lake", "Marari Beach", "Kuttanad Canals"],
    rating: 4.9,
    reviewCount: 610,
  },
  {
    id: "munnar",
    name: "Munnar",
    state: "Kerala",
    region: "South India",
    tagline: "Emerald Tea Carpets & Anamudi Peaks",
    description:
      "Roll upon roll of manicured green tea hills, morning mist drifting over Mattupetty Lake, fragrant cardamom plantations, and sightings of the endangered Nilgiri Tahr.",
    startingPrice: 12999,
    bestTimeToVisit: "September to May",
    popularActivities: [
      "Tea plantation walk & factory tea tasting",
      "Eravikulam National Park Nilgiri Tahr safari",
      "Top Station viewpoint at sunrise",
      "Mattupetty Dam boat safari",
    ],
    image:
      "https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&w=1200&q=80",
    ],
    coordinates: {
      lat: 10.0889,
      lng: 77.0595,
      xPercent: 39,
      yPercent: 86,
    },
    highlights: ["Tea Gardens", "Eravikulam National Park", "Mattupetty Lake", "Top Station"],
    rating: 4.8,
    reviewCount: 440,
  },
  {
    id: "ooty",
    name: "Ooty & Nilgiris",
    state: "Tamil Nadu",
    region: "South India",
    tagline: "Blue Mountains, Pine Forests & Tea Slopes",
    description:
      "Nestled in the Nilgiri Biosphere, Ooty delights travelers with its misty Doddabetta Peak, eucalyptus groves, botanical gardens, and charming Coonoor tea gardens.",
    startingPrice: 11499,
    bestTimeToVisit: "October to June",
    popularActivities: [
      "Nilgiri Mountain Railway toy train ride",
      "Botanical & Rose Gardens stroll",
      "Dolphin's Nose viewpoint Coonoor",
      "Pykara Lake boating and waterfalls",
    ],
    image:
      "https://images.unsplash.com/photo-1589182373726-e4f658ab50f0?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1589182373726-e4f658ab50f0?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1598285521503-4f2425b7a0d4?auto=format&fit=crop&w=1200&q=80",
    ],
    coordinates: {
      lat: 11.4102,
      lng: 76.695,
      xPercent: 38,
      yPercent: 82,
    },
    highlights: ["Nilgiri Toy Train", "Doddabetta Peak", "Botanical Gardens", "Coonoor Tea Estates"],
    rating: 4.7,
    reviewCount: 375,
  },
  {
    id: "coorg",
    name: "Coorg (Kodagu)",
    state: "Karnataka",
    region: "South India",
    tagline: "Scotland of India & Coffee Plantation Trails",
    description:
      "Lush rolling slopes wrapped in aromatic Arabica coffee and spice plantations, misty abbey waterfalls, Tibetan monasteries at Bylakuppe, and warm Kodava hospitality.",
    startingPrice: 10999,
    bestTimeToVisit: "October to April",
    popularActivities: [
      "Coffee & spice plantation walking tour",
      "Abbey Falls & Raja's Seat sunset",
      "Namdroling Golden Temple Bylakuppe",
      "Dubare Elephant Camp interaction",
    ],
    image:
      "https://images.unsplash.com/photo-1598285521503-4f2425b7a0d4?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1598285521503-4f2425b7a0d4?auto=format&fit=crop&w=1200&q=80",
    ],
    coordinates: {
      lat: 12.3375,
      lng: 75.8069,
      xPercent: 36,
      yPercent: 78,
    },
    highlights: ["Coffee Plantations", "Abbey Falls", "Golden Temple Bylakuppe", "Raja's Seat"],
    rating: 4.7,
    reviewCount: 290,
  },
  {
    id: "hampi",
    name: "Hampi",
    state: "Karnataka",
    region: "South India",
    tagline: "UNESCO Vijayanagara Ruins & Boulder Landscapes",
    description:
      "A surreal open-air museum carved among golden granite boulders and the Tungabhadra River, showcasing the grand 14th-century capital of the Vijayanagara Empire.",
    startingPrice: 9499,
    bestTimeToVisit: "October to March",
    popularActivities: [
      "Stone Chariot & Vijaya Vittala temple exploration",
      "Sunset hike up Matanga Hill",
      "Coracle boat ride across Tungabhadra River",
      "Bouldering & Sanapur Lake exploration",
    ],
    image:
      "https://images.unsplash.com/photo-1600100397608-f010e4272197?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1600100397608-f010e4272197?auto=format&fit=crop&w=1200&q=80",
    ],
    coordinates: {
      lat: 15.335,
      lng: 76.46,
      xPercent: 38,
      yPercent: 68,
    },
    highlights: ["Stone Chariot", "Virupaksha Temple", "Matanga Hill", "Lotus Mahal"],
    rating: 4.8,
    reviewCount: 310,
  },
  {
    id: "kanyakumari",
    name: "Kanyakumari",
    state: "Tamil Nadu",
    region: "South India",
    tagline: "The Southern Tip & Confluence of Three Oceans",
    description:
      "Where the Indian Ocean, Arabian Sea, and Bay of Bengal merge into one vast horizon. Witness simultaneous sunrise and sunset from the sacred Vivekananda Rock Memorial.",
    startingPrice: 8499,
    bestTimeToVisit: "October to March",
    popularActivities: [
      "Ferry to Vivekananda Rock & 133-ft Thiruvalluvar Statue",
      "Sunrise & sunset over the tri-sea confluence",
      "Padmanabhapuram Wooden Palace tour",
      "Sunset Point photography",
    ],
    image:
      "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=1200&q=80",
    ],
    coordinates: {
      lat: 8.0883,
      lng: 77.5385,
      xPercent: 39,
      yPercent: 96,
    },
    highlights: ["Vivekananda Rock", "Thiruvalluvar Statue", "Triveni Sangam", "Padmanabhapuram Palace"],
    rating: 4.6,
    reviewCount: 220,
  },

  // EAST AND NORTH-EAST
  {
    id: "darjeeling",
    name: "Darjeeling",
    state: "West Bengal",
    region: "East & North-East",
    tagline: "Queen of the Hills & Kanchenjunga Vistas",
    description:
      "Famous for champagne-aroma tea estates, the UNESCO Himalayan Railway toy train, and golden dawn light breaking across Mt. Kanchenjunga from Tiger Hill.",
    startingPrice: 13999,
    bestTimeToVisit: "March to May & September to November",
    popularActivities: [
      "Tiger Hill sunrise over Mt. Kanchenjunga",
      "Joyride on Darjeeling Himalayan Toy Train",
      "Happy Valley Tea Estate factory tour",
      "Batasia Loop & War Memorial visit",
    ],
    image:
      "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1622308644420-a7d0c3558830?auto=format&fit=crop&w=1200&q=80",
    ],
    coordinates: {
      lat: 27.041,
      lng: 88.2663,
      xPercent: 71,
      yPercent: 33,
    },
    highlights: ["Tiger Hill", "Batasia Loop", "Happy Valley Tea Estate", "Himalayan Mountaineering Institute"],
    rating: 4.8,
    reviewCount: 395,
  },
  {
    id: "meghalaya",
    name: "Meghalaya",
    state: "Meghalaya",
    region: "East & North-East",
    tagline: "Abode of Clouds & Living Root Bridges",
    description:
      "An ethereal highland realm of roaring waterfalls, crystalline waters of Umngot River at Dawki, mysterious limestone caves, and ancient bio-engineered Living Root Bridges.",
    startingPrice: 18499,
    bestTimeToVisit: "September to May",
    popularActivities: [
      "Trek to Double Decker Living Root Bridge in Cherrapunji",
      "Boating on crystal clear Umngot River in Dawki",
      "Nohkalikai Falls & Mawsmai Cave exploration",
      "Asia's cleanest village walk in Mawlynnong",
    ],
    image:
      "https://images.unsplash.com/photo-1626014303757-646654a169b2?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1626014303757-646654a169b2?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1596401057633-54a8fe8ef647?auto=format&fit=crop&w=1200&q=80",
    ],
    coordinates: {
      lat: 25.5788,
      lng: 91.8933,
      xPercent: 82,
      yPercent: 38,
    },
    highlights: ["Double Decker Root Bridge", "Dawki River", "Nohkalikai Falls", "Cherrapunji Caves"],
    rating: 4.9,
    reviewCount: 412,
  },
  {
    id: "sikkim",
    name: "Sikkim",
    state: "Sikkim",
    region: "East & North-East",
    tagline: "Sacred Glacial Lakes & Himalayan Sanctuaries",
    description:
      "A mystical Himalayan Shangri-La bordered by Bhutan and Tibet, boasting the sacred glacial waters of Tsomgo Lake, Yumthang Valley of Flowers, and Rumtek Monastery.",
    startingPrice: 16999,
    bestTimeToVisit: "March to May & October to mid-December",
    popularActivities: [
      "Tsomgo Lake & Nathula Pass border excursion",
      "Yumthang Valley hot springs & rhododendrons",
      "Rumtek Monastery cultural tour",
      "Gangtok Ropeway & MG Marg walk",
    ],
    image:
      "https://images.unsplash.com/photo-1590766940554-634a7ed41450?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1590766940554-634a7ed41450?auto=format&fit=crop&w=1200&q=80",
    ],
    coordinates: {
      lat: 27.533,
      lng: 88.5122,
      xPercent: 73,
      yPercent: 31,
    },
    highlights: ["Tsomgo Lake", "Nathula Pass", "Yumthang Valley", "Rumtek Monastery"],
    rating: 4.8,
    reviewCount: 330,
  },
  {
    id: "kaziranga",
    name: "Kaziranga",
    state: "Assam",
    region: "East & North-East",
    tagline: "UNESCO Home of the Great One-Horned Rhinoceros",
    description:
      "Spread across the floodplains of the mighty Brahmaputra River, Kaziranga shelters two-thirds of the world's great one-horned rhinoceroses, wild water buffaloes, and Royal Bengal tigers.",
    startingPrice: 14499,
    bestTimeToVisit: "November to April",
    popularActivities: [
      "Early morning elephant safari in central range",
      "Open jeep safari through tall elephant grass",
      "Brahmaputra river dolphin spotting",
      "Assam tea garden visit & Bihu dance evening",
    ],
    image:
      "https://images.unsplash.com/photo-1575550959106-5a7defe28b56?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1575550959106-5a7defe28b56?auto=format&fit=crop&w=1200&q=80",
    ],
    coordinates: {
      lat: 26.5775,
      lng: 93.1711,
      xPercent: 86,
      yPercent: 34,
    },
    highlights: ["One-Horned Rhinoceros", "Jeep Safaris", "Brahmaputra Basin", "Tea Plantations"],
    rating: 4.7,
    reviewCount: 245,
  },

  // BEACH DESTINATIONS
  {
    id: "goa",
    name: "Goa Coast",
    state: "Goa",
    region: "Beaches",
    tagline: "Sun-Kissed Beaches, Portuguese Villas & Sea Breezes",
    description:
      "From the serene turquoise coves of Palolem and golden cliffs of Vagator to centuries-old Portuguese churches of Old Goa, vibrant flea markets, and fresh seafood shacks.",
    startingPrice: 11999,
    bestTimeToVisit: "October to April",
    popularActivities: [
      "Water sports at Baga & Calangute",
      "Sunset dolphin cruise and catamaran sailing",
      "UNESCO Old Goa churches & spice plantation tour",
      "Candlelit beach shack dinner with live music",
    ],
    image:
      "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1587922546307-776227941871?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80",
    ],
    coordinates: {
      lat: 15.2993,
      lng: 74.124,
      xPercent: 32,
      yPercent: 66,
    },
    highlights: ["Palolem Beach", "Basilica of Bom Jesus", "Dudhsagar Falls", "Aguada Fort"],
    rating: 4.8,
    reviewCount: 680,
  },
  {
    id: "andaman",
    name: "Andaman Islands",
    state: "Andaman & Nicobar Islands",
    region: "Beaches",
    tagline: "Radhanagar Turquoise Waters & Coral Reefs",
    description:
      "Archipelago of jewel-like tropical islands fringed by coconut palms, blinding white sand beaches like Radhanagar, vibrant coral reefs, and history at Cellular Jail.",
    startingPrice: 24999,
    bestTimeToVisit: "October to May",
    popularActivities: [
      "Scuba diving & snorkeling at Elephant Beach",
      "Sunset at Radhanagar Beach (Asia's best beach)",
      "Sea walk & glass bottom boat ride at Havelock",
      "Sound & Light show at Cellular Jail Port Blair",
    ],
    image:
      "https://images.unsplash.com/photo-1589182373726-e4f658ab50f0?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1589182373726-e4f658ab50f0?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80",
    ],
    coordinates: {
      lat: 11.7401,
      lng: 92.6586,
      xPercent: 88,
      yPercent: 80,
    },
    highlights: ["Radhanagar Beach", "Havelock Island", "Cellular Jail", "Neil Island"],
    rating: 4.9,
    reviewCount: 495,
  },
  {
    id: "varkala",
    name: "Varkala",
    state: "Kerala",
    region: "Beaches",
    tagline: "Dramatic Red Cliffs & Arabian Sea Sunsets",
    description:
      "Where soaring red laterite cliffs plunge directly into the Arabian Sea, flanked by coconut groves, natural mineral springs, bohemian cliffside cafes, and peaceful temple beaches.",
    startingPrice: 10499,
    bestTimeToVisit: "October to March",
    popularActivities: [
      "Cliffside stroll & sunset cafe dining",
      "Surfing lessons at Black Beach",
      "Janardhanaswamy Temple visit",
      "Ayurvedic massage and yoga by the ocean",
    ],
    image:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80",
    ],
    coordinates: {
      lat: 8.7379,
      lng: 76.7163,
      xPercent: 37,
      yPercent: 92,
    },
    highlights: ["North Cliff Walk", "Papanasam Beach", "Kappil Lake", "Janardhana Temple"],
    rating: 4.7,
    reviewCount: 235,
  },
  {
    id: "lakshadweep",
    name: "Lakshadweep",
    state: "Lakshadweep",
    region: "Beaches",
    tagline: "Untouched Coral Atolls & Crystal Blue Lagoons",
    description:
      "India's pristine coral jewel: 36 emerald atolls surrounded by blinding white sands, shimmering shallow turquoise lagoons teeming with manta rays, turtles, and live coral reefs.",
    startingPrice: 29999,
    bestTimeToVisit: "October to mid-May",
    popularActivities: [
      "Snorkeling in crystal clear shallow lagoons",
      "Kayaking in turquoise waters of Bangaram",
      "Scuba diving along outer coral reef walls",
      "Glass bottom boat rides and sunset cruises",
    ],
    image:
      "https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=1200&q=80",
    ],
    coordinates: {
      lat: 10.5667,
      lng: 72.6417,
      xPercent: 26,
      yPercent: 83,
    },
    highlights: ["Bangaram Island", "Agatti Lagoon", "Kavaratti Atoll", "Coral Reef Scuba"],
    rating: 4.9,
    reviewCount: 180,
  },
];

