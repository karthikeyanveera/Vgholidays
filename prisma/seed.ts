import fs from "node:fs";
import path from "node:path";
import { Prisma, PrismaClient } from "@prisma/client";
import { packages } from "../data/packages";
import { destinations } from "../data/destinations";
import { specialOffers } from "../data/offers";
import { packageRoutes } from "../data/routes";
import { defaultAddons, packageSpecificAddons } from "../data/addons";
import { getBlurDataUrl, getThumbUrl } from "../lib/image-blur";
import {
  DEFAULT_HOMEPAGE_CONFIG,
  DEFAULT_WEBSITE_CONTENT,
} from "../lib/site-defaults";

const envLocalPath = path.resolve(process.cwd(), ".env.local");
if (
  fs.existsSync(envLocalPath) &&
  typeof process.loadEnvFile === "function"
) {
  process.loadEnvFile(envLocalPath);
}

const prisma = new PrismaClient();

const ROUTE_KEY_ALIASES: Record<string, string> = {
  "pkg-manali-escape": "pkg-manali-escape",
  "pkg-kerala-backwaters": "pkg-kerala-backwater",
  "pkg-jaipur-heritage": "pkg-jaipur-heritage",
  "pkg-goa-beach-holiday": "pkg-goa-sun-sand",
  "pkg-kashmir-valley": "pkg-kashmir-paradise",
  "pkg-ooty-coonoor": "pkg-ooty-coonoor",
  "pkg-ladakh-adventure": "pkg-ladakh-high-passes",
  "pkg-andaman-island": "pkg-andaman-island",
  "pkg-sabarimala-pilgrimage": "pkg-sabarimala-pilgrimage",
};

const ADDON_KEY_ALIASES: Record<string, string> = {
  "pkg-kerala-backwaters": "pkg-kerala-backwater",
  "pkg-ladakh-adventure": "pkg-ladakh-high-passes",
  "pkg-andaman-island": "pkg-andaman-island",
};

const toJson = (val: unknown): Prisma.InputJsonValue =>
  JSON.parse(JSON.stringify(val)) as Prisma.InputJsonValue;

