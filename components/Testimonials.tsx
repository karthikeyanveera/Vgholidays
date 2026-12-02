"use client";

import React, { useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { testimonials } from "@/data/testimonials";
import { Star, ChevronLeft, ChevronRight, Quote, CheckCircle2, Heart, PenSquare } from "lucide-react";
import { getBlurDataUrl } from "@/lib/image-blur";
import { useAuth } from "@/context/AuthContext";

const ShareExperienceModal = dynamic(
  () => import("@/components/ShareExperienceModal"),
  { ssr: false }
);

export default function Testimonials() {
  const { requireAuth } = useAuth();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);

  const handleOpenShare = () => {
    requireAuth(
      {
        type: "share_experience",
        label: "share your travel experience",
      },
      () => setIsShareModalOpen(true)
    );
  };

  const prev = () => {
    setCurrentIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const next = () => {
    setCurrentIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  const current = testimonials[currentIndex];

  return (
    <section className="py-20 sm:py-28 px-4 sm:px-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-14 sm:mb-18">
        <div className="inline-flex items-center gap-2 mb-3">
          <span className="font-serif font-black text-xs text-[#2B2410]/50 tracking-widest section-badge">
            10 — EXPERIENCES
          </span>
          <div className="w-8 h-px bg-[#EADFC7]" />
          <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-brand-cream text-[#2B2410] text-[11px] font-bold border border-brand-yellow/30">
            <Heart className="w-3 h-3 text-brand-yellow" />
            <span>Sample Guest Experiences</span>
          </div>
        </div>
        <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-black text-brand-brown tracking-tight">
          Happy travellers, happy memories.
        </h2>
        <p className="mt-3 text-brand-brown-muted text-sm sm:text-base leading-relaxed">
          Read candid reviews and personal recollections from travellers who explored India with VG Holidays.
        </p>

        <div className="mt-6 flex items-center justify-center">
          <button
            type="button"
            onClick={handleOpenShare}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-brand-yellow hover:bg-brand-yellow-hover text-[#2B2410] font-bold text-xs uppercase tracking-wider transition-all shadow-md hover:shadow-lg active:scale-95"
          >
            <PenSquare className="w-4 h-4 text-[#2B2410]" />
            <span>Share Your Experience</span>
          </button>
        </div>
      </div>

      {/* Featured Testimonial Slider Card */}
      <div className="max-w-4xl mx-auto bg-white rounded-3xl sm:rounded-[36px] border border-[#EADFC7] shadow-xl p-8 sm:p-12 relative">
        <Quote className="absolute top-6 right-6 sm:top-10 sm:right-10 w-16 h-16 text-brand-cream/80 pointer-events-none -scale-x-100" />

        <div className="flex flex-col md:flex-row items-center md:items-start gap-8">
          {/* Avatar */}
          <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-full overflow-hidden border-4 border-brand-yellow shadow-md shrink-0">
            <Image
              src={current.avatar}
              alt={current.name}
              fill
              sizes="112px"
              placeholder="blur"
              blurDataURL={getBlurDataUrl(current.avatar)}
              className="object-cover object-center"
            />
          </div>

          {/* Testimonial Text & Info */}
          <div className="flex-1 text-center md:text-left space-y-4">
            {/* Star Rating & Sample Tag */}
            <div className="flex items-center justify-center md:justify-start gap-2">
              <div className="flex items-center gap-1">
                {[...Array(current.rating)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-4 h-4 fill-brand-yellow text-brand-yellow"
                  />
                ))}
              </div>
              <span className="text-[10px] uppercase font-bold text-brand-brown bg-brand-cream border border-brand-yellow/40 px-2 py-0.5 rounded-full">
                Sample Review
              </span>
            </div>

            {/* Review Quote */}
            <p className="font-serif text-lg sm:text-2xl text-brand-brown leading-relaxed font-normal italic">
              “{current.review}”
            </p>

            {/* Author Meta */}
            <div className="pt-4 border-t border-[#EADFC7] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h4 className="font-serif font-black text-lg text-brand-brown">
                  {current.name}
                </h4>
                <p className="text-xs text-brand-brown-muted">
                  {current.location} • {current.date}
                </p>
              </div>

              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-cream text-brand-brown text-xs font-bold">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                <span>{current.packageTaken}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Carousel Slider Controls */}
        <div className="mt-8 pt-6 border-t border-[#EADFC7] flex items-center justify-between">
          <div className="flex items-center gap-2">
            {testimonials.map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setCurrentIndex(idx)}
                className={`h-2.5 rounded-full transition-all duration-300 ${
                  currentIndex === idx
                    ? "w-8 bg-brand-yellow"
                    : "w-2.5 bg-[#EADFC7] hover:bg-brand-yellow/50"
                }`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={prev}
              className="p-2.5 rounded-full bg-brand-bg hover:bg-brand-cream border border-[#EADFC7] text-brand-brown transition-colors"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={next}
              className="p-2.5 rounded-full bg-brand-bg hover:bg-brand-cream border border-[#EADFC7] text-brand-brown transition-colors"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {isShareModalOpen && (
        <ShareExperienceModal
          isOpen={isShareModalOpen}
          onClose={() => setIsShareModalOpen(false)}
        />
      )}
    </section>
  );
}

