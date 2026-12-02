"use client";

import React, { useState } from "react";
import Link from "next/link";
import type { PackageCardData } from "@/lib/packages-db";
import PackageCard from "./PackageCard";
import { Sparkles, ArrowRight, Info } from "lucide-react";

interface PopularPackagesProps {
  packages: PackageCardData[];
}

export default function PopularPackages({ packages }: PopularPackagesProps) {
  const [filter, setFilter] = useState<string>("All");

  const filteredPackages =
    filter === "All"
      ? packages
      : packages.filter((pkg) => pkg.theme === filter || pkg.region === filter);

  return (
    <section id="packages" className="py-20 sm:py-28 px-4 sm:px-8 max-w-7xl mx-auto w-full min-w-0">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16 min-w-0">
        <div>
          <div className="flex items-center gap-2 mb-3">
            <span className="font-serif font-black text-xs text-[#2B2410]/50 tracking-widest section-badge">
              04 — SIGNATURE
            </span>
            <div className="w-8 h-px bg-[#EADFC7]" />
            <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-brand-cream text-[#2B2410] text-[11px] font-bold border border-brand-yellow/30">
              <Sparkles className="w-3 h-3 text-brand-yellow" />
              <span>Handcrafted Itineraries</span>
            </div>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-black text-brand-brown tracking-tight">
            Popular journeys, unforgettable memories.
          </h2>
        </div>
        <p className="text-brand-brown-muted max-w-md text-sm sm:text-base leading-relaxed">
          From sacred pilgrimages and tranquil backwaters to high-altitude Himalayan moonscapes, explore our {packages.length} signature domestic routes.
        </p>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap items-center gap-2 pb-4 mb-10 w-full max-w-full min-w-0">
        {["All", "Hills", "Beaches", "Heritage", "Honeymoon"].map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => setFilter(tab)}
            className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold whitespace-nowrap transition-all duration-200 ${
              filter === tab
                ? "bg-brand-brown text-white shadow-md scale-105"
                : "bg-white text-brand-brown hover:bg-brand-cream border border-[#EADFC7]"
            }`}
          >
            {tab === "All" ? "All Signature Packages" : tab}
          </button>
        ))}
      </div>

      {/* Package Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 w-full max-w-full min-w-0">
        {filteredPackages.map((pkg, idx) => (
          <PackageCard key={pkg.id} pkg={pkg} index={idx} />
        ))}
      </div>

      {/* Indicative Pricing Disclaimer Box */}
      <div className="mt-12 p-4 sm:p-5 rounded-2xl bg-brand-sand border border-[#EADFC7] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-brand-brown-muted">
        <div className="flex items-center gap-2.5">
          <Info className="w-4 h-4 text-brand-yellow shrink-0" />
          <span>
            <strong>Please Note:</strong> All displayed package prices in INR are indicative starting rates per person on twin-sharing basis. Final prices depend on your chosen travel dates, hotel tier, group size, and seasonal availability.
          </span>
        </div>

        <Link
          href="/packages"
          className="inline-flex items-center gap-1.5 font-bold text-brand-brown hover:text-brand-yellow-hover shrink-0"
        >
          <span>View All Domestic Packages</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </section>
  );
}
