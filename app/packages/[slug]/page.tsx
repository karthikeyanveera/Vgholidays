import React from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  getPublishedPackageBySlug,
  getPublishedPackageSlugs,
} from "@/lib/packages-db";
import { destinations } from "@/data/destinations";
import { travelEssentials } from "@/data/essentials";
import { getRouteForPackage } from "@/data/routes";
import { getAddonsForPackage } from "@/data/addons";
import PackageDetailShell from "@/components/package-detail/PackageDetailShell";

export const revalidate = 3600;
export const dynamicParams = true;

interface PackagePageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  const slugs = await getPublishedPackageSlugs();
  return slugs.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: PackagePageProps): Promise<Metadata> {
  const { slug } = await params;
  const pkg = await getPublishedPackageBySlug(slug);

  if (!pkg) {
    return {
      title: "Package Not Found | VG Holidays",
    };
  }

  return {
    title: `${pkg.title} (${pkg.duration.days}D/${pkg.duration.nights}N) | VG Holidays`,
    description: pkg.shortDescription,
    openGraph: {
      title: `${pkg.title} – VG Holidays`,
      description: pkg.shortDescription,
      images: [
        {
          url: pkg.image,
          width: 1200,
          height: 630,
          alt: pkg.title,
        },
      ],
    },
  };
}

export default async function PackageDetailPage({ params }: PackagePageProps) {
  const { slug } = await params;
  const pkg = await getPublishedPackageBySlug(slug);

  if (!pkg) {
    notFound();
  }

  const destinationData =
    destinations.find(
      (d) =>
        d.id === pkg.destinationId ||
        d.name.toLowerCase() === pkg.destinationName.toLowerCase()
    ) ?? null;

  const essential = travelEssentials[pkg.destinationId] ?? null;
  const resolvedRoute =
    pkg.route ?? getRouteForPackage(pkg.id) ?? getRouteForPackage(pkg.slug) ?? null;
  const resolvedAddons =
    pkg.addons && pkg.addons.length > 0
      ? pkg.addons
      : getAddonsForPackage(pkg.id);

  return (
    <PackageDetailShell
      pkg={pkg}
      destinationData={destinationData}
      essential={essential}
      route={resolvedRoute}
      addons={resolvedAddons}
    />
  );
}
