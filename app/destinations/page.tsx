"use client";

import React, { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { destinations } from "@/data/destinations";
import { Region } from "@/data/types";
import { Sparkles, Search, MapPin, Calendar, ArrowUpRight } from "lucide-react";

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
    <div className="pt-28 pb-20 max-w-7xl mx-auto px-4 sm:px-8">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-brand-cream text-brand-brown text-xs font-semibold mb-3 border border-brand-yellow/30">
          <Sparkles className="w-3.5 h-3.5 text-brand-yellow" />
          <span>Real Destinations of India</span>
        </div>
        <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-black text-brand-brown tracking-tight">
          Where would you like to wander?
        </h1>
        <p className="mt-3 text-brand-brown-muted text-sm sm:text-base leading-relaxed">
          From the soaring snowy crests of the Himalayas to the golden sands of the Thar Desert and the pristine coral atolls of Lakshadweep.
        </p>
      </div>

      {/* Filter Bar */}
      <div className="bg-white rounded-3xl border border-[#EADFC7] p-5 sm:p-6 mb-12 shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Region Pills */}
        <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-none">
          {allRegions.map((region) => (
            <button
              key={region}
              type="button"
              onClick={() => setSelectedRegion(region)}
              className={`px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all ${
                selectedRegion === region
                  ? "bg-brand-brown text-white shadow-sm"
                  : "bg-brand-bg text-brand-brown hover:bg-brand-cream border border-[#EADFC7]"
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
            className="w-full pl-10 pr-4 py-2 rounded-2xl bg-brand-bg border border-[#EADFC7] text-xs sm:text-sm text-brand-brown focus:outline-none focus:ring-2 focus:ring-brand-yellow"
          />
        </div>
      </div>

      {/* Destinations Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredDestinations.map((dest) => (
          <div
            key={dest.id}
            id={dest.id}
            className="group bg-white rounded-3xl border border-[#EADFC7] overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-300 flex flex-col justify-between"
          >
            <div>
              {/* Destination Image */}
              <div className="relative h-64 w-full overflow-hidden">
                <Image
                  src={dest.image}
                  alt={`${dest.name}, ${dest.state}`}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover group-hover:scale-108 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

                <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-white/90 backdrop-blur-md text-[11px] font-bold text-brand-brown shadow-sm">
                  {dest.region}
                </div>

                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <span className="text-xs text-brand-yellow font-semibold flex items-center gap-1">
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

                <div className="flex items-center gap-2 text-xs font-semibold text-brand-brown bg-brand-bg p-2.5 rounded-xl border border-[#EADFC7]/70">
                  <Calendar className="w-4 h-4 text-brand-yellow shrink-0" />
                  <span className="truncate">{dest.bestTimeToVisit}</span>
                </div>

                <div>
                  <span className="text-[10px] uppercase font-bold text-brand-brown-muted block mb-1.5">
                    Highlights
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {dest.highlights.map((h) => (
                      <span
                        key={h}
                        className="px-2.5 py-1 rounded-full bg-brand-cream text-[11px] font-medium text-brand-brown border border-brand-yellow/30"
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
                  <div className="font-serif font-black text-xl text-brand-brown">
                    ₹{dest.startingPrice.toLocaleString("en-IN")}
                  </div>
                </div>

                <Link
                  href={`/packages?destination=${dest.id}`}
                  className="inline-flex items-center gap-1 px-4 py-2 rounded-full bg-brand-brown text-white text-xs font-bold hover:bg-brand-yellow hover:text-brand-brown transition-colors shadow-sm"
                >
                  <span>View Packages</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

