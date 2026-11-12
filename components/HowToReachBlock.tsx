"use client";

import React from "react";
import { HowToReach } from "@/data/types";
import { Plane, Train, Car, Info, MapPin } from "lucide-react";

interface HowToReachBlockProps {
  destinationName: string;
  howToReach?: HowToReach;
  variant?: "full" | "compact";
}

export default function HowToReachBlock({
  destinationName,
  howToReach,
  variant = "full",
}: HowToReachBlockProps) {
  if (!howToReach) return null;

  return (
    <div className="bg-white rounded-3xl border border-[#EADFC7] shadow-sm p-6 sm:p-8 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-[#EADFC7]">
        <div>
          <span className="text-[10px] uppercase font-bold tracking-widest text-[#2B2410]/60 flex items-center gap-1.5 mb-1">
            <MapPin className="w-3.5 h-3.5 text-[#F5B700]" />
            Transit Guide
          </span>
          <h3 className="font-serif font-black text-xl sm:text-2xl text-[#2B2410]">
            How to Reach {destinationName}
          </h3>
        </div>
        <span className="text-[11px] font-semibold text-brand-brown-muted bg-brand-cream/80 px-3 py-1 rounded-full border border-[#F5B700]/30 self-start sm:self-auto">
          All travel times are Approximate
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {/* 1. Nearest Airport */}
        <div className="p-4 sm:p-5 rounded-2xl bg-brand-bg border border-[#EADFC7]/80 flex flex-col justify-between space-y-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white shadow-sm flex items-center justify-center text-[#2B2410] shrink-0 border border-[#EADFC7]/60">
              <Plane className="w-5 h-5 text-[#F5B700]" />
            </div>
            <div>
              <span className="text-[10px] uppercase font-bold tracking-wider text-brand-brown-muted block">
                By Flight
              </span>
              <h4 className="font-serif font-bold text-sm text-[#2B2410] leading-snug">
                {howToReach.airport.name}
              </h4>
            </div>
          </div>
          <div className="pt-2 border-t border-[#EADFC7]/60 text-xs text-[#2B2410] space-y-1">
            <div className="flex justify-between">
              <span className="text-brand-brown-muted">IATA Code:</span>
              <span className="font-bold">{howToReach.airport.code}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-brand-brown-muted">Distance:</span>
              <span className="font-medium">{howToReach.airport.distance}</span>
            </div>
            <div className="flex justify-between font-semibold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded">
              <span>Drive Time:</span>
              <span>{howToReach.airport.approxTime}</span>
            </div>
          </div>
        </div>

        {/* 2. Nearest Railway Station */}
        <div className="p-4 sm:p-5 rounded-2xl bg-brand-bg border border-[#EADFC7]/80 flex flex-col justify-between space-y-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white shadow-sm flex items-center justify-center text-[#2B2410] shrink-0 border border-[#EADFC7]/60">
              <Train className="w-5 h-5 text-[#F5B700]" />
            </div>
            <div>
              <span className="text-[10px] uppercase font-bold tracking-wider text-brand-brown-muted block">
                By Train
              </span>
              <h4 className="font-serif font-bold text-sm text-[#2B2410] leading-snug">
                {howToReach.railway.name}
              </h4>
            </div>
          </div>
          <div className="pt-2 border-t border-[#EADFC7]/60 text-xs text-[#2B2410] space-y-1">
            <div className="flex justify-between">
              <span className="text-brand-brown-muted">Rail Code:</span>
              <span className="font-bold">{howToReach.railway.code}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-brand-brown-muted">Distance:</span>
              <span className="font-medium">{howToReach.railway.distance}</span>
            </div>
            <div className="flex justify-between font-semibold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded">
              <span>Drive Time:</span>
              <span>{howToReach.railway.approxTime}</span>
            </div>
          </div>
        </div>

        {/* 3. By Road */}
        <div className="p-4 sm:p-5 rounded-2xl bg-brand-bg border border-[#EADFC7]/80 flex flex-col justify-between space-y-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white shadow-sm flex items-center justify-center text-[#2B2410] shrink-0 border border-[#EADFC7]/60">
              <Car className="w-5 h-5 text-[#F5B700]" />
            </div>
            <div>
              <span className="text-[10px] uppercase font-bold tracking-wider text-brand-brown-muted block">
                By Road
              </span>
              <h4 className="font-serif font-bold text-sm text-[#2B2410] leading-snug line-clamp-2">
                {howToReach.road.route}
              </h4>
            </div>
          </div>
          <div className="pt-2 border-t border-[#EADFC7]/60 text-xs text-[#2B2410] space-y-1">
            <div>
              <span className="text-brand-brown-muted text-[11px] block">Condition:</span>
              <span className="font-medium line-clamp-1">{howToReach.road.condition}</span>
            </div>
            <div className="flex justify-between font-semibold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded mt-1">
              <span>Drive Time:</span>
              <span>{howToReach.road.approxTime}</span>
            </div>
          </div>
        </div>
      </div>

      {howToReach.sourceNote && (
        <div className="flex items-start gap-2 text-xs text-brand-brown-muted bg-brand-cream/40 p-3 rounded-2xl border border-[#EADFC7]">
          <Info className="w-4 h-4 text-[#F5B700] shrink-0 mt-0.5" />
          <span>
            <strong>Note on travel times:</strong> {howToReach.sourceNote}
          </span>
        </div>
      )}
    </div>
  );
}
