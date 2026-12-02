import { unstable_cache } from "next/cache";
import { prisma } from "./prisma";
import type {
  FitnessLevel,
  PackageItineraryDay,
  Region,
  ThemeType,
  TourPackage,
  TravelType,
  TravellerPreferenceTag,
} from "@/data/types";
import type { PackageAddon } from "@/data/addons";
import type { PackageRoute } from "@/data/routes";

export interface SeasonalPriceBand {
  seasonName: string;
  startDate: string;
  endDate: string;
  price: number;
  note?: string;
}

export interface DbTourPackage extends TourPackage {
  thumbnail: string;
  blurDataUrl?: string | null;
  adultPrice?: number | null;
  childPrice?: number | null;
  groupPrice?: number | null;
  specialPrice?: number | null;
  specialPriceLabel?: string | null;
  seasonalPrices?: SeasonalPriceBand[];
  isPopular: boolean;
  popularOrder: number;
  isPublished: boolean;
  route?: PackageRoute | null;
  addons?: PackageAddon[] | null;
}

export type PackageCardData = Pick<
  DbTourPackage,
  | "id"
  | "slug"
  | "title"
  | "destinationId"
  | "destinationName"
  | "state"
  | "region"
  | "duration"
  | "price"
  | "originalPrice"
  | "adultPrice"
  | "childPrice"
  | "groupPrice"
  | "specialPrice"
  | "specialPriceLabel"
  | "rating"
  | "reviewCount"
  | "shortDescription"
  | "overview"
  | "image"
  | "thumbnail"
  | "blurDataUrl"
  | "theme"
  | "travelType"
  | "accommodation"
  | "transportation"
  | "inclusions"
  | "activities"
  | "preferenceTags"
  | "unverifiedTags"
  | "fitnessLevel"
  | "featured"
  | "isPopular"
  | "popularOrder"
>;

function asStringArray(val: unknown): string[] {
  if (!Array.isArray(val)) return [];
  return val.filter((v): v is string => typeof v === "string");
}

function mapCardRow(row: {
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
  originalPrice: number | null;
  adultPrice: number | null;
  childPrice: number | null;
  groupPrice: number | null;
  specialPrice: number | null;
  specialPriceLabel: string | null;
  rating: number;
  reviewCount: number;
  summary: string;
  description: string;
  heroImage: string;
  thumbnail: string;
  blurDataUrl: string | null;
  inclusions: unknown;
  activities: unknown;
  travelType: unknown;
  accommodation: string;
  transportation: string;
  preferenceTags: unknown;
  unverifiedTags: unknown;
  fitnessLevel: string;
  isPopular: boolean;
  popularOrder: number;
}): PackageCardData {
  // If specialPrice is configured, display it as active card price while preserving base price as originalPrice
  const activePrice = row.specialPrice ?? row.price;
  const strikePrice =
    row.specialPrice && row.specialPrice < row.price
      ? row.price
      : (row.originalPrice ?? undefined);

  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    destinationId: row.destinationId,
    destinationName: row.destination,
    state: row.state,
    region: row.region as Region,
    duration: {
      days: row.durationDays,
      nights: row.durationNights,
    },
    price: activePrice,
    originalPrice: strikePrice,
    adultPrice: row.adultPrice,
    childPrice: row.childPrice,
    groupPrice: row.groupPrice,
    specialPrice: row.specialPrice,
    specialPriceLabel: row.specialPriceLabel,
    rating: row.rating,
    reviewCount: row.reviewCount,
    shortDescription: row.summary,
    overview: row.description,
    image: row.heroImage,
    thumbnail: row.thumbnail || row.heroImage,
    blurDataUrl: row.blurDataUrl,
    theme: row.theme as ThemeType,
    travelType: asStringArray(row.travelType) as TravelType[],
    accommodation: row.accommodation,
    transportation: row.transportation,
    inclusions: asStringArray(row.inclusions),
    activities: asStringArray(row.activities),
    preferenceTags: asStringArray(row.preferenceTags) as TravellerPreferenceTag[],
    unverifiedTags: asStringArray(row.unverifiedTags) as TravellerPreferenceTag[],
    fitnessLevel: row.fitnessLevel as FitnessLevel,
    featured: row.isPopular,
    isPopular: row.isPopular,
    popularOrder: row.popularOrder,
  };
}

