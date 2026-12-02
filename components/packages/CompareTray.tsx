"use client";

import React, { useState } from "react";
import Image from "next/image";
import { useTravel } from "@/context/TravelContext";
import { useAuth } from "@/context/AuthContext";
import { Scale, X, ArrowRight, Trash2, Share2, Check } from "lucide-react";

export default function CompareTray() {
  const { requireAuth } = useAuth();
  const { comparePackages, removeFromCompare, clearCompare, setIsCompareOpen } =
    useTravel();
  const [sharedCopied, setSharedCopied] = useState(false);

  if (comparePackages.length < 2) return null;

  const handleShareCompare = () => {
    requireAuth(
      {
        type: "plan_together",
        label: "share your comparison plan",
      },
      () => {
        if (typeof window === "undefined") return;
        const slugs = comparePackages.map((p) => p.slug).join(",");
        const url = `${window.location.origin}/packages?shared=${slugs}`;
        navigator.clipboard?.writeText(url).catch(() => {});
        setSharedCopied(true);
        setTimeout(() => setSharedCopied(false), 2500);
      }
    );
  };

  return (
    <div className="fixed bottom-6 inset-x-4 sm:inset-x-auto sm:right-28 z-40 max-w-xl mx-auto pointer-events-auto">
      <div className="bg-[#2B2410] text-white p-3.5 sm:p-4 rounded-3xl shadow-2xl border-2 border-[#F5B700] flex items-center justify-between gap-4 animate-in slide-in-from-bottom duration-300">
        {/* Left Info & Thumbnails */}
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-[#F5B700] text-[#2B2410] flex items-center justify-center font-bold text-xs shrink-0">
            <Scale className="w-4 h-4" />
          </div>

          <div className="hidden sm:block">
            <div className="text-xs font-black text-white">
              {comparePackages.length} Packages Ready
            </div>
            <div className="text-[10px] text-white/60">Compare specs side by side</div>
          </div>

          {/* Thumbnails */}
          <div className="flex items-center gap-1.5 pl-1 sm:pl-2">
            {comparePackages.map((pkg) => (
              <div
                key={pkg.id}
                className="relative w-8 h-8 sm:w-10 sm:h-10 rounded-full overflow-hidden border-2 border-[#F5B700] shrink-0 group"
              >
                <Image src={pkg.image} alt={pkg.title} fill sizes="40px" className="object-cover object-center" />
                <button
                  type="button"
                  onClick={() => removeFromCompare(pkg.id)}
                  className="absolute inset-0 bg-black/70 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                  title="Remove"
                >
                  <X className="w-3 h-3" />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Right CTA */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleShareCompare}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white text-xs font-semibold border border-white/20 transition-colors"
            title="Plan Together: Copy shareable link"
          >
            {sharedCopied ? <Check className="w-3.5 h-3.5 text-[#F5B700]" /> : <Share2 className="w-3.5 h-3.5" />}
            <span className="hidden sm:inline">{sharedCopied ? "Link Copied!" : "Plan Together"}</span>
          </button>

          <button
            type="button"
            onClick={clearCompare}
            className="p-2 text-white/60 hover:text-rose-400 transition-colors"
            title="Clear compare list"
          >
            <Trash2 className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => setIsCompareOpen(true)}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#F5B700] text-[#2B2410] text-xs font-black shadow-md hover:bg-white hover:text-[#2B2410] transition-colors"
          >
            <span>Compare</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}

