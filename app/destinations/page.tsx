"use client";

import React, { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { destinations } from "@/data/destinations";
import { Region } from "@/data/types";
import { Sparkles, Search, MapPin, Calendar, ArrowUpRight, Compass, Plane, Train } from "lucide-react";
import CustomPlanCta from "@/components/packages/CustomPlanCta";

const allRegions: (Region | "All")[] = [
  "All",
  "North India",
  "Rajasthan",
  "South India",
  "East & North-East",
  "Beaches",
];

export default function DestinationsPage() {
  const [selectedRegion, setSelectedRegion] = useState<Region | "All">("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredDestinations = useMemo(() => {
    return destinations.filter((dest) => {
      if (selectedRegion !== "All" && dest.region !== selectedRegion) {
        return false;
      }
      if (searchQuery) {
        const q = searchQuery.toLowerCase();
        const matchName = dest.name.toLowerCase().includes(q);
        const matchState = dest.state.toLowerCase().includes(q);
        const matchDesc = dest.description.toLowerCase().includes(q);
        if (!matchName && !matchState && !matchDesc) return false;
      }
      return true;
    });
  }, [selectedRegion, searchQuery]);

  return (
    <div className="pt-24 sm:pt-28 pb-28 max-w-7xl mx-auto px-4 sm:px-8">
      {/* Editorial Header */}
      <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-cream text-[#2B2410] text-xs font-bold mb-4 border border-[#F5B700]/30 shadow-sm">
          <Compass className="w-3.5 h-3.5 text-[#F5B700]" />
          <span>India Destination Directory • 23 Verified Spots</span>
        </div>
        <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-black text-[#2B2410] tracking-tight leading-[1.08]">
          Where would you like to wander?
        </h1>
        <p className="mt-3 text-brand-brown-muted text-xs sm:text-base leading-relaxed">
          From the soaring snowy crests of the Himalayas to the golden dunes of Rajasthan and the pristine coral atolls of Lakshadweep.
        </p>
      </div>

      {/* Filter Bar */}
      <div className="bg-white rounded-3xl border border-[#EADFC7] p-4 sm:p-6 mb-12 shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Region Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-none">
          {allRegions.map((region) => (
            <button
              key={region}
              type="button"
              onClick={() => setSelectedRegion(region)}
              className={`px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all ${
                selectedRegion === region
                  ? "bg-[#2B2410] text-[#F5B700] shadow-sm scale-105"
                  : "bg-brand-bg text-[#2B2410] hover:bg-brand-cream border border-[#EADFC7]"
              }`}
            >
              {region}
            </button>
          ))}
        </div>

        {/* Search Field */}
        <div className="relative w-full md:w-72 shrink-0">
          <Search className="w-4 h-4 text-brand-brown-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by state or place..."
            className="w-full pl-10 pr-4 py-2 rounded-full bg-brand-bg border border-[#EADFC7] text-xs sm:text-sm text-[#2B2410] focus:outline-none focus:ring-2 focus:ring-[#F5B700]"
          />
        </div>
      </div>

      {/* Destinations Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
        {filteredDestinations.map((dest) => (
          <article
            key={dest.id}
            id={dest.id}
            className="group bg-white rounded-3xl border border-[#EADFC7] overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-300 flex flex-col justify-between"
          >
            <div>
              {/* Destination Image */}
              <div className="relative h-64 w-full overflow-hidden bg-brand-dark">
                <Image
                  src={dest.image}
                  alt={`${dest.name}, ${dest.state}`}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover group-hover:scale-108 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1C170A]/90 via-black/25 to-transparent" />

                <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-white/95 backdrop-blur-md text-[11px] font-bold text-[#2B2410] shadow-sm">
                  {dest.region}
                </div>

                <div className="absolute top-4 right-4 px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md text-white text-[11px] font-bold flex items-center gap-1">
                  <span className="text-[#F5B700]">★ {dest.rating}</span>
                  <span className="text-[9px] uppercase font-bold text-white/90 bg-white/20 px-1 py-0.2 rounded">
                    Sample
                  </span>
                </div>

                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <span className="text-xs text-[#F5B700] font-semibold flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5" />
                    {dest.state}
                  </span>
                  <h3 className="font-serif text-2xl font-black mt-0.5">
                    {dest.name}
                  </h3>
                </div>
              </div>

              {/* Body */}
              <div className="p-6 space-y-4">
                <p className="text-xs sm:text-sm text-brand-brown-muted line-clamp-3 leading-relaxed">
                  {dest.description}
                </p>

                <div className="flex items-center gap-2 text-xs font-semibold text-[#2B2410] bg-brand-bg p-2.5 rounded-xl border border-[#EADFC7]/70">
                  <Calendar className="w-4 h-4 text-[#F5B700] shrink-0" />
                  <span className="truncate">{dest.bestTimeToVisit}</span>
                </div>

                {dest.howToReach && (
                  <div className="flex items-center justify-between text-[11px] text-[#2B2410] bg-brand-bg p-2 rounded-xl border border-[#EADFC7]/70">
                    <span className="flex items-center gap-1 font-medium truncate">
                      <Plane className="w-3 h-3 text-[#F5B700] shrink-0" />
                      <span className="truncate">{dest.howToReach.airport.name.split(" ")[0]} ({dest.howToReach.airport.distance})</span>
                    </span>
                    <span className="text-brand-brown-muted mx-1">•</span>
                    <span className="flex items-center gap-1 font-medium shrink-0">
                      <Train className="w-3 h-3 text-[#F5B700] shrink-0" />
                      <span>{dest.howToReach.railway.code}</span>
                    </span>
                  </div>
                )}

                <div>
                  <span className="text-[10px] uppercase font-bold text-brand-brown-muted block mb-1.5">
                    Key Highlights
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {dest.highlights.map((h) => (
                      <span
                        key={h}
                        className="px-2.5 py-1 rounded-full bg-brand-cream text-[11px] font-bold text-[#2B2410] border border-[#F5B700]/30"
                      >
                        {h}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Bar */}
            <div className="p-6 pt-0">
              <div className="pt-4 border-t border-[#EADFC7] flex items-center justify-between">
                <div>
                  <span className="text-[10px] uppercase font-bold text-brand-brown-muted">
                    Starts from
                  </span>
                  <div className="font-serif font-black text-xl text-[#2B2410]">
                    ₹{dest.startingPrice.toLocaleString("en-IN")}
                  </div>
                </div>

                <Link
                  href={`/packages?destination=${dest.id}`}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#2B2410] text-[#F5B700] hover:bg-[#F5B700] hover:text-[#2B2410] text-xs font-bold transition-colors shadow-sm"
                >
                  <span>View Packages</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>

      <CustomPlanCta />
    </div>
  );
}
