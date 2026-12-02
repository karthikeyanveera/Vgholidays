import { TourPackage } from "./types";

export const packages: TourPackage[] = [
  {
    id: "pkg-manali-escape",
    slug: "manali-escape",
    title: "Manali Escape",
    destinationId: "manali",
    destinationName: "Manali",
    state: "Himachal Pradesh",
    region: "North India",
    duration: { days: 5, nights: 4 },
    price: 15499,
    originalPrice: 19999,
    rating: 4.8,
    reviewCount: 342,
    shortDescription:
      "Experience snow-dusted Himalayan peaks, thrilling adventures in Solang Valley, and serene evenings by the Beas River.",
    overview:
      "A quintessential Himalayan getaway crafted for mountain lovers. From navigating the high-altitude engineering marvel of Atal Tunnel to soaking in panoramic snowscapes at Rohtang Pass, enjoying thrilling paragliding flights over Solang Valley, and exploring rustic wooden temples and vibrant riverside cafes in Old Manali.",
    image:
      "/images/photo-1605649487212-47bdab064df7.webp",
    gallery: [
      "/images/photo-1605649487212-47bdab064df7.webp",
      "/images/photo-1593181629936-11c609b8db9b.webp",
      "/images/photo-1586375300773-8384e3e4916f.webp",
    ],
    theme: "Hills",
    travelType: ["Family", "Couple", "Friends", "Honeymoon"],
    accommodation: "4-Star Mountain View Resort with heated rooms and private balconies",
    transportation: "Private sanitized SUV / Sedan throughout with experienced hill driver",
    meals: "Daily buffet breakfast and gourmet multi-cuisine dinner included",
    itinerary: [
      {
        day: 1,
        title: "Arrival in Manali & Old Manali Stroll",
        description:
          "Arrive at Manali, check in to your mountain view resort, and refresh. Afternoon visit to the historic 16th-century wooden Hadimba Devi Temple amidst towering deodars. Evening free to explore the bohemian cafes and handicraft shops of Old Manali along the Beas River.",
        meals: "Dinner Included",
        hotel: "The Himalayan Pine Resort & Spa, Manali",
      },
      {
        day: 2,
        title: "Solang Valley Adventures & Atal Tunnel",
        description:
          "Full day excursion to Solang Valley. Enjoy snow activities, zorbing, ropeway cable car rides, and paragliding (optional). Drive through the world's longest highway tunnel above 10,000 feet—the Atal Tunnel—to enter the surreal Lahaul Valley at Sissu Waterfall.",
        meals: "Breakfast & Dinner Included",
        hotel: "The Himalayan Pine Resort & Spa, Manali",
      },
      {
        day: 3,
        title: "Rohtang Pass Snow Excursion",
        description:
          "Early morning scenic ascent to the legendary Rohtang Pass (3,978m). Witness breathtaking 360-degree vistas of Himalayan glaciers and snow peaks. Enjoy snow sledging, photography, and steaming hot Maggi on the mountain ridge.",
        meals: "Breakfast & Dinner Included",
        hotel: "The Himalayan Pine Resort & Spa, Manali",
      },
      {
        day: 4,
        title: "Naggar Castle Heritage & Art Gallery",
        description:
          "Drive along the river to the historic Naggar Castle, a medieval timber-and-stone fortress with panoramic valley views. Visit Nicholas Roerich Art Gallery and Tripura Sundari Temple. Evening free for Mall Road shopping.",
        meals: "Breakfast & Dinner Included",
        hotel: "The Himalayan Pine Resort & Spa, Manali",
      },
      {
        day: 5,
        title: "Jogini Waterfall Walk & Departure",
        description:
          "Short morning nature trek to Jogini Waterfall via Vashisht hot water springs. Enjoy your farewell breakfast with mountain views before transferring to Volvo stand / airport for onward journey.",
        meals: "Breakfast Included",
      },
    ],
    inclusions: [
      "4 Nights accommodation in deluxe mountain-view room",
      "Daily gourmet breakfast and chef's special dinner",
      "All transfers & sightseeing by private dedicated vehicle",
      "Green tax, toll fees, driver allowances, and parking charges",
      "Atal Tunnel and Solang Valley permits",
      "Complimentary hot chocolate on arrival",
    ],
    exclusions: [
      "Airfare / train fares to/from base city",
      "Rohtang Pass NGT permit fee & winter clothing hire",
      "Personal adventure sports charges (paragliding, skiing)",
      "Lunch and personal laundry/phone expenses",
      "GST (5%) as applicable",
    ],
    activities: [
      "Solang Valley adventure sports",
      "Atal Tunnel scenic traverse",
      "Naggar Castle heritage tour",
      "Jogini Waterfall nature trek",
      "Hadimba Temple & deodar forest walk",
    ],
    bestTimeToVisit: "October to June (Snow seekers: Dec - Feb; pleasant summer: Apr - Jun)",
    preferenceTags: ["Pure Veg friendly", "Kid-friendly", "Senior-citizen friendly"],
    unverifiedTags: ["Jain food available", "Pet-friendly"],
    fitnessLevel: "Moderate fitness",
    faqs: [
      {
        question: "Is Rohtang Pass open year-round?",
        answer:
          "Rohtang Pass is usually open from mid-May through November, subject to weather conditions and NGT permits. During winter months, snow excursions visit Solang Valley and Sissu via the Atal Tunnel.",
      },
      {
        question: "Can this package be customized for honeymooners?",
        answer:
          "Yes! We provide complimentary honeymoon inclusions like candlelit dinner, flower bed decoration, and private almond milk upon advance request.",
      },
    ],
    featured: true,
  },
  {
    id: "pkg-kerala-backwaters",
    slug: "kerala-backwater-experience",
    title: "Kerala Backwater Experience",
    destinationId: "kerala-alleppey",
    destinationName: "Alleppey & Munnar",
    state: "Kerala",
    region: "South India",
    duration: { days: 6, nights: 5 },
    price: 18999,
    originalPrice: 24500,
    rating: 4.9,
    reviewCount: 520,
    shortDescription:
      "Glide on tranquil backwater canals in a traditional luxury houseboat, and wander through misty emerald tea plantations in Munnar.",
    overview:
      "Immerse yourself in God's Own Country. This handcrafted route blends the crisp mountain air of Munnar's rolling tea carpets with the languid charm of an overnight stay on a traditional thatched-roof Kettuvallam houseboat traversing the shimmering backwaters of Alleppey.",
    image:
      "/images/photo-1602216056096-3b40cc0c9944.webp",
    gallery: [
      "/images/photo-1602216056096-3b40cc0c9944.webp",
      "/images/photo-1593693397690-362cb9666fc2.webp",
      "/images/photo-1506461883276-594a12b11cf3.webp",
    ],
    theme: "Honeymoon",
    travelType: ["Couple", "Family", "Honeymoon", "Solo"],
    accommodation: "3 Nights Premium Plantation Resort in Munnar + 1 Night Alleppey Luxury Houseboat + 1 Night Cochin Heritage Hotel",
    transportation: "Private air-conditioned Sedan/SUV throughout with English/Hindi-speaking chauffeur",
    meals: "Breakfast daily + All meals (Lunch, Evening Tea/Snacks, Dinner) during houseboat stay",
    itinerary: [
      {
        day: 1,
        title: "Cochin to Munnar – Waterfalls & Hill Drive",
        description:
          "Pickup from Cochin Airport / Ernakulam Railway Station. Scenic scenic drive towards Munnar hill station. Stop en route at Cheeyappara and Valara waterfalls amidst dense rainforest. Evening arrival and check-in to your tea estate resort.",
        meals: "Dinner Included",
        hotel: "Tea Valley Heritage Resort, Munnar",
      },
      {
        day: 2,
        title: "Munnar Tea Trails & Eravikulam Sanctuary",
        description:
          "Morning safari in Eravikulam National Park, home to the rare Nilgiri Tahr mountain goat. Later visit Tata Tea Museum for live tea processing demonstration and tasting. Afternoon visit to Mattupetty Lake and Echo Point.",
        meals: "Breakfast & Dinner Included",
        hotel: "Tea Valley Heritage Resort, Munnar",
      },
      {
        day: 3,
        title: "Spice Gardens & Top Station Vistas",
        description:
          "Visit organic cardamom and cinnamon plantations in Kumily. Ascend to Top Station on the Kerala-Tamil Nadu border for cloud-level valley vistas. Evening Kathakali dance and Kalaripayattu martial arts performance.",
        meals: "Breakfast & Dinner Included",
        hotel: "Tea Valley Heritage Resort, Munnar",
      },
      {
        day: 4,
        title: "Munnar to Alleppey – Private Houseboat Boarding",
        description:
          "Drive down to Alleppey jetty. Board your private air-conditioned luxury houseboat at noon. Welcome drink of fresh tender coconut. Cruise through palm-fringed canals, observing rural Kerala life. Enjoy authentic Kerala Sadhya lunch onboard.",
        meals: "Breakfast, Lunch, High Tea & Dinner",
        hotel: "Private Luxury Air-Conditioned Houseboat, Alleppey",
      },
      {
        day: 5,
        title: "Backwaters Sunrise & Fort Kochi Heritage",
        description:
          "Wake to birdsong on the tranquil waters. Post-breakfast disembarkation and transfer to historic Fort Kochi. Walk past iconic Chinese Fishing Nets, St. Francis Church, and Jewish Synagogue in Mattancherry.",
        meals: "Breakfast & Dinner Included",
        hotel: "Old Harbour Heritage Hotel, Fort Kochi",
      },
      {
        day: 6,
        title: "Departure from Cochin",
        description:
          "Enjoy leisurely breakfast and some souvenir shopping for Kerala spices and banana chips before airport/railway drop.",
        meals: "Breakfast Included",
      },
    ],
    inclusions: [
      "5 Nights accommodation as specified",
      "Exclusive private A/C houseboat stay with chef and captain",
      "All meals onboard houseboat (authentic local cuisine)",
      "Daily breakfast at hotels",
      "Private vehicle with fuel, parking, and toll fees",
      "Spice plantation guided tour pass",
    ],
    exclusions: [
      "Flight / train tickets",
      "Entry tickets to parks and museums",
      "Ayurvedic spa treatments",
      "GST (5%)",
    ],
    activities: [
      "Overnight luxury houseboat cruise",
      "Tea tasting at Tata Tea Museum",
      "Eravikulam wildlife spotting",
      "Fort Kochi heritage walking tour",
      "Spice garden exploration",
    ],
    bestTimeToVisit: "September to March for backwaters; June to August for lush monsoon Ayurveda",
    preferenceTags: [
      "Pure Veg friendly",
      "Jain food available",
      "Senior-citizen friendly",
      "Kid-friendly",
      "Low-altitude",
      "Wheelchair accessible",
    ],
    unverifiedTags: ["Pet-friendly"],
    fitnessLevel: "Easy fitness",
    faqs: [
      {
        question: "Is the houseboat private or shared?",
        answer:
          "The houseboat is 100% private for your booking only, complete with a dedicated captain and private chef.",
      },
      {
        question: "Can vegetarian and Jain food be prepared?",
        answer:
          "Yes, our onboard chef customizes every meal to your culinary preferences including strict vegetarian and Jain options.",
      },
    ],
    featured: true,
  },
  {
    id: "pkg-jaipur-heritage",
    slug: "jaipur-heritage-tour",
    title: "Jaipur Heritage Tour",
    destinationId: "jaipur",
    destinationName: "Jaipur",
    state: "Rajasthan",
    region: "Rajasthan",
    duration: { days: 3, nights: 2 },
    price: 9999,
    originalPrice: 13500,
    rating: 4.8,
    reviewCount: 490,
    shortDescription:
      "Step into the royal world of Maharajas with the iconic Hawa Mahal, colossal Amer Fort, and vibrant Pink City bazaars.",
    overview:
      "An enchanting short break into Rajasthan's rich royal legacy. Marvel at the intricate pink sandstone lattice of Hawa Mahal, witness astronomical wonders at UNESCO Jantar Mantar, wander Amer Fort's Sheesh Mahal mirrors, and indulge in traditional Rajasthani cuisine.",
    image:
      "/images/photo-1477587458883-47145ed94245.webp",
    gallery: [
      "/images/photo-1477587458883-47145ed94245.webp",
      "/images/photo-1599661046289-e31897846e41.webp",
      "/images/photo-1617854818583-09e7f077a156.webp",
    ],
    theme: "Heritage",
    travelType: ["Family", "Couple", "Friends", "Solo"],
    accommodation: "4-Star Royal Haveli / Heritage Palace Hotel",
    transportation: "Private air-conditioned sedan throughout with certified tourist guide",
    meals: "Daily buffet breakfast + 1 traditional Rajasthani dinner at Chokhi Dhani",
    itinerary: [
      {
        day: 1,
        title: "Arrival in Pink City & City Palace",
        description:
          "Meet and greet at Jaipur Airport / Railway Station. Check in to your heritage hotel. Visit the grand City Palace complex, Chandra Mahal, and the royal museum. Walk across to Jantar Mantar, the world's largest stone astronomical observatory. Sunset photo stop outside Hawa Mahal.",
        meals: "Dinner Included",
        hotel: "Mandawa Haveli Heritage Hotel, Jaipur",
      },
      {
        day: 2,
        title: "Amer Fort, Nahargarh & Royal Culture",
        description:
          "Morning visit to the majestic hilltop Amer Fort. Explore the breathtaking Sheesh Mahal (Hall of Mirrors) and Diwan-i-Aam. Stop at Jal Mahal floating in Man Sagar Lake. Sunset at Nahargarh Fort with bird's-eye views over the entire city. Evening cultural dinner at Chokhi Dhani ethnic village.",
        meals: "Breakfast & Cultural Dinner Included",
        hotel: "Mandawa Haveli Heritage Hotel, Jaipur",
      },
      {
        day: 3,
        title: "Bazaars Shopping & Departure",
        description:
          "Morning shopping in the ancient walled city bazaars: Johari Bazaar for silver & gemstones, Bapu Bazaar for textiles and mojris. Transfer to airport/railway station.",
        meals: "Breakfast Included",
      },
    ],
    inclusions: [
      "2 Nights stay in heritage haveli with modern amenities",
      "Buffet breakfast both days",
      "Traditional Rajasthani dinner at Chokhi Dhani",
      "Private dedicated air-conditioned vehicle",
      "Monument entry ticketing assistance",
    ],
    exclusions: [
      "Monument entry fees & camera permits",
      "Elephant / jeep ride at Amer Fort",
      "GST (5%)",
    ],
    activities: [
      "Amer Fort guided exploration",
      "Hawa Mahal photo session",
      "Jantar Mantar observatory tour",
      "Chokhi Dhani folk dance & feast",
      "Handicrafts shopping in Bapu Bazaar",
    ],
    bestTimeToVisit: "October to March (Pleasant winter sunshine)",
    preferenceTags: [
      "Pure Veg friendly",
      "Jain food available",
      "Senior-citizen friendly",
      "Kid-friendly",
      "Low-altitude",
    ],
    unverifiedTags: ["Wheelchair accessible"],
    fitnessLevel: "Easy fitness",
    faqs: [
      {
        question: "Can we extend this trip to include Udaipur or Jodhpur?",
        answer:
          "Absolutely! We offer customized Golden Triangle and Complete Rajasthan circuits seamlessly.",
      },
    ],
    featured: true,
  },
  {
    id: "pkg-goa-beach-holiday",
    slug: "goa-beach-holiday",
    title: "Goa Beach Holiday",
    destinationId: "goa",
    destinationName: "North & South Goa",
    state: "Goa",
    region: "Beaches",
    duration: { days: 4, nights: 3 },
    price: 12499,
    originalPrice: 16000,
    rating: 4.8,
    reviewCount: 680,
    shortDescription:
      "Golden sands, turquoise waters, colonial Latin quarters in Fontainhas, and unforgettable sunset cruises.",
    overview:
      "The ultimate coastal escape balancing beach relaxation with Portuguese colonial culture. Unwind on golden palm-fringed sands, experience thrilling water sports, wander the cobblestone lanes of pastel-hued Fontainhas, and dine under fairy lights at beachside shacks.",
    image:
      "/images/photo-1512343879784-a960bf40e7f2.webp",
    gallery: [
      "/images/photo-1512343879784-a960bf40e7f2.webp",
      "/images/photo-1587922546307-776227941871.webp",
      "/images/photo-1507525428034-b723cf961d3e.webp",
    ],
    theme: "Beaches",
    travelType: ["Friends", "Couple", "Family", "Solo"],
    accommodation: "4-Star Beach Resort near Calangute / Candolim with swimming pool",
    transportation: "Airport transfers + private sightseeing car",
    meals: "Daily buffet breakfast",
    itinerary: [
      {
        day: 1,
        title: "Arrival in Goa & Beach Sunset",
        description:
          "Arrive at Dabolim / Mopa Airport. Transfer to your beachfront resort. Spend the afternoon relaxing by the pool or taking your first walk along Candolim Beach. Evening welcome drink with sunset view.",
        meals: "Welcome Drink",
        hotel: "Seashell Beach Suites & Resort, Candolim",
      },
      {
        day: 2,
        title: "North Goa Beaches & Fort Aguada",
        description:
          "Visit the 17th-century Portuguese Fort Aguada with its lighthouse. Continue to Calangute, Baga, and Anjuna beaches. Optional water sports (jet ski, parasailing, banana boat). Sunset at Vagator Beach overlooking Chapora Fort.",
        meals: "Breakfast Included",
        hotel: "Seashell Beach Suites & Resort, Candolim",
      },
      {
        day: 3,
        title: "Old Goa Heritage & Mandovi Sunset Cruise",
        description:
          "Visit UNESCO World Heritage churches in Old Goa: Basilica of Bom Jesus and Sé Cathedral. Stroll the Latin Quarter of Fontainhas with Portuguese architecture. Evening 1-hour sunset cruise on Mandovi River with Goan folk dance.",
        meals: "Breakfast Included",
        hotel: "Seashell Beach Suites & Resort, Candolim",
      },
      {
        day: 4,
        title: "Leisure & Departure",
        description:
          "Morning swim and leisurely breakfast. Souvenir shopping for feni, cashews, and spices before airport transfer.",
        meals: "Breakfast Included",
      },
    ],
    inclusions: [
      "3 Nights stay in 4-star beachside resort",
      "Daily buffet breakfast",
      "Airport transfers both ways",
      "North Goa and Old Goa sightseeing in private vehicle",
      "Mandovi River sunset cruise ticket",
    ],
    exclusions: ["Flight tickets", "Water sports charges", "Personal bar expenses", "GST (5%)"],
    activities: [
      "Mandovi River sunset cruise",
      "Fontainhas heritage walk",
      "Fort Aguada exploration",
      "Beach water sports",
      "Old Goa cathedral tour",
    ],
    bestTimeToVisit: "October to April (Pleasant beach breeze and calm waters)",
    preferenceTags: [
      "Kid-friendly",
      "Low-altitude",
      "Pet-friendly",
    ],
    unverifiedTags: ["Jain food available", "Wheelchair accessible"],
    fitnessLevel: "Easy fitness",
    faqs: [
      {
        question: "Can we stay in South Goa instead?",
        answer:
          "Yes, we offer resort upgrades in South Goa (Varca, Cavelossim, Palolem) for travelers seeking peaceful secluded beaches.",
      },
    ],
    featured: true,
  },
  {
    id: "pkg-kashmir-valley",
    slug: "kashmir-valley-tour",
    title: "Kashmir Valley Tour",
    destinationId: "kashmir",
    destinationName: "Srinagar, Gulmarg & Pahalgam",
    state: "Jammu & Kashmir",
    region: "North India",
    duration: { days: 6, nights: 5 },
    price: 21999,
    originalPrice: 28500,
    rating: 4.9,
    reviewCount: 520,
    shortDescription:
      "Shikara rides on Dal Lake, snow cable cars in Gulmarg, and lush pine meadows in Pahalgam.",
    overview:
      "Experience why emperors called Kashmir 'Paradise on Earth'. Sleep in a vintage hand-carved cedarwood houseboat on Dal Lake, ride the world's second highest operating cable car in Gulmarg, and stroll along the emerald Lidder River in Pahalgam.",
    image:
      "/images/kashmir-dal-lake.jpg",
    gallery: [
      "/images/kashmir-dal-lake.jpg",
      "/images/photo-1598091383021-15ddea10925d.webp",
      "/images/photo-1595815771614-ade9d652a65d.webp",
    ],
    theme: "Honeymoon",
    travelType: ["Family", "Couple", "Honeymoon"],
    accommodation: "1 Night Super Deluxe Houseboat Dal Lake + 2 Nights Luxury Hotel Srinagar + 2 Nights Riverside Resort Pahalgam",
    transportation: "Private heating-equipped Sedan/SUV throughout with expert local driver",
    meals: "Daily buffet breakfast and authentic multi-course dinners",
    itinerary: [
      {
        day: 1,
        title: "Arrival in Srinagar & Dal Lake Houseboat",
        description:
          "Arrive at Srinagar Airport. Transfer to a hand-crafted cedarwood houseboat on Dal Lake. Enjoy a 1-hour sunset Shikara ride through floating vegetable markets and lotus blossoms. Welcome Kashmiri Kahwa tea.",
        meals: "Dinner Included",
        hotel: "Kolhai Luxury Houseboat, Dal Lake",
      },
      {
        day: 2,
        title: "Srinagar Mughal Gardens & Old City",
        description:
          "Explore the terraced Mughal gardens: Shalimar Bagh, Nishat Bagh, and Cheshma Shahi overlooking Dal Lake. Visit the hilltop Shankaracharya Temple and Jamia Masjid.",
        meals: "Breakfast & Dinner Included",
        hotel: "The Heritage Grand Hotel, Srinagar",
      },
      {
        day: 3,
        title: "Gulmarg Day Excursion – Gondola Ride",
        description:
          "Drive to Gulmarg (Meadow of Flowers). Board the Gulmarg Gondola (Phase 1 & Phase 2 up to Kongdoori and Apharwat Peak at 13,780 ft). Enjoy snowball fights and skiing amidst Himalayan grandeur.",
        meals: "Breakfast & Dinner Included",
        hotel: "The Heritage Grand Hotel, Srinagar",
      },
      {
        day: 4,
        title: "Srinagar to Pahalgam – Saffron Fields & Lidder River",
        description:
          "Drive to Pahalgam (Valley of Shepherds) through Pampore saffron fields and walnut orchards. Stop at the historic 9th-century Awantipora ruins. Check in to riverfront resort along the Lidder River.",
        meals: "Breakfast & Dinner Included",
        hotel: "Pine N Peak Resort, Pahalgam",
      },
      {
        day: 5,
        title: "Betaab Valley & Aru Valley Exploration",
        description:
          "Local union taxi excursion to Betaab Valley (named after the Bollywood film) and the alpine pastures of Aru Valley. Evening riverside walk.",
        meals: "Breakfast & Dinner Included",
        hotel: "Pine N Peak Resort, Pahalgam",
      },
      {
        day: 6,
        title: "Pahalgam to Srinagar & Departure",
        description:
          "After breakfast, transfer to Srinagar Airport for your return flight with unforgettable memories.",
        meals: "Breakfast Included",
      },
    ],
    inclusions: [
      "5 Nights accommodation (Houseboat + Hotels)",
      "Daily breakfast and gourmet dinner",
      "1-Hour sunset Shikara ride on Dal Lake",
      "Private dedicated heated vehicle throughout",
      "Toll taxes, driver charges, and parking fees",
    ],
    exclusions: [
      "Airfare",
      "Gulmarg Gondola tickets (booked on your behalf at face value)",
      "Pahalgam local union cab (Aru & Betaab Valley)",
      "GST (5%)",
    ],
    activities: [
      "Dal Lake Shikara ride",
      "Gulmarg Gondola cable car",
      "Betaab Valley exploration",
      "Mughal gardens walking tour",
      "Kashmiri saffron and pashmina shopping",
    ],
    bestTimeToVisit: "March to October for lush greenery; December to February for powdery snow",
    preferenceTags: [
      "Pure Veg friendly",
      "Kid-friendly",
      "Senior-citizen friendly",
    ],
    unverifiedTags: ["Jain food available", "Pet-friendly"],
    fitnessLevel: "Easy fitness",
    faqs: [
      {
        question: "Is Kashmir safe for families and couples?",
        answer:
          "Yes, Kashmir receives millions of domestic tourists annually. Our local team is based in Srinagar and ensures 24/7 dedicated support throughout your trip.",
      },
    ],
    featured: true,
  },
  {
    id: "pkg-ooty-coonoor",
    slug: "ooty-coonoor-retreat",
    title: "Ooty & Coonoor Retreat",
    destinationId: "ooty",
    destinationName: "Ooty & Coonoor",
    state: "Tamil Nadu",
    region: "South India",
    duration: { days: 4, nights: 3 },
    price: 11999,
    originalPrice: 15500,
    rating: 4.7,
    reviewCount: 375,
    shortDescription:
      "Blue Nilgiri hills, heritage UNESCO mountain railway, aromatic tea plantations, and cool mountain breezes.",
    overview:
      "Escape to the serene Blue Mountains. Board the heritage steam locomotive UNESCO Toy Train curling around precipitous Nilgiri gorges, walk under eucalyptus canopies, sample homemade chocolates, and admire tea terraces in Coonoor.",
    image:
      "/images/photo-1589182373726-e4f658ab50f0.webp",
    gallery: [
      "/images/photo-1589182373726-e4f658ab50f0.webp",
      "/images/photo-1516483638261-f4dbaf036963.webp",
    ],
    theme: "Family",
    travelType: ["Family", "Couple", "Friends"],
    accommodation: "3 Nights colonial-style heritage hill resort with fireplace",
    transportation: "Private vehicle from Coimbatore / Bangalore return",
    meals: "Daily buffet breakfast and dinner",
    itinerary: [
      {
        day: 1,
        title: "Coimbatore to Ooty Hill Ascent",
        description:
          "Pickup from Coimbatore Airport / Railway Station. Picturesque drive up the Nilgiri Ghat roads with 36 hairpin bends. Arrive in Ooty, check in and relax. Visit Ooty Lake for evening boating.",
        meals: "Dinner Included",
        hotel: "Savoy - IHCL SeleQtions, Ooty",
      },
      {
        day: 2,
        title: "Ooty Sightseeing & Botanical Gardens",
        description:
          "Visit the Government Botanical Gardens established in 1848, Doddabetta Peak (highest in Nilgiris at 2,637m), and the fragrant Government Rose Garden. Afternoon visit to the Tea Factory and Museum.",
        meals: "Breakfast & Dinner Included",
        hotel: "Savoy - IHCL SeleQtions, Ooty",
      },
      {
        day: 3,
        title: "Heritage Toy Train to Coonoor & Sim's Park",
        description:
          "Board the Nilgiri Mountain Railway toy train from Ooty to Coonoor. Visit Sim's Park, Dolphin's Nose viewpoint with views of Catherine Falls, and Highfield Tea Factory. Return to Ooty.",
        meals: "Breakfast & Dinner Included",
        hotel: "Savoy - IHCL SeleQtions, Ooty",
      },
      {
        day: 4,
        title: "Pykara Waterfalls & Departure",
        description:
          "Visit scenic Pykara Lake and waterfalls surrounded by Toda tribal settlements. Drive down to Coimbatore for departure.",
        meals: "Breakfast Included",
      },
    ],
    inclusions: [
      "3 Nights stay in premium heritage resort",
      "Daily breakfast and dinner",
      "All transfers & sightseeing by private car",
      "Driver beta, toll fees, and hill permits",
    ],
    exclusions: ["Train / air tickets", "Toy train tickets (subject to IRCTC slot)", "GST (5%)"],
    activities: [
      "Nilgiri Toy Train experience",
      "Doddabetta Peak panoramic viewpoint",
      "Coonoor tea gardens tour",
      "Botanical and Rose gardens stroll",
    ],
    bestTimeToVisit: "October to June (Pleasant weather throughout)",
    preferenceTags: [
      "Pure Veg friendly",
      "Jain food available",
      "Senior-citizen friendly",
      "Kid-friendly",
    ],
    unverifiedTags: ["Pet-friendly", "Wheelchair accessible"],
    fitnessLevel: "Easy fitness",
    faqs: [
      {
        question: "Is pickup available from Bangalore or Mysore?",
        answer:
          "Yes, we easily arrange private road transfers from Bangalore (approx. 7 hrs) or Mysore (approx. 3.5 hrs).",
      },
    ],
    featured: true,
  },
  {
    id: "pkg-ladakh-adventure",
    slug: "ladakh-adventure",
    title: "Ladakh Adventure",
    destinationId: "ladakh",
    destinationName: "Leh, Nubra Valley & Pangong Tso",
    state: "Ladakh",
    region: "North India",
    duration: { days: 7, nights: 6 },
    price: 31999,
    originalPrice: 39500,
    rating: 4.9,
    reviewCount: 418,
    shortDescription:
      "Cross the highest motorable passes, camp by shimmering azure Pangong Tso, and ride double-humped camels in Nubra.",
    overview:
      "The crown jewel of Himalayan expeditions. Traverse stark lunar landscapes, cross the snow-windswept Khardung La pass (17,982 ft), camp beside the surreal shifting hues of Pangong Tso, and discover ancient Buddhist monasteries chanting peace into the crisp mountain air.",
    image:
      "/images/photo-1581793745862-99fde7fa73d2.webp",
    gallery: [
      "/images/photo-1581793745862-99fde7fa73d2.webp",
      "/images/photo-1506197603052-3cc9c3a201bd.webp",
      "/images/photo-1590766940554-634a7ed41450.webp",
    ],
    theme: "Hills",
    travelType: ["Friends", "Solo", "Couple"],
    accommodation: "4 Nights Premium Hotel in Leh + 1 Night Deluxe Swiss Tent in Nubra + 1 Night Luxury Lakefront Camp at Pangong Tso",
    transportation: "Sturdy 4x4 / Innova Crysta with expert mountain driver & oxygen cylinder onboard",
    meals: "All meals included (Daily Breakfast & Dinner at all stays)",
    itinerary: [
      {
        day: 1,
        title: "Arrival in Leh & Complete Acclimatization",
        description:
          "Arrive at Kushok Bakula Rimpochee Airport Leh (11,500 ft). Transfer to hotel. Mandatory rest day for high-altitude acclimatization. Gentle evening walk to Leh Main Bazaar and Shanti Stupa for sunset.",
        meals: "Dinner Included",
        hotel: "The Grand Dragon Ladakh / Hotel Singge Palace, Leh",
      },
      {
        day: 2,
        title: "Monasteries of Indus Valley & Hall of Fame",
        description:
          "Visit the magnificent 12-storey Thiksey Monastery resembling Potala Palace. Stop at Shey Palace, Sindhu Ghat, and the Indian Army Hall of Fame museum.",
        meals: "Breakfast & Dinner Included",
        hotel: "The Grand Dragon Ladakh, Leh",
      },
      {
        day: 3,
        title: "Leh to Nubra Valley via Khardung La Pass",
        description:
          "Drive across Khardung La (17,982 ft), one of the world's highest motorable roads. Descend into Nubra Valley. Visit the giant 106-ft Maitreya Buddha statue at Diskit Monastery. Camel safari on double-humped Bactrian camels at Hunder sand dunes.",
        meals: "Breakfast & Dinner Included",
        hotel: "Mystic Meadows Luxury Camps, Nubra",
      },
      {
        day: 4,
        title: "Nubra Valley to Pangong Tso via Shyok River",
        description:
          "Dramatic drive alongside the turquoise Shyok River directly to the world-famous Pangong Tso (14,270 ft). Watch the lake change colors from turquoise to deep cobalt as sunset approaches.",
        meals: "Breakfast & Dinner Included",
        hotel: "Pangong Lakefront Deluxe Camp, Spangmik",
      },
      {
        day: 5,
        title: "Pangong Sunrise & Return to Leh via Chang La",
        description:
          "Spectacular sunrise over Pangong Lake. Drive back to Leh crossing Chang La pass (17,590 ft). Visit Hemis Monastery, the wealthiest monastery in Ladakh, en route.",
        meals: "Breakfast & Dinner Included",
        hotel: "The Grand Dragon Ladakh, Leh",
      },
      {
        day: 6,
        title: "Magnetic Hill & Sangam Confluence",
        description:
          "Excursion to the gravity-defying Magnetic Hill, Gurudwara Pathar Sahib, and the confluence of Zanskar and Indus rivers. Free evening for souvenir shopping in Leh.",
        meals: "Breakfast & Dinner Included",
        hotel: "The Grand Dragon Ladakh, Leh",
      },
      {
        day: 7,
        title: "Departure from Leh",
        description:
          "Early morning transfer to Leh Airport for your spectacular flight over snow-covered Himalayan peaks.",
        meals: "Breakfast Included",
      },
    ],
    inclusions: [
      "6 Nights accommodation (Hotels + Luxury Camps)",
      "Daily breakfast and dinner",
      "Dedicated Innova / Scorpio with oxygen kit",
      "Inner Line Permits and Wildlife fees",
      "Airport transfers",
    ],
    exclusions: [
      "Airfare to/from Leh",
      "Bactrian camel ride charges",
      "Personal medical insurance",
      "GST (5%)",
    ],
    activities: [
      "Khardung La pass traverse",
      "Pangong Tso overnight camping",
      "Nubra Valley sand dunes camel safari",
      "Thiksey Monastery morning prayer",
      "Sangam river confluence view",
    ],
    bestTimeToVisit: "May to September (Warm summer months with all passes open)",
    preferenceTags: [
      "Pure Veg friendly",
    ],
    unverifiedTags: ["Jain food available"],
    fitnessLevel: "Challenging fitness",
    faqs: [
      {
        question: "Is acclimatization strictly necessary?",
        answer:
          "Yes. We schedule Day 1 entirely for restful acclimatization, and our vehicles always carry emergency medical oxygen cylinders.",
      },
    ],
    featured: true,
  },
  {
    id: "pkg-andaman-island",
    slug: "andaman-island-escape",
    title: "Andaman Island Escape",
    destinationId: "andaman",
    destinationName: "Port Blair & Havelock Island",
    state: "Andaman & Nicobar Islands",
    region: "Beaches",
    duration: { days: 6, nights: 5 },
    price: 26999,
    originalPrice: 34000,
    rating: 4.9,
    reviewCount: 495,
    shortDescription:
      "Crystal waters of Radhanagar Beach, live coral reef snorkeling at Elephant Beach, and Cellular Jail history.",
    overview:
      "An idyllic tropical archipelago fantasy. Cruise by luxury catamaran across sapphire waters to Havelock Island, sink your toes into Asia's finest white sands at Radhanagar Beach, snorkel among rainbow corals at Elephant Beach, and discover India's freedom struggle at historic Cellular Jail.",
    image:
      "/images/photo-1589182373726-e4f658ab50f0.webp",
    gallery: [
      "/images/photo-1589182373726-e4f658ab50f0.webp",
      "/images/photo-1507525428034-b723cf961d3e.webp",
    ],
    theme: "Beaches",
    travelType: ["Honeymoon", "Family", "Couple", "Friends"],
    accommodation: "2 Nights 4-Star Hotel Port Blair + 3 Nights Luxury Beachside Cottages Havelock",
    transportation: "High-speed Makruzz / Nautika Catamaran tickets + private island vehicles",
    meals: "Daily buffet breakfast",
    itinerary: [
      {
        day: 1,
        title: "Arrival in Port Blair & Cellular Jail Light & Sound",
        description:
          "Arrive at Veer Savarkar International Airport, Port Blair. Transfer to hotel. Afternoon visit to the historic Cellular Jail. Evening witness the moving Light & Sound show narrating the story of freedom fighters.",
        meals: "Welcome Drink",
        hotel: "Symphony Samudra Beachside Resort, Port Blair",
      },
      {
        day: 2,
        title: "High-Speed Catamaran to Havelock & Radhanagar Sunset",
        description:
          "Board premium luxury catamaran (Makruzz/Green Ocean) to Havelock Island (Swaraj Dweep). Check in to beachside resort. Afternoon visit to Radhanagar Beach (Beach No. 7), rated one of Asia's finest beaches. Spectacular sunset over the turquoise Andaman Sea.",
        meals: "Breakfast Included",
        hotel: "Silver Sand Beach Resort, Havelock",
      },
      {
        day: 3,
        title: "Elephant Beach Coral Reef Snorkeling",
        description:
          "Speedboat ride to Elephant Beach. Complimentary snorkeling session with certified dive master among vibrant living coral reefs. Optional sea walk and scuba diving.",
        meals: "Breakfast Included",
        hotel: "Silver Sand Beach Resort, Havelock",
      },
      {
        day: 4,
        title: "Kalapathar Beach & Island Leisure",
        description:
          "Visit the quiet black-rock shoreline of Kalapathar Beach with turquoise waters and lush rainforest backdrop. Afternoon free to relax at resort or indulge in beachside candlelight dinner.",
        meals: "Breakfast Included",
        hotel: "Silver Sand Beach Resort, Havelock",
      },
      {
        day: 5,
        title: "Catamaran Return to Port Blair & Chidiya Tapu",
        description:
          "Morning catamaran back to Port Blair. Afternoon excursion to Chidiya Tapu (Bird Island), known for lush mangroves and the most dramatic sunset in South Andaman.",
        meals: "Breakfast Included",
        hotel: "Symphony Samudra Beachside Resort, Port Blair",
      },
      {
        day: 6,
        title: "Departure from Port Blair",
        description:
          "Leisurely breakfast before airport transfer with unforgettable island memories.",
        meals: "Breakfast Included",
      },
    ],
    inclusions: [
      "5 Nights luxury resort accommodation",
      "Daily breakfast",
      "Roundtrip luxury high-speed catamaran tickets (Makruzz / Nautika)",
      "Speedboat ride to Elephant Beach with complimentary snorkeling",
      "Cellular Jail entry and Light & Sound show tickets",
      "All private vehicle transfers on both islands",
    ],
    exclusions: ["Flight tickets", "Water sports (scuba, sea walk)", "Lunch & dinner", "GST (5%)"],
    activities: [
      "Radhanagar Beach sunset walk",
      "Elephant Beach coral reef snorkeling",
      "High-speed luxury catamaran cruise",
      "Cellular Jail Light & Sound show",
      "Chidiya Tapu sunset view",
    ],
    bestTimeToVisit: "October to May (Calm turquoise waters and clear underwater visibility)",
    preferenceTags: [
      "Pure Veg friendly",
      "Kid-friendly",
      "Low-altitude",
    ],
    unverifiedTags: ["Jain food available", "Senior-citizen friendly"],
    fitnessLevel: "Moderate fitness",
    faqs: [
      {
        question: "Do Indians need a passport or permit for Andaman?",
        answer:
          "No passport or permit is required for Indian citizens visiting Andaman; any government photo ID (Aadhaar / Voter ID / Driving License) suffices.",
      },
    ],
    featured: true,
  },
  {
    id: "pkg-sabarimala-pilgrimage",
    slug: "sabarimala-pilgrimage",
    title: "Sabarimala Pilgrimage Yatra",
    destinationId: "sabarimala",
    destinationName: "Sabarimala",
    state: "Kerala",
    region: "South India",
    duration: { days: 4, nights: 3 },
    price: 10999,
    originalPrice: 13499,
    rating: 4.9,
    reviewCount: 215,
    shortDescription:
      "A thoughtfully paced, pure-vegetarian pilgrimage circuit covering Erumely, Pamba River, and Sabarimala Sannidhanam with private transfers from Kochi or Chengannur.",
    overview:
      "Designed for devotees and families seeking an organized, calm Sabarimala yatra through the emerald Periyar Tiger Reserve hills. Travel in a private air-conditioned vehicle from Kochi or Chengannur via Erumely to Pamba base, with sattvic pure-vegetarian meals and verified stays. Please note: we assist with itinerary logistics only and do not guarantee temple darshan slots. Darshan booking rules are set by the Travancore Devaswom Board and the Kerala Police and change each season. Please verify with official sources before travel.",
    image: "/images/sabarimala-forest.jpg",
    gallery: [
      "/images/sabarimala-forest.jpg",
      "/images/sabarimala-pamba.jpg",
      "/images/sabarimala-nadappanthal.jpg",
    ],
    theme: "Heritage",
    travelType: ["Family", "Solo", "Friends"],
    accommodation:
      "Verified pure-veg pilgrim hotels in Erumely / Pathanamthitta and clean rest accommodation near Pamba base",
    transportation:
      "Private sanitized AC sedan / SUV from Kochi Airport or Chengannur Railway Station (with Nilakkal–Pamba KSRTC shuttle guidance)",
    meals:
      "Daily Pure Vegetarian & Sattvic meals (no-onion / no-garlic option available on prior request)",
    itinerary: [
      {
        day: 1,
        title: "Arrival at Kochi / Chengannur & Drive to Erumely",
        description:
          "Meet your VG Holidays driver at Cochin International Airport (COK) or Chengannur Railway Station (CNGR). Scenic drive through Kerala's rubber plantations to Erumely. Evening rest and sattvic vegetarian dinner.",
        meals: "Pure Veg Dinner Included",
        hotel: "Verified Pure-Veg Pilgrim Stay, Erumely / Pathanamthitta",
      },
      {
        day: 2,
        title: "Erumely Temple Visit, Pamba Snanam & Sannidhanam Ascent",
        description:
          "Early morning darshan at Erumely Sree Dharma Sastha Temple & Vavar Mosque heritage precinct. Drive toward Nilakkal / Pamba base (KSRTC feeder bus applies between Nilakkal and Pamba during peak Mandala-Makaravilakku season). Holy dip in the Pamba River and guided briefing before the forest hill ascent via Swami Ayyappan Road or Neelimala to Sannidhanam.",
        meals: "Pure Veg Breakfast & Dinner Included",
        hotel: "Pamba Base / Pilgrim Rest Facility (subject to seasonal TDB regulations)",
      },
      {
        day: 3,
        title: "Sannidhanam Morning Darshan & Return to Pathanamthitta",
        description:
          "Morning temple darshan subject to your valid official Travancore Devaswom Board Virtual Queue slot. Unhurried descent back to Pamba River, reconnect with your private vehicle via Nilakkal, and drive to your Pathanamthitta hotel for restful overnight stay.",
        meals: "Pure Veg Breakfast & Dinner Included",
        hotel: "Verified Family Hotel, Pathanamthitta",
      },
      {
        day: 4,
        title: "Aranmula Temple Stop & Departure",
        description:
          "After sattvic breakfast, optional peaceful stop at the historic Aranmula Parthasarathy Temple by the Pamba River before drop-off at Chengannur Railway Station or Cochin Airport.",
        meals: "Pure Veg Breakfast Included",
      },
    ],
    inclusions: [
      "3 Nights accommodation in verified pilgrim-friendly pure-veg hotels",
      "Daily sattvic pure vegetarian breakfast & dinner",
      "Private sanitized AC vehicle from Kochi / Chengannur to Nilakkal / Pamba drop point",
      "Driver allowances, tolls, green tax, and interstate/local parking charges",
      "24/7 WhatsApp yatra coordinator support for transit & packing guidance",
    ],
    exclusions: [
      "Flight or train tickets to Kochi / Trivandrum / Chengannur",
      "Official Travancore Devaswom Board Virtual Queue darshan slot booking or temple offerings (pilgrims must book on official TDB portal)",
      "Nilakkal–Pamba KSRTC shuttle tickets (seasonal) and optional Doli / porter charges",
      "Lunches, personal expenses, and GST (5%) as applicable",
    ],
    activities: [
      "Pamba River holy snanam",
      "Periyar forest hill trek to Sannidhanam",
      "Erumely Dharma Sastha heritage visit",
      "Aranmula riverside temple stop",
    ],
    bestTimeToVisit:
      "Mandala-Makaravilakku season (Mid-November to Mid-January) and monthly Masapooja openings (first 5 days of each Malayalam month)",
    preferenceTags: ["Pure Veg friendly", "Senior-citizen friendly"],
    unverifiedTags: ["Jain food available"],
    fitnessLevel: "Moderate fitness",
    faqs: [
      {
        question: "Is Sabarimala temple darshan guaranteed with this package?",
        answer:
          "No. We do not promise or sell guaranteed darshan. Darshan booking rules are set by the Travancore Devaswom Board and the Kerala Police and change each season. Please verify with official sources before travel and secure your Virtual Queue pass directly on the official TDB portal.",
      },
      {
        question: "Can senior citizens join this yatra comfortably?",
        answer:
          "Yes, our road transfers and Erumely/Pathanamthitta stays are paced gently for senior citizens. Note that the ~4.5 km steep hill path from Pamba to Sannidhanam requires moderate walking stamina; authorized doli (palanquin) services are regulated locally at Pamba.",
      },
      {
        question: "Are onion-free / garlic-free sattvic vegetarian meals provided?",
        answer:
          "Yes, all included hotel meals are 100% pure vegetarian, and sattvic no-onion/no-garlic meals can be arranged when requested at the time of enquiry.",
      },
    ],
    featured: true,
  },
];

