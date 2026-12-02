import { unstable_cache } from "next/cache";
import { prisma } from "./prisma";
import { destinations as fallbackDestinations } from "@/data/destinations";
import type {
  Destination,
  HowToReach,
  PackageItineraryDay,
  Region,
} from "@/data/types";
import {
  DEFAULT_HOMEPAGE_CONFIG,
  DEFAULT_WEBSITE_CONTENT,
  type HomepageConfig,
  type WebsiteContent,
} from "./site-defaults";

export interface DbTour {
  id: string;
  slug: string;
  title: string;
  destinationId: string | null;
  destinationName: string;
  state: string;
  durationDays: number;
  durationNights: number;
  price: number;
  childPrice: number | null;
  groupPrice: number | null;
  summary: string;
  description: string;
  heroImage: string;
  images: string[];
  itinerary: PackageItineraryDay[];
  availabilityStatus: string;
  availableDates: string[];
  maxGroupSize: number | null;
  isFeatured: boolean;
  isPublished: boolean;
}

export interface DbOffer {
  id: string;
  slug: string;
  title: string;
  badge: string;
  discountLabel: string;
  discountPercent: number;
  promoCode: string;
  description: string;
  perks: string[];
  image: string;
  startsAt: string | null;
  expiresAt: string | null;
  isActive: boolean;
  packageId: string | null;
}

export interface PublicSiteSettings {
  whatsappNumber: string;
  phoneDisplay: string;
  defaultEnquiryMessage: string;
  packageEnquiryTemplate: string;
  businessName: string;
  tagline: string;
  contactEmail: string;
  address: string;
  workingHours: string;
  instagramUrl: string;
  facebookUrl: string;
  youtubeUrl: string;
  footerDescription: string;
  copyrightText: string;
  homepageConfig: HomepageConfig;
  websiteContent: WebsiteContent;
}

function asStringList(val: unknown): string[] {
  if (!Array.isArray(val)) return [];
  return val.filter((x): x is string => typeof x === "string");
}

function formatWaPhoneDisplay(digits: string): string {
  const clean = digits.replace(/\D/g, "");
  if (clean.startsWith("91") && clean.length === 12) {
    const local = clean.slice(2);
    return `+91 ${local.slice(0, 5)} ${local.slice(5)}`;
  }
  return `+${clean}`;
}

export const getPublishedDestinations = unstable_cache(
  async (): Promise<Destination[]> => {
    const rows = await prisma.destination.findMany({
      where: { isPublished: true },
      orderBy: [{ popularOrder: "asc" }, { name: "asc" }],
    });

    return rows.map((row) => {
      const staticFallback = fallbackDestinations.find(
        (d) =>
          d.id.toLowerCase() === row.slug.toLowerCase() ||
          d.name.toLowerCase() === row.name.toLowerCase()
      );
      const highlights = asStringList(row.highlights);

      return {
        id: row.slug,
        name: row.name,
        state: row.state,
        region: row.region as Region,
        tagline:
          staticFallback?.tagline || `${row.state} · Curated Destination`,
        description: row.description,
        bestTimeToVisit: row.bestTimeToVisit,
        startingPrice: row.startingPrice,
        rating: row.rating,
        reviewCount: staticFallback?.reviewCount ?? 48,
        popularActivities: staticFallback?.popularActivities ?? highlights,
        image: row.image,
        gallery: staticFallback?.gallery ?? [row.image],
        coordinates: staticFallback?.coordinates ?? {
          lat: 20.5937,
          lng: 78.9629,
        },
        highlights,
        howToReach:
          (row.howToReach as unknown as HowToReach | null) ??
          staticFallback?.howToReach ??
          undefined,
      };
    });
  },
  ["published-destinations"],
  { tags: ["destinations"], revalidate: 3600 }
);

export const getPublishedDestinationBySlug = unstable_cache(
  async (slugOrName: string): Promise<Destination | null> => {
    const all = await getPublishedDestinations();
    const lower = slugOrName.toLowerCase().trim();
    return (
      all.find(
        (d) =>
          d.id.toLowerCase() === lower || d.name.toLowerCase() === lower
      ) ?? null
    );
  },
  ["published-destination-lookup"],
  { tags: ["destinations"], revalidate: 3600 }
);

export const getPublishedTours = unstable_cache(
  async (): Promise<DbTour[]> => {
    const rows = await prisma.tour.findMany({
      where: { isPublished: true },
      orderBy: [{ isFeatured: "desc" }, { updatedAt: "desc" }],
    });

    return rows.map((row) => ({
      id: row.id,
      slug: row.slug,
      title: row.title,
      destinationId: row.destinationId,
      destinationName: row.destinationName,
      state: row.state,
      durationDays: row.durationDays,
      durationNights: row.durationNights,
      price: row.price,
      childPrice: row.childPrice,
      groupPrice: row.groupPrice,
      summary: row.summary,
      description: row.description,
      heroImage: row.heroImage,
      images: asStringList(row.images),
      itinerary: Array.isArray(row.itinerary)
        ? (row.itinerary as unknown as PackageItineraryDay[])
        : [],
      availabilityStatus: row.availabilityStatus,
      availableDates: asStringList(row.availableDates),
      maxGroupSize: row.maxGroupSize,
      isFeatured: row.isFeatured,
      isPublished: row.isPublished,
    }));
  },
  ["published-tours"],
  { tags: ["tours"], revalidate: 3600 }
);

