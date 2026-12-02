import React from "react";
import { notFound } from "next/navigation";
import { getAdminPhone, requireAdminSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import AdminDashboardClient from "@/components/admin/AdminDashboardClient";

export const dynamic = "force-dynamic";

export default async function AdminHomePage() {
  const session = await requireAdminSession();
  if (!session || session.role !== "ADMIN" || session.phone !== getAdminPhone()) {
    notFound();
  }

  const [packagesCount, toursCount, destinationsCount, usersCount, enquiriesCount, mediaCount] =
    await Promise.all([
      prisma.package.count(),
      prisma.tour.count(),
      prisma.destination.count(),
      prisma.user.count({ where: { role: "USER" } }),
      prisma.enquiry.count(),
      prisma.mediaImage.count(),
    ]);

  return (
    <AdminDashboardClient
      adminName={session.name}
      adminPhone={session.phone}
      initialCounts={{
        packagesCount,
        toursCount,
        destinationsCount,
        usersCount,
        enquiriesCount,
        mediaCount,
      }}
    />
  );
}
