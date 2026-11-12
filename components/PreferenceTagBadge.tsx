"use client";

import React from "react";
import { TravellerPreferenceTag, FitnessLevel } from "@/data/types";
import {
  Leaf,
  Sparkles,
  Heart,
  Smile,
  Accessibility,
  Footprints,
  Activity,
  AlertCircle,
  HelpCircle,
} from "lucide-react";

interface PreferenceTagBadgeProps {
  tag: TravellerPreferenceTag | FitnessLevel;
  isUnverified?: boolean;
  size?: "sm" | "md";
}

export function getTagIcon(tag: string) {
  switch (tag) {
    case "Pure Veg friendly":
      return Leaf;
    case "Jain food available":
      return Sparkles;
    case "Senior-citizen friendly":
      return Heart;
    case "Kid-friendly":
      return Smile;
    case "Wheelchair accessible":
      return Accessibility;
    case "Low-altitude":
      return Footprints;
    case "Easy fitness":
    case "Moderate fitness":
    case "Challenging fitness":
      return Activity;
    default:
      return Sparkles;
  }
}

export default function PreferenceTagBadge({
  tag,
  isUnverified = false,
  size = "sm",
}: PreferenceTagBadgeProps) {
  const Icon = getTagIcon(tag);

  const isFitness = tag.includes("fitness");

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full font-medium transition-colors ${
        size === "sm" ? "px-2.5 py-1 text-[11px]" : "px-3 py-1.5 text-xs"
      } ${
        isFitness
          ? "bg-[#2B2410] text-[#F5B700] border border-[#F5B700]/30"
          : isUnverified
          ? "bg-amber-50 text-amber-900 border border-amber-200"
          : "bg-[#FFF9E6] text-[#2B2410] border border-[#F5B700]/40"
      }`}
      title={isUnverified ? "Unverified: Please confirm with VG Holidays coordinator" : tag}
    >
      <Icon className={size === "sm" ? "w-3 h-3 text-[#F5B700]" : "w-3.5 h-3.5 text-[#F5B700]"} />
      <span>{tag}</span>
      {isUnverified && (
        <span className="inline-flex items-center gap-0.5 text-[9px] font-bold text-amber-700 bg-amber-100/90 px-1.5 py-0.2 rounded tracking-wide border border-amber-300/60 ml-0.5">
          <HelpCircle className="w-2.5 h-2.5" />
          Confirm with VG Holidays
        </span>
      )}
    </span>
  );
}
