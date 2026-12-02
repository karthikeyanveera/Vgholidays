import { faqs as defaultFaqs } from "@/data/faq";

export interface MarqueeDestinationItem {
  name: string;
  state: string;
  slug: string;
  defaultPackageSlug?: string;
}

export interface HomepageBanner {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  ctaLabel: string;
  ctaHref: string;
  isActive: boolean;
}

export interface HomepageSectionConfig {
  id:
    | "stories"
    | "marquee"
    | "explorer"
    | "horizontal"
    | "finder"
    | "seasonal"
    | "popular"
    | "themes"
    | "offers"
    | "gallery"
    | "map"
    | "whyChooseUs"
    | "testimonials"
    | "about"
    | "enquiry"
    | "faq";
  label: string;
  visible: boolean;
  order: number;
}

export interface HomepageConfig {
  heroPill: string;
  heroTitle: string;
  heroSubtitle: string;
  heroImage: string;
  heroCtaPrimaryLabel: string;
  heroCtaPrimaryHref?: string;
  heroCtaSecondaryLabel: string;
  announcementEnabled: boolean;
  announcementText: string;
  announcementHref?: string;
  banners: HomepageBanner[];
  marqueeDestinations: MarqueeDestinationItem[];
  sections: HomepageSectionConfig[];
}

export interface WebsiteContent {
  about: {
    badge: string;
    headline: string;
    subheadline: string;
    heroImage: string;
    paragraph1: string;
    paragraph2: string;
    principles: string[];
  };
  contact: {
    badge: string;
    headline: string;
    subheadline: string;
    deskNote: string;
  };
  privacyPolicy: {
    lastUpdated: string;
    title: string;
    sections: { heading: string; body: string }[];
  };
  termsAndConditions: {
    lastUpdated: string;
    title: string;
    sections: { heading: string; body: string }[];
  };
  faqs: { question: string; answer: string }[];
}

export const DEFAULT_HOMEPAGE_CONFIG: HomepageConfig = {
  heroPill: "Handcrafted Domestic Tours • Authentic India Explorations",
  heroTitle: "Discover every shade of India.",
  heroSubtitle:
    "From peaceful mountain escapes to beautiful beaches, discover unforgettable journeys with VG Holidays.",
  heroImage: "/images/kashmir-dal-lake.jpg",
  heroCtaPrimaryLabel: "Plan Your Journey",
  heroCtaSecondaryLabel: "Explore Packages",
  announcementEnabled: false,
  announcementText:
    "2026 Sabarimala, Winter Kashmir & Rajasthan bookings are now open — message us on WhatsApp for custom dates.",
  announcementHref: "/packages",
  marqueeDestinations: [
    {
      name: "Sabarimala",
      state: "Pilgrimage · Kerala",
      slug: "sabarimala",
      defaultPackageSlug: "sabarimala-pilgrimage",
    },
    {
      name: "Manali",
      state: "Himachal",
      slug: "manali",
      defaultPackageSlug: "manali-escape",
    },
    {
      name: "Jaipur",
      state: "Rajasthan",
      slug: "jaipur",
      defaultPackageSlug: "jaipur-heritage-tour",
    },
    {
      name: "Kerala",
      state: "God's Own Country",
      slug: "kerala-alleppey",
      defaultPackageSlug: "kerala-backwater-experience",
    },
    {
      name: "Goa",
      state: "Coastal Haven",
      slug: "goa",
      defaultPackageSlug: "goa-beach-holiday",
    },
    {
      name: "Ladakh",
      state: "High Himalayas",
      slug: "ladakh",
      defaultPackageSlug: "ladakh-adventure",
    },
    { name: "Udaipur", state: "City of Lakes", slug: "udaipur" },
    { name: "Darjeeling", state: "Tea Gardens", slug: "darjeeling" },
    {
      name: "Andaman",
      state: "Coral Islands",
      slug: "andaman",
      defaultPackageSlug: "andaman-island-escape",
    },
    {
      name: "Ooty",
      state: "Nilgiri Hills",
      slug: "ooty",
      defaultPackageSlug: "ooty-coonoor-retreat",
    },
    { name: "Munnar", state: "Emerald Slopes", slug: "munnar" },
  ],
  banners: [
    {
      id: "banner-sabarimala",
      title: "Sabarimala Pilgrimage Yatra 2026",
      subtitle:
        "Pure-veg sattvic meals, private AC vehicles & calm logistics via Erumely & Pamba.",
      image: "/images/sabarimala-forest.jpg",
      ctaLabel: "View Yatra Details",
      ctaHref: "/packages/sabarimala-pilgrimage",
      isActive: true,
    },
    {
      id: "banner-kashmir",
      title: "Kashmir Dal Lake & Gulmarg Snow Escape",
      subtitle: "Handpicked cedar houseboats, Shikara sunsets, and Gondola circuits.",
      image: "/images/kashmir-dal-lake.jpg",
      ctaLabel: "Explore Kashmir",
      ctaHref: "/packages/kashmir-valley-tour",
      isActive: true,
    },
  ],
  sections: [
    { id: "stories", label: "Destination Stories Bar", visible: true, order: 1 },
    { id: "marquee", label: "Destination Marquee", visible: true, order: 2 },
    { id: "explorer", label: "Interactive Destination Explorer", visible: true, order: 3 },
    { id: "horizontal", label: "Destination Storytelling Strip", visible: true, order: 4 },
    { id: "finder", label: "Smart Trip Finder", visible: true, order: 5 },
    { id: "seasonal", label: "Seasonal Spotlight", visible: true, order: 6 },
    { id: "popular", label: "Popular Tour Packages", visible: true, order: 7 },
    { id: "themes", label: "Holiday Themes", visible: true, order: 8 },
    { id: "offers", label: "Special Offers & Discounts", visible: true, order: 9 },
    { id: "gallery", label: "Travel Inspiration Gallery", visible: true, order: 10 },
    { id: "map", label: "Interactive India Map", visible: true, order: 11 },
    { id: "whyChooseUs", label: "Why Choose VG Holidays", visible: true, order: 12 },
    { id: "testimonials", label: "Guest Experiences", visible: true, order: 13 },
    { id: "about", label: "About VG Holidays Section", visible: true, order: 14 },
    { id: "enquiry", label: "Quick Enquiry Form", visible: true, order: 15 },
    { id: "faq", label: "Frequently Asked Questions", visible: true, order: 16 },
  ],
};

