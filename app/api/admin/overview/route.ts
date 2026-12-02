import { NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/admin-api";
import { getEmailServiceStatus } from "@/lib/email";
import { getImageStorageStatus } from "@/lib/media-storage";
import { prisma } from "@/lib/prisma";

export async function GET(req: Request) {
  const auth = await requireAdminApi(req);
  if (!auth.ok) return auth.response;

  const now = new Date();
  const [
    totalUsers,
    totalPackages,
    publishedPackages,
    totalTours,
    publishedTours,
    totalDestinations,
    totalEnquiries,
    newEnquiries,
    activeOffers,
    totalMedia,
    recentPackages,
    recentLogs,
    recentEnquiries,
  ] = await Promise.all([
    prisma.user.count({ where: { role: "USER" } }),
    prisma.package.count(),
    prisma.package.count({ where: { isPublished: true } }),
    prisma.tour.count(),
    prisma.tour.count({ where: { isPublished: true } }),
    prisma.destination.count(),
    prisma.enquiry.count(),
    prisma.enquiry.count({ where: { status: "NEW" } }),
    prisma.offer.count({
      where: {
        isActive: true,
        AND: [
          { OR: [{ startsAt: null }, { startsAt: { lte: now } }] },
          { OR: [{ expiresAt: null }, { expiresAt: { gte: now } }] },
        ],
      },
    }),
    prisma.mediaImage.count(),
    prisma.package.findMany({
      take: 6,
      orderBy: { updatedAt: "desc" },
      select: {
        id: true,
        slug: true,
        title: true,
        destination: true,
        price: true,
        isPublished: true,
        isPopular: true,
        heroImage: true,
        updatedAt: true,
      },
    }),
    prisma.adminActivityLog.findMany({
      take: 10,
      orderBy: { createdAt: "desc" },
    }),
    prisma.enquiry.findMany({
      take: 6,
      orderBy: { createdAt: "desc" },
      include: {
        package: { select: { title: true, slug: true } },
      },
    }),
  ]);

  return NextResponse.json({
    ok: true,
    stats: {
      totalUsers,
      totalPackages,
      publishedPackages,
      totalTours,
      publishedTours,
      totalDestinations,
      totalEnquiries,
      newEnquiries,
      activeOffers,
      totalMedia,
    },
    recentPackages,
    recentLogs,
    recentEnquiries,
    systemStatus: {
      email: getEmailServiceStatus(),
      storage: getImageStorageStatus(),
      databaseProvider: process.env.DATABASE_URL?.startsWith("postgres")
        ? "PostgreSQL"
        : "SQLite (Local Dev)",
    },
  });
}
