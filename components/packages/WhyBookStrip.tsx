"use client";

import React from "react";
import { ShieldCheck, Hotel, Car, Headphones, Sparkles } from "lucide-react";

const pillars = [
  {
    icon: ShieldCheck,
    title: "100% Private Itineraries",
    desc: "No forced bus groups or shared stranger pacing.",
  },
  {
    icon: Hotel,
    title: "Personally Verified Stays",
    desc: "Inspected boutique resorts, heritage havelis & houseboats.",
  },
  {
    icon: Car,
    title: "Dedicated Sanitized Vehicle",
    desc: "Private air-conditioned car & experienced local chauffeur.",
  },
  {
    icon: Headphones,
    title: "WhatsApp Trip Concierge",
    desc: "Real human coordinator available throughout your travels.",
  },
];

export default function WhyBookStrip() {
  return (
    <section className="my-16 py-8 px-6 sm:px-8 bg-brand-cream/60 rounded-3xl border border-[#EADFC7] shadow-sm">
      <div className="flex items-center gap-2 mb-6">
        <Sparkles className="w-4 h-4 text-[#F5B700]" />
        <span className="font-serif font-black text-sm uppercase tracking-wider text-[#2B2410]">
          The VG Holidays Standard
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {pillars.map((item, idx) => {
          const Icon = item.icon;
          return (
            <div key={idx} className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-2xl bg-white border border-[#EADFC7] text-[#2B2410] flex items-center justify-center shrink-0 shadow-sm">
                <Icon className="w-5 h-5 text-[#2B2410]" />
              </div>
              <div>
                <h4 className="font-serif font-bold text-sm text-[#2B2410]">
                  {item.title}
                </h4>
                <p className="text-xs text-brand-brown-muted mt-0.5 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

