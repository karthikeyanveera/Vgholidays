"use client";

import React, { useState } from "react";
import dynamic from "next/dynamic";
import { ChevronDown, Hotel, Utensils } from "lucide-react";
import type { PackageItineraryDay } from "@/data/types";
import type { PackageRoute } from "@/data/routes";

const PackageRouteMap = dynamic(() => import("@/components/PackageRouteMap"), {
  ssr: false,
  loading: () => (
    <div className="aspect-[16/10] sm:aspect-[16/9] md:h-80 md:aspect-auto w-full rounded-3xl bg-[#EADFC7]/30 flex items-center justify-center text-xs text-brand-brown-muted font-serif">
      Loading OpenStreetMap circuit route...
    </div>
  ),
});

interface PackageInteractiveItineraryProps {
  itinerary: PackageItineraryDay[];
  route: PackageRoute | null;
}

export default function PackageInteractiveItinerary({
  itinerary,
  route,
}: PackageInteractiveItineraryProps) {
  const [activeDay, setActiveDay] = useState<number | null>(1);

  return (
    <>
      {route && (
        <PackageRouteMap
          route={route}
          activeDay={activeDay}
          onSelectStop={(day) => setActiveDay(day)}
        />
      )}

      <div>
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-serif text-2xl sm:text-3xl font-black text-brand-brown">
            Day-by-Day Itinerary
          </h2>
          <span className="text-xs text-brand-brown-muted">
            {itinerary.length} Curated Days
          </span>
        </div>

        <div className="space-y-4">
          {itinerary.map((day) => {
            const isOpen = activeDay === day.day;
            return (
              <div
                key={day.day}
                className={`rounded-2xl sm:rounded-3xl border transition-all duration-300 overflow-hidden ${
                  isOpen
                    ? "bg-white border-brand-yellow shadow-md"
                    : "bg-white/80 border-[#EADFC7] hover:bg-white"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setActiveDay(isOpen ? null : day.day)}
                  className="w-full text-left p-5 sm:p-6 flex items-center justify-between gap-4 focus:outline-none"
                >
                  <div className="flex items-center gap-4">
                    <span className="w-9 h-9 rounded-full bg-brand-yellow flex items-center justify-center text-brand-brown font-serif font-black text-sm shrink-0">
                      0{day.day}
                    </span>
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-brand-brown-muted">
                        Day {day.day}
                      </span>
                      <h3 className="font-serif font-bold text-base sm:text-lg text-brand-brown">
                        {day.title}
                      </h3>
                    </div>
                  </div>

                  <ChevronDown
                    className={`w-5 h-5 text-brand-brown transition-transform ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-6 pb-6 pt-2 border-t border-[#EADFC7]/50 space-y-3">
                    <p className="text-xs sm:text-sm text-brand-brown-muted leading-relaxed">
                      {day.description}
                    </p>

                    <div className="flex flex-wrap items-center gap-3 pt-2 text-xs font-semibold text-brand-brown">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-bg border border-[#EADFC7]">
                        <Utensils className="w-3.5 h-3.5 text-brand-yellow" />
                        {day.meals}
                      </span>

                      {day.hotel && (
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-bg border border-[#EADFC7]">
                          <Hotel className="w-3.5 h-3.5 text-brand-yellow" />
                          {day.hotel}
                        </span>
                      )}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}
