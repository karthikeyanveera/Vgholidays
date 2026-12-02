import { deleteStoredAsset } from "./media-storage";
import { prisma } from "./prisma";

/**
 * Deletes local `/uploads/...` files (and matching MediaImage rows) only when
 * no Package, Destination, Tour, Offer, or SiteSettings row still references them.
 */
export async function cleanupUnreferencedUploads(urls: string[]): Promise<string[]> {
  const candidates = Array.from(
    new Set(urls.map((u) => u.trim()).filter((u) => u.startsWith("/uploads/")))
  );
  if (candidates.length === 0) return [];

  const [packages, destinations, tours, offers, siteSettings] = await Promise.all([
    prisma.package.findMany({
      select: { heroImage: true, thumbnail: true, images: true },
    }),
    prisma.destination.findMany({ select: { image: true } }),
    prisma.tour.findMany({ select: { heroImage: true, images: true } }),
    prisma.offer.findMany({ select: { image: true } }),
    prisma.siteSettings.findUnique({
      where: { id: "default" },
      select: { homepageConfig: true, websiteContent: true },
    }),
  ]);

  const inUseCorpus = JSON.stringify({
    packages,
    destinations,
    tours,
    offers,
    siteSettings,
  });

  const removed: string[] = [];
  for (const url of candidates) {
    if (inUseCorpus.includes(url)) {
      continue;
    }

    const mediaRows = await prisma.mediaImage.findMany({
      where: { url },
      select: { id: true, publicId: true },
    });

    if (mediaRows.length > 0) {
      await Promise.all(
        mediaRows.map((row) => deleteStoredAsset(row.publicId, url))
      );
      await prisma.mediaImage.deleteMany({
        where: { id: { in: mediaRows.map((r) => r.id) } },
      });
    } else {
      await deleteStoredAsset(null, url);
    }

    removed.push(url);
  }

  return removed;
}
