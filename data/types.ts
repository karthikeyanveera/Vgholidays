export type Region =
  | "North India"
  | "Rajasthan"
  | "South India"
  | "East & North-East"
  | "Beaches";

export type TravelType = "Family" | "Couple" | "Friends" | "Solo" | "Honeymoon";

export type ThemeType =
  | "Hills"
  | "Hill Station"
  | "Pilgrimage"
  | "Beaches"
  | "Heritage"
  | "Wildlife"
  | "Honeymoon"
  | "Family"
  | "Group Tour";

export type TravellerPreferenceTag =
  | "Pure Veg friendly"
  | "Jain food available"
  | "Senior-citizen friendly"
  | "Kid-friendly"
  | "Pet-friendly"
  | "Wheelchair accessible"
  | "Low-altitude";

export type FitnessLevel = "Easy fitness" | "Moderate fitness" | "Challenging fitness";

export interface HowToReach {
  airport: {
    name: string;
    code: string;
    distance: string;
    approxTime: string;
  };
  railway: {
    name: string;
    code: string;
    distance: string;
    approxTime: string;
  };
  road: {
    route: string;
    condition: string;
    approxTime: string;
  };
  sourceNote?: string;
}

export interface Destination {
  id: string;
  name: string;
  state: string;
  region: Region;
  tagline: string;
  description: string;
  startingPrice: number;
  bestTimeToVisit: string;
  popularActivities: string[];
  image: string;
  gallery: string[];
  coordinates: {
    lat: number;
    lng: number;
    xPercent?: number; // for SVG / visual pin positioning
    yPercent?: number;
  };
  highlights: string[];
  rating: number;
  reviewCount: number;
  howToReach?: HowToReach;
}

export interface PackageItineraryDay {
  day: number;
  title: string;
  description: string;
  meals: string;
  hotel?: string;
}

export interface TourPackage {
  id: string;
  slug: string;
  title: string;
  destinationId: string;
  destinationName: string;
  state: string;
  region: Region;
  duration: {
    days: number;
    nights: number;
  };
  price: number;
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  shortDescription: string;
  overview: string;
  image: string;
  gallery: string[];
  theme: ThemeType;
  travelType: TravelType[];
  accommodation: string;
  transportation: string;
  meals: string;
  itinerary: PackageItineraryDay[];
  inclusions: string[];
  exclusions: string[];
  activities: string[];
  bestTimeToVisit: string;
  preferenceTags: TravellerPreferenceTag[];
  unverifiedTags?: TravellerPreferenceTag[];
  fitnessLevel: FitnessLevel;
  faqs: {
    question: string;
    answer: string;
  }[];
  featured?: boolean;
}

export interface ThemeCategory {
  id: string;
  name: ThemeType;
  slug: string;
  image: string;
  tagline: string;
  description: string;
  packageCount: number;
  color: string;
}

export interface SpecialOffer {
  id: string;
  title: string;
  badge: string;
  discount: string;
  description: string;
  image: string;
  validUntil: string;
  promoCode: string;
  perks: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  location: string;
  packageTaken: string;
  rating: number;
  review: string;
  date: string;
  avatar: string;
  verified: boolean;
}

export interface FAQItem {
  question: string;
  answer: string;
  category?: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  destination: string;
  region: string;
  category: "Mountains" | "Beaches" | "Heritage" | "Backwaters" | "Wildlife" | "Culture";
  image: string;
  caption: string;
}

