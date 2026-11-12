"use client";

import React, { useState, useMemo, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { packages } from "@/data/packages";
import PackageCard from "@/components/PackageCard";
import { Sparkles, Search, Filter, RotateCcw } from "lucide-react";

function PackagesListContent() {
  const searchParams = useSearchParams();
  const initialTheme = searchParams.get("theme") || "all";
  const initialDestination = searchParams.get("destination") || "all";

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTheme, setSelectedTheme] = useState(initialTheme);
  const [selectedRegion, setSelectedRegion] = useState("all");
  const [sortBy, setSortBy] = useState<"featured" | "price-asc" | "price-desc" | "rating">("featured");

  const filteredPackages = useMemo(() => {
    return packages
      .filter((pkg) => {
        // Query match
        if (searchQuery) {
          const q = searchQuery.toLowerCase();
          const matchTitle = pkg.title.toLowerCase().includes(q);
          const matchDest = pkg.destinationName.toLowerCase().includes(q);
          const matchState = pkg.state.toLowerCase().includes(q);
          if (!matchTitle && !matchDest && !matchState) return false;
        }

        // Initial destination parameter match if present
        if (initialDestination !== "all" && pkg.destinationId !== initialDestination) {
          // allow search if user changes
        }

        // Theme match
        if (selectedTheme !== "all" && pkg.theme !== selectedTheme) {
          return false;
        }

        // Region match
        if (selectedRegion !== "all" && pkg.region !== selectedRegion) {
          return false;
        }

        return true;
      })
      .sort((a, b) => {
        if (sortBy === "price-asc") return a.price - b.price;
        if (sortBy === "price-desc") return b.price - a.price;
        if (sortBy === "rating") return b.rating - a.rating;
        return 0;
      });
  }, [searchQuery, selectedTheme, selectedRegion, sortBy, initialDestination]);

  const resetFilters = () => {
    setSearchQuery("");
    setSelectedTheme("all");
    setSelectedRegion("all");
    setSortBy("featured");
  };

  return (
    <div className="pt-28 pb-20 max-w-7xl mx-auto px-4 sm:px-8">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-brand-cream text-brand-brown text-xs font-semibold mb-3 border border-brand-yellow/30">
          <Sparkles className="w-3.5 h-3.5 text-brand-yellow" />
          <span>Complete Holiday Catalog</span>
        </div>
        <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-black text-brand-brown tracking-tight">
          Explore all tour packages.
        </h1>
        <p className="mt-3 text-brand-brown-muted text-sm sm:text-base leading-relaxed">
          From tranquil backwater houseboats to high-altitude Himalayan mountain adventures, discover handcrafted private Indian journeys.
        </p>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white rounded-3xl border border-[#EADFC7] p-5 sm:p-6 mb-10 shadow-sm space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Search Input */}
          <div className="relative">
            <Search className="w-4 h-4 text-brand-brown-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search destination or package..."
              className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-brand-bg border border-[#EADFC7] text-xs sm:text-sm text-brand-brown focus:outline-none focus:ring-2 focus:ring-brand-yellow"
            />
          </div>

          {/* Theme Dropdown */}
          <div>
            <select
              value={selectedTheme}
              onChange={(e) => setSelectedTheme(e.target.value)}
              className="w-full px-4 py-2.5 rounded-2xl bg-brand-bg border border-[#EADFC7] text-xs sm:text-sm text-brand-brown focus:outline-none focus:ring-2 focus:ring-brand-yellow"
            >
              <option value="all">All Travel Themes</option>
              <option value="Hills">Hills & Mountains</option>
              <option value="Beaches">Beaches & Islands</option>
              <option value="Heritage">Royal Heritage</option>
              <option value="Wildlife">Wildlife & Nature</option>
              <option value="Honeymoon">Honeymoon & Romance</option>
              <option value="Family">Family Holidays</option>
            </select>
          </div>

          {/* Region Dropdown */}
          <div>
            <select
              value={selectedRegion}
              onChange={(e) => setSelectedRegion(e.target.value)}
              className="w-full px-4 py-2.5 rounded-2xl bg-brand-bg border border-[#EADFC7] text-xs sm:text-sm text-brand-brown focus:outline-none focus:ring-2 focus:ring-brand-yellow"
            >
              <option value="all">All Regions</option>
              <option value="North India">North India</option>
              <option value="Rajasthan">Rajasthan</option>
              <option value="South India">South India</option>
              <option value="East & North-East">East & North-East</option>
              <option value="Beaches">Beach Destinations</option>
            </select>
          </div>

          {/* Sort By Dropdown */}
          <div>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as "featured" | "price-asc" | "price-desc" | "rating")}
              className="w-full px-4 py-2.5 rounded-2xl bg-brand-bg border border-[#EADFC7] text-xs sm:text-sm text-brand-brown focus:outline-none focus:ring-2 focus:ring-brand-yellow"
            >
              <option value="featured">Sort: Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>
        </div>

        {/* Status & Reset */}
        <div className="flex items-center justify-between text-xs text-brand-brown-muted pt-2 border-t border-[#EADFC7]/50">
          <span>
            Showing <strong className="text-brand-brown">{filteredPackages.length}</strong> available tour packages
          </span>

          {(searchQuery || selectedTheme !== "all" || selectedRegion !== "all" || sortBy !== "featured") && (
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-1 font-bold text-brand-brown hover:text-rose-600"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Filters</span>
            </button>
          )}
        </div>
      </div>

      {/* Grid */}
      {filteredPackages.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {filteredPackages.map((pkg, idx) => (
            <PackageCard key={pkg.id} pkg={pkg} index={idx} />
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-3xl border border-[#EADFC7] p-12 text-center max-w-md mx-auto shadow-sm">
          <p className="font-serif font-bold text-lg text-brand-brown">
            No packages matched your filters
          </p>
          <p className="text-xs text-brand-brown-muted mt-2">
            Try clearing the search query or selecting a different theme.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-6 px-6 py-2 rounded-full bg-brand-yellow text-brand-brown text-xs font-bold"
          >
            Reset Filters
          </button>
        </div>
      )}
    </div>
  );
}

export default function PackagesPage() {
  return (
    <Suspense fallback={<div className="py-32 text-center">Loading tour packages...</div>}>
      <PackagesListContent />
    </Suspense>
  );
}

