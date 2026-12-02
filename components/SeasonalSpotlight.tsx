"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { seasonsData, getCurrentSeason, getPackagesForSeason } from "@/data/seasons";
import type { PackageCardData } from "@/lib/packages-db";
import { Sun, CloudRain, Snowflake, Wind, Sparkles, ArrowUpRight, Compass, Calendar } from "lucide-react";
import PackageCard from "@/components/PackageCard";

interface SeasonalSpotlightProps {
  packages: PackageCardData[];
}

export default function SeasonalSpotlight({ packages }: SeasonalSpotlightProps) {
  const [selectedSeasonId, setSelectedSeasonId] = useState<string>("winter");

  useEffect(() => {
    const current = getCurrentSeason();
    setSelectedSeasonId(current.id);
  }, []);

  const currentSeason =
    seasonsData.find((s) => s.id === selectedSeasonId) || seasonsData[0];
  const seasonalPackages = getPackagesForSeason(currentSeason.id, packages);

  const getSeasonIcon = (id: string) => {
    switch (id) {
      case "winter":
        return Snowflake;
      case "summer":
        return Sun;
      case "monsoon":
        return CloudRain;
      case "autumn":
        return Wind;
      default:
        return Compass;
    }
  };

  return (
    <section id="seasonal" className="py-20 sm:py-28 px-4 sm:px-8 max-w-7xl mx-auto w-full min-w-0">
      {/* Editorial Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16 min-w-0">
        <div>
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="font-serif font-black text-xs text-[#2B2410]/50 tracking-widest section-badge">
              04 — CALENDAR
            </span>
            <div className="w-8 h-px bg-[#EADFC7]" />
            <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-brand-cream text-[#2B2410] text-[11px] font-bold border border-brand-yellow/30">
              <Calendar className="w-3 h-3 text-brand-yellow" />
              <span>Climate & Season Guide</span>
            </div>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-black text-brand-brown tracking-tight">
            Best in This Season
          </h2>
          <p className="mt-2 text-brand-brown-muted text-xs sm:text-base max-w-2xl leading-relaxed">
            India&apos;s climate shifts beautifully across zones. We match peak seasonal weather to the ideal domestic destinations.
          </p>
        </div>

        {/* Season Selector Tabs */}
        <div className="flex flex-wrap items-center justify-center sm:justify-start gap-1.5 w-full max-w-full min-w-0 bg-white p-1.5 rounded-2xl sm:rounded-full border border-[#EADFC7] shadow-sm">
          {seasonsData.map((s) => {
            const Icon = getSeasonIcon(s.id);
            const isSelected = selectedSeasonId === s.id;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => setSelectedSeasonId(s.id)}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all duration-200 ${
                  isSelected
                    ? "bg-[#2B2410] text-[#F5B700] shadow-sm scale-105"
                    : "text-[#2B2410] hover:bg-brand-cream"
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{s.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Season Editorial Banner */}
      <div className="p-6 sm:p-8 rounded-3xl bg-[#2B2410] text-white border-2 border-[#F5B700] mb-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 shadow-xl">
        <div className="space-y-2 max-w-3xl">
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#F5B700] bg-white/10 px-3 py-1 rounded-full">
              {currentSeason.months}
            </span>
            <span className="text-xs text-white/70">
              Verified Regional Timing
            </span>
          </div>
          <h3 className="font-serif font-black text-xl sm:text-3xl text-white">
            {currentSeason.headline}
          </h3>
          <p className="text-xs sm:text-sm text-white/80 leading-relaxed">
            {currentSeason.climateNote}
          </p>
          <div className="pt-2 text-xs text-[#F5B700] flex items-center gap-1.5 font-medium">
            <Sparkles className="w-3.5 h-3.5 shrink-0" />
            <span>Travel Advice: {currentSeason.weatherTip}</span>
          </div>
        </div>

        <Link
          href="/packages"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#F5B700] text-[#2B2410] font-black text-xs hover:bg-white transition-all shadow-md shrink-0"
        >
          <span>View All Circuits</span>
          <ArrowUpRight className="w-4 h-4" />
        </Link>
      </div>

      {/* Recommended Seasonal Packages Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 w-full max-w-full min-w-0">
        {seasonalPackages.slice(0, 3).map((pkg, idx) => (
          <PackageCard key={pkg.id} pkg={pkg} index={idx} />
        ))}
      </div>
    </section>
  );
}
