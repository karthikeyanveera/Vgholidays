"use client";

import React, { useState } from "react";
import { Heart, Scale, Share2, Printer } from "lucide-react";
import { useTravel } from "@/context/TravelContext";
import { useAuth } from "@/context/AuthContext";

interface PackageHeaderActionsProps {
  packageId: string;
  slug: string;
}

export default function PackageHeaderActions({
  packageId,
  slug,
}: PackageHeaderActionsProps) {
  const { requireAuth } = useAuth();
  const { wishlist, toggleWishlist, compareList, toggleCompare } = useTravel();
  const [copiedLink, setCopiedLink] = useState(false);

  const isSaved = wishlist.includes(packageId);
  const isCompared = compareList.includes(packageId);

  const handleShare = () => {
    if (typeof window !== "undefined") {
      navigator.clipboard?.writeText(window.location.href).catch(() => {});
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    }
  };

  const handlePrint = () => {
    if (typeof window !== "undefined") {
      window.print();
    }
  };

  const handleCompare = () => {
    requireAuth(
      {
        type: "compare",
        label: "compare tour packages",
        packageId,
        slug,
      },
      () => toggleCompare(packageId)
    );
  };

  const handleWishlist = () => {
    requireAuth(
      {
        type: "wishlist",
        label: "save packages to your wishlist",
        packageId,
        slug,
      },
      () => toggleWishlist(packageId)
    );
  };

  return (
    <div className="flex items-center gap-2 sm:gap-3 flex-wrap">
      <button
        type="button"
        onClick={handlePrint}
        className="inline-flex items-center gap-1.5 px-4 py-2.5 min-h-[44px] rounded-full bg-white border border-[#EADFC7] text-xs font-bold text-brand-brown hover:bg-brand-cream transition-colors shadow-sm"
        title="Download Printable PDF Brochure"
      >
        <Printer className="w-4 h-4 text-[#F5B700]" />
        <span>Download Brochure</span>
      </button>

      <button
        type="button"
        onClick={handleShare}
        className="inline-flex items-center gap-1.5 px-4 py-2.5 min-h-[44px] rounded-full bg-white border border-[#EADFC7] text-xs font-bold text-brand-brown hover:bg-brand-cream transition-colors shadow-sm"
      >
        <Share2 className="w-4 h-4" />
        <span>{copiedLink ? "Link Copied!" : "Share"}</span>
      </button>

      <button
        type="button"
        onClick={handleCompare}
        className={`inline-flex items-center gap-1.5 px-4 py-2.5 min-h-[44px] rounded-full border text-xs font-bold transition-colors shadow-sm ${
          isCompared
            ? "bg-brand-yellow border-brand-yellow text-brand-brown"
            : "bg-white border-[#EADFC7] text-brand-brown hover:bg-brand-cream"
        }`}
      >
        <Scale className="w-4 h-4" />
        <span>{isCompared ? "In Comparison" : "Compare"}</span>
      </button>

      <button
        type="button"
        onClick={handleWishlist}
        className={`w-11 h-11 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full border shadow-sm transition-colors ${
          isSaved
            ? "bg-rose-50 border-rose-200 text-rose-500"
            : "bg-white border-[#EADFC7] text-brand-brown hover:bg-brand-cream"
        }`}
        title="Save to wishlist"
        aria-label="Save to wishlist"
      >
        <Heart className={`w-4 h-4 ${isSaved ? "fill-rose-500" : ""}`} />
      </button>
    </div>
  );
}
