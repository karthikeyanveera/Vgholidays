"use client";

import React, { useState, useMemo, useRef, Suspense } from "react";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { packages } from "@/data/packages";
import { TourPackage } from "@/data/types";
import PackagesHero from "@/components/packages/PackagesHero";
import PackagesFilterBar, { FilterState } from "@/components/packages/PackagesFilterBar";
import PackagesFeaturedCard from "@/components/packages/PackagesFeaturedCard";
import PackageCard from "@/components/PackageCard";
import PackageListItem from "@/components/packages/PackageListItem";
import WhyBookStrip from "@/components/packages/WhyBookStrip";
import CustomPlanCta from "@/components/packages/CustomPlanCta";
import SharedSelectionBanner from "@/components/SharedSelectionBanner";
import CompareTray from "@/components/packages/CompareTray";
import { RotateCcw, Compass } from "lucide-react";
import { easeEditorial } from "@/lib/motion";

function PackagesPageContent() {
  const searchParams = useSearchParams();
  const initialTheme = searchParams.get("theme") || "all";
  const initialDestination = searchParams.get("destination") || "all";
  const sharedQuery = searchParams.get("shared");
  const [sharedSlugs, setSharedSlugs] = useState<string[]>(
    sharedQuery ? sharedQuery.split(",").map((s) => s.trim()) : []
  );

  const [filters, setFilters] = useState<FilterState>({
    search: "",
    theme: initialTheme,
    region: "all",
    maxBudget: 40000,
    duration: "all",
    preference: "all",
  });

  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const catalogTopRef = useRef<HTMLDivElement>(null);

  const handleFilterChange = () => {
    // Optional smooth scroll to top of catalog if deep down
    if (catalogTopRef.current && window.scrollY > 450) {
      catalogTopRef.current.scrollIntoView({ behavior: "smooth" });
    }
  };

  const filteredPackages = useMemo(() => {
    return packages.filter((pkg) => {
      // Shared selection filter if URL shared link active
      if (sharedSlugs.length > 0 && !sharedSlugs.includes(pkg.slug)) {
        return false;
      }
      // Search query filter (matches title, destination, state, description)
      if (filters.search.trim()) {
        const q = filters.search.toLowerCase().trim();
        const matchTitle = pkg.title.toLowerCase().includes(q);
        const matchDest = pkg.destinationName.toLowerCase().includes(q);
        const matchState = pkg.state.toLowerCase().includes(q);
        const matchTheme = pkg.theme.toLowerCase().includes(q);
        if (!matchTitle && !matchDest && !matchState && !matchTheme) {
          return false;
        }
      }

      // Theme filter
      if (filters.theme !== "all" && pkg.theme !== filters.theme) {
        return false;
      }

      // Region filter
      if (filters.region !== "all" && pkg.region !== filters.region) {
        return false;
      }

      // Budget filter
      if (filters.maxBudget < 40000 && pkg.price > filters.maxBudget) {
        return false;
      }

      // Duration filter
      if (filters.duration === "2to3" && (pkg.duration.days < 2 || pkg.duration.days > 3)) {
        return false;
      }
      if (filters.duration === "4to5" && (pkg.duration.days < 4 || pkg.duration.days > 5)) {
        return false;
      }
      if (filters.duration === "6to7" && (pkg.duration.days < 6 || pkg.duration.days > 7)) {
        return false;
      }
      if (filters.duration === "8plus" && pkg.duration.days < 8) {
        return false;
      }

      // Traveller Preference & Diet filter
      if (filters.preference && filters.preference !== "all") {
        const matchTag = pkg.preferenceTags?.includes(filters.preference as any);
        const matchUnverified = pkg.unverifiedTags?.includes(filters.preference as any);
        const matchFitness = pkg.fitnessLevel === filters.preference;
        if (!matchTag && !matchUnverified && !matchFitness) {
          return false;
        }
      }

      return true;
    });
  }, [filters]);

  // Featured package for editorial top slot (e.g. Kashmir or first match)
  const featuredPackage = useMemo(() => {
    if (filteredPackages.length === 0) return null;
    return filteredPackages.find((p) => p.featured) || filteredPackages[0];
  }, [filteredPackages]);

  // Remaining packages for the asymmetric grid
  const remainingPackages = useMemo(() => {
    if (!featuredPackage) return [];
    return filteredPackages.filter((p) => p.id !== featuredPackage.id);
  }, [filteredPackages, featuredPackage]);

  return (
    <div className="min-h-screen bg-brand-bg text-[#2B2410] pb-24">
      {/* 1. Cinematic Full-width Photo Hero */}
      <PackagesHero packageCount={packages.length} />

      {/* 2. Anchor target for scroll & Sticky Modern Filter System */}
      <div ref={catalogTopRef} className="pt-4 sm:pt-6 px-3 sm:px-6 max-w-7xl mx-auto">
        <PackagesFilterBar
          filters={filters}
          setFilters={setFilters}
          totalResults={filteredPackages.length}
          viewMode={viewMode}
          setViewMode={setViewMode}
          onFilterChange={handleFilterChange}
        />

        {/* Plan Together Shared Selection Banner */}
        {sharedSlugs.length > 0 && (
          <div className="mt-6">
            <SharedSelectionBanner
              sharedSlugs={sharedSlugs}
              onClear={() => setSharedSlugs([])}
            />
          </div>
        )}

        {/* 3. Catalog Results Section */}
        <div className="mt-8 sm:mt-10">
          {filteredPackages.length > 0 ? (
            <div>
              {/* Top Featured Package (in Grid view when no specific search is active) */}
              {viewMode === "grid" && featuredPackage && !filters.search && (
                <div className="mb-8 sm:mb-12">
                  <span className="text-[10px] uppercase font-bold tracking-widest text-brand-brown-muted block mb-3">
                    Featured Journey of the Month
                  </span>
                  <PackagesFeaturedCard pkg={featuredPackage} />
                </div>
              )}

              {/* Asymmetric Editorial Grid / List View */}
              {viewMode === "grid" ? (
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-bold text-brand-brown-muted uppercase tracking-wider">
                      {filters.search
                        ? `Search Results (${filteredPackages.length})`
                        : `All Signature Packages (${filteredPackages.length})`}
                    </span>
                    <span className="text-xs text-brand-brown-muted">
                      Twin-sharing indicative tariffs
                    </span>
                  </div>

                  <motion.div
                    layout
                    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
                  >
                    <AnimatePresence>
                      {(filters.search ? filteredPackages : remainingPackages).map((pkg, idx) => (
                        <motion.div
                          key={pkg.id}
                          layout
                          initial={{ opacity: 0, scale: 0.95 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.95 }}
                          transition={{ duration: 0.4, ease: easeEditorial }}
                        >
                          <PackageCard pkg={pkg} index={idx} />
                        </motion.div>
                      ))}
                    </AnimatePresence>
                  </motion.div>
                </div>
              ) : (
                /* List View */
                <motion.div layout className="space-y-4">
                  <AnimatePresence>
                    {filteredPackages.map((pkg) => (
                      <motion.div
                        key={pkg.id}
                        layout
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 15 }}
                        transition={{ duration: 0.35, ease: easeEditorial }}
                      >
                        <PackageListItem pkg={pkg} />
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </motion.div>
              )}
            </div>
          ) : (
            /* Empty State with Photograph & Reset Button */
            <div className="bg-white rounded-3xl sm:rounded-[36px] border border-[#EADFC7] p-8 sm:p-14 text-center max-w-xl mx-auto shadow-sm space-y-5 my-8">
              <div className="relative w-40 h-32 rounded-2xl overflow-hidden mx-auto shadow-md">
                <Image
                  src="https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&w=600&q=80"
                  alt="Munnar Kerala"
                  fill
                  className="object-cover"
                />
              </div>

              <div>
                <h3 className="font-serif font-black text-2xl text-[#2B2410]">
                  No packages matched this filter combination
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-brand-brown-muted leading-relaxed">
                  Try broadening your budget slider, selecting a different theme, or clear your filters to view all 8 signature Indian tours.
                </p>
              </div>

              <button
                type="button"
                onClick={() =>
                  setFilters({
                    search: "",
                    theme: "all",
                    region: "all",
                    maxBudget: 40000,
                    duration: "all",
                    preference: "all",
                  })
                }
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#F5B700] text-[#2B2410] font-bold text-xs shadow-md hover:bg-[#E0A600] transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset All Filters</span>
              </button>
            </div>
          )}
        </div>

        {/* 4. "Why book with VG" Trust Strip */}
        <WhyBookStrip />

        {/* 5. Custom Tour CTA Band */}
        <CustomPlanCta />
      </div>

      {/* 6. Slim Comparison Tray (pops up when 2+ packages selected) */}
      <CompareTray />
    </div>
  );
}

export default function PackagesPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen pt-32 pb-20 max-w-7xl mx-auto px-4 text-center">
          <div className="w-12 h-12 rounded-full border-4 border-[#F5B700] border-t-transparent animate-spin mx-auto mb-4" />
          <p className="font-serif font-bold text-[#2B2410]">Loading Tour Packages...</p>
        </div>
      }
    >
      <PackagesPageContent />
    </Suspense>
  );
}
