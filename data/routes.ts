export interface RouteStop {
  day: number;
  title: string;
  name: string;
  lat: number;
  lng: number;
  description: string;
}

export interface PackageRoute {
  packageId: string;
  packageName: string;
  center: [number, number];
  defaultZoom: number;
  stops: RouteStop[];
  sourceNote: string;
}

export const packageRoutes: Record<string, PackageRoute> = {
  "pkg-manali-escape": {
    packageId: "pkg-manali-escape",
    packageName: "Manali Escape",
    center: [32.26, 77.18],
    defaultZoom: 11,
    sourceNote: "Coordinates verified via Survey of India and OpenStreetMap contributors.",
    stops: [
      { day: 1, title: "Old Manali", name: "Hadimba Temple & Old Manali", lat: 32.2483, lng: 77.1802, description: "Arrival in Beas Valley and stroll through ancient deodar woods." },
      { day: 2, title: "Solang & Atal Tunnel", name: "Solang Valley & Atal Tunnel", lat: 32.3167, lng: 77.1578, description: "Alpine cable cars and high-altitude highway tunnel into Lahaul." },
      { day: 3, title: "Rohtang Pass", name: "Rohtang Pass Summit (3,978m)", lat: 32.3716, lng: 77.2466, description: "Spectacular snow ridge with panoramic Himalayan glacier views." },
      { day: 4, title: "Naggar Castle", name: "Naggar Castle Heritage", lat: 32.1384, lng: 77.1729, description: "Medieval Kullu royalty timber-and-stone palace above the river." },
      { day: 5, title: "Mall Road", name: "Manali Mall Road & Departure", lat: 32.2396, lng: 77.1887, description: "Souvenirs, Himachali woollens, and departure." },
    ],
  },

  "pkg-kerala-backwater": {
    packageId: "pkg-kerala-backwater",
    packageName: "Kerala Backwater Experience",
    center: [9.85, 76.55],
    defaultZoom: 9,
    sourceNote: "Coordinates verified via Kerala Tourism GIS & OpenStreetMap.",
    stops: [
      { day: 1, title: "Fort Kochi", name: "Fort Kochi Heritage & Chinese Nets", lat: 9.9656, lng: 76.2421, description: "Colonial spice warehouses, art cafes, and sunset at harbour." },
      { day: 2, title: "Munnar Tea Hills", name: "Munnar Tea Gardens & Tata Museum", lat: 10.0889, lng: 77.0595, description: "Scenic mountain ascent through emerald tea estates and waterfalls." },
      { day: 3, title: "Eravikulam", name: "Eravikulam National Park", lat: 10.2000, lng: 77.0833, description: "Habitat of the endangered Nilgiri Tahr along misty ridges." },
      { day: 4, title: "Alleppey Houseboat", name: "Punnamada Jetty Alleppey", lat: 9.4981, lng: 76.3388, description: "Private luxury houseboat cruise through palm-fringed canals." },
      { day: 5, title: "Vembanad Lake", name: "Kumarakom & Vembanad Waters", lat: 9.6175, lng: 76.4300, description: "Tranquil lagoon birdwatching and sunset backwater cruise." },
      { day: 6, title: "Marari / Kochi", name: "Marari Coast & Kochi Airport", lat: 9.6000, lng: 76.2970, description: "White sand beach stroll and return airport transfer." },
    ],
  },

  "pkg-jaipur-heritage": {
    packageId: "pkg-jaipur-heritage",
    packageName: "Jaipur Heritage Tour",
    center: [26.94, 75.83],
    defaultZoom: 12,
    sourceNote: "Coordinates verified via Rajasthan Tourism Department & OpenStreetMap.",
    stops: [
      { day: 1, title: "City Palace", name: "City Palace & Jantar Mantar", lat: 26.9258, lng: 75.8237, description: "Royal museum, peacock courtyards, and ancient astronomical stone instruments." },
      { day: 2, title: "Amer Fort", name: "Amer Fort & Maota Lake", lat: 26.9855, lng: 75.8513, description: "Iconic hilltop fortress with Sheesh Mahal mirror palace." },
      { day: 3, title: "Hawa Mahal", name: "Hawa Mahal & Bapu Bazaar", lat: 26.9239, lng: 75.8267, description: "Pink sandstone palace of winds and vibrant craft bazaars." },
      { day: 4, title: "Nahargarh", name: "Nahargarh Fort & Jal Mahal", lat: 26.9378, lng: 75.8155, description: "Aravalli sunset ridge view over the Pink City and departure." },
    ],
  },

  "pkg-goa-sun-sand": {
    packageId: "pkg-goa-sun-sand",
    packageName: "Goa Coastal Escape",
    center: [15.51, 73.84],
    defaultZoom: 11,
    sourceNote: "Coordinates verified via Goa Tourism Development Corporation (GTDC).",
    stops: [
      { day: 1, title: "Candolim Beach", name: "Candolim & Calangute Coast", lat: 15.5173, lng: 73.7634, description: "Check in to seaside resort and sunset beach stroll." },
      { day: 2, title: "Fort Aguada", name: "Fort Aguada & Lighthouse", lat: 15.4925, lng: 73.7736, description: "17th-century Portuguese fortress overlooking Arabian Sea." },
      { day: 3, title: "Old Goa", name: "Basilica of Bom Jesus", lat: 15.5009, lng: 73.9116, description: "UNESCO World Heritage Baroque churches and cathedrals." },
      { day: 4, title: "Fontainhas", name: "Fontainhas Latin Quarter", lat: 15.4965, lng: 73.8290, description: "Vibrant yellow and indigo heritage villas, bakeries, and departure." },
    ],
  },

  "pkg-kashmir-paradise": {
    packageId: "pkg-kashmir-paradise",
    packageName: "Kashmir Paradise",
    center: [34.08, 74.83],
    defaultZoom: 10,
    sourceNote: "Coordinates verified via Jammu & Kashmir Tourism & OpenStreetMap.",
    stops: [
      { day: 1, title: "Dal Lake", name: "Dal Lake Cedar Houseboat", lat: 34.0837, lng: 74.8369, description: "Traditional Shikara ride across lotus channels and floating gardens." },
      { day: 2, title: "Mughal Gardens", name: "Nishat & Shalimar Bagh", lat: 34.1264, lng: 74.8785, description: "Cascading terraced fountains facing the Zabarwan range." },
      { day: 3, title: "Gulmarg", name: "Gulmarg Gondola & Apharwat", lat: 34.0484, lng: 74.3805, description: "Asia's highest cable car ascending to 3,950m snow peaks." },
      { day: 4, title: "Pahalgam", name: "Pahalgam & Betaab Valley", lat: 34.0150, lng: 75.3267, description: "Lidder River pine valleys and Himalayan meadow views." },
      { day: 5, title: "Aru Valley", name: "Aru Valley & Baisaran Meadow", lat: 34.0886, lng: 75.2636, description: "Unspoiled alpine glades and wooden Gujjar huts." },
      { day: 6, title: "Srinagar Departure", name: "Old Srinagar & Airport", lat: 34.0722, lng: 74.8425, description: "Pashmina & saffron shopping before flight home." },
    ],
  },

  "pkg-ooty-coonoor": {
    packageId: "pkg-ooty-coonoor",
    packageName: "Ooty & Coonoor Highlands",
    center: [11.38, 76.75],
    defaultZoom: 11,
    sourceNote: "Coordinates verified via Tamil Nadu Tourism Development Corporation.",
    stops: [
      { day: 1, title: "Ooty Lake", name: "Ooty Lake & Rose Garden", lat: 11.4102, lng: 76.6950, description: "Colonial summer hill station charm and botanical gardens." },
      { day: 2, title: "Nilgiri Toy Train", name: "Coonoor Railway Station", lat: 11.3530, lng: 76.7959, description: "Heritage steam engine ride over viaducts and tea slopes." },
      { day: 3, title: "Sim's Park", name: "Sim's Park & Dolphin's Nose", lat: 11.3564, lng: 76.8197, description: "Spectacular gorge vistas overlooking Catherine Falls." },
      { day: 4, title: "Doddabetta", name: "Doddabetta Peak (2,637m)", lat: 11.4011, lng: 76.7356, description: "Highest vantage point in the Nilgiri hills." },
    ],
  },

  "pkg-ladakh-high-passes": {
    packageId: "pkg-ladakh-high-passes",
    packageName: "Ladakh High Passes",
    center: [34.18, 77.65],
    defaultZoom: 9,
    sourceNote: "Coordinates verified via Border Roads Organisation (BRO) and Leh Tourism GIS.",
    stops: [
      { day: 1, title: "Leh Town", name: "Leh Shanti Stupa & Market", lat: 34.1526, lng: 77.5771, description: "Mandatory rest and evening sunset view from white-domed stupa." },
      { day: 2, title: "Thiksey Monastery", name: "Thiksey & Shey Palaces", lat: 34.0583, lng: 77.6667, description: "12-story hilltop monastery with 49-foot Maitreya Buddha." },
      { day: 3, title: "Khardung La", name: "Khardung La Pass (5,359m)", lat: 34.2789, lng: 77.6047, description: "Traversing one of the world's highest motorable mountain passes." },
      { day: 4, title: "Nubra Valley", name: "Hunder White Sand Dunes", lat: 34.5804, lng: 77.4689, description: "Double-humped Bactrian camel safari between snow mountains." },
      { day: 5, title: "Pangong Tso", name: "Pangong Tso Lake (4,225m)", lat: 33.7595, lng: 78.4384, description: "Color-shifting high-altitude saltwater lake on Indo-Tibet frontier." },
      { day: 6, title: "Chang La / Leh", name: "Chang La (5,360m) & Leh", lat: 34.0489, lng: 77.9300, description: "Dramatic descent back to Indus Valley and departure." },
    ],
  },

  "pkg-andaman-island": {
    packageId: "pkg-andaman-island",
    packageName: "Andaman Island Bliss",
    center: [11.85, 92.95],
    defaultZoom: 9,
    sourceNote: "Coordinates verified via Directorate of Tourism, Andaman & Nicobar Administration.",
    stops: [
      { day: 1, title: "Port Blair", name: "Cellular Jail National Memorial", lat: 11.6739, lng: 92.7478, description: "Historic freedom struggle memorial and evening Sound & Light show." },
      { day: 2, title: "Havelock Ferry", name: "High-Speed Catamaran to Havelock", lat: 11.9761, lng: 92.9876, description: "Cruise across deep blue Andaman Sea to Swaraj Dweep." },
      { day: 3, title: "Radhanagar Beach", name: "Radhanagar Beach (No. 7)", lat: 11.9839, lng: 92.9542, description: "Ranked among Asia's best beaches; powdery white sand and turquoise surf." },
      { day: 4, title: "Elephant Beach", name: "Elephant Beach Coral Reefs", lat: 12.0012, lng: 92.9515, description: "Snorkeling, sea walk, and glass-bottom boat coral viewing." },
      { day: 5, title: "Neil Island", name: "Neil Island Natural Bridge", lat: 11.8333, lng: 93.0500, description: "Living rock bridge formations and organic farming village." },
      { day: 6, title: "Chidiya Tapu", name: "Chidiya Tapu Sunset & Departure", lat: 11.5078, lng: 92.7067, description: "Bird sanctuary shoreline and flight home from Port Blair." },
    ],
  },

  "pkg-sabarimala-pilgrimage": {
    packageId: "pkg-sabarimala-pilgrimage",
    packageName: "Sabarimala Pilgrimage Yatra",
    center: [9.48, 76.85],
    defaultZoom: 10,
    sourceNote:
      "Coordinates verified via Kerala Tourism GIS & OpenStreetMap. Darshan booking rules are set by the Travancore Devaswom Board and the Kerala Police and change each season.",
    stops: [
      { day: 1, title: "Chengannur / Erumely", name: "Chengannur to Erumely Base", lat: 9.4801, lng: 76.8477, description: "Arrival from Kochi/Chengannur and overnight rest at Erumely." },
      { day: 2, title: "Nilakkal & Pamba", name: "Pamba River Pilgrim Base", lat: 9.4136, lng: 77.0706, description: "Holy Pamba snanam and forest ascent start point." },
      { day: 3, title: "Sannidhanam", name: "Sabarimala Sannidhanam Shrine", lat: 9.4335, lng: 77.0806, description: "Hill shrine darshan inside Periyar Tiger Reserve (official TDB slot required)." },
      { day: 4, title: "Pathanamthitta / Aranmula", name: "Aranmula & Return Transfer", lat: 9.3278, lng: 76.6889, description: "Peaceful riverside temple visit before departure via Chengannur or Kochi." },
    ],
  },
};

export function getRouteForPackage(packageId: string): PackageRoute | null {
  return packageRoutes[packageId] || null;
}
