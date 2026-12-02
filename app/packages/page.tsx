import React, { Suspense } from "react";
import type { Metadata } from "next";
import PackagesHero from "@/components/packages/PackagesHero";
import PackagesCatalogClient from "@/components/packages/PackagesCatalogClient";
import WhyBookStrip from "@/components/packages/WhyBookStrip";
import CustomPlanCta from "@/components/packages/CustomPlanCta";
import { getPublishedPackageCards } from "@/lib/packages-db";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Domestic Tour Packages Across India | VG Holidays",
  description:
    "Browse handcrafted Indian holiday packages across Sabarimala, Manali, Kashmir, Kerala, Goa, Rajasthan, Ladakh, Ooty, and Andaman with transparent tariffs.",
};

interface PackagesPageProps {
  searchParams: Promise<{
    theme?: string;
    destination?: string;
    shared?: string;
  }>;
}

export default async function PackagesPage({ searchParams }: PackagesPageProps) {
  const [packages, params] = await Promise.all([
    getPublishedPackageCards(),
    searchParams,
  ]);

  const initialTheme = params.theme || "all";
  const initialDestination = params.destination || "all";
  const initialShared = params.shared
    ? params.shared
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean)
    : [];

  return (
    <div className="min-h-screen bg-brand-bg text-[#2B2410] pb-24">
      <PackagesHero packageCount={packages.length} />

      <div className="pt-4 sm:pt-6 px-3 sm:px-6 max-w-7xl mx-auto">
        <Suspense
          fallback={
            <div className="py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="aspect-[16/10] sm:aspect-[16/9] md:h-96 md:aspect-auto rounded-3xl bg-white border border-[#EADFC7] animate-pulse"
                />
              ))}
            </div>
          }
        >
          <PackagesCatalogClient
            initialPackages={packages}
            initialTheme={initialTheme}
            initialDestination={initialDestination}
            initialShared={initialShared}
          />
        </Suspense>

        <WhyBookStrip />
        <CustomPlanCta />
      </div>
    </div>
  );
}
