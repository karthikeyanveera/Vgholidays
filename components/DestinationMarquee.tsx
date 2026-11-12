"use client";

import React from "react";
import Link from "next/link";
import { Sparkles } from "lucide-react";

const marqueeDestinations = [
  { name: "Manali", state: "Himachal", slug: "manali" },
  { name: "Jaipur", state: "Rajasthan", slug: "jaipur" },
  { name: "Kerala", state: "God's Own Country", slug: "kerala-alleppey" },
  { name: "Goa", state: "Coastal Haven", slug: "goa" },
  { name: "Ladakh", state: "High Himalayas", slug: "ladakh" },
  { name: "Udaipur", state: "City of Lakes", slug: "udaipur" },
  { name: "Darjeeling", state: "Tea Gardens", slug: "darjeeling" },
  { name: "Andaman", state: "Coral Islands", slug: "andaman" },
  { name: "Ooty", state: "Nilgiri Hills", slug: "ooty" },
  { name: "Munnar", state: "Emerald Slopes", slug: "munnar" },
];

export default function DestinationMarquee() {
  return (
    <div className="relative w-full bg-brand-brown text-white py-4 sm:py-5 overflow-hidden border-y border-brand-yellow/30 group">
      {/* Decorative side fades */}
      <div className="absolute left-0 top-0 bottom-0 w-16 sm:w-28 bg-gradient-to-r from-brand-brown to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-16 sm:w-28 bg-gradient-to-l from-brand-brown to-transparent z-10 pointer-events-none" />

      {/* Marquee Track */}
      <div className="flex w-max animate-marquee group-hover:[animation-play-state:paused]">
        {/* We repeat the array twice for seamless continuous loop */}
        {[...marqueeDestinations, ...marqueeDestinations].map((dest, index) => (
          <Link
            key={`${dest.slug}-${index}`}
            href={`/destinations#${dest.slug}`}
            className="flex items-center gap-3 sm:gap-4 px-5 sm:px-8 group/item hover:text-brand-yellow transition-colors whitespace-nowrap"
          >
            <span className="font-serif text-lg sm:text-2xl font-bold tracking-tight">
              {dest.name}
            </span>
            <span className="text-[11px] uppercase tracking-widest text-brand-cream/60 group-hover/item:text-brand-yellow/80">
              {dest.state}
            </span>
            <Sparkles className="w-3.5 h-3.5 text-brand-yellow/50 group-hover/item:text-brand-yellow transition-transform group-hover/item:rotate-45" />
          </Link>
        ))}
      </div>
    </div>
  );
}

