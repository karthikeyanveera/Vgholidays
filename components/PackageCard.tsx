"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { TourPackage } from "@/data/types";
import { Heart, Scale, Clock, ArrowUpRight, Check, MapPin } from "lucide-react";
import { useTravel } from "@/context/TravelContext";

interface PackageCardProps {
  pkg: TourPackage;
  index?: number;
}

export default function PackageCard({ pkg, index = 0 }: PackageCardProps) {
  const { wishlist, toggleWishlist, compareList, toggleCompare } = useTravel();

  const isSaved = wishlist.includes(pkg.id);
  const isCompared = compareList.includes(pkg.id);

  // Subtle alternation in hanging tilt angle for magazine aesthetic
  const tiltClass =
    index % 3 === 0
      ? "hover:-rotate-1"
      : index % 3 === 1
      ? "hover:rotate-1"
      : "hover:-rotate-0.5";

  return (
    <div
      className={`group relative bg-white rounded-3xl border border-[#EADFC7] shadow-card hover:shadow-card-hover transition-all duration-500 transform hover:-translate-y-2 ${tiltClass} flex flex-col overflow-hidden`}
    >
      {/* Hanging Tag Pin Effect on Desktop */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-brand-yellow border-2 border-brand-brown z-20 shadow-sm pointer-events-none hidden sm:block" />

      {/* Image Container */}
      <div className="relative h-64 sm:h-72 w-full overflow-hidden">
        <Image
          src={pkg.image}
          alt={pkg.title}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover object-center group-hover:scale-108 transition-transform duration-700 ease-out"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/85 via-black/20 to-transparent" />

        {/* Top Floating Badges */}
        <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-10">
          <span className="px-3 py-1 rounded-full bg-white/90 backdrop-blur-md text-[11px] font-bold text-brand-brown shadow-sm flex items-center gap-1">
            <MapPin className="w-3 h-3 text-brand-yellow" />
            {pkg.destinationName}
          </span>

          <div className="flex items-center gap-1.5">
            {/* Compare Button */}
            <button
              type="button"
              onClick={() => toggleCompare(pkg.id)}
              className={`p-2 rounded-full backdrop-blur-md text-xs transition-all ${
                isCompared
                  ? "bg-brand-yellow text-brand-brown font-bold"
                  : "bg-black/40 text-white hover:bg-white hover:text-brand-brown"
              }`}
              title={isCompared ? "Remove from Compare" : "Compare this package"}
              aria-label="Compare package"
            >
              <Scale className="w-3.5 h-3.5" />
            </button>

            {/* Wishlist Button */}
            <button
              type="button"
              onClick={() => toggleWishlist(pkg.id)}
              className={`p-2 rounded-full backdrop-blur-md text-xs transition-all ${
                isSaved
                  ? "bg-white text-rose-500 shadow-md"
                  : "bg-black/40 text-white hover:bg-white hover:text-rose-500"
              }`}
              title={isSaved ? "Remove from Wishlist" : "Save to Wishlist"}
              aria-label="Save to wishlist"
            >
              <Heart className={`w-3.5 h-3.5 ${isSaved ? "fill-rose-500" : ""}`} />
            </button>
          </div>
        </div>

        {/* Bottom Image Overlay Details */}
        <div className="absolute bottom-4 left-4 right-4 text-white z-10">
          <div className="flex items-center justify-between text-xs mb-1">
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-black/40 backdrop-blur-sm text-[11px] text-brand-cream">
              <Clock className="w-3 h-3 text-brand-yellow" />
              {pkg.duration.days} Days / {pkg.duration.nights} Nights
            </span>
            <span className="px-2 py-0.5 rounded-full bg-black/50 backdrop-blur-sm text-[11px] font-bold text-brand-yellow">
              ★ {pkg.rating} <span className="opacity-70 text-white font-normal">({pkg.reviewCount})</span>
            </span>
          </div>
          <h3 className="font-serif text-xl sm:text-2xl font-black text-white group-hover:text-brand-cream transition-colors leading-tight">
            {pkg.title}
          </h3>
        </div>
      </div>

      {/* Card Body */}
      <div className="p-5 sm:p-6 flex flex-col justify-between flex-1 bg-white">
        <div>
          <p className="text-xs sm:text-sm text-brand-brown-muted line-clamp-2 leading-relaxed">
            {pkg.shortDescription}
          </p>

          {/* Key highlights / travel style tags */}
          <div className="mt-4 flex flex-wrap gap-1.5">
            <span className="px-2.5 py-1 rounded-full bg-brand-cream text-brand-brown font-semibold text-[11px]">
              {pkg.theme}
            </span>
            <span className="px-2.5 py-1 rounded-full bg-brand-bg border border-[#EADFC7] text-brand-brown/80 text-[11px]">
              {pkg.region}
            </span>
          </div>
        </div>

        {/* Pricing and Action Button */}
        <div className="mt-6 pt-4 border-t border-[#EADFC7] flex items-center justify-between">
          <div>
            <div className="text-[10px] uppercase font-bold text-brand-brown-muted">
              Starting from
            </div>
            <div className="flex items-baseline gap-1.5">
              <span className="font-serif font-black text-2xl text-brand-brown">
                ₹{pkg.price.toLocaleString("en-IN")}
              </span>
              {pkg.originalPrice && (
                <span className="text-xs text-brand-brown-muted/70 line-through">
                  ₹{pkg.originalPrice.toLocaleString("en-IN")}
                </span>
              )}
            </div>
            <span className="text-[10px] text-brand-brown-muted">per person</span>
          </div>

          <Link
            href={`/packages/${pkg.slug}`}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-brand-brown text-white text-xs font-bold hover:bg-brand-yellow hover:text-brand-brown transition-all shadow-sm group/btn"
          >
            <span>View Details</span>
            <ArrowUpRight className="w-3.5 h-3.5 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
          </Link>
        </div>
      </div>
    </div>
  );
}

