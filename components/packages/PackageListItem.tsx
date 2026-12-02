"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import type { TourPackage } from "@/data/types";
import type { PackageCardData } from "@/lib/packages-db";
import { Clock, Check, ArrowUpRight, Heart, Scale } from "lucide-react";
import { useTravel } from "@/context/TravelContext";
import { useAuth } from "@/context/AuthContext";
import PreferenceTagBadge from "@/components/PreferenceTagBadge";
import { getBlurDataUrl, getThumbUrl } from "@/lib/image-blur";

interface PackageListItemProps {
  pkg: PackageCardData | TourPackage;
}

export default function PackageListItem({ pkg }: PackageListItemProps) {
  const router = useRouter();
  const { user, requireAuth } = useAuth();
  const { wishlist, toggleWishlist, compareList, toggleCompare } = useTravel();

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
        toggleWishlist(pkg.id);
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
        toggleCompare(pkg.id);
      }
    );
  };

  return (
    <article className="group bg-white rounded-3xl border border-[#EADFC7] shadow-sm hover:shadow-card-hover transition-all duration-300 p-4 sm:p-5 flex flex-col md:flex-row items-center gap-5 sm:gap-6">
      {/* Thumbnail Image */}
      <div className="relative w-full md:w-64 h-48 md:h-44 rounded-2xl overflow-hidden shrink-0 bg-brand-dark">
        <Image
          src={getThumbUrl(pkg.image)}
          alt={pkg.title}
          fill
          sizes="(max-width: 768px) 100vw, 256px"
          placeholder="blur"
          blurDataURL={getBlurDataUrl(pkg.image)}
          className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-white/95 text-[10px] font-bold text-[#2B2410] shadow-sm">
          {pkg.destinationName}
        </div>

        <div className="absolute top-3 right-3 flex items-center gap-1.5">
          <button
            type="button"
            onClick={handleCompare}
            className={`p-1.5 rounded-full backdrop-blur-md text-xs transition-all ${
              isCompared ? "bg-[#F5B700] text-[#2B2410]" : "bg-black/50 text-white hover:bg-white hover:text-[#2B2410]"
            }`}
            title="Compare"
          >
            <Scale className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={handleWishlist}
            className={`p-1.5 rounded-full backdrop-blur-md text-xs transition-all ${
              isSaved ? "bg-white text-rose-600" : "bg-black/50 text-white hover:bg-white hover:text-rose-600"
            }`}
            title="Save"
          >
            <Heart className={`w-3.5 h-3.5 ${isSaved ? "fill-rose-600" : ""}`} />
          </button>
        </div>
      </div>

      {/* Middle Details */}
      <div className="flex-1 w-full space-y-2">
        <div className="flex items-center gap-2 text-xs text-brand-brown-muted">
          <span className="font-semibold text-[#2B2410] flex items-center gap-1">
            <Clock className="w-3 h-3 text-[#F5B700]" />
            {pkg.duration.days}D / {pkg.duration.nights}N
          </span>
          <span>•</span>
          <span className="font-bold text-[#2B2410]">★ {pkg.rating}</span>
          <span className="text-[9px] uppercase font-bold text-white/90 bg-[#2B2410]/70 px-1.5 py-0.2 rounded">
            Sample
          </span>
          <span>•</span>
          <span className="text-[11px] font-medium text-brand-brown-muted">{pkg.theme}</span>
        </div>

        <h3 className="font-serif text-xl sm:text-2xl font-black text-[#2B2410] group-hover:text-[#E0A600] transition-colors">
          {pkg.title}
        </h3>

        <p className="text-xs text-brand-brown-muted line-clamp-2 leading-relaxed">
          {pkg.shortDescription}
        </p>

        <div className="flex flex-wrap gap-2 pt-1 text-[11px] text-[#2B2410]">
          {pkg.activities.slice(0, 3).map((act, i) => (
            <span key={i} className="inline-flex items-center gap-1 text-xs">
              <Check className="w-3 h-3 text-emerald-600 shrink-0" />
              <span>{act}</span>
            </span>
          ))}
        </div>

        {/* Preference Tags */}
        <div className="flex flex-wrap gap-1.5 pt-1.5">
          <PreferenceTagBadge tag={pkg.fitnessLevel} size="sm" />
          {pkg.preferenceTags?.slice(0, 2).map((t) => (
            <PreferenceTagBadge key={t} tag={t} size="sm" />
          ))}
        </div>
      </div>

      {/* Right Pricing & Action */}
      <div className="w-full md:w-auto md:text-right pt-3 md:pt-0 border-t md:border-t-0 border-[#EADFC7] flex md:flex-col items-center md:items-end justify-between shrink-0 gap-3">
        <div>
          <span className="text-[10px] uppercase font-bold text-brand-brown-muted block">
            Starting from
          </span>
          <div className="font-serif font-black text-2xl text-[#2B2410]">
            ₹{pkg.price.toLocaleString("en-IN")}
          </div>
          <span className="text-[10px] text-brand-brown-muted">per person</span>
        </div>

        <Link
          href={`/packages/${pkg.slug}`}
          prefetch={Boolean(user)}
          onMouseEnter={() => {
            if (user) router.prefetch(`/packages/${pkg.slug}`);
          }}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#2B2410] text-[#F5B700] hover:bg-[#F5B700] hover:text-[#2B2410] text-xs font-bold transition-all shadow-sm"
        >
          <span>View Details</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </article>
  );
}