async function main() {
  // 1. Seed Destinations without overwriting existing admin edits
  for (let idx = 0; idx < destinations.length; idx++) {
    const d = destinations[idx];
    const existing = await prisma.destination.findUnique({
      where: { slug: d.id },
      select: { id: true },
    });
    if (!existing) {
      await prisma.destination.create({
        data: {
          id: d.id,
          slug: d.id,
          name: d.name,
          state: d.state,
          region: d.region,
          description: d.description,
          bestTimeToVisit: d.bestTimeToVisit,
          startingPrice: d.startingPrice,
          rating: d.rating,
          image: d.image,
          highlights: d.highlights,
          howToReach: d.howToReach ? toJson(d.howToReach) : undefined,
          isPopular: idx < 12,
          popularOrder: idx + 1,
          isPublished: true,
        },
      });
    }
  }

  // 2. Seed Packages without overwriting existing admin edits
  const orderedPackages = [...packages].sort((a, b) => {
    if (a.slug === "sabarimala-pilgrimage") return -1;
    if (b.slug === "sabarimala-pilgrimage") return 1;
    return 0;
  });

  for (let idx = 0; idx < orderedPackages.length; idx++) {
    const pkg = orderedPackages[idx];
    const existing = await prisma.package.findUnique({
      where: { slug: pkg.slug },
      select: { id: true },
    });
    if (existing) continue;

    const routeKey = ROUTE_KEY_ALIASES[pkg.id] ?? pkg.id;
    const rawRoute = packageRoutes[routeKey] ?? null;
    const normalizedRoute = rawRoute
      ? {
          ...rawRoute,
          packageId: pkg.id,
          packageName: pkg.title,
        }
      : null;

    const addonKey = ADDON_KEY_ALIASES[pkg.id] ?? pkg.id;
    const addons = packageSpecificAddons[addonKey] ?? defaultAddons;

    await prisma.package.create({
      data: {
        id: pkg.id,
        slug: pkg.slug,
        title: pkg.title,
        destination: pkg.destinationName,
        destinationId: pkg.destinationId,
        state: pkg.state,
        region: pkg.region,
        theme: pkg.theme,
        durationDays: pkg.duration.days,
        durationNights: pkg.duration.nights,
        price: pkg.price,
        originalPrice: pkg.originalPrice ?? null,
        adultPrice: pkg.price,
        childPrice: Math.round(pkg.price * 0.7),
        groupPrice: Math.round(pkg.price * 0.9),
        seasonalPrices: toJson([]),
        rating: pkg.rating,
        reviewCount: pkg.reviewCount,
        summary: pkg.shortDescription,
        description: pkg.overview,
        heroImage: pkg.image,
        thumbnail: getThumbUrl(pkg.image),
        blurDataUrl: getBlurDataUrl(pkg.image),
        images: pkg.gallery,
        itinerary: toJson(pkg.itinerary),
        inclusions: pkg.inclusions,
        exclusions: pkg.exclusions,
        activities: pkg.activities,
        travelType: pkg.travelType,
        accommodation: pkg.accommodation,
        transportation: pkg.transportation,
        meals: pkg.meals,
        bestTimeToVisit: pkg.bestTimeToVisit,
        preferenceTags: pkg.preferenceTags ?? [],
        unverifiedTags: pkg.unverifiedTags ?? [],
        fitnessLevel: pkg.fitnessLevel,
        faqs: toJson(pkg.faqs),
        route: normalizedRoute ? toJson(normalizedRoute) : undefined,
        addons: toJson(addons),
        isPopular: Boolean(pkg.featured),
        popularOrder: idx + 1,
        isPublished: true,
      },
    });
  }

  // 3. Seed Curated Tours if missing
  const initialTours = [
    {
      slug: "sabarimala-erumely-pamba-guided-tour",
      title: "Sabarimala Erumely & Pamba Assisted Circuit",
      destinationId: "sabarimala",
      destinationName: "Sabarimala",
      state: "Kerala",
      durationDays: 3,
      durationNights: 2,
      price: 8999,
      childPrice: 6499,
      groupPrice: 7999,
      summary:
        "Short pilgrim transfer circuit connecting Kochi / Chengannur, Erumely Petta Thullal point, and Pamba base with pure-veg sattvic dining.",
      description:
        "Ideal for small families and senior groups travelling during Mandala-Makaravilakku or monthly pooja openings. Darshan booking rules are set by the Travancore Devaswom Board and the Kerala Police and change each season. Please verify with official sources before travel.",
      heroImage: "/images/sabarimala-nadappanthal.jpg",
      images: [
        "/images/sabarimala-nadappanthal.jpg",
        "/images/sabarimala-pamba.jpg",
        "/images/sabarimala-forest.jpg",
      ],
      itinerary: [
        {
          day: 1,
          title: "Arrival at Kochi / Chengannur & Erumely Transfer",
          description: "Private AC vehicle pickup and transfer to Erumely pure-veg stay.",
          meals: "Sattvic Vegetarian Dinner",
        },
        {
          day: 2,
          title: "Pamba Snanam & Hill Trek to Sannidhanam",
          description: "Early morning drive to Pamba base and calm trek timing.",
          meals: "Vegetarian Breakfast & Packed Prasad",
        },
        {
          day: 3,
          title: "Return Transfer to Airport / Railway Station",
          description: "Descend to Pamba and comfortable drop back.",
          meals: "Vegetarian Breakfast",
        },
      ],
      availabilityStatus: "SEASONAL",
      availableDates: ["Mandala Season (Nov-Dec)", "Makaravilakku (Jan)", "Monthly Pooja Open Days"],
      maxGroupSize: 18,
      isFeatured: true,
      isPublished: true,
    },
    {
      slug: "kashmir-gulmarg-pahalgam-day-circuit",
      title: "Srinagar, Gulmarg & Pahalgam Private Tour",
      destinationId: "kashmir",
      destinationName: "Kashmir",
      state: "Jammu & Kashmir",
      durationDays: 5,
      durationNights: 4,
      price: 21500,
      childPrice: 14500,
      groupPrice: 19200,
      summary:
        "Complete Dal Lake houseboat stay paired with Gulmarg meadows and Pahalgam pine valleys.",
      description:
        "Private chauffeur-driven SUV tour across Kashmir's scenic meadows, Mughal gardens, and Lidder riverbanks.",
      heroImage: "/images/kashmir-dal-lake.jpg",
      images: [
        "/images/kashmir-dal-lake.jpg",
        "/images/photo-1595815771614-ade9d652a65d.webp",
      ],
      itinerary: [
        {
          day: 1,
          title: "Srinagar Houseboat & Shikara Sunset",
          description: "Airport pickup and cedar houseboat check-in.",
          meals: "Dinner",
        },
        {
          day: 2,
          title: "Gulmarg Excursion",
          description: "Full-day alpine valley tour.",
          meals: "Breakfast & Dinner",
        },
      ],
      availabilityStatus: "AVAILABLE",
      availableDates: ["Daily Departures", "Spring Tulip Window", "Winter Snow Season"],
      maxGroupSize: 12,
      isFeatured: true,
      isPublished: true,
    },
    {
      slug: "kerala-alleppey-munnar-nature-tour",
      title: "Munnar Tea Hills & Alleppey Cruise Tour",
      destinationId: "kerala-alleppey",
      destinationName: "Kerala",
      state: "Kerala",
      durationDays: 4,
      durationNights: 3,
      price: 15999,
      childPrice: 9999,
      groupPrice: 13999,
      summary:
        "Cool misty tea estates of Munnar combined with a private deluxe backwater houseboat.",
      description:
        "Curated slow-paced Kerala circuit starting from Cochin with verified resort stays and traditional sadya meals.",
      heroImage: "/images/photo-1602216056096-3b40cc0c9944.webp",
      images: [
        "/images/photo-1602216056096-3b40cc0c9944.webp",
        "/images/photo-1593693397690-362cb9666fc2.webp",
      ],
      itinerary: [
        {
          day: 1,
          title: "Cochin to Munnar Spice Drive",
          description: "Waterfalls and cardamom estate views en route.",
          meals: "Breakfast",
        },
        {
          day: 2,
          title: "Eravikulam & Tea Museum",
          description: "Full-day sightseeing around misty peaks.",
          meals: "Breakfast & Dinner",
        },
      ],
      availabilityStatus: "AVAILABLE",
      availableDates: ["Year-Round Private Departures"],
      maxGroupSize: 14,
      isFeatured: false,
      isPublished: true,
    },
  ];

  for (const t of initialTours) {
    const existing = await prisma.tour.findUnique({
      where: { slug: t.slug },
      select: { id: true },
    });
    if (!existing) {
      await prisma.tour.create({
        data: {
          slug: t.slug,
          title: t.title,
          destinationId: t.destinationId,
          destinationName: t.destinationName,
          state: t.state,
          durationDays: t.durationDays,
          durationNights: t.durationNights,
          price: t.price,
          childPrice: t.childPrice,
          groupPrice: t.groupPrice,
          summary: t.summary,
          description: t.description,
          heroImage: t.heroImage,
          images: t.images,
          itinerary: toJson(t.itinerary),
          availabilityStatus: t.availabilityStatus,
          availableDates: t.availableDates,
          maxGroupSize: t.maxGroupSize,
          isFeatured: t.isFeatured,
          isPublished: t.isPublished,
        },
      });
    }
  }

  // 4. Seed Offers if missing
  for (const offer of specialOffers) {
    const existing = await prisma.offer.findUnique({
      where: { slug: offer.id },
      select: { id: true },
    });
    if (!existing) {
      const discountMatch = offer.discount.match(/(\d+)%/);
      await prisma.offer.create({
        data: {
          id: offer.id,
          slug: offer.id,
          title: offer.title,
          badge: offer.badge,
          discountLabel: offer.discount,
          discountPercent: discountMatch ? Number(discountMatch[1]) : 0,
          promoCode: offer.promoCode,
          description: offer.description,
          perks: offer.perks,
          image: offer.image,
          isActive: true,
        },
      });
    }
  }

  // 5. Seed Media Library if completely empty
  const mediaCount = await prisma.mediaImage.count();
  if (mediaCount === 0) {
    let sortOrder = 1;
    for (const pkg of orderedPackages) {
      await prisma.mediaImage.create({
        data: {
          url: pkg.image,
          thumbnailUrl: getThumbUrl(pkg.image),
          title: pkg.title,
          altText: `${pkg.title} - ${pkg.destinationName}`,
          caption: pkg.shortDescription,
          category: "PACKAGE",
          sortOrder: sortOrder++,
          isFeatured: Boolean(pkg.featured),
          packageId: pkg.id,
        },
      });
    }
  }

  // 6. Seed SiteSettings if missing
  const settings = await prisma.siteSettings.findUnique({
    where: { id: "default" },
  });
  if (!settings) {
    const rawWa = (
      process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "918870382989"
    ).replace(/\D/g, "");
    const normalizedWa =
      rawWa.length === 10 && /^[6-9]\d{9}$/.test(rawWa)
        ? `91${rawWa}`
        : rawWa || "918870382989";

    await prisma.siteSettings.create({
      data: {
        id: "default",
        whatsappNumber: normalizedWa,
        contactEmail: "vgholidays579@gmail.com",
        address:
          "Ground Floor, 9/348/123, SK Complex, Pachapalayam Road, Siruvani Nagar, Near Bus Stop, Pachapalayam, Coimbatore, Tamil Nadu 641010",
        homepageConfig: toJson(DEFAULT_HOMEPAGE_CONFIG),
        websiteContent: toJson(DEFAULT_WEBSITE_CONTENT),
      },
    });
  }

  const [pkgCount, tourCount, destCount, offerCount] = await Promise.all([
    prisma.package.count(),
    prisma.tour.count(),
    prisma.destination.count(),
    prisma.offer.count(),
  ]);
  console.log(
    `Seed complete. Packages: ${pkgCount}, Tours: ${tourCount}, Destinations: ${destCount}, Offers: ${offerCount}`
  );
}

main()
  .catch((error) => {
    console.error("Failed to seed database:", error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
