"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { destinations } from "@/data/destinations";
import { Destination } from "@/data/types";
import { MapPin, ArrowUpRight } from "lucide-react";

export default function IndiaMap() {
  const [selectedDestination, setSelectedDestination] = useState<Destination>(
    destinations.find((d) => d.id === "kashmir") || destinations[0]
  );

  return (
    <section className="py-20 sm:py-28 px-4 sm:px-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
        <div className="inline-flex items-center gap-2 mb-3">
          <span className="font-serif font-black text-xs text-[#2B2410]/50 tracking-widest section-badge">
            08 — CARTOGRAPHY
          </span>
          <div className="w-8 h-px bg-[#EADFC7]" />
          <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-brand-cream text-[#2B2410] text-[11px] font-bold border border-brand-yellow/30">
            <MapPin className="w-3 h-3 text-brand-yellow" />
            <span>Interactive India Map</span>
          </div>
        </div>
        <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-black text-brand-brown tracking-tight">
          Explore India by region.
        </h2>
        <p className="mt-3 text-brand-brown-muted text-sm sm:text-base leading-relaxed">
          Tap any destination pin on our interactive map to reveal authentic sights, experiences, and signature tour itineraries.
        </p>
      </div>

      {/* Map Explorer Container */}
      <div className="bg-[#201A0B] rounded-3xl sm:rounded-[36px] border border-[#EADFC7]/20 p-6 sm:p-10 lg:p-12 shadow-2xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center text-white relative overflow-hidden w-full max-w-full min-w-0">
        {/* Subtle Map Ambient Glow */}
        <div className="absolute -top-32 -left-32 w-80 h-80 bg-brand-yellow/10 rounded-full blur-3xl pointer-events-none" />

        {/* Left Side: Interactive SVG Map of India with Plotted Pins */}
        <div className="lg:col-span-7 flex flex-col items-center justify-center">
          <div className="relative w-full max-w-[500px] aspect-[4/5] bg-brand-dark/60 rounded-3xl p-4 sm:p-6 border border-white/10 flex items-center justify-center">
            {/* India Vector Outline SVG */}
            <svg
              viewBox="0 0 400 500"
              className="w-full h-full stroke-brand-yellow/30 fill-white/[0.04] stroke-[1.5]"
            >
              {/* Stylized recognizable geographic contour of the Indian subcontinent */}
              <path
                d="M 125,55 
                   C 145,25 180,25 200,45 
                   C 215,60 210,85 240,95
                   C 260,105 285,115 300,140
                   C 315,160 350,170 375,190
                   C 385,210 370,240 330,245
                   C 305,250 280,240 260,250
                   C 245,270 250,300 240,330
                   C 225,370 205,420 180,470
                   C 165,480 155,470 145,430
                   C 135,390 120,340 125,300
                   C 115,260 90,240 85,210
                   C 75,180 85,145 105,120
                   Z"
              />

              {/* Decorative Compass Rose */}
              <g transform="translate(45, 420)" className="opacity-40">
                <circle cx="0" cy="0" r="18" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="2,2" />
                <path d="M 0,-18 L 3,-4 L 18,0 L 4,3 L 0,18 L -3,4 L -18,0 L -4,-3 Z" fill="#F5B700" />
                <text x="-4" y="-22" fill="#F5B700" fontSize="8" fontWeight="bold">N</text>
              </g>
            </svg>

            {/* Plotted Destination Pins */}
            {destinations.slice(0, 10).map((dest) => {
              const isSelected = dest.id === selectedDestination.id;
              // Map xPercent and yPercent to coordinates inside SVG container
              const leftPercent = dest.coordinates.xPercent || 50;
              const topPercent = dest.coordinates.yPercent || 50;

              return (
                <button
                  key={dest.id}
                  type="button"
                  onClick={() => setSelectedDestination(dest)}
                  style={{
                    left: `${leftPercent}%`,
                    top: `${topPercent}%`,
                  }}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 group/pin transition-all duration-300 z-20 focus:outline-none`}
                  aria-label={`View ${dest.name}`}
                >
                  <div className="relative flex items-center justify-center">
                    {/* Pulsing ring if selected */}
                    {isSelected && (
                      <span className="absolute w-8 h-8 rounded-full bg-brand-yellow/40 animate-ping" />
                    )}

                    {/* Pin Circle */}
                    <div
                      className={`w-6 h-6 sm:w-7 sm:h-7 rounded-full flex items-center justify-center transition-all shadow-lg ${
                        isSelected
                          ? "bg-brand-yellow text-brand-brown scale-125 ring-4 ring-brand-yellow/30"
                          : "bg-white/20 text-white backdrop-blur-md hover:bg-brand-yellow hover:text-brand-brown hover:scale-110 border border-white/40"
                      }`}
                    >
                      <MapPin className="w-3.5 h-3.5 fill-current" />
                    </div>

                    {/* Small Hover Tooltip Label */}
                    <span
                      className={`absolute bottom-full mb-1.5 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded bg-brand-dark/90 text-white text-[10px] font-bold whitespace-nowrap shadow-md pointer-events-none transition-all ${
                        isSelected
                          ? "opacity-100 scale-100"
                          : "opacity-0 group-hover/pin:opacity-100 scale-95 group-hover/pin:scale-100"
                      }`}
                    >
                      {dest.name}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          <p className="text-white/50 text-xs mt-3 text-center">
            Showing key tourist circuits • Click any pin on the map to inspect
          </p>
        </div>

        {/* Right Side: Selected Destination Reveal Card */}
        <div className="lg:col-span-5 w-full max-w-full min-w-0 bg-white/5 rounded-3xl p-6 sm:p-8 border border-white/10 backdrop-blur-md flex flex-col justify-between">
          <div>
            <div className="relative aspect-[16/10] sm:aspect-[16/9] md:h-80 md:aspect-auto w-full rounded-2xl overflow-hidden mb-5">
              <Image
                src={selectedDestination.image}
                alt={selectedDestination.name}
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="w-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

              <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-brand-yellow text-brand-brown font-bold text-xs shadow-sm">
                {selectedDestination.region}
              </div>

              <div className="absolute bottom-3 left-4 right-4 text-white">
                <span className="text-xs text-brand-yellow font-semibold">
                  {selectedDestination.state}
                </span>
                <h3 className="font-serif text-2xl sm:text-3xl font-black">
                  {selectedDestination.name}
                </h3>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-white/80 leading-relaxed font-light">
              {selectedDestination.description}
            </p>

            <div className="mt-4 pt-4 border-t border-white/10 grid grid-cols-2 gap-3 text-xs">
              <div>
                <span className="text-white/50 uppercase tracking-wider text-[10px] block">
                  Best Time
                </span>
                <span className="font-medium text-brand-cream">
                  {selectedDestination.bestTimeToVisit.split("(")[0]}
                </span>
              </div>
              <div>
                <span className="text-white/50 uppercase tracking-wider text-[10px] block">
                  Starting Price
                </span>
                <span className="font-serif font-black text-brand-yellow text-base">
                  ₹{selectedDestination.startingPrice.toLocaleString("en-IN")}
                </span>
              </div>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between">
            <span className="text-xs text-white/60">
              Verified domestic route
            </span>

            <Link
              href={`/packages?destination=${selectedDestination.id}`}
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-brand-yellow text-brand-brown text-xs font-bold hover:bg-white transition-colors shadow-sm"
            >
              <span>Explore {selectedDestination.name}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

