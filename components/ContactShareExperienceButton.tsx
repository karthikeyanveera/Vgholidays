"use client";

import React, { useState } from "react";
import dynamic from "next/dynamic";
import { PenSquare } from "lucide-react";
import { useAuth } from "@/context/AuthContext";

const ShareExperienceModal = dynamic(
  () => import("@/components/ShareExperienceModal"),
  { ssr: false }
);

export default function ContactShareExperienceButton() {
  const { requireAuth } = useAuth();
  const [isOpen, setIsOpen] = useState(false);

  const handleOpen = () => {
    requireAuth(
      {
        type: "share_experience",
        label: "share your travel experience",
      },
      () => setIsOpen(true)
    );
  };

  return (
    <>
      <div className="bg-gradient-to-r from-brand-cream/80 to-amber-50 rounded-3xl border border-brand-yellow/40 p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6 mb-16 shadow-sm">
        <div className="space-y-1.5 text-center md:text-left">
          <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-brand-yellow/20 text-[#2B2410] text-xs font-bold">
            <span>Traveled with VG Holidays?</span>
          </div>
          <h3 className="font-serif text-xl sm:text-2xl font-black text-brand-brown">
            Share Your Travel Story & Feedback
          </h3>
          <p className="text-xs sm:text-sm text-brand-brown-muted max-w-xl">
            Help fellow explorers discover authentic India. Share your candid review, favorite hidden gems, and trip highlights with our team.
          </p>
        </div>

        <button
          type="button"
          onClick={handleOpen}
          className="shrink-0 inline-flex items-center gap-2.5 px-6 py-3.5 rounded-2xl bg-[#2B2410] hover:bg-black text-brand-yellow font-bold text-sm tracking-wide transition-all shadow-md active:scale-95"
        >
          <PenSquare className="w-4 h-4 text-brand-yellow" />
          <span>Share Your Experience</span>
        </button>
      </div>

      {isOpen && (
        <ShareExperienceModal isOpen={isOpen} onClose={() => setIsOpen(false)} />
      )}
    </>
  );
}