const CARD_SELECT = {
  id: true,
  slug: true,
  title: true,
  destination: true,
  destinationId: true,
  state: true,
  region: true,
  theme: true,
  durationDays: true,
  durationNights: true,
  price: true,
  originalPrice: true,
  adultPrice: true,
  childPrice: true,
  groupPrice: true,
  specialPrice: true,
  specialPriceLabel: true,
  rating: true,
  reviewCount: true,
  summary: true,
  description: true,
  heroImage: true,
  thumbnail: true,
  blurDataUrl: true,
  inclusions: true,
  activities: true,
  travelType: true,
  accommodation: true,
  transportation: true,
  preferenceTags: true,
  unverifiedTags: true,
  fitnessLevel: true,
  isPopular: true,
  popularOrder: true,
} as const;

export const getPublishedPackageCards = unstable_cache(
  async (): Promise<PackageCardData[]> => {
    const rows = await prisma.package.findMany({
      where: { isPublished: true },
      select: CARD_SELECT,
      orderBy: [{ popularOrder: "asc" }, { createdAt: "desc" }],
    });
    return rows.map(mapCardRow);
  },
  ["published-package-cards"],
  { tags: ["packages"], revalidate: 3600 }
);

export const getPopularPackageCards = unstable_cache(
  async (): Promise<PackageCardData[]> => {
    const rows = await prisma.package.findMany({
      where: { isPublished: true, isPopular: true },
      select: CARD_SELECT,
      orderBy: [{ popularOrder: "asc" }, { createdAt: "desc" }],
    });
    return rows.map(mapCardRow);
  },
  ["popular-package-cards"],
  { tags: ["packages"], revalidate: 3600 }
);

export const getPublishedPackageBySlug = unstable_cache(
  async (slug: string): Promise<DbTourPackage | null> => {
    const row = await prisma.package.findFirst({
      where: { slug, isPublished: true },
    });
    if (!row) return null;

    const card = mapCardRow(row);
    const gallery = asStringArray(row.images);

    return {
      ...card,
      seasonalPrices: Array.isArray(row.seasonalPrices)
        ? (row.seasonalPrices as unknown as SeasonalPriceBand[])
        : [],
      gallery: gallery.length > 0 ? gallery : [row.heroImage],
      meals: row.meals,
      itinerary: Array.isArray(row.itinerary)
        ? (row.itinerary as unknown as PackageItineraryDay[])
        : [],
      exclusions: asStringArray(row.exclusions),
      bestTimeToVisit: row.bestTimeToVisit,
      faqs: Array.isArray(row.faqs)
        ? (row.faqs as unknown as { question: string; answer: string }[])
        : [],
      isPublished: row.isPublished,
      route: (row.route as unknown as PackageRoute | null) ?? null,
      addons: Array.isArray(row.addons)
        ? (row.addons as unknown as PackageAddon[])
        : null,
    };
  },
  ["published-package-by-slug"],
  { tags: ["packages"], revalidate: 3600 }
);

export const getPublishedPackageSlugs = unstable_cache(
  async (): Promise<{ slug: string; updatedAt: Date }[]> => {
    return prisma.package.findMany({
      where: { isPublished: true },
      select: { slug: true, updatedAt: true },
      orderBy: [{ popularOrder: "asc" }],
    });
  },
  ["published-package-slugs"],
  { tags: ["packages"], revalidate: 3600 }
);

export const getDestinationPackageSlugMap = unstable_cache(
  async (): Promise<Record<string, string>> => {
    const rows = await prisma.package.findMany({
      where: { isPublished: true },
      select: { slug: true, destinationId: true, destination: true },
      orderBy: [{ popularOrder: "asc" }],
    });
    const map: Record<string, string> = {};
    for (const r of rows) {
      if (r.destinationId && !map[r.destinationId]) {
        map[r.destinationId] = r.slug;
      }
      const destKey = r.destination.toLowerCase().trim();
      if (destKey && !map[destKey]) {
        map[destKey] = r.slug;
      }
    }
    return map;
  },
  ["destination-package-slug-map"],
  { tags: ["packages"], revalidate: 3600 }
);
