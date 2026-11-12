"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Sparkles, X, ArrowRight, Compass } from "lucide-react";
import { getCurrentSeason } from "@/data/seasons";

export default function AnnouncementBar() {
  const [dismissed, setDismissed] = useState(true); // default true for hydration safety
  const [season, setSeason] = useState(() => getCurrentSeason());

  useEffect(() => {
    try {
      const isDismissed = localStorage.getItem("vg_announcement_dismissed_v2");
      if (!isDismissed) {
        setDismissed(false);
      }
      setSeason(getCurrentSeason());
    } catch {
      setDismissed(false);
    }
  }, []);

  const handleDismiss = () => {
    setDismissed(true);
    try {
      localStorage.setItem("vg_announcement_dismissed_v2", "true");
    } catch {}
  };

  if (dismissed) return null;

  return (
    <aside
      aria-label="Seasonal Travel Announcement"
      className="relative z-40 bg-[#2B2410] text-[#FFFDF5] text-xs py-2.5 px-4 sm:px-6 border-b border-[#F5B700]/30 transition-all duration-300"
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        <div className="flex-1 flex items-center justify-center gap-2 text-center flex-wrap sm:flex-nowrap">
          <span className="inline-flex items-center gap-1 font-bold text-[#F5B700] uppercase tracking-wider text-[10px] bg-white/10 px-2 py-0.5 rounded-full shrink-0">
            <Compass className="w-3 h-3 text-[#F5B700]" />
            <span>Seasonal Travel Guide</span>
          </span>
          <span className="text-white/90 text-xs font-medium">
            <strong>{season.name} ({season.months}):</strong> {season.headline}.
          </span>
          <Link
            href="/packages"
            className="inline-flex items-center gap-1 font-bold text-[#F5B700] hover:text-white underline underline-offset-2 ml-1 text-xs shrink-0"
          >
            <span>Explore Circuits</span>
            <ArrowRight className="w-3 h-3" />
          </Link>
        </div>

        <button
          type="button"
          onClick={handleDismiss}
          className="p-1 rounded-full text-white/60 hover:text-white hover:bg-white/10 transition-colors shrink-0"
          title="Dismiss announcement"
          aria-label="Dismiss seasonal announcement"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
    </aside>
  );
}
