"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import type { PackageCardData } from "@/lib/packages-db";
import type { FitnessLevel, TravellerPreferenceTag } from "@/data/types";
import PackagesFilterBar, {
  FilterState,
} from "@/components/packages/PackagesFilterBar";
import PackagesFeaturedCard from "@/components/packages/PackagesFeaturedCard";
import PackageCard from "@/components/PackageCard";
import PackageListItem from "@/components/packages/PackageListItem";
import SharedSelectionBanner from "@/components/SharedSelectionBanner";
import CompareTray from "@/components/packages/CompareTray";
import { RotateCcw, ChevronDown } from "lucide-react";

const PAGE_SIZE = 12;

interface PackagesCatalogClientProps {
  initialPackages: PackageCardData[];
  initialTheme?: string;
  initialDestination?: string;
  initialShared?: string[];
}

export default function PackagesCatalogClient({
  initialPackages,
  initialTheme = "all",
  initialDestination = "all",
  initialShared = [],
}: PackagesCatalogClientProps) {
  const [sharedSlugs, setSharedSlugs] = useState<string[]>(initialShared);
  const [destinationFilter, setDestinationFilter] = useState<string>(
    initialDestination
  );
  const [filters, setFilters] = useState<FilterState>({
    search: "",
    theme: initialTheme,
    region: "all",
    maxBudget: 40000,
    duration: "all",
    preference: "all",
  });
  const [debouncedSearch, setDebouncedSearch] = useState(filters.search);
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const catalogTopRef = useRef<HTMLDivElement>(null);

  // 250ms debounce on text search
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(filters.search);
      setVisibleCount(PAGE_SIZE);
    }, 250);
    return () => clearTimeout(timer);
  }, [filters.search]);

  const handleFilterChange = () => {
    setVisibleCount(PAGE_SIZE);
    if (catalogTopRef.current && window.scrollY > 450) {
      catalogTopRef.current.scrollIntoView({ behavior: "smooth" });
    }
  };

  const themeCounts = useMemo(() => {
    return initialPackages.reduce((acc, pkg) => {
      acc[pkg.theme] = (acc[pkg.theme] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);
  }, [initialPackages]);

  const filteredPackages = useMemo(() => {
    return initialPackages.filter((pkg) => {
      if (sharedSlugs.length > 0 && !sharedSlugs.includes(pkg.slug)) {
        return false;
      }

      if (
        destinationFilter !== "all" &&
        pkg.destinationId !== destinationFilter &&
        pkg.destinationName.toLowerCase() !== destinationFilter.toLowerCase()
      ) {
        return false;
      }

      if (debouncedSearch.trim()) {
        const q = debouncedSearch.toLowerCase().trim();
        const matchTitle = pkg.title.toLowerCase().includes(q);
        const matchDest = pkg.destinationName.toLowerCase().includes(q);
        const matchState = pkg.state.toLowerCase().includes(q);
        const matchTheme = pkg.theme.toLowerCase().includes(q);
        if (!matchTitle && !matchDest && !matchState && !matchTheme) {
          return false;
        }
      }

      if (filters.theme !== "all" && pkg.theme !== filters.theme) {
        return false;
      }

      if (filters.region !== "all" && pkg.region !== filters.region) {
        return false;
      }

      if (filters.maxBudget < 40000 && pkg.price > filters.maxBudget) {
        return false;
      }

      if (
        filters.duration === "2to3" &&
        (pkg.duration.days < 2 || pkg.duration.days > 3)
      ) {
        return false;
      }
      if (
        filters.duration === "4to5" &&
        (pkg.duration.days < 4 || pkg.duration.days > 5)
      ) {
        return false;
      }
      if (
        filters.duration === "6to7" &&
        (pkg.duration.days < 6 || pkg.duration.days > 7)
      ) {
        return false;
      }
      if (filters.duration === "8plus" && pkg.duration.days < 8) {
        return false;
      }

      if (filters.preference && filters.preference !== "all") {
        const matchTag = pkg.preferenceTags?.includes(
          filters.preference as TravellerPreferenceTag
        );
        const matchUnverified = pkg.unverifiedTags?.includes(
          filters.preference as TravellerPreferenceTag
        );
        const matchFitness =
          pkg.fitnessLevel === (filters.preference as FitnessLevel);
        if (!matchTag && !matchUnverified && !matchFitness) {
          return false;
        }
      }

      return true;
    });
  }, [
    initialPackages,
    sharedSlugs,
    destinationFilter,
    debouncedSearch,
    filters.theme,
    filters.region,
    filters.maxBudget,
    filters.duration,
    filters.preference,
  ]);

  const featuredPackage = useMemo(() => {
    if (filteredPackages.length === 0) return null;
    return filteredPackages.find((p) => p.featured) || filteredPackages[0];
  }, [filteredPackages]);

  const remainingPackages = useMemo(() => {
    if (!featuredPackage) return [];
    return filteredPackages.filter((p) => p.id !== featuredPackage.id);
  }, [filteredPackages, featuredPackage]);

  const gridList = debouncedSearch ? filteredPackages : remainingPackages;
  const visibleGridList = gridList.slice(0, visibleCount);
  const visibleListItems = filteredPackages.slice(0, visibleCount);
  const hasMoreGrid = visibleGridList.length < gridList.length;
  const hasMoreList = visibleListItems.length < filteredPackages.length;

  const resetAll = () => {
    setDestinationFilter("all");
    setSharedSlugs([]);
    setFilters({
      search: "",
      theme: "all",
      region: "all",
      maxBudget: 40000,
      duration: "all",
      preference: "all",
    });
    setVisibleCount(PAGE_SIZE);
  };

  return (
    <>
      <div ref={catalogTopRef}>
        <PackagesFilterBar
          filters={filters}
          setFilters={setFilters}
          totalResults={filteredPackages.length}
          viewMode={viewMode}
          setViewMode={setViewMode}
          onFilterChange={handleFilterChange}
          themeCounts={themeCounts}
        />

        {/* Shared Selection Banner */}
        {sharedSlugs.length > 0 && (
          <div className="mt-6">
            <SharedSelectionBanner
              sharedSlugs={sharedSlugs}
              onClear={() => setSharedSlugs([])}
            />
          </div>
        )}

        {/* Active Destination Filter Pill */}
        {destinationFilter !== "all" && (
          <div className="mt-4 flex items-center gap-2 text-xs">
            <span className="px-3 py-1 rounded-full bg-brand-cream border border-[#F5B700]/40 font-semibold text-[#2B2410]">
              Destination: {destinationFilter}
            </span>
            <button
              type="button"
              onClick={() => setDestinationFilter("all")}
              className="text-xs font-bold text-rose-600 hover:underline"
            >
              Show all destinations
            </button>
          </div>
        )}

        {/* Catalog Results */}
        <div className="mt-8 sm:mt-10">
          {filteredPackages.length > 0 ? (
            <div>
              {viewMode === "grid" && featuredPackage && !debouncedSearch && (
                <div className="mb-8 sm:mb-12">
                  <span className="text-[10px] uppercase font-bold tracking-widest text-brand-brown-muted block mb-3">
                    Featured Journey
                  </span>
                  <PackagesFeaturedCard pkg={featuredPackage} />
                </div>
              )}

              {viewMode === "grid" ? (
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-bold text-brand-brown-muted uppercase tracking-wider">
                      {debouncedSearch
                        ? `Search Results (${filteredPackages.length})`
                        : `All Signature Packages (${filteredPackages.length})`}
                    </span>
                    <span className="text-xs text-brand-brown-muted">
                      Twin-sharing indicative tariffs
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
                    {visibleGridList.map((pkg, idx) => (
                      <div
                        key={pkg.id}
                        className="animate-in fade-in duration-300"
                      >
                        <PackageCard pkg={pkg} index={idx} />
                      </div>
                    ))}
                  </div>

                  {hasMoreGrid && (
                    <div className="mt-10 text-center">
                      <button
                        type="button"
                        onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
                        className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-white border border-[#EADFC7] text-[#2B2410] font-bold text-xs hover:bg-brand-cream shadow-sm transition-colors"
                      >
                        <span>
                          Load More Packages ({gridList.length - visibleGridList.length} remaining)
                        </span>
                        <ChevronDown className="w-4 h-4" />
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <div className="space-y-4">
                  {visibleListItems.map((pkg) => (
                    <div key={pkg.id} className="animate-in fade-in duration-200">
                      <PackageListItem pkg={pkg} />
                    </div>
                  ))}

                  {hasMoreList && (
                    <div className="mt-8 text-center">
                      <button
                        type="button"
                        onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
                        className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-white border border-[#EADFC7] text-[#2B2410] font-bold text-xs hover:bg-brand-cream shadow-sm transition-colors"
                      >
                        <span>
                          Load More Packages ({filteredPackages.length - visibleListItems.length} remaining)
                        </span>
                        <ChevronDown className="w-4 h-4" />
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          ) : (
            <div className="bg-white rounded-3xl sm:rounded-[36px] border border-[#EADFC7] p-8 sm:p-14 text-center max-w-xl mx-auto shadow-sm space-y-5 my-8">
              <div className="relative w-40 h-32 rounded-2xl overflow-hidden mx-auto shadow-md">
                <Image
                  src="/images/photo-1593693397690-362cb9666fc2.webp"
                  alt="Munnar Kerala"
                  fill
                  sizes="160px"
                  className="object-cover object-center"
                />
              </div>

              <div>
                <h3 className="font-serif font-black text-2xl text-[#2B2410]">
                  No packages matched this filter combination
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-brand-brown-muted leading-relaxed">
                  Try broadening your budget slider, selecting a different theme, or clear your filters to view all {initialPackages.length} signature Indian tours.
                </p>
              </div>

              <button
                type="button"
                onClick={resetAll}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#F5B700] text-[#2B2410] font-bold text-xs shadow-md hover:bg-[#E0A600] transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset All Filters</span>
              </button>
            </div>
          )}
        </div>
      </div>

      <CompareTray />
    </>
  );
}
