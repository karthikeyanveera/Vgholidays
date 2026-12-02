import React from "react";
import Image from "next/image";
import Link from "next/link";
import { themes } from "@/data/themes";
import { Sparkles, ArrowUpRight } from "lucide-react";
import { getBlurDataUrl, getThumbUrl } from "@/lib/image-blur";

export default function HolidayThemes() {
  return (
    <section id="themes" className="py-20 sm:py-28 px-4 sm:px-8 max-w-7xl mx-auto w-full min-w-0">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-14 sm:mb-18">
        <div className="inline-flex items-center gap-2 mb-3">
          <span className="font-serif font-black text-xs text-[#2B2410]/50 tracking-widest section-badge">
            05 — THEMES
          </span>
          <div className="w-8 h-px bg-[#EADFC7]" />
          <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-brand-cream text-[#2B2410] text-[11px] font-bold border border-brand-yellow/30">
            <Sparkles className="w-3 h-3 text-brand-yellow" />
            <span>Six Kinds of Holiday</span>
          </div>
        </div>
        <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-black text-brand-brown tracking-tight">
          What kind of holiday are you dreaming of?
        </h2>
        <p className="mt-3 text-brand-brown-muted text-sm sm:text-base leading-relaxed">
          Whether you crave solitude in Himalayan altitudes, sun-kissed sands, historical marvels, or intimate romance, find your rhythm.
        </p>
      </div>

      {/* 6 Arch-shaped Photographic Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10 w-full max-w-full min-w-0">
        {themes.map((theme) => (
          <Link
            key={theme.id}
            href={`/packages?theme=${theme.name}`}
            className="group relative w-full max-w-full min-w-0 flex flex-col items-center bg-white rounded-b-3xl border border-[#EADFC7] shadow-card hover:shadow-card-hover transition-all duration-500 transform hover:-translate-y-2 overflow-hidden"
          >
            {/* Arch-Shaped Top Image Container */}
            <div className="relative w-full aspect-[16/10] sm:aspect-[16/9] md:h-80 md:aspect-auto overflow-hidden arch-card">
              <Image
                src={getThumbUrl(theme.image)}
                alt={`${theme.name} Holiday Packages`}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                placeholder="blur"
                blurDataURL={getBlurDataUrl(theme.image)}
                className="w-full object-cover object-center group-hover:scale-110 transition-transform duration-700 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/85 via-black/20 to-transparent group-hover:from-brand-dark/95 transition-colors" />

              {/* Package Count Badge */}
              <div className="absolute top-6 left-6 px-3.5 py-1.5 rounded-full bg-white/90 backdrop-blur-md text-[11px] font-bold text-brand-brown shadow-sm">
                {theme.packageCount} Tour Packages
              </div>

              {/* Center Floating Icon Pill on Hover */}
              <div className="absolute bottom-6 inset-x-6 text-white text-center">
                <span className="text-xs uppercase tracking-widest text-brand-yellow font-bold">
                  {theme.tagline}
                </span>
                <h3 className="font-serif text-3xl sm:text-4xl font-black mt-1 group-hover:text-brand-cream transition-colors">
                  {theme.name}
                </h3>
              </div>
            </div>

            {/* Bottom Card Content */}
            <div className="p-6 text-center w-full flex flex-col items-center justify-between flex-1">
              <p className="text-xs sm:text-sm text-brand-brown-muted leading-relaxed line-clamp-2">
                {theme.description}
              </p>

              <div className="mt-5 inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-brand-cream text-brand-brown font-bold text-xs group-hover:bg-brand-yellow group-hover:text-brand-brown transition-all shadow-sm">
                <span>Explore {theme.name}</span>
                <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </div>
            </div>

            {/* Subtle Yellow Arch Glow Line on Hover */}
            <div className="absolute inset-x-0 bottom-0 h-1 bg-transparent group-hover:bg-brand-yellow transition-colors" />
          </Link>
        ))}
      </div>
    </section>
  );
}

