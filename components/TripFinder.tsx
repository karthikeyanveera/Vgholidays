"use client";

import React, { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import type { PackageCardData } from "@/lib/packages-db";
import type { TravelType, TravellerPreferenceTag, FitnessLevel } from "@/data/types";
import {
  Compass,
  RotateCcw,
  Clock,
  ArrowUpRight,
  Filter,
  Heart,
} from "lucide-react";
import { useTravel } from "@/context/TravelContext";
import { useAuth } from "@/context/AuthContext";
import { getBlurDataUrl, getThumbUrl } from "@/lib/image-blur";

type BudgetRange = "all" | "under10" | "10to20" | "20to40" | "40to75" | "above75";

interface TripFinderProps {
  packages: PackageCardData[];
}

export default function TripFinder({ packages }: TripFinderProps) {
  const { user, requireAuth } = useAuth();
  const { wishlist, toggleWishlist } = useTravel();

  const [selectedRegion, setSelectedRegion] = useState<string>("all");
  const [selectedBudget, setSelectedBudget] = useState<BudgetRange>("all");
  const [selectedTravelType, setSelectedTravelType] = useState<string>("all");
  const [selectedDuration, setSelectedDuration] = useState<string>("all");
  const [selectedPreference, setSelectedPreference] = useState<string>("all");

  const resetFilters = () => {
    setSelectedRegion("all");
    setSelectedBudget("all");
    setSelectedTravelType("all");
    setSelectedDuration("all");
    setSelectedPreference("all");
  };

  const filteredPackages = useMemo(() => {
    return packages.filter((pkg) => {
      // Region filter
      if (selectedRegion !== "all" && pkg.region !== selectedRegion) {
        return false;
      }

      // Budget filter
      if (selectedBudget === "under10" && pkg.price >= 10000) return false;
      if (selectedBudget === "10to20" && (pkg.price < 10000 || pkg.price > 20000))
        return false;
      if (selectedBudget === "20to40" && (pkg.price < 20000 || pkg.price > 40000))
        return false;
      if (selectedBudget === "40to75" && (pkg.price < 40000 || pkg.price > 75000))
        return false;
      if (selectedBudget === "above75" && pkg.price < 75000) return false;

      // Travel Type filter
      if (
        selectedTravelType !== "all" &&
        !pkg.travelType.includes(selectedTravelType as TravelType)
      ) {
        return false;
      }

      // Duration filter
      if (selectedDuration === "2to3" && (pkg.duration.days < 2 || pkg.duration.days > 3))
        return false;
      if (selectedDuration === "4to5" && (pkg.duration.days < 4 || pkg.duration.days > 5))
        return false;
      if (selectedDuration === "6to7" && (pkg.duration.days < 6 || pkg.duration.days > 7))
        return false;
      if (selectedDuration === "8plus" && pkg.duration.days < 8) return false;

      // Traveller Preference & Diet filter
      if (selectedPreference !== "all") {
        const matchTag = pkg.preferenceTags?.includes(
          selectedPreference as TravellerPreferenceTag
        );
        const matchUnverified = pkg.unverifiedTags?.includes(
          selectedPreference as TravellerPreferenceTag
        );
        const matchFitness =
          pkg.fitnessLevel === (selectedPreference as FitnessLevel);
        if (!matchTag && !matchUnverified && !matchFitness) {
          return false;
        }
      }

      return true;
    });
  }, [packages, selectedRegion, selectedBudget, selectedTravelType, selectedDuration, selectedPreference]);

  const hasActiveFilters =
    selectedRegion !== "all" ||
    selectedBudget !== "all" ||
    selectedTravelType !== "all" ||
    selectedDuration !== "all" ||
    selectedPreference !== "all";

  return (
    <section id="finder" className="py-20 sm:py-28 px-4 sm:px-8 max-w-7xl mx-auto w-full min-w-0">
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
        <div className="inline-flex items-center gap-2 mb-3">
          <span className="font-serif font-black text-xs text-[#2B2410]/50 tracking-widest section-badge">
            03 — MATCHER
          </span>
          <div className="w-8 h-px bg-[#EADFC7]" />
          <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-brand-cream text-[#2B2410] text-[11px] font-bold border border-brand-yellow/30">
            <Compass className="w-3 h-3 text-brand-yellow" />
            <span>Interactive Matcher</span>
          </div>
        </div>
        <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-black text-brand-brown tracking-tight">
          Let’s find your perfect holiday.
        </h2>
        <p className="mt-3 text-brand-brown-muted text-sm sm:text-base leading-relaxed">
          Filter by your desired region, budget, travel style, and duration. Get instant tailored recommendations with zero login required.
        </p>
      </div>

      {/* Filter Control Box */}
      <div className="bg-white rounded-3xl border border-[#EADFC7] shadow-xl p-6 sm:p-8 mb-12 w-full max-w-full min-w-0">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 w-full min-w-0">
          {/* 1. Destination / Region */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-brand-brown/70 mb-2">
              Region / Destination
            </label>
            <select
              value={selectedRegion}
              onChange={(e) => setSelectedRegion(e.target.value)}
              className="w-full bg-brand-bg border border-[#EADFC7] rounded-2xl px-4 py-3 text-sm font-medium text-brand-brown focus:ring-2 focus:ring-brand-yellow focus:outline-none"
            >
              <option value="all">All Regions of India</option>
              <option value="North India">North India (Himalayas)</option>
              <option value="Rajasthan">Rajasthan (Heritage)</option>
              <option value="South India">South India (Backwaters & Hills)</option>
              <option value="East & North-East">East & North-East</option>
              <option value="Beaches">Beach Destinations</option>
            </select>
          </div>

          {/* 2. Budget in INR */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-brand-brown/70 mb-2">
              Budget (per person)
            </label>
            <select
              value={selectedBudget}
              onChange={(e) => setSelectedBudget(e.target.value as BudgetRange)}
              className="w-full bg-brand-bg border border-[#EADFC7] rounded-2xl px-4 py-3 text-sm font-medium text-brand-brown focus:ring-2 focus:ring-brand-yellow focus:outline-none"
            >
              <option value="all">Any Budget</option>
              <option value="under10">Below ₹10,000</option>
              <option value="10to20">₹10,000 – ₹20,000</option>
              <option value="20to40">₹20,000 – ₹40,000</option>
              <option value="40to75">₹40,000 – ₹75,000</option>
              <option value="above75">Above ₹75,000</option>
            </select>
          </div>

          {/* 3. Travel Type */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-brand-brown/70 mb-2">
              Travel Type
            </label>
            <select
              value={selectedTravelType}
              onChange={(e) => setSelectedTravelType(e.target.value)}
              className="w-full bg-brand-bg border border-[#EADFC7] rounded-2xl px-4 py-3 text-sm font-medium text-brand-brown focus:ring-2 focus:ring-brand-yellow focus:outline-none"
            >
              <option value="all">All Travel Types</option>
              <option value="Family">Family Holiday</option>
              <option value="Couple">Couple Getaway</option>
              <option value="Honeymoon">Honeymoon Romantic</option>
              <option value="Friends">Friends Group</option>
              <option value="Solo">Solo Explorer</option>
            </select>
          </div>

          {/* 4. Duration */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-brand-brown/70 mb-2">
              Trip Duration
            </label>
            <select
              value={selectedDuration}
              onChange={(e) => setSelectedDuration(e.target.value)}
              className="w-full bg-brand-bg border border-[#EADFC7] rounded-2xl px-4 py-3 text-sm font-medium text-brand-brown focus:ring-2 focus:ring-brand-yellow focus:outline-none"
            >
              <option value="all">Any Duration</option>
              <option value="2to3">Weekend (2–3 Days)</option>
              <option value="4to5">Short Break (4–5 Days)</option>
              <option value="6to7">Classic Tour (6–7 Days)</option>
              <option value="8plus">Extended (8+ Days)</option>
            </select>
          </div>
        </div>

        {/* Indian Traveller Preference Quick Chips */}
        <div className="mt-5 pt-4 border-t border-[#EADFC7]/70">
          <label className="block text-xs font-bold uppercase tracking-wider text-brand-brown/70 mb-2.5">
            Indian Traveller Preferences & Dietary Styles
          </label>
          <div className="flex flex-wrap gap-2">
            {[
              "all",
              "Pure Veg friendly",
              "Jain food available",
              "Senior-citizen friendly",
              "Kid-friendly",
              "Wheelchair accessible",
              "Low-altitude",
            ].map((pref) => {
              const isSelected = selectedPreference === pref;
              return (
                <button
                  key={pref}
                  type="button"
                  onClick={() => setSelectedPreference(isSelected ? "all" : pref)}
                  className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all ${
                    isSelected
                      ? "bg-[#2B2410] text-[#F5B700] shadow-sm scale-105"
                      : "bg-brand-bg text-[#2B2410] hover:bg-brand-cream border border-[#EADFC7]"
                  }`}
                >
                  {pref === "all" ? "All Preferences" : pref}
                </button>
              );
            })}
          </div>
        </div>

        {/* Filter Summary & Reset Bar */}
        <div className="mt-6 pt-5 border-t border-[#EADFC7] flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-sm text-brand-brown-muted font-medium">
            <Filter className="w-4 h-4 text-brand-yellow" />
            <span>
              Showing <strong className="text-brand-brown font-bold">{filteredPackages.length}</strong> matching tour packages
            </span>
          </div>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold text-brand-brown bg-brand-cream hover:bg-brand-yellow transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset All Filters</span>
            </button>
          )}
        </div>
      </div>

      {/* Matching Results Grid */}
      {filteredPackages.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 w-full max-w-full min-w-0">
          {filteredPackages.map((pkg) => {
            const isSaved = wishlist.includes(pkg.id);

            return (
              <div
                key={pkg.id}
                className="group w-full max-w-full min-w-0 bg-white rounded-3xl border border-[#EADFC7] overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-300 flex flex-col"
              >
                {/* Image & Wishlist Button */}
                <div className="relative aspect-[16/10] sm:aspect-[16/9] md:h-80 md:aspect-auto w-full overflow-hidden">
                  <Image
                    src={getThumbUrl(pkg.image)}
                    alt={pkg.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    placeholder="blur"
                    blurDataURL={getBlurDataUrl(pkg.image)}
                    className="w-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

                  <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-white/90 backdrop-blur-md text-[11px] font-bold text-brand-brown">
                    {pkg.destinationName}
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      requireAuth(
                        {
                          type: "wishlist",
                          label: "save packages to your wishlist",
                          packageId: pkg.id,
                          slug: pkg.slug,
                        },
                        () => toggleWishlist(pkg.id)
                      )
                    }
                    className="absolute top-4 right-4 p-2 rounded-full bg-black/40 backdrop-blur-md hover:bg-white text-white hover:text-rose-500 transition-colors"
                    aria-label="Save to wishlist"
                  >
                    <Heart
                      className={`w-4 h-4 ${
                        isSaved ? "fill-rose-500 text-rose-500" : ""
                      }`}
                    />
                  </button>

                  <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-white text-xs">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-brand-yellow" />
                      {pkg.duration.days} Days / {pkg.duration.nights} Nights
                    </span>
                    <span className="font-semibold text-brand-yellow flex items-center gap-1">
                      ★ {pkg.rating}
                      <span className="text-[9px] uppercase font-bold text-white/90 bg-white/20 px-1.5 py-0.2 rounded">
                        Sample
                      </span>
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 flex flex-col justify-between flex-1 min-w-0">
                  <div>
                    <h3 className="font-serif text-xl font-bold text-brand-brown group-hover:text-brand-yellow-hover transition-colors">
                      {pkg.title}
                    </h3>
                    <p className="mt-2 text-xs sm:text-sm text-brand-brown-muted line-clamp-2 leading-relaxed">
                      {pkg.shortDescription}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {pkg.travelType.slice(0, 3).map((type) => (
                        <span
                          key={type}
                          className="px-2 py-0.5 rounded-full bg-brand-bg text-[10px] font-medium text-brand-brown/80 border border-[#EADFC7]"
                        >
                          {type}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#EADFC7] flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <span className="text-[10px] uppercase font-bold text-brand-brown-muted">
                        Starting from
                      </span>
                      <div className="font-serif font-black text-xl text-brand-brown">
                        ₹{pkg.price.toLocaleString("en-IN")}
                      </div>
                    </div>

                    <Link
                      href={`/packages/${pkg.slug}`}
                      prefetch={Boolean(user)}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-brand-brown text-white text-xs font-bold hover:bg-brand-yellow hover:text-brand-brown transition-colors shadow-sm"
                    >
                      <span>View Details</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="bg-white rounded-3xl border border-[#EADFC7] p-12 text-center max-w-xl mx-auto shadow-sm">
          <p className="text-base text-brand-brown font-semibold">
            No exact matches found for your current filter combination.
          </p>
          <p className="mt-2 text-xs text-brand-brown-muted">
            Try adjusting your budget or duration, or click below to clear your filters and see all packages.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-6 px-6 py-2.5 rounded-full bg-brand-yellow text-brand-brown text-xs font-bold hover:bg-brand-yellow-hover transition-colors"
          >
            Show All {packages.length} Packages
          </button>
        </div>
      )}
    </section>
  );
}

