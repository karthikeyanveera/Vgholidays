"use client";

import React, { useState } from "react";
import { TravelEssential } from "@/data/essentials";
import {
  FileText,
  MountainSnow,
  Wifi,
  CreditCard,
  Shirt,
  AlertTriangle,
  ChevronDown,
  ShieldAlert,
  CheckCircle2,
  ExternalLink,
} from "lucide-react";

interface TravelEssentialsPanelProps {
  essential: TravelEssential;
}

export default function TravelEssentialsPanel({ essential }: TravelEssentialsPanelProps) {
  const [isExpanded, setIsExpanded] = useState(true);

  return (
    <div className="bg-white rounded-3xl border border-[#EADFC7] shadow-sm overflow-hidden space-y-0">
      {/* Panel Header */}
      <div className="p-6 sm:p-8 bg-gradient-to-r from-brand-cream/60 via-white to-brand-cream/30 border-b border-[#EADFC7]">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F5B700]/20 text-[#2B2410] text-[11px] font-bold border border-[#F5B700]/40 mb-2">
              <ShieldAlert className="w-3.5 h-3.5 text-[#F5B700]" />
              <span>Before You Go • Practical Indian Travel Guide</span>
            </div>
            <h3 className="font-serif font-black text-2xl sm:text-3xl text-[#2B2410]">
              {essential.title}
            </h3>
          </div>

          <button
            type="button"
            onClick={() => setIsExpanded(!isExpanded)}
            className="self-start sm:self-auto inline-flex items-center gap-1 text-xs font-bold text-[#2B2410] bg-white px-3.5 py-2 rounded-full border border-[#EADFC7] hover:bg-brand-cream transition-colors"
          >
            <span>{isExpanded ? "Collapse Guide" : "View All Essentials"}</span>
            <ChevronDown
              className={`w-3.5 h-3.5 transition-transform duration-300 ${
                isExpanded ? "rotate-180" : ""
              }`}
            />
          </button>
        </div>

        {/* Prominent Official Source Disclaimer */}
        <div className="mt-4 flex items-start gap-2.5 p-3.5 rounded-2xl bg-amber-50/90 border border-amber-300/70 text-amber-900 text-xs leading-relaxed">
          <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
          <div>
            <strong className="font-bold">Official Verification Notice: </strong>
            <span>
              {essential.disclaimer}
            </span>
          </div>
        </div>
      </div>

      {/* Panel Content Grid */}
      {isExpanded && (
        <div className="p-6 sm:p-8 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* 1. Permits & ID Required */}
            <div className="p-5 rounded-2xl bg-brand-bg border border-[#EADFC7]/80 space-y-3">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-white shadow-sm flex items-center justify-center text-[#2B2410] border border-[#EADFC7]/60 shrink-0">
                  <FileText className="w-4 h-4 text-[#F5B700]" />
                </div>
                <div>
                  <span className="text-[10px] uppercase font-bold text-brand-brown-muted block">
                    {essential.permits.required ? "Permits Mandatory" : "Government ID Only"}
                  </span>
                  <h4 className="font-serif font-bold text-sm text-[#2B2410]">
                    {essential.permits.name}
                  </h4>
                </div>
              </div>
              <p className="text-xs text-brand-brown-muted leading-relaxed">
                {essential.permits.details}
              </p>
              <div className="pt-2 border-t border-[#EADFC7]/60">
                <span className="text-[10px] font-bold text-brand-brown-muted block mb-1">
                  Accepted Documents for Verification:
                </span>
                <div className="flex flex-wrap gap-1">
                  {essential.permits.idAccepted.map((doc) => (
                    <span
                      key={doc}
                      className="px-2 py-0.5 rounded-md bg-white border border-[#EADFC7] text-[10px] font-medium text-[#2B2410]"
                    >
                      {doc}
                    </span>
                  ))}
                </div>
              </div>
              <div className="text-[10px] text-brand-brown-muted/80 italic">
                Source: {essential.permits.sourceAuthority}
              </div>
            </div>

            {/* 2. Altitude & Acclimatization (if applicable) */}
            {essential.altitude ? (
              <div className="p-5 rounded-2xl bg-brand-bg border border-[#EADFC7]/80 space-y-3">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-white shadow-sm flex items-center justify-center text-[#2B2410] border border-[#EADFC7]/60 shrink-0">
                    <MountainSnow className="w-4 h-4 text-[#F5B700]" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-bold text-brand-brown-muted block">
                      Elevation & Health
                    </span>
                    <h4 className="font-serif font-bold text-sm text-[#2B2410]">
                      {essential.altitude.elevation}
                    </h4>
                  </div>
                </div>
                <p className="text-xs text-brand-brown-muted leading-relaxed">
                  {essential.altitude.advice}
                </p>
                <div className="pt-2 border-t border-[#EADFC7]/60 text-[10px] text-brand-brown-muted/80 italic">
                  Source: {essential.altitude.sourceAuthority}
                </div>
              </div>
            ) : (
              <div className="p-5 rounded-2xl bg-brand-bg border border-[#EADFC7]/80 space-y-3">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-white shadow-sm flex items-center justify-center text-[#2B2410] border border-[#EADFC7]/60 shrink-0">
                    <MountainSnow className="w-4 h-4 text-[#F5B700]" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-bold text-brand-brown-muted block">
                      Elevation & Acclimatization
                    </span>
                    <h4 className="font-serif font-bold text-sm text-[#2B2410]">
                      Mild / Low Altitude Terrain
                    </h4>
                  </div>
                </div>
                <p className="text-xs text-brand-brown-muted leading-relaxed">
                  No high-altitude acclimatization or elevation safeguards required for this circuit. Standard travel comfort and sun protection recommended.
                </p>
              </div>
            )}

            {/* 3. Mobile Network & Telecom Regulations */}
            <div className="p-5 rounded-2xl bg-brand-bg border border-[#EADFC7]/80 space-y-3">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-white shadow-sm flex items-center justify-center text-[#2B2410] border border-[#EADFC7]/60 shrink-0">
                  <Wifi className="w-4 h-4 text-[#F5B700]" />
                </div>
                <div>
                  <span className="text-[10px] uppercase font-bold text-brand-brown-muted block">
                    Mobile Network Coverage
                  </span>
                  <h4 className="font-serif font-bold text-sm text-[#2B2410]">
                    {essential.network.recommendedCarriers.join(", ")}
                  </h4>
                </div>
              </div>
              <p className="text-xs text-brand-brown-muted leading-relaxed font-medium">
                {essential.network.simRule}
              </p>
              <p className="text-xs text-brand-brown-muted leading-relaxed">
                {essential.network.upiAndConnectivity}
              </p>
              <div className="pt-2 border-t border-[#EADFC7]/60 text-[10px] text-brand-brown-muted/80 italic">
                Source: {essential.network.sourceAuthority}
              </div>
            </div>

            {/* 4. Cash, ATMs & UPI */}
            <div className="p-5 rounded-2xl bg-brand-bg border border-[#EADFC7]/80 space-y-3">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-white shadow-sm flex items-center justify-center text-[#2B2410] border border-[#EADFC7]/60 shrink-0">
                  <CreditCard className="w-4 h-4 text-[#F5B700]" />
                </div>
                <div>
                  <span className="text-[10px] uppercase font-bold text-brand-brown-muted block">
                    ATMs & Cash Requirements
                  </span>
                  <h4 className="font-serif font-bold text-sm text-[#2B2410]">
                    Cash Readiness
                  </h4>
                </div>
              </div>
              <p className="text-xs text-brand-brown-muted leading-relaxed">
                {essential.cashAndAtm.availability}
              </p>
              <div className="pt-2 border-t border-[#EADFC7]/60 bg-brand-cream/50 p-2.5 rounded-xl">
                <span className="text-[10px] font-bold text-[#2B2410] block mb-0.5">
                  Recommendation:
                </span>
                <span className="text-xs text-[#2B2410] font-medium">
                  {essential.cashAndAtm.cashAdvice}
                </span>
              </div>
            </div>
          </div>

          {/* 5. Clothing & Recommended Gear */}
          <div className="p-5 rounded-2xl bg-brand-bg border border-[#EADFC7]/80 space-y-3">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-white shadow-sm flex items-center justify-center text-[#2B2410] border border-[#EADFC7]/60 shrink-0">
                <Shirt className="w-4 h-4 text-[#F5B700]" />
              </div>
              <div>
                <span className="text-[10px] uppercase font-bold text-brand-brown-muted block">
                  Packing & Weather Guidance
                </span>
                <h4 className="font-serif font-bold text-sm text-[#2B2410]">
                  Recommended Clothing & Essentials
                </h4>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-brand-brown-muted">
              <div>
                <span className="font-bold text-[#2B2410] block mb-0.5">Layers:</span>
                <span>{essential.clothingAndGear.layers}</span>
              </div>
              <div>
                <span className="font-bold text-[#2B2410] block mb-0.5">Footwear:</span>
                <span>{essential.clothingAndGear.footwear}</span>
              </div>
            </div>
            <div className="pt-2 border-t border-[#EADFC7]/60">
              <span className="text-[10px] font-bold uppercase tracking-wider text-brand-brown-muted block mb-1.5">
                Must-Pack Accessories:
              </span>
              <div className="flex flex-wrap gap-2">
                {essential.clothingAndGear.mustHave.map((item) => (
                  <span
                    key={item}
                    className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white border border-[#EADFC7] text-xs font-semibold text-[#2B2410]"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    <span>{item}</span>
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
