"use client";

import React, { useState } from "react";
import { useTravel } from "@/context/TravelContext";
import { useAuth } from "@/context/AuthContext";
import {
  Users,
  Heart,
  MessageCircle,
  Check,
  X,
  Copy,
} from "lucide-react";

interface SharedSelectionBannerProps {
  sharedSlugs: string[];
  onClear: () => void;
}

export default function SharedSelectionBanner({
  sharedSlugs,
  onClear,
}: SharedSelectionBannerProps) {
  const { requireAuth } = useAuth();
  const { packages, wishlist, toggleWishlist } = useTravel();
  const [savedSuccess, setSavedSuccess] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  // Match packages from slugs
  const sharedPackages = packages.filter((p) => sharedSlugs.includes(p.slug));
  if (sharedPackages.length === 0) return null;

  const handleSaveAll = () => {
    requireAuth(
      {
        type: "wishlist",
        label: "save shared packages to your wishlist",
      },
      () => {
        sharedPackages.forEach((pkg) => {
          if (!wishlist.includes(pkg.id)) {
            toggleWishlist(pkg.id);
          }
        });
        setSavedSuccess(true);
        setTimeout(() => setSavedSuccess(false), 3000);
      }
    );
  };

  const handleCopyLink = () => {
    if (typeof window !== "undefined") {
      navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2500);
    }
  };

  // Generate lightweight WhatsApp poll message
  const pollText = encodeURIComponent(
    `Hey everyone! 👋 Which India holiday circuit should we pick for our trip?\n\n` +
      sharedPackages
        .map(
          (p, i) =>
            `${i + 1}️⃣ *${p.title}* (${p.duration.days}D/${p.duration.nights}N, from ₹${p.price.toLocaleString("en-IN")})\n   https://vgholidays.in/packages/${p.slug}`
        )
        .join("\n\n") +
      `\n\n🔗 View our shared selection together:\n${typeof window !== "undefined" ? window.location.href : "https://vgholidays.in/packages?shared=" + sharedSlugs.join(",")}\n\nLet's vote on our group chat!`
  );

  const whatsappPollUrl = `https://wa.me/?text=${pollText}`;

  return (
    <div className="bg-[#2B2410] text-white rounded-3xl p-5 sm:p-7 shadow-xl border-2 border-[#F5B700] mb-8 animate-in fade-in duration-300">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
        {/* Left Info */}
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <span className="w-8 h-8 rounded-full bg-[#F5B700] text-[#2B2410] flex items-center justify-center font-bold">
              <Users className="w-4 h-4" />
            </span>
            <span className="text-[11px] font-black uppercase tracking-wider text-[#F5B700] bg-white/10 px-3 py-1 rounded-full">
              Shared Selection
            </span>
            <span className="text-xs text-white/70">
              {sharedPackages.length} package{sharedPackages.length > 1 ? "s" : ""} selected
            </span>
          </div>

          <h3 className="font-serif font-black text-xl sm:text-2xl text-white">
            A friend or family member shared these packages with you!
          </h3>

          <div className="flex flex-wrap items-center gap-2 pt-1">
            {sharedPackages.map((pkg) => (
              <span
                key={pkg.id}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 text-xs text-white font-medium"
              >
                <span>{pkg.title}</span>
                <span className="text-[#F5B700] font-bold">
                  (₹{pkg.price.toLocaleString("en-IN")})
                </span>
              </span>
            ))}
          </div>
        </div>

        {/* Right Action Buttons */}
        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          {/* Save to My Wishlist */}
          <button
            type="button"
            onClick={handleSaveAll}
            className={`inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full text-xs font-black transition-all ${
              savedSuccess
                ? "bg-emerald-600 text-white shadow-md"
                : "bg-[#F5B700] text-[#2B2410] hover:bg-white"
            }`}
          >
            {savedSuccess ? (
              <>
                <Check className="w-3.5 h-3.5" />
                <span>Saved to Your Wishlist!</span>
              </>
            ) : (
              <>
                <Heart className="w-3.5 h-3.5 fill-[#2B2410]" />
                <span>Save to My Wishlist</span>
              </>
            )}
          </button>

          {/* WhatsApp Poll Template */}
          <a
            href={whatsappPollUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white text-xs font-bold transition-all shadow-md"
          >
            <MessageCircle className="w-3.5 h-3.5" />
            <span>WhatsApp Poll</span>
          </a>

          {/* Copy Share Link */}
          <button
            type="button"
            onClick={handleCopyLink}
            className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white text-xs font-medium border border-white/20 transition-colors"
            title="Copy share link"
          >
            {copiedLink ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copiedLink ? "Copied" : "Copy Link"}</span>
          </button>

          {/* Clear / Dismiss */}
          <button
            type="button"
            onClick={onClear}
            className="p-2 text-white/60 hover:text-white transition-colors rounded-full"
            title="Show all packages"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
