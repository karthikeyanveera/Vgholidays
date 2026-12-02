export interface StorySlide {
  id: string;
  image: string;
  caption: string;
  location: string;
  credit: string;
}

export interface DestinationStory {
  id: string;
  destinationId: string;
  destinationName: string;
  state: string;
  avatar: string;
  packageSlug: string;
  slides: StorySlide[];
}

export const destinationStories: DestinationStory[] = [
  {
    id: "story-kashmir",
    destinationId: "kashmir",
    destinationName: "Kashmir",
    state: "Jammu & Kashmir",
    avatar: "/images/kashmir-dal-lake.jpg",
    packageSlug: "kashmir-valley-tour",
    slides: [
      {
        id: "k-1",
        image: "/images/kashmir-dal-lake.jpg",
        location: "Dal Lake, Srinagar",
        caption: "Gliding across mirrored waters on a hand-carved cedar Shikara at golden hour.",
        credit: "Photo via Unsplash",
      },
      {
        id: "k-2",
        image: "/images/photo-1595815771614-ade9d652a65d.webp",
        location: "Gulmarg Alpine Meadows",
        caption: "Soaring into snow-crested peaks aboard the Gulmarg Gondola at 3,950 metres.",
        credit: "Photo via Unsplash",
      },
      {
        id: "k-3",
        image: "/images/photo-1598091383021-15ddea10925d.webp",
        location: "Betaab Valley, Pahalgam",
        caption: "Lush deodar riverbanks and whispering Lidder river rapids under pine ridges.",
        credit: "Photo via Unsplash",
      },
      {
        id: "k-4",
        image: "/images/photo-1548013146-72479768bada.webp",
        location: "Shikara Floating Flower Bazaar",
        caption: "Fresh water lilies, saffron kahwa, and walnut wood crafts on the lake.",
        credit: "Photo via Unsplash",
      },
    ],
  },
  {
    id: "story-rajasthan",
    destinationId: "jaipur",
    destinationName: "Jaipur",
    state: "Rajasthan",
    avatar: "/images/photo-1477587458883-47145ed94245.webp",
    packageSlug: "jaipur-heritage-tour",
    slides: [
      {
        id: "j-1",
        image: "/images/photo-1477587458883-47145ed94245.webp",
        location: "Hawa Mahal, Jaipur",
        caption: "953 intricately carved sandstone jharokhas catching the morning sun.",
        credit: "Photo via Unsplash",
      },
      {
        id: "j-2",
        image: "/images/photo-1617854818583-09e7f077a156.webp",
        location: "Amer Fort Ramparts",
        caption: "Hilltop Rajput fortress reflected across the calm waters of Maota Lake.",
        credit: "Photo via Unsplash",
      },
      {
        id: "j-3",
        image: "/images/photo-1599661046289-e31897846e41.webp",
        location: "City Palace Courtyards",
        caption: "Peacock gates, royal armouries, and centuries of living Rajput architecture.",
        credit: "Photo via Unsplash",
      },
      {
        id: "j-4",
        image: "/images/photo-1571536802807-30451e3955d8.webp",
        location: "Jal Mahal Palace",
        caption: "A floating red sandstone palace resting serene in the middle of Man Sagar Lake.",
        credit: "Photo via Unsplash",
      },
    ],
  },
  {
    id: "story-kerala",
    destinationId: "kerala-alleppey",
    destinationName: "Kerala",
    state: "Kerala",
    avatar: "/images/photo-1602216056096-3b40cc0c9944.webp",
    packageSlug: "kerala-backwater-experience",
    slides: [
      {
        id: "kl-1",
        image: "/images/photo-1602216056096-3b40cc0c9944.webp",
        location: "Alleppey Backwaters",
        caption: "Slow-paced luxury houseboat cruising through palm-shaded village canals.",
        credit: "Photo via Unsplash",
      },
      {
        id: "kl-2",
        image: "/images/photo-1593693397690-362cb9666fc2.webp",
        location: "Munnar Tea Plantations",
        caption: "Rolling emerald carpet of tea bushes stretching across the Western Ghats.",
        credit: "Photo via Unsplash",
      },
      {
        id: "kl-3",
        image: "/images/photo-1506461883276-594a12b11cf3.webp",
        location: "Fort Kochi Harbour",
        caption: "Historic Chinese fishing nets silhouetted against the Arabian Sea sunset.",
        credit: "Photo via Unsplash",
      },
      {
        id: "kl-4",
        image: "/images/photo-1512343879784-a960bf40e7f2.webp",
        location: "Varkala Cliff Shoreline",
        caption: "Red laterite cliffs meeting golden sands and turquoise coastal surf.",
        credit: "Photo via Unsplash",
      },
    ],
  },
  {
    id: "story-ladakh",
    destinationId: "ladakh",
    destinationName: "Ladakh",
    state: "Ladakh",
    avatar: "/images/photo-1581793745862-99fde7fa73d2.webp",
    packageSlug: "ladakh-adventure",
    slides: [
      {
        id: "ld-1",
        image: "/images/photo-1581793745862-99fde7fa73d2.webp",
        location: "Pangong Tso Lake",
        caption: "A 134-km long high-altitude saltwater lake shifting between shades of deep blue and turquoise.",
        credit: "Photo via Unsplash",
      },
      {
        id: "ld-2",
        image: "/images/photo-1506197603052-3cc9c3a201bd.webp",
        location: "Nubra Valley White Dunes",
        caption: "High-altitude desert dunes of Hunder framed by snow-clad Karakoram peaks.",
        credit: "Photo via Unsplash",
      },
      {
        id: "ld-3",
        image: "/images/photo-1626621341517-bbf3d9990a23.webp",
        location: "Thiksey Monastery",
        caption: "12-tiered whitewashed monastery rising majestically above the Indus Valley.",
        credit: "Photo via Unsplash",
      },
      {
        id: "ld-4",
        image: "/images/photo-1578328819058-b69f3a3b0f6b.webp",
        location: "Khardung La Summit",
        caption: "Standing atop one of the highest motorable mountain passes on Earth at 17,582 ft.",
        credit: "Photo via Unsplash",
      },
    ],
  },
  {
    id: "story-andaman",
    destinationId: "andaman",
    destinationName: "Andaman",
    state: "Andaman & Nicobar",
    avatar: "/images/photo-1589308078059-be1415eab4c3.webp",
    packageSlug: "andaman-island-escape",
    slides: [
      {
        id: "an-1",
        image: "/images/photo-1589308078059-be1415eab4c3.webp",
        location: "Radhanagar Beach, Havelock",
        caption: "Powder-soft white sands and crystal clear turquoise waters at sunset.",
        credit: "Photo via Unsplash",
      },
      {
        id: "an-2",
        image: "/images/photo-1544551763-46a013bb70d5.webp",
        location: "Elephant Beach Coral Reef",
        caption: "Pristine coral gardens alive with vibrant clownfish and marine life.",
        credit: "Photo via Unsplash",
      },
      {
        id: "an-3",
        image: "/images/photo-1507525428034-b723cf961d3e.webp",
        location: "Neil Island Natural Bridge",
        caption: "Living sea-carved rock arch formations facing the open Bay of Bengal.",
        credit: "Photo via Unsplash",
      },
      {
        id: "an-4",
        image: "/images/photo-1519046904884-53103b34b206.webp",
        location: "Kalapathar Beach",
        caption: "Black volcanic boulders contrasted against bright aqua surf and tropical jungle.",
        credit: "Photo via Unsplash",
      },
    ],
  },
];