export const getActiveOffers = unstable_cache(
  async (): Promise<DbOffer[]> => {
    const now = new Date();
    const rows = await prisma.offer.findMany({
      where: {
        isActive: true,
        AND: [
          { OR: [{ startsAt: null }, { startsAt: { lte: now } }] },
          { OR: [{ expiresAt: null }, { expiresAt: { gte: now } }] },
        ],
      },
      orderBy: { updatedAt: "desc" },
    });

    return rows.map((row) => ({
      id: row.id,
      slug: row.slug,
      title: row.title,
      badge: row.badge,
      discountLabel: row.discountLabel,
      discountPercent: row.discountPercent,
      promoCode: row.promoCode,
      description: row.description,
      perks: asStringList(row.perks),
      image: row.image,
      startsAt: row.startsAt ? row.startsAt.toISOString() : null,
      expiresAt: row.expiresAt ? row.expiresAt.toISOString() : null,
      isActive: row.isActive,
      packageId: row.packageId,
    }));
  },
  ["active-offers"],
  { tags: ["offers"], revalidate: 300 }
);

export const getSiteSettings = unstable_cache(
  async (): Promise<PublicSiteSettings> => {
    const row = await prisma.siteSettings.findUnique({
      where: { id: "default" },
    });

    const fallbackDigits = (
      process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "918870382989"
    ).replace(/\D/g, "");

    const waDigits =
      row?.whatsappNumber?.replace(/\D/g, "") || fallbackDigits || "918870382989";

    const rawHomepage =
      row?.homepageConfig && typeof row.homepageConfig === "object"
        ? (row.homepageConfig as Partial<HomepageConfig>)
        : {};

    const rawContent =
      row?.websiteContent && typeof row.websiteContent === "object"
        ? (row.websiteContent as Partial<WebsiteContent>)
        : {};

    return {
      whatsappNumber: waDigits,
      phoneDisplay: row?.phoneDisplay || formatWaPhoneDisplay(waDigits),
      defaultEnquiryMessage:
        row?.defaultEnquiryMessage ||
        "Hello VG Holidays! I would like help planning a custom India holiday package.",
      packageEnquiryTemplate:
        row?.packageEnquiryTemplate ||
        "Hello, I am interested in the [Package Name] package.\n\nPlease share more details about:\n- Package price\n- Travel dates\n- Availability\n- Inclusions and exclusions",
      businessName: row?.businessName || "VG Holidays",
      tagline: row?.tagline || "Journeys Across India",
      contactEmail: row?.contactEmail || "vgholidays579@gmail.com",
      address:
        row?.address ||
        "Ground Floor, 9/348/123, SK Complex, Pachapalayam Road, Siruvani Nagar, Near Bus Stop, Pachapalayam, Coimbatore, Tamil Nadu 641010",
      workingHours: row?.workingHours || "Mon - Sat: 9:00 AM - 8:00 PM IST",
      instagramUrl: row?.instagramUrl || "https://instagram.com",
      facebookUrl: row?.facebookUrl || "https://facebook.com",
      youtubeUrl: row?.youtubeUrl || "",
      footerDescription:
        row?.footerDescription ||
        "Premium Indian travel agency curating bespoke domestic journeys, handpicked boutique stays, and authentic cultural explorations across India.",
      copyrightText:
        row?.copyrightText ||
        "VG Holidays. All rights reserved. Domestic Tour Specialist.",
      homepageConfig: {
        ...DEFAULT_HOMEPAGE_CONFIG,
        ...rawHomepage,
        banners: Array.isArray(rawHomepage.banners)
          ? rawHomepage.banners
          : DEFAULT_HOMEPAGE_CONFIG.banners,
        marqueeDestinations: Array.isArray(rawHomepage.marqueeDestinations)
          ? rawHomepage.marqueeDestinations
          : DEFAULT_HOMEPAGE_CONFIG.marqueeDestinations,
        sections: Array.isArray(rawHomepage.sections)
          ? rawHomepage.sections
          : DEFAULT_HOMEPAGE_CONFIG.sections,
      },
      websiteContent: {
        about: {
          ...DEFAULT_WEBSITE_CONTENT.about,
          ...(rawContent.about || {}),
        },
        contact: {
          ...DEFAULT_WEBSITE_CONTENT.contact,
          ...(rawContent.contact || {}),
        },
        privacyPolicy: {
          ...DEFAULT_WEBSITE_CONTENT.privacyPolicy,
          ...(rawContent.privacyPolicy || {}),
        },
        termsAndConditions: {
          ...DEFAULT_WEBSITE_CONTENT.termsAndConditions,
          ...(rawContent.termsAndConditions || {}),
        },
        faqs: Array.isArray(rawContent.faqs)
          ? rawContent.faqs
          : DEFAULT_WEBSITE_CONTENT.faqs,
      },
    };
  },
  ["site-settings"],
  { tags: ["site-settings"], revalidate: 3600 }
);
