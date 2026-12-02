export interface AdminItineraryDay {
  day: number;
  title: string;
  description: string;
  meals?: string;
  hotel?: string;
}

export interface AdminPackageItem {
  id: string;
  slug: string;
  title: string;
  destination: string;
  destinationId: string;
  state: string;
  region: string;
  theme: string;
  durationDays: number;
  durationNights: number;
  price: number;
  originalPrice?: number | null;
  summary: string;
  description: string;
  heroImage: string;
  thumbnail: string;
  images: string[];
  itinerary: AdminItineraryDay[];
  inclusions: string[];
  exclusions: string[];
  activities: string[];
  travelType: string[];
  accommodation: string;
  transportation: string;
  meals: string;
  bestTimeToVisit: string;
  preferenceTags: string[];
  isPopular: boolean;
  popularOrder: number;
  isPublished: boolean;
  updatedAt?: string;
}

export interface AdminCustomerItem {
  id: string;
  name: string;
  phone: string;
  email: string | null;
  status: string;
  hasRecoveryCode: boolean;
  createdAt: string;
  enquiryCount: number;
  wishlistCount: number;
}

export interface AdminEnquiryItem {
  id: string;
  name: string;
  phone: string;
  email: string | null;
  destination: string | null;
  travelDate: string | null;
  guests: number | null;
  budget: string | null;
  message: string | null;
  source: string;
  status: "NEW" | "CONTACTED" | "CLOSED";
  createdAt: string;
  package?: {
    title: string;
    slug: string;
  } | null;
}

export interface AdminOverviewStats {
  totalUsers: number;
  totalPackages: number;
  publishedPackages: number;
  totalTours: number;
  publishedTours: number;
  totalDestinations: number;
  totalEnquiries: number;
  newEnquiries: number;
  activeOffers: number;
  totalMedia: number;
}
