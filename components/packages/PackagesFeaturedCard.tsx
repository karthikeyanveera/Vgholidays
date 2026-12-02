"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import type { TourPackage } from "@/data/types";
import type { PackageCardData } from "@/lib/packages-db";
import { Clock, MapPin, Check, ArrowUpRight, Heart, Scale, Sparkles } from "lucide-react";
import { useTravel } from "@/context/TravelContext";
import { useAuth } from "@/context/AuthContext";
import PreferenceTagBadge from "@/components/PreferenceTagBadge";
import { getBlurDataUrl } from "@/lib/image-blur";

interface PackagesFeaturedCardProps {
  pkg: PackageCardData | TourPackage;
}

export default function PackagesFeaturedCard({ pkg }: PackagesFeaturedCardProps) {
  const router = useRouter();
  const { user, requireAuth } = useAuth();
  const { wishlist, toggleWishlist, compareList, toggleCompare } = useTravel();
  const [isHeartPopping, setIsHeartPopping] = useState(false);
  const [isComparePopping, setIsComparePopping] = useState(false);

  const isSaved = wishlist.includes(pkg.id);
  const isCompared = compareList.includes(pkg.id);

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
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
    <article className="group relative w-full max-w-full min-w-0 bg-white rounded-3xl sm:rounded-[36px] border border-[#EADFC7] shadow-xl hover:shadow-2xl transition-all duration-500 overflow-hidden mb-12">
      {/* Featured Ribbon Badge */}
      <div className="absolute top-6 left-6 z-20 flex items-center gap-2">
        <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#F5B700] text-[#2B2410] font-black text-xs shadow-md tracking-wider uppercase">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Curator’s Choice</span>
        </span>
        <span className="hidden sm:inline-flex px-3 py-1 rounded-full bg-black/60 backdrop-blur-md text-white text-xs font-semibold">
          {pkg.theme} Expedition
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch w-full max-w-full min-w-0">
        {/* Left 7 Cols: Wide Panoramic Photograph */}
        <div className="lg:col-span-7 relative w-full aspect-[16/10] sm:aspect-[16/9] md:h-80 lg:h-[460px] md:aspect-auto overflow-hidden bg-brand-dark">
          <Image
            src={pkg.image}
            alt={pkg.title}
            fill
            sizes="(max-width: 1024px) 100vw, 60vw"
            placeholder="blur"
            blurDataURL={getBlurDataUrl(pkg.image)}
            className="w-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1C170A]/85 via-black/20 to-transparent lg:hidden" />

          {/* Action buttons on photo for mobile/tablet */}
          <div className="absolute top-6 right-6 z-20 flex items-center gap-2">
            <button
              type="button"
              onClick={handleCompare}
              className={`w-11 h-11 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full backdrop-blur-md text-xs transition-all duration-200 transform ${
                isComparePopping ? "scale-125" : "scale-100"
              } ${
                isCompared
                  ? "bg-[#F5B700] text-[#2B2410] font-bold shadow-md"
                  : "bg-black/50 text-white hover:bg-white hover:text-[#2B2410]"
              }`}
              title="Compare package"
              aria-label="Compare package"
            >
              <Scale className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={handleWishlist}
              className={`w-11 h-11 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full backdrop-blur-md text-xs transition-all duration-200 transform ${
                isHeartPopping ? "scale-125" : "scale-100"
              } ${
                isSaved
                  ? "bg-white text-rose-600 shadow-md"
                  : "bg-black/50 text-white hover:bg-white hover:text-rose-600"
              }`}
              title="Save to wishlist"
              aria-label="Save to wishlist"
            >
              <Heart className={`w-4 h-4 ${isSaved ? "fill-rose-600" : ""}`} />
            </button>
          </div>
        </div>

        {/* Right 5 Cols: Editorial Package Narrative */}
        <div className="lg:col-span-5 p-6 sm:p-8 lg:p-10 flex flex-col justify-between bg-white space-y-6 min-w-0">
          <div>
            <div className="flex items-center gap-2 text-xs text-brand-brown-muted mb-2">
              <span className="flex items-center gap-1 font-semibold text-[#2B2410]">
                <MapPin className="w-3.5 h-3.5 text-[#F5B700]" />
                {pkg.destinationName}, {pkg.state}
              </span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-[#F5B700]" />
                {pkg.duration.days} Days / {pkg.duration.nights} Nights
              </span>
            </div>

            <h2 className="font-serif text-2xl sm:text-4xl font-black text-[#2B2410] group-hover:text-black transition-colors leading-[1.12]">
              {pkg.title}
            </h2>

            {/* Sample Rating Tag */}
            <div className="flex items-center gap-2 mt-2.5">
              <span className="text-sm font-bold text-[#F5B700]">★ {pkg.rating}</span>
              <span className="text-xs text-brand-brown-muted font-normal">
                ({pkg.reviewCount} sample reviews)
              </span>
              <span className="text-[10px] uppercase font-bold text-[#2B2410] bg-brand-cream border border-[#F5B700]/30 px-2 py-0.5 rounded-full">
                Sample
              </span>
            </div>

            <p className="mt-4 text-xs sm:text-sm text-brand-brown-muted leading-relaxed line-clamp-3">
              {pkg.overview}
            </p>

            {/* Key Highlights list */}
            <div className="mt-5 space-y-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-brand-brown-muted">
                Circuit Highlights:
              </span>
              <ul className="space-y-1.5 text-xs text-[#2B2410]">
                {pkg.activities.slice(0, 3).map((act, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>{act}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Preference Tags */}
            <div className="mt-5 flex flex-wrap gap-1.5">
              <PreferenceTagBadge tag={pkg.fitnessLevel} size="sm" />
              {pkg.preferenceTags?.map((tag) => (
                <PreferenceTagBadge key={tag} tag={tag} size="sm" />
              ))}
              {pkg.unverifiedTags?.map((tag) => (
                <PreferenceTagBadge key={tag} tag={tag} isUnverified size="sm" />
              ))}
            </div>
          </div>

          {/* Pricing & CTA */}
          <div className="pt-6 border-t border-[#EADFC7] flex flex-wrap items-center justify-between gap-3">
            <div>
              <span className="text-[10px] uppercase font-bold text-brand-brown-muted tracking-wider block">
                Starting from
              </span>
              <div className="flex items-baseline gap-1.5">
                <span className="font-serif font-black text-3xl sm:text-4xl text-[#2B2410]">
                  ₹{pkg.price.toLocaleString("en-IN")}
                </span>
                {pkg.originalPrice && (
                  <span className="text-xs text-brand-brown-muted line-through">
                    ₹{pkg.originalPrice.toLocaleString("en-IN")}
                  </span>
                )}
              </div>
              <span className="text-[10px] text-brand-brown-muted">per person</span>
            </div>

            <Link
              href={`/packages/${pkg.slug}`}
              prefetch={Boolean(user)}
              onMouseEnter={() => {
                if (user) router.prefetch(`/packages/${pkg.slug}`);
              }}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#2B2410] text-[#F5B700] hover:bg-[#F5B700] hover:text-[#2B2410] text-xs sm:text-sm font-black transition-all duration-300 shadow-md hover:shadow-lg active:scale-95 group/btn"
            >
              <span>Explore Itinerary</span>
              <ArrowUpRight className="w-4 h-4 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
