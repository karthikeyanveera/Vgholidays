"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { LazyMotion, domAnimation, m, AnimatePresence } from "framer-motion";
import { Region, Destination } from "@/data/types";
import { destinations } from "@/data/destinations";
import { ArrowUpRight, Calendar, Compass, Sparkles, CheckCircle2 } from "lucide-react";
import { getBlurDataUrl, getThumbUrl } from "@/lib/image-blur";

const regions: Region[] = [
  "North India",
  "Rajasthan",
  "South India",
  "East & North-East",
  "Beaches",
];

export default function DestinationExplorer() {
  const [activeRegion, setActiveRegion] = useState<Region>("North India");

  const regionDestinations = destinations.filter(
    (d) => d.region === activeRegion
  );

  const [selectedDestination, setSelectedDestination] = useState<Destination>(
    regionDestinations[0] || destinations[0]
  );

  const handleRegionChange = (region: Region) => {
    setActiveRegion(region);
    const firstInRegion = destinations.find((d) => d.region === region);
    if (firstInRegion) {
      setSelectedDestination(firstInRegion);
    }
  };

  return (
    <section id="destinations" className="py-20 sm:py-28 px-4 sm:px-8 max-w-7xl mx-auto w-full min-w-0">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16 min-w-0">
        <div>
          <div className="flex items-center gap-2 mb-3">
            <span className="font-serif font-black text-xs text-[#2B2410]/50 tracking-widest section-badge">
              01 — DISCOVER
            </span>
            <div className="w-8 h-px bg-[#EADFC7]" />
            <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-brand-cream text-[#2B2410] text-[11px] font-bold border border-brand-yellow/30">
              <Sparkles className="w-3 h-3 text-brand-yellow" />
              <span>Regional Explorer</span>
            </div>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-black text-brand-brown tracking-tight">
            Pick your next destination.
          </h2>
        </div>
        <p className="text-brand-brown-muted max-w-md text-sm sm:text-base leading-relaxed">
          From snow-capped Himalayan ridges and regal desert forts to tropical backwaters and untouched coral lagoons.
        </p>
      </div>

      {/* Regional Tabs Bar */}
      <div className="flex flex-wrap items-center gap-2 pb-4 mb-8 w-full max-w-full min-w-0">
        {regions.map((region) => {
          const isActive = region === activeRegion;
          return (
            <button
              key={region}
              type="button"
              onClick={() => handleRegionChange(region)}
              className={`px-5 py-2.5 rounded-full text-sm font-semibold whitespace-nowrap transition-all duration-200 ${
                isActive
                  ? "bg-brand-brown text-white shadow-md scale-105"
                  : "bg-white text-brand-brown hover:bg-brand-cream border border-[#EADFC7]"
              }`}
            >
              {region}
            </button>
          );
        })}
      </div>

      {/* Editorial Magazine-Style Split Layout */}
      <div className="bg-white rounded-3xl sm:rounded-[36px] border border-[#EADFC7] shadow-xl p-5 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center w-full max-w-full min-w-0">
        {/* Left Column: Interactive Destination Selector List */}
        <div className="lg:col-span-5 flex flex-col justify-between h-full space-y-6 min-w-0">
          <div>
            <span className="text-xs font-bold tracking-widest uppercase text-brand-brown/60">
              Select Place in {activeRegion}
            </span>
            <div className="mt-3 flex flex-col gap-2">
              {regionDestinations.map((dest) => {
                const isSelected = dest.id === selectedDestination.id;
                return (
                  <button
                    key={dest.id}
                    type="button"
                    onClick={() => setSelectedDestination(dest)}
                    className={`text-left p-3.5 sm:p-4 rounded-2xl transition-all duration-300 flex items-center justify-between group ${
                      isSelected
                        ? "bg-brand-cream/80 border-2 border-brand-yellow text-brand-brown shadow-sm"
                        : "bg-brand-bg hover:bg-brand-cream/40 border border-transparent text-brand-brown/80"
                    }`}
                  >
                    <div>
                      <div className="font-serif font-bold text-lg sm:text-xl text-brand-brown group-hover:text-black">
                        {dest.name}
                      </div>
                      <div className="text-xs text-brand-brown-muted line-clamp-1 mt-0.5">
                        {dest.tagline}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-[10px] uppercase font-bold text-brand-brown/60">Starts at</div>
                      <div className="font-serif font-black text-sm text-brand-brown">
                        ₹{dest.startingPrice.toLocaleString("en-IN")}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Quick Highlights of selected destination */}
          <div className="p-4 rounded-2xl bg-brand-bg border border-[#EADFC7]/80">
            <div className="text-xs font-bold uppercase tracking-wider text-brand-brown/70 mb-2.5 flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-brand-yellow" />
              <span>Must-Experience Highlights</span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {selectedDestination.highlights.map((h) => (
                <span
                  key={h}
                  className="px-2.5 py-1 rounded-full bg-white text-xs font-medium text-brand-brown border border-[#EADFC7]"
                >
                  {h}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Dynamic Editorial Showcase with Framer Motion */}
        <div className="lg:col-span-7 flex flex-col space-y-6 min-w-0">
          <LazyMotion features={domAnimation}>
          <AnimatePresence mode="wait">
            <m.div
              key={selectedDestination.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
              className="flex flex-col space-y-6 min-w-0"
            >
              {/* Large Destination Photograph */}
              <div className="relative w-full aspect-[16/10] sm:aspect-[16/9] md:h-80 md:aspect-auto rounded-2xl sm:rounded-3xl overflow-hidden shadow-lg group">
                <Image
                  src={getThumbUrl(selectedDestination.image)}
                  alt={`${selectedDestination.name}, ${selectedDestination.state}`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 60vw"
                  placeholder="blur"
                  blurDataURL={getBlurDataUrl(selectedDestination.image)}
                  className="w-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/80 via-transparent to-black/20" />

                {/* State Tag */}
                <div className="absolute top-4 left-4 px-3 py-1.5 rounded-full bg-white/90 backdrop-blur-md text-brand-brown font-semibold text-xs shadow-sm">
                  {selectedDestination.state}
                </div>

                {/* Floating Rating Pill */}
                <div className="absolute top-4 right-4 px-3 py-1.5 rounded-full bg-black/60 backdrop-blur-md text-white font-semibold text-xs flex items-center gap-1.5">
                  <span className="text-brand-yellow">★</span>
                  <span>{selectedDestination.rating}</span>
                  <span className="opacity-70 text-[10px]">({selectedDestination.reviewCount})</span>
                  <span className="text-[9px] uppercase font-bold text-brand-yellow bg-white/20 px-1.5 py-0.2 rounded ml-0.5">
                    Sample
                  </span>
                </div>

                {/* Bottom Overlay Info */}
                <div className="absolute bottom-5 inset-x-5 text-white">
                  <p className="text-xs uppercase tracking-widest text-brand-yellow font-semibold">
                    {selectedDestination.region}
                  </p>
                  <h3 className="font-serif text-2xl sm:text-4xl font-black mt-0.5">
                    {selectedDestination.name}
                  </h3>
                </div>
              </div>

              {/* Editorial Description & Details */}
              <div className="space-y-4">
                <p className="text-brand-brown-muted text-sm sm:text-base leading-relaxed">
                  {selectedDestination.description}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  <div className="flex items-center gap-3 p-3 rounded-xl bg-brand-bg border border-[#EADFC7]/60">
                    <Calendar className="w-5 h-5 text-brand-yellow shrink-0" />
                    <div>
                      <div className="text-[11px] uppercase tracking-wider text-brand-brown-muted font-bold">
                        Best Season to Visit
                      </div>
                      <div className="text-xs sm:text-sm font-semibold text-brand-brown">
                        {selectedDestination.bestTimeToVisit}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 p-3 rounded-xl bg-brand-bg border border-[#EADFC7]/60 min-w-0">
                    <Compass className="w-5 h-5 text-brand-yellow shrink-0" />
                    <div className="min-w-0 flex-1">
                      <div className="text-[11px] uppercase tracking-wider text-brand-brown-muted font-bold">
                        Key Activities
                      </div>
                      <div className="text-xs sm:text-sm font-semibold text-brand-brown break-words leading-snug">
                        {selectedDestination.popularActivities.slice(0, 2).join(", ")}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Bottom Bar: Pricing & Action Button */}
                <div className="pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-[#EADFC7]">
                  <div>
                    <span className="text-xs text-brand-brown-muted uppercase tracking-wider">
                      Tour Packages Starting From
                    </span>
                    <div className="flex items-baseline gap-2">
                      <span className="font-serif text-2xl sm:text-3xl font-black text-brand-brown">
                        ₹{selectedDestination.startingPrice.toLocaleString("en-IN")}
                      </span>
                      <span className="text-xs text-brand-brown-muted">/ person</span>
                    </div>
                  </div>

                  <Link
                    href={`/packages?destination=${selectedDestination.id}`}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-brand-brown text-white font-bold hover:bg-brand-yellow hover:text-brand-brown transition-all shadow-md group"
                  >
                    <span>Explore {selectedDestination.name} Packages</span>
                    <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </Link>
                </div>
              </div>
            </m.div>
          </AnimatePresence>
          </LazyMotion>
        </div>
      </div>
    </section>
  );
}