export const DEFAULT_WEBSITE_CONTENT: WebsiteContent = {
  about: {
    badge: "About VG Holidays",
    headline: "We help you see India with depth, comfort and joy.",
    subheadline:
      "At VG Holidays, our mission is to make domestic travel across India truly seamless, deeply memorable, and free from the stress of impersonal mass package tourism.",
    heroImage: "/images/photo-1593693397690-362cb9666fc2.webp",
    paragraph1:
      "VG Holidays was founded on a simple conviction: India holds some of the most spectacular landscapes, rich living cultures, and hospitality on Earth, yet planning domestic travel is often fraught with uncertainty and impersonal itineraries.",
    paragraph2:
      "We specialize solely in Indian domestic tourism. We don’t sell mass-packaged bus tours with rushed stops. Instead, our team curates private, comfortable journeys featuring handpicked stays, reliable chauffeurs, and authentic local experiences.",
    principles: [
      "Handpicked hotels & boutique resorts inspected for hygiene and hospitality.",
      "Private sanitized vehicles with verified chauffeurs who know mountain roads.",
      "Direct WhatsApp concierge support throughout your entire journey.",
    ],
  },
  contact: {
    badge: "We're Here to Help",
    headline: "Let’s start planning your trip.",
    subheadline:
      "Have questions about an upcoming holiday, need a custom itinerary, or want to check hotel availability? Reach out to our travel specialists anytime.",
    deskNote:
      "All quotations are customized manually by our Indian holiday specialists and shared directly on WhatsApp.",
  },
  privacyPolicy: {
    lastUpdated: "December 2026",
    title: "Privacy Policy",
    sections: [
      {
        heading: "1. Information We Collect",
        body: "When you create a VG Holidays account or submit an enquiry, we collect your name, mobile number, email address, and optional travel preferences (dates, group size, dietary or accessibility notes).",
      },
      {
        heading: "2. How We Use Your Details",
        body: "We use your contact details solely to coordinate bespoke domestic tour quotations, authenticate your wishlist and enquiry portal, and send account-related emails such as password reset links.",
      },
      {
        heading: "3. Data Protection & Third Parties",
        body: "We never sell your phone number or email address. Enquiries are handled strictly by VG Holidays coordinators and shared with verified partner hotels or transport desks only when confirming your itinerary.",
      },
    ],
  },
  termsAndConditions: {
    lastUpdated: "December 2026",
    title: "Terms & Conditions",
    sections: [
      {
        heading: "1. Indicative Pricing & Custom Quotations",
        body: "All package and tour prices displayed on VG Holidays are indicative starting tariffs in INR. Exact final prices depend on travel dates, room availability, group size, and seasonal tariffs.",
      },
      {
        heading: "2. Pilgrimage, Permits & Local Authorities",
        body: "For circuits such as Sabarimala, Ladakh, or Andaman islands, temple darshan slots, Inner Line Permits, and ferry schedules are governed by official authorities (such as the Travancore Devaswom Board, Kerala Police, or district administrations) and cannot be guaranteed beyond official allotment rules.",
      },
      {
        heading: "3. Rescheduling & Cancellations",
        body: "Requests to adjust travel dates are handled transparently in coordination with partner properties and transporters. Standard hotel cancellation terms apply based on notice prior to check-in.",
      },
    ],
  },
  faqs: defaultFaqs,
};
