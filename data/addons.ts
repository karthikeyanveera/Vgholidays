export interface PackageAddon {
  id: string;
  name: string;
  category: "hotel" | "transfer" | "stay" | "adventure" | "romance" | "photography";
  price: number;
  unit: string;
  description: string;
  popular?: boolean;
}

// Global default add-on pool
export const defaultAddons: PackageAddon[] = [
  {
    id: "addon-hotel-upgrade",
    name: "5-Star Heritage / Luxury Villa Upgrade",
    category: "hotel",
    price: 6500,
    unit: "per couple / stay",
    description: "Upgrade from 4-star boutique rooms to premium 5-star heritage suites with bathtub & panoramic valley/lake view.",
    popular: true,
  },
  {
    id: "addon-transfers-crysta",
    name: "Dedicated Toyota Innova Crysta Upgrade",
    category: "transfer",
    price: 3200,
    unit: "per vehicle / circuit",
    description: "Upgrade entire road transit to an executive Toyota Innova Crysta with captain leather seats & extra luggage space.",
    popular: true,
  },
  {
    id: "addon-extra-night",
    name: "Additional Leisure Night with Breakfast",
    category: "stay",
    price: 4200,
    unit: "per room / night",
    description: "Add an extra unhurried day at your resort with leisurely buffet breakfast and late checkout up to 2:00 PM.",
  },
  {
    id: "addon-adventure-sports",
    name: "Signature Adventure Pass + HD GoPro Video",
    category: "adventure",
    price: 2900,
    unit: "per person",
    description: "Tandem paragliding in Solang, river rafting in Rishikesh, or scuba dive in Andaman with certified instructors and raw 4K footage.",
  },
  {
    id: "addon-candlelight-dinner",
    name: "Private Candlelight Dinner with Flowers & Cake",
    category: "romance",
    price: 2800,
    unit: "per couple",
    description: "Intimate table setup under the stars (or lakeside Shikara) with a 4-course chef's menu, fresh rose petal decor, and celebration cake.",
    popular: true,
  },
  {
    id: "addon-vacation-photographer",
    name: "Professional Vacation Photographer (2 Hours)",
    category: "photography",
    price: 3500,
    unit: "per session",
    description: "Dedicated local photographer accompanying you for 2 hours at iconic scenic viewpoints; includes 35 colour-corrected high-res photos.",
  },
];

// Package-specific add-ons overrides if special rates apply
export const packageSpecificAddons: Record<string, PackageAddon[]> = {
  "pkg-ladakh-high-passes": [
    {
      id: "addon-oxygen-kit",
      name: "High-Altitude Medical Oxygen Concentrator",
      category: "stay",
      price: 2200,
      unit: "per vehicle / trip",
      description: "Dedicated medical-grade portable oxygen cylinder inside your vehicle for high passes (Khardung La & Chang La).",
      popular: true,
    },
    ...defaultAddons.filter((a) => a.id !== "addon-adventure-sports"),
  ],
  "pkg-kerala-backwater": [
    {
      id: "addon-houseboat-ac",
      name: "24-Hour Premium AC Houseboat Upgrade",
      category: "hotel",
      price: 4500,
      unit: "per houseboat",
      description: "Full day & night central air-conditioning in bedroom and glass-enclosed living room on Alleppey backwaters.",
      popular: true,
    },
    ...defaultAddons,
  ],
  "pkg-andaman-island": [
    {
      id: "addon-scuba-dive",
      name: "Nemo Reef PADI Discover Scuba Dive",
      category: "adventure",
      price: 3800,
      unit: "per person",
      description: "Shore-entry scuba dive with certified PADI divemaster at Havelock Nemo Reef, including underwater video.",
      popular: true,
    },
    ...defaultAddons,
  ],
};

export function getAddonsForPackage(packageId: string): PackageAddon[] {
  return packageSpecificAddons[packageId] || defaultAddons;
}
