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
    howToReach: {
      "airport": {
            "name": "Bhuntar Kullu-Manali Airport",
            "code": "KUU",
            "distance": "50 km",
            "approxTime": "~1.5 to 2 hrs"
      },
      "railway": {
            "name": "Chandigarh Junction",
            "code": "CDG",
            "distance": "310 km",
            "approxTime": "~7 to 8 hrs"
      },
      "road": {
            "route": "NH 21 / Kiratpur-Nerchowk Expressway via Mandi & Kullu",
            "condition": "Paved 4-lane expressway and mountain highway",
            "approxTime": "~7 hrs from Chandigarh"
      },
      "sourceNote": "Approximate drive times subject to weather and seasonal Rohtang traffic."
},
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
    howToReach: {
      "airport": {
            "name": "Sheikh ul-Alam International Airport, Srinagar",
            "code": "SXR",
            "distance": "14 km",
            "approxTime": "~30 mins to Dal Lake"
      },
      "railway": {
            "name": "Jammu Tawi Railway Station",
            "code": "JAT",
            "distance": "260 km",
            "approxTime": "~5.5 hrs via Banihal Tunnel"
      },
      "road": {
            "route": "NH 44 via Chenani-Nashri and Qazigund Tunnel",
            "condition": "Modern multi-lane all-weather highway",
            "approxTime": "~5 hrs from Jammu"
      },
      "sourceNote": "Approximate times. Verify road status during heavy snowfall."
},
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
    howToReach: {
      "airport": {
            "name": "Kushok Bakula Rimpochee Airport, Leh",
            "code": "IXL",
            "distance": "4 km",
            "approxTime": "~15 mins to Leh Main Market"
      },
      "railway": {
            "name": "Jammu Tawi Railway Station",
            "code": "JAT",
            "distance": "700 km",
            "approxTime": "Multi-day transit via Srinagar"
      },
      "road": {
            "route": "Manali-Leh Highway (NH 3) or Srinagar-Leh Highway (NH 1)",
            "condition": "High-altitude mountain passes (May to Oct only)",
            "approxTime": "~2 days scenic transit"
      },
      "sourceNote": "Approximate seasonal access. Mandatory 48-hr acclimatization recommended."
},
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
    howToReach: {
      "airport": {
            "name": "Shimla Jubbarhatti Airport / Chandigarh IXC",
            "code": "SLV",
            "distance": "22 km / 120 km",
            "approxTime": "~1 hr / ~3.5 hrs"
      },
      "railway": {
            "name": "Kalka Railway Station (connects to UNESCO Toy Train)",
            "code": "KLK",
            "distance": "90 km",
            "approxTime": "~2.5 hrs by car, 5 hrs by Toy Train"
      },
      "road": {
            "route": "Himalayan Expressway (NH 5) via Kalka & Solan",
            "condition": "Smooth 4-lane divided highway",
            "approxTime": "~3.5 hrs from Chandigarh"
      },
      "sourceNote": "Approximate travel times."
},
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
      "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1200&q=80",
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
    howToReach: {
      "airport": {
            "name": "Dehradun Jolly Grant Airport",
            "code": "DED",
            "distance": "21 km",
            "approxTime": "~35 mins"
      },
      "railway": {
            "name": "Yog Nagari Rishikesh / Haridwar Junction",
            "code": "YNRK",
            "distance": "4 km / 25 km",
            "approxTime": "~15 mins / ~45 mins"
      },
      "road": {
            "route": "Delhi-Meerut Expressway & NH 58 via Haridwar",
            "condition": "Fast multi-lane expressway",
            "approxTime": "~4.5 hrs from Delhi NCR"
      },
      "sourceNote": "Approximate travel times."
},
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
      "https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=1200&q=80",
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
    howToReach: {
      "airport": {
            "name": "Jaipur International Airport, Sanganer",
            "code": "JAI",
            "distance": "13 km",
            "approxTime": "~25 mins to City Centre"
      },
      "railway": {
            "name": "Jaipur Junction Railway Station",
            "code": "JP",
            "distance": "3 km",
            "approxTime": "~10 mins (Daily Vande Bharat & Shatabdi)"
      },
      "road": {
            "route": "Delhi-Mumbai Expressway (NE4) or NH 48",
            "condition": "World-class 8-lane expressway",
            "approxTime": "~3.5 hrs from Delhi"
      },
      "sourceNote": "Approximate highway driving time."
},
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
      "https://images.unsplash.com/photo-1615836245337-f5b9b2303f10?auto=format&fit=crop&w=1200&q=80",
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
    howToReach: {
      "airport": {
            "name": "Maharana Pratap Airport, Dabok",
            "code": "UDR",
            "distance": "22 km",
            "approxTime": "~40 mins to Lake Pichola"
      },
      "railway": {
            "name": "Udaipur City Railway Station",
            "code": "UDZ",
            "distance": "3 km",
            "approxTime": "~10 mins"
      },
      "road": {
            "route": "NH 48 / NH 58 connecting Jaipur & Ahmedabad",
            "condition": "Smooth 4-lane divided corridor",
            "approxTime": "~4.5 hrs from Ahmedabad, 6 hrs from Jaipur"
      },
      "sourceNote": "Approximate times."
},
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
    howToReach: {
      "airport": {
            "name": "Jaisalmer Airport / Jodhpur Airport",
            "code": "JSA",
            "distance": "15 km / 285 km",
            "approxTime": "~25 mins / ~4.5 hrs"
      },
      "railway": {
            "name": "Jaisalmer Railway Station",
            "code": "JSM",
            "distance": "2 km",
            "approxTime": "~5 mins to Fort"
      },
      "road": {
            "route": "NH 11 via Jodhpur & Pokhran",
            "condition": "Scenic paved desert highway",
            "approxTime": "~4.5 hrs from Jodhpur"
      },
      "sourceNote": "Approximate drive times."
},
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
      "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=1200&q=80",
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
    howToReach: {
      "airport": {
            "name": "Jodhpur Civil Airport",
            "code": "JDH",
            "distance": "5 km",
            "approxTime": "~15 mins"
      },
      "railway": {
            "name": "Jodhpur Junction",
            "code": "JU",
            "distance": "2 km",
            "approxTime": "~10 mins to Mehrangarh"
      },
      "road": {
            "route": "NH 62 & NH 25 connecting Jaipur & Udaipur",
            "condition": "Paved 4-lane highway",
            "approxTime": "~5.5 hrs from Jaipur"
      },
      "sourceNote": "Approximate times."
},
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
    howToReach: {
      "airport": {
            "name": "Cochin International Airport",
            "code": "COK",
            "distance": "85 km",
            "approxTime": "~2.5 hrs"
      },
      "railway": {
            "name": "Alappuzha Railway Station",
            "code": "ALLP",
            "distance": "4 km",
            "approxTime": "~10 mins to Finishing Point Jetty"
      },
      "road": {
            "route": "NH 66 Coastal Highway connecting Kochi & Alleppey",
            "condition": "Paved coastal highway",
            "approxTime": "~1.5 hrs from Kochi"
      },
      "sourceNote": "Approximate road transit times."
},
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
    howToReach: {
      "airport": {
            "name": "Cochin International Airport",
            "code": "COK",
            "distance": "110 km",
            "approxTime": "~3.5 to 4 hrs"
      },
      "railway": {
            "name": "Aluva Railway Station / Ernakulam Junction",
            "code": "AWY",
            "distance": "110 km / 130 km",
            "approxTime": "~3.5 to 4 hrs"
      },
      "road": {
            "route": "Kochi-Dhanushkodi National Highway (NH 85)",
            "condition": "Scenic mountain ghat road via waterfalls",
            "approxTime": "~3.5 hrs from Kochi"
      },
      "sourceNote": "Approximate ghat road times."
},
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
      "https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&w=1200&q=80",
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
    howToReach: {
      "airport": {
            "name": "Coimbatore International Airport",
            "code": "CJB",
            "distance": "88 km",
            "approxTime": "~3 hrs"
      },
      "railway": {
            "name": "Mettupalayam (connects to Nilgiri Toy Train)",
            "code": "MTP",
            "distance": "52 km",
            "approxTime": "~1.5 hrs by car / 4.5 hrs by Toy Train"
      },
      "road": {
            "route": "NH 181 via Mettupalayam or Mysore-Bandipur route",
            "condition": "Lush forest ghat road (36 hairpin bends)",
            "approxTime": "~3 hrs from Coimbatore / 6 hrs from Bangalore"
      },
      "sourceNote": "Approximate times. Note night traffic ban in Bandipur/Mudumalai."
},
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
      "https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&w=1200&q=80",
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
    howToReach: {
      "airport": {
            "name": "Kannur International Airport / Mangalore IXE",
            "code": "CNN",
            "distance": "90 km / 140 km",
            "approxTime": "~2.5 hrs / ~3.5 hrs"
      },
      "railway": {
            "name": "Mysore Junction",
            "code": "MYS",
            "distance": "120 km",
            "approxTime": "~2.5 hrs"
      },
      "road": {
            "route": "Bangalore-Mysore Expressway & NH 275",
            "condition": "Fast expressway + coffee plantation highway",
            "approxTime": "~5.5 hrs from Bangalore"
      },
      "sourceNote": "Approximate drive times."
},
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
      "https://images.unsplash.com/photo-1620766182966-c6eb5ed2b788?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1620766182966-c6eb5ed2b788?auto=format&fit=crop&w=1200&q=80",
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
    howToReach: {
      "airport": {
            "name": "Jindal Vijayanagar Toranagallu / Hubballi HBX",
            "code": "VDY",
            "distance": "38 km / 140 km",
            "approxTime": "~50 mins / ~3 hrs"
      },
      "railway": {
            "name": "Hosapete Junction Railway Station",
            "code": "HPT",
            "distance": "13 km",
            "approxTime": "~20 mins to Temple Zone"
      },
      "road": {
            "route": "NH 50 & NH 67 connecting Bangalore & Hubballi",
            "condition": "Paved 4-lane corridor",
            "approxTime": "~6 hrs from Bangalore"
      },
      "sourceNote": "Approximate road times."
},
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
    howToReach: {
      "airport": {
            "name": "Trivandrum International Airport",
            "code": "TRV",
            "distance": "90 km",
            "approxTime": "~2.5 hrs"
      },
      "railway": {
            "name": "Kanyakumari Railway Station",
            "code": "CAPE",
            "distance": "1 km",
            "approxTime": "~5 mins to Sunrise View Point"
      },
      "road": {
            "route": "NH 44 (North-South Corridor terminus) & NH 66",
            "condition": "Multi-lane coastal highway",
            "approxTime": "~2.5 hrs from Trivandrum"
      },
      "sourceNote": "Approximate travel times."
},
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
      "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1200&q=80",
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
    howToReach: {
      "airport": {
            "name": "Bagdogra Airport, Siliguri",
            "code": "IXB",
            "distance": "70 km",
            "approxTime": "~3 hrs"
      },
      "railway": {
            "name": "New Jalpaiguri Junction (NJP)",
            "code": "NJP",
            "distance": "73 km",
            "approxTime": "~3.5 hrs by road / 7 hrs by DHR Toy Train"
      },
      "road": {
            "route": "Rohini Road or Hill Cart Road (NH 110)",
            "condition": "Scenic pine forest mountain ascent",
            "approxTime": "~3 hrs from Siliguri"
      },
      "sourceNote": "Approximate mountain drive times."
},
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
      "https://images.unsplash.com/photo-1596401057633-54a8fe8ef647?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1596401057633-54a8fe8ef647?auto=format&fit=crop&w=1200&q=80",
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
    howToReach: {
      "airport": {
            "name": "Umroi Airport Shillong / Guwahati GAU",
            "code": "SHL",
            "distance": "30 km / 120 km",
            "approxTime": "~1 hr / ~3 hrs"
      },
      "railway": {
            "name": "Guwahati Railway Station",
            "code": "GHY",
            "distance": "100 km",
            "approxTime": "~2.5 to 3 hrs"
      },
      "road": {
            "route": "Guwahati-Shillong 4-Lane Expressway (NH 6)",
            "condition": "Smooth 4-lane scenic expressway via Umiam Lake",
            "approxTime": "~2.5 hrs from Guwahati"
      },
      "sourceNote": "Approximate transit times."
},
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
    howToReach: {
      "airport": {
            "name": "Pakyong Airport / Bagdogra Airport IXB",
            "code": "PYG",
            "distance": "30 km / 125 km",
            "approxTime": "~1.5 hrs / ~4.5 hrs"
      },
      "railway": {
            "name": "New Jalpaiguri Junction",
            "code": "NJP",
            "distance": "120 km",
            "approxTime": "~4.5 hrs"
      },
      "road": {
            "route": "NH 10 along the scenic Teesta River Valley",
            "condition": "Mountain highway with border checkpost at Rangpo",
            "approxTime": "~4.5 hrs from Siliguri"
      },
      "sourceNote": "Approximate drive times. Subject to monsoon conditions."
},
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
    howToReach: {
      "airport": {
            "name": "Jorhat Airport / Guwahati Airport GAU",
            "code": "JRH",
            "distance": "95 km / 220 km",
            "approxTime": "~2 hrs / ~4.5 hrs"
      },
      "railway": {
            "name": "Furkating Junction / Jakhalabandha",
            "code": "FKG",
            "distance": "75 km / 45 km",
            "approxTime": "~1.5 hrs / ~1 hr"
      },
      "road": {
            "route": "Asian Highway 1 / NH 715 parallel to Brahmaputra",
            "condition": "Scenic paved highway",
            "approxTime": "~4.5 hrs from Guwahati"
      },
      "sourceNote": "Approximate road times."
},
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
    howToReach: {
      "airport": {
            "name": "Manohar Airport Mopa (GOX) / Dabolim (GOI)",
            "code": "GOX",
            "distance": "30 km (North) / 25 km (South)",
            "approxTime": "~40 mins"
      },
      "railway": {
            "name": "Madgaon (MAO) / Thivim (THVM)",
            "code": "MAO",
            "distance": "Centrally located",
            "approxTime": "~20 to 30 mins"
      },
      "road": {
            "route": "NH 66 Coastal Corridor & NH 748 via Chorla Ghats",
            "condition": "Modern multi-lane highway",
            "approxTime": "~10 hrs from Mumbai / 11 hrs from Bangalore"
      },
      "sourceNote": "Approximate transit times."
},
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
    howToReach: {
      "airport": {
            "name": "Veer Savarkar International Airport, Port Blair",
            "code": "IXZ",
            "distance": "3 km",
            "approxTime": "~10 mins to city hotels"
      },
      "railway": {
            "name": "No Railway Access",
            "code": "N/A",
            "distance": "Island Territory",
            "approxTime": "Access strictly by commercial flights"
      },
      "road": {
            "route": "Andaman Trunk Road (NH 4) & Inter-island Catamarans",
            "condition": "High-speed Makruzz/Green Ocean catamarans to Havelock & Neil",
            "approxTime": "~1.5 to 2 hrs by sea"
      },
      "sourceNote": "Approximate catamaran times. Strict flight or ship access only."
},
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
    howToReach: {
      "airport": {
            "name": "Trivandrum International Airport",
            "code": "TRV",
            "distance": "45 km",
            "approxTime": "~1 hr 15 mins"
      },
      "railway": {
            "name": "Varkala Sivagiri Railway Station",
            "code": "VAK",
            "distance": "3 km",
            "approxTime": "~10 mins to North Cliff"
      },
      "road": {
            "route": "NH 66 Coastal Highway via Attingal",
            "condition": "Paved coastal road",
            "approxTime": "~1.2 hrs from Trivandrum"
      },
      "sourceNote": "Approximate transit times."
},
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
    howToReach: {
      "airport": {
            "name": "Agatti Island Airport (ATR flights from Kochi)",
            "code": "AGX",
            "distance": "Island runway",
            "approxTime": "~1 hr 20 mins flight from Kochi"
      },
      "railway": {
            "name": "No Railway Access (Mainland: Ernakulam ERS)",
            "code": "N/A",
            "distance": "400 km off mainland",
            "approxTime": "Connect via Kochi flights"
      },
      "road": {
            "route": "Inter-island Speedboats & Government Passenger Ferries",
            "condition": "Lagoon waters and coral boat transfers",
            "approxTime": "~45 mins to Bangaram Atoll"
      },
      "sourceNote": "Approximate boat times. Mandatory Lakshadweep entry permit required."
},
  },
];

