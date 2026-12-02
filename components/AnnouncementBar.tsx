"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { X, ArrowRight, Compass } from "lucide-react";
import { getCurrentSeason } from "@/data/seasons";
import { useSiteConfig } from "@/context/SiteConfigContext";

export default function AnnouncementBar() {
  const { settings } = useSiteConfig();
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

  if (dismissed || !settings.homepageConfig.announcementEnabled) return null;

  const headline =
    settings.homepageConfig.announcementText?.trim() || season.headline;
  const href = settings.homepageConfig.announcementHref?.trim() || "/packages";

  return (
    <aside
      aria-label="Seasonal Travel Announcement"
      className="fixed bottom-20 sm:bottom-6 left-3 right-3 sm:right-auto sm:left-6 sm:max-w-lg z-30 bg-[#2B2410]/95 backdrop-blur-md text-[#FFFDF5] text-xs py-2.5 px-4 rounded-2xl border border-[#F5B700]/40 shadow-2xl transition-all duration-300 print-hide"
    >
      <div className="flex items-center justify-between gap-3">
        <div className="flex-1 flex items-center gap-2 flex-wrap">
          <span className="inline-flex items-center gap-1 font-bold text-[#F5B700] uppercase tracking-wider text-[10px] bg-white/10 px-2 py-0.5 rounded-full shrink-0">
            <Compass className="w-3 h-3 text-[#F5B700]" />
            <span>{season.name}</span>
          </span>
          <span className="text-white/90 text-xs font-medium line-clamp-1">
            {headline}
          </span>
          <Link
            href={href}
            className="inline-flex items-center gap-1 font-bold text-[#F5B700] hover:text-white underline underline-offset-2 text-xs shrink-0"
          >
            <span>Explore Circuits</span>
            <ArrowRight className="w-3 h-3" />
          </Link>
        </div>

        <button
          type="button"
          onClick={handleDismiss}
          className="p-1.5 min-w-[36px] min-h-[36px] flex items-center justify-center rounded-full text-white/70 hover:text-white hover:bg-white/10 transition-colors shrink-0"
          title="Dismiss announcement"
          aria-label="Dismiss seasonal announcement"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
    </aside>
  );
}
