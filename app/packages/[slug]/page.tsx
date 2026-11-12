import React from "react";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import { packages } from "@/data/packages";
import PackageDetails from "@/components/PackageDetails";

interface PackagePageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  return packages.map((pkg) => ({
    slug: pkg.slug,
  }));
}

export async function generateMetadata({
  params,
}: PackagePageProps): Promise<Metadata> {
  const { slug } = await params;
  const pkg = packages.find((p) => p.slug === slug);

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
  const pkg = packages.find((p) => p.slug === slug);

  if (!pkg) {
    notFound();
  }

  return <PackageDetails pkg={pkg} />;
}

