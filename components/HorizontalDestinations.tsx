"use client";

import React, { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ChevronLeft, ChevronRight, Sparkles } from "lucide-react";
import { getBlurDataUrl, getThumbUrl } from "@/lib/image-blur";

interface StorySlide {
  id: string;
  name: string;
  region: string;
  state: string;
  quote: string;
  description: string;
  image: string;
  packageSlug: string;
}

const storytellingDestinations: StorySlide[] = [
  {
    id: "kashmir",
    name: "Kashmir",
    region: "North India",
    state: "Jammu & Kashmir",
    quote: "Paradise reflected upon still waters.",
    description:
      "Drift silently in a Shikara under the golden light of sunset, where snow-dusted mountains embrace mirrored waters.",
    image:
      "/images/kashmir-dal-lake.jpg",
    packageSlug: "kashmir-valley-tour",
  },
  {
    id: "ladakh",
    name: "Ladakh",
    region: "North India",
    state: "Ladakh",
    quote: "Stark mountain passes where silence speaks.",
    description:
      "Cross the highest motorable road at Khardung La and behold Pangong's indigo waters nestled under endless azure skies.",
    image:
      "/images/photo-1581793745862-99fde7fa73d2.webp",
    packageSlug: "ladakh-adventure",
  },
  {
    id: "kerala",
    name: "Kerala",
    region: "South India",
    state: "Kerala",
    quote: "God's Own Country in emerald shades.",
    description:
      "Wake to gentle birdsong on a wooden houseboat as morning mist rolls over tranquil lagoons and swaying coconut groves.",
    image:
      "/images/photo-1602216056096-3b40cc0c9944.webp",
    packageSlug: "kerala-backwater-experience",
  },
  {
    id: "jaipur",
    name: "Jaipur",
    region: "Rajasthan",
    state: "Rajasthan",
    quote: "Regal splendours of royal dynasties.",
    description:
      "Wander ancient pink sandstone ramparts and marvel at the 953 honeycomb windows of Hawa Mahal whispering tales of valour.",
    image:
      "/images/photo-1477587458883-47145ed94245.webp",
    packageSlug: "jaipur-heritage-tour",
  },
  {
    id: "goa",
    name: "Goa",
    region: "Beaches",
    state: "Goa",
    quote: "Sun, sea breezes & barefoot freedom.",
    description:
      "Sip coconut water under swaying palm canopies, explore pastel Portuguese villas, and chase sunsets along golden shores.",
    image:
      "/images/photo-1512343879784-a960bf40e7f2.webp",
    packageSlug: "goa-beach-holiday",
  },
  {
    id: "meghalaya",
    name: "Meghalaya",
    region: "East & North-East",
    state: "Meghalaya",
    quote: "The sacred abode of clouds & living bridges.",
    description:
      "Trek through ancient rainforests to double-decker living root bridges and glide on crystal-clear waters in Dawki.",
    image:
      "/images/photo-1596401057633-54a8fe8ef647.webp",
    packageSlug: "manali-escape", // or fallback package
  },
];

export default function HorizontalDestinations() {
  const containerRef = useRef<HTMLDivElement>(null);

  const scrollLeft = () => {
    if (containerRef.current) {
      containerRef.current.scrollBy({ left: -420, behavior: "smooth" });
    }
  };

  const scrollRight = () => {
    if (containerRef.current) {
      containerRef.current.scrollBy({ left: 420, behavior: "smooth" });
    }
  };

  return (
    <section className="py-20 sm:py-28 bg-[#201A0B] text-white overflow-hidden relative border-y border-[#F5B700]/20 w-full max-w-full min-w-0">
      {/* Editorial Header */}
      <div className="max-w-7xl mx-auto px-5 sm:px-8 mb-10 sm:mb-14 flex flex-col md:flex-row md:items-end justify-between gap-6 min-w-0">
        <div>
          <div className="flex items-center gap-2 mb-3">
            <span className="font-serif font-black text-xs text-[#F5B700]/70 tracking-widest section-badge">
              02 — JOURNALS
            </span>
            <div className="w-8 h-px bg-white/20" />
            <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-white/10 text-brand-yellow text-[11px] font-bold border border-brand-yellow/30">
              <Sparkles className="w-3 h-3" />
              <span>Curated Visual Journeys</span>
            </div>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white">
            India in motion.
          </h2>
          <p className="mt-2 text-white/70 max-w-xl text-sm sm:text-base font-light">
            Scroll horizontally through our signature destinations, each possessing a singular spirit and timeless landscape.
          </p>
        </div>

        {/* Carousel Arrow Controls */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={scrollLeft}
            className="p-3 rounded-full bg-white/10 hover:bg-brand-yellow hover:text-brand-brown text-white transition-all border border-white/20 active:scale-95"
            aria-label="Scroll left"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={scrollRight}
            className="p-3 rounded-full bg-white/10 hover:bg-brand-yellow hover:text-brand-brown text-white transition-all border border-white/20 active:scale-95"
            aria-label="Scroll right"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Horizontal Carousel Track */}
      <div
        ref={containerRef}
        className="flex gap-6 sm:gap-8 overflow-x-auto max-w-full min-w-0 px-5 sm:px-8 pb-8 pt-2 scrollbar-none snap-x snap-mandatory"
        style={{ scrollBehavior: "smooth" }}
      >
        {storytellingDestinations.map((dest, idx) => (
          <div
            key={dest.id}
            className="shrink-0 w-[85vw] sm:w-[480px] lg:w-[540px] max-w-full snap-center group relative rounded-3xl overflow-hidden bg-brand-dark/80 border border-white/15 shadow-2xl transition-all duration-500 hover:border-brand-yellow/60"
          >
            {/* Story Image Container */}
            <div className="relative aspect-[16/10] sm:aspect-[16/9] md:h-80 lg:h-[460px] md:aspect-auto w-full overflow-hidden">
              <Image
                src={getThumbUrl(dest.image)}
                alt={dest.name}
                fill
                sizes="(max-width: 640px) 85vw, 540px"
                placeholder="blur"
                blurDataURL={getBlurDataUrl(dest.image)}
                className="w-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-brand-dark/40 to-transparent" />

              {/* Number and Region Tag */}
              <div className="absolute top-5 left-5 right-5 flex items-center justify-between">
                <span className="font-serif font-black text-2xl text-brand-yellow/80">
                  0{idx + 1}
                </span>
                <span className="px-3 py-1 rounded-full bg-black/50 backdrop-blur-md text-[11px] uppercase tracking-wider font-semibold text-white/90 border border-white/20">
                  {dest.state}
                </span>
              </div>

              {/* Bottom Content Area */}
              <div className="absolute bottom-6 inset-x-6">
                <p className="text-xs uppercase tracking-widest text-brand-yellow font-bold mb-1">
                  {dest.region}
                </p>
                <h3 className="font-serif text-3xl sm:text-4xl font-black text-white">
                  {dest.name}
                </h3>
                <p className="font-serif italic text-sm sm:text-base text-brand-cream mt-1.5 line-clamp-1">
                  “{dest.quote}”
                </p>
                <p className="text-xs sm:text-sm text-white/80 mt-2 font-light line-clamp-2 leading-relaxed">
                  {dest.description}
                </p>

                {/* Explore Link */}
                <div className="mt-5 pt-4 border-t border-white/20 flex items-center justify-between">
                  <span className="text-xs text-white/60">Signature VG Tour</span>
                  <Link
                    href={`/packages/${dest.packageSlug}`}
                    prefetch={false}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-yellow text-brand-brown text-xs font-bold hover:bg-white transition-colors"
                  >
                    <span>View Itinerary</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

