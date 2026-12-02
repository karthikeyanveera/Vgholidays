"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import type { TourPackage } from "@/data/types";
import type { PackageCardData } from "@/lib/packages-db";
import { Heart, Scale, Clock, ArrowUpRight, MapPin, Check, Sparkles } from "lucide-react";
import { useTravel } from "@/context/TravelContext";
import { useAuth } from "@/context/AuthContext";
import PreferenceTagBadge from "@/components/PreferenceTagBadge";
import { getBlurDataUrl, getThumbUrl } from "@/lib/image-blur";

interface PackageCardProps {
  pkg: PackageCardData | TourPackage;
  index?: number;
  featured?: boolean;
}

export default function PackageCard({ pkg, featured = false }: PackageCardProps) {
  const router = useRouter();
  const { user, requireAuth } = useAuth();
  const { wishlist, toggleWishlist, compareList, toggleCompare } = useTravel();
  const [isHeartPopping, setIsHeartPopping] = useState(false);
  const [isComparePopping, setIsComparePopping] = useState(false);

  const isSaved = wishlist.includes(pkg.id);
  const isCompared = compareList.includes(pkg.id);

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    requireAuth(
      {
        type: "wishlist",
        label: "save packages to your wishlist",
        packageId: pkg.id,
        slug: pkg.slug,
      },
      () => {
        setIsHeartPopping(true);
        toggleWishlist(pkg.id);
        setTimeout(() => setIsHeartPopping(false), 400);
      }
    );
  };

  const handleCompare = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    requireAuth(
      {
        type: "compare",
        label: "compare tour packages",
        packageId: pkg.id,
        slug: pkg.slug,
      },
      () => {
        setIsComparePopping(true);
        toggleCompare(pkg.id);
        setTimeout(() => setIsComparePopping(false), 400);
      }
    );
  };

  return (
    <article
      className={`group relative w-full max-w-full min-w-0 bg-white rounded-3xl border border-[#EADFC7] shadow-card hover:shadow-card-hover transition-all duration-500 flex flex-col overflow-hidden will-change-transform ${
        featured
          ? "md:col-span-2 lg:col-span-2 ring-2 ring-[#F5B700]/30"
          : ""
      }`}
    >
      {/* Hanging Tag Pin Cord on Top (clean, stylized editorial touch) */}
      <div className="absolute top-0 left-8 w-1.5 h-3 bg-[#C5A869]/70 rounded-b-sm z-20 pointer-events-none hidden sm:block" />
      <div className="absolute -top-1.5 left-7 w-3.5 h-3.5 rounded-full bg-[#F5B700] border-2 border-[#2B2410] z-20 shadow-sm pointer-events-none hidden sm:block" />

      {/* Image Container */}
      <div className={`relative w-full overflow-hidden bg-brand-dark ${featured ? "aspect-[16/10] sm:aspect-[16/9] md:h-80 lg:h-96 md:aspect-auto" : "aspect-[16/10] sm:aspect-[16/9] md:h-80 md:aspect-auto"}`}>
        <Image
          src={getThumbUrl(pkg.image)}
          alt={`${pkg.title} - ${pkg.destinationName}`}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          placeholder="blur"
          blurDataURL={getBlurDataUrl(pkg.image)}
          className="w-full object-cover object-center group-hover:scale-108 transition-transform duration-700 ease-out"
        />

        {/* Lighting sheen effect on hover */}
        <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out pointer-events-none" />

        {/* Subtle bottom gradient only (preserving photo clarity) */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#1C170A]/90 via-[#1C170A]/35 to-transparent" />

        {/* Top Floating Chips & Action Buttons */}
        <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-10 pointer-events-auto">
          {/* Destination Chip */}
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/95 backdrop-blur-md text-[11px] font-bold text-[#2B2410] shadow-sm">
            <MapPin className="w-3 h-3 text-[#F5B700]" />
            <span>{pkg.destinationName}</span>
          </span>

          <div className="flex items-center gap-2">
            {/* Compare Toggle Button */}
            <button
              type="button"
              onClick={handleCompare}
              className={`w-10 h-10 min-w-[40px] min-h-[40px] flex items-center justify-center rounded-full backdrop-blur-md text-xs transition-all duration-200 transform ${
                isComparePopping ? "scale-125" : "scale-100"
              } ${
                isCompared
                  ? "bg-[#F5B700] text-[#2B2410] font-black shadow-md ring-2 ring-white/50"
                  : "bg-black/50 text-white hover:bg-white hover:text-[#2B2410]"
              }`}
              title={isCompared ? "Remove from Compare" : "Compare this package"}
              aria-label="Compare package"
            >
              <Scale className="w-4 h-4" />
            </button>

            {/* Wishlist Button */}
            <button
              type="button"
              onClick={handleWishlist}
              className={`w-10 h-10 min-w-[40px] min-h-[40px] flex items-center justify-center rounded-full backdrop-blur-md text-xs transition-all duration-200 transform ${
                isHeartPopping ? "scale-125" : "scale-100"
              } ${
                isSaved
                  ? "bg-white text-rose-600 shadow-md ring-2 ring-rose-400/40"
                  : "bg-black/50 text-white hover:bg-white hover:text-rose-600"
              }`}
              title={isSaved ? "Remove from Wishlist" : "Save to Wishlist"}
              aria-label="Save to wishlist"
            >
              <Heart className={`w-4 h-4 ${isSaved ? "fill-rose-600" : ""}`} />
            </button>
          </div>
        </div>

        {/* Bottom Image Overlay Details */}
        <div className="absolute bottom-4 left-4 right-4 text-white z-10">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs mb-1.5">
            {/* Duration */}
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-black/50 backdrop-blur-sm text-[11px] font-medium text-brand-cream border border-white/10">
              <Clock className="w-3 h-3 text-[#F5B700]" />
              {pkg.duration.days}D / {pkg.duration.nights}N
            </span>

            {/* Sample Rating Tag */}
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-black/60 backdrop-blur-sm text-[11px] font-bold text-[#F5B700] border border-white/10">
              <span>★ {pkg.rating}</span>
              <span className="text-[9px] uppercase font-bold text-white/90 bg-white/20 px-1.5 py-0.2 rounded tracking-wider">
                Sample
              </span>
            </span>
          </div>

          <h3 className="font-serif text-xl sm:text-2xl font-black text-white group-hover:text-brand-cream transition-colors leading-tight">
            {pkg.title}
          </h3>
        </div>
      </div>

      {/* Card Body */}
      <div className="p-5 sm:p-6 flex flex-col justify-between flex-1 bg-white space-y-4">
        <div>
          <p className="text-xs sm:text-sm text-brand-brown-muted line-clamp-2 leading-relaxed">
            {pkg.shortDescription}
          </p>

          {/* Highlights Reveal (Visible on hover on desktop, always visible on touch) */}
          <div className="mt-3.5 pt-3 border-t border-[#EADFC7]/60 space-y-1.5">
            <span className="text-[10px] uppercase font-bold tracking-wider text-[#2B2410]/70 flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-[#F5B700]" />
              <span>Itinerary Highlights:</span>
            </span>
            <ul className="space-y-1 text-xs text-[#2B2410]">
              {pkg.activities.slice(0, 3).map((act, i) => (
                <li key={i} className="flex items-center gap-2 line-clamp-1">
                  <Check className="w-3 h-3 text-emerald-600 shrink-0" />
                  <span className="truncate">{act}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Traveller Preference Badges */}
          <div className="pt-3 flex flex-wrap gap-1.5">
            <PreferenceTagBadge tag={pkg.fitnessLevel} size="sm" />
            {pkg.preferenceTags?.slice(0, 2).map((t) => (
              <PreferenceTagBadge key={t} tag={t} size="sm" />
            ))}
            {pkg.unverifiedTags && pkg.unverifiedTags.length > 0 && (
              <PreferenceTagBadge tag={pkg.unverifiedTags[0]} isUnverified size="sm" />
            )}
          </div>
        </div>

        {/* Pricing and Action Button (No clipping at bottom) */}
        <div className="pt-4 border-t border-[#EADFC7] flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="text-[10px] uppercase font-bold tracking-wider text-brand-brown-muted">
              Starting from
            </div>
            <div className="flex items-baseline gap-1.5">
              <span className="font-serif font-black text-2xl text-[#2B2410]">
                ₹{pkg.price.toLocaleString("en-IN")}
              </span>
              {pkg.originalPrice && (
                <span className="text-xs text-brand-brown-muted/70 line-through">
                  ₹{pkg.originalPrice.toLocaleString("en-IN")}
                </span>
              )}
            </div>
            <span className="text-[10px] text-brand-brown-muted block">per person</span>
          </div>

          <Link
            href={`/packages/${pkg.slug}`}
            prefetch={Boolean(user)}
            onMouseEnter={() => {
              if (user) router.prefetch(`/packages/${pkg.slug}`);
            }}
            onTouchStart={() => {
              if (user) router.prefetch(`/packages/${pkg.slug}`);
            }}
            className="inline-flex items-center gap-1.5 px-4 sm:px-5 py-2.5 rounded-full bg-[#2B2410] text-[#F5B700] hover:bg-[#F5B700] hover:text-[#2B2410] text-xs font-bold transition-all duration-200 shadow-sm hover:shadow-md shrink-0 active:scale-95 group/btn"
          >
            <span>View Details</span>
            <ArrowUpRight className="w-3.5 h-3.5 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
          </Link>
        </div>
      </div>
    </article>
  );
}
