"use client";

import React from "react";
import {
  Compass,
  Wallet,
  Headphones,
  Hotel,
  Car,
  HeartHandshake,
  Sparkles,
} from "lucide-react";

const reasons = [
  {
    icon: Compass,
    title: "Personalized Travel Planning",
    description:
      "Every itinerary is thoughtfully adjusted around your travel pace, preferences, dietary choices, and family needs rather than rigid fixed groups.",
  },
  {
    icon: Wallet,
    title: "Affordable Tour Packages",
    description:
      "Honest, transparent pricing in Indian Rupees with verified inclusions. No surprise hidden fees, high markups, or obligatory commercial stops.",
  },
  {
    icon: Headphones,
    title: "Friendly Customer Support",
    description:
      "A dedicated trip coordinator reachable on WhatsApp from the moment you enquire until you return home safely with happy memories.",
  },
  {
    icon: Hotel,
    title: "Carefully Selected Stays",
    description:
      "We partner only with verified boutique resorts, heritage havelis, and luxury houseboats that maintain high cleanliness and hospitality standards.",
  },
  {
    icon: Car,
    title: "Comfortable Transportation",
    description:
      "Private, sanitized, air-conditioned vehicles driven by professional chauffeurs skilled in local mountain and coastal terrain.",
  },
  {
    icon: HeartHandshake,
    title: "Memorable Travel Experiences",
    description:
      "Curated local moments—from sunrise Shikara rides and tea tasting to private desert camps—designed to give you genuine connection to India.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-20 sm:py-28 px-4 sm:px-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-14 sm:mb-18">
        <div className="inline-flex items-center gap-2 mb-3">
          <span className="font-serif font-black text-xs text-[#2B2410]/50 tracking-widest section-badge">
            09 — COMMITMENT
          </span>
          <div className="w-8 h-px bg-[#EADFC7]" />
          <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-brand-cream text-[#2B2410] text-[11px] font-bold border border-brand-yellow/30">
            <Sparkles className="w-3 h-3 text-brand-yellow" />
            <span>The VG Holidays Promise</span>
          </div>
        </div>
        <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-black text-brand-brown tracking-tight">
          Why travel with VG Holidays?
        </h2>
        <p className="mt-3 text-brand-brown-muted text-sm sm:text-base leading-relaxed">
          We take the stress out of planning so you can immerse yourself completely in the wonder and warmth of India.
        </p>
      </div>

      {/* 6 Grid Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
        {reasons.map((reason, idx) => {
          const Icon = reason.icon;
          return (
            <div
              key={idx}
              className="bg-white rounded-3xl border border-[#EADFC7] p-8 shadow-card hover:shadow-card-hover transition-all duration-300 transform hover:-translate-y-1.5 flex flex-col justify-between group"
            >
              <div>
                <div className="w-12 h-12 rounded-2xl bg-brand-cream flex items-center justify-center text-brand-brown group-hover:bg-brand-yellow transition-colors mb-6 shadow-sm">
                  <Icon className="w-6 h-6 text-brand-brown" />
                </div>

                <h3 className="font-serif text-xl sm:text-2xl font-bold text-brand-brown group-hover:text-black transition-colors">
                  {reason.title}
                </h3>

                <p className="mt-3 text-xs sm:text-sm text-brand-brown-muted leading-relaxed font-normal">
                  {reason.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#EADFC7]/60 flex items-center gap-2 text-[11px] font-semibold text-brand-brown/70">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-yellow" />
                <span>VG Standard Guaranteed</span>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

