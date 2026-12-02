"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { specialOffers } from "@/data/offers";
import { Tag, Check, Copy, ArrowRight } from "lucide-react";
import { getBlurDataUrl, getThumbUrl } from "@/lib/image-blur";

export default function SpecialOffers() {
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const handleCopy = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 2500);
  };

  return (
    <section className="py-20 sm:py-28 px-4 sm:px-8 max-w-7xl mx-auto w-full min-w-0">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-14 sm:mb-18">
        <div className="inline-flex items-center gap-2 mb-3">
          <span className="font-serif font-black text-xs text-[#2B2410]/50 tracking-widest section-badge">
            06 — PRIVILEGES
          </span>
          <div className="w-8 h-px bg-[#EADFC7]" />
          <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-brand-cream text-[#2B2410] text-[11px] font-bold border border-brand-yellow/30">
            <Tag className="w-3 h-3 text-brand-yellow" />
            <span>Curated Travel Benefits</span>
          </div>
        </div>
        <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-black text-brand-brown tracking-tight">
          Special journeys, special prices.
        </h2>
        <p className="mt-3 text-brand-brown-muted text-sm sm:text-base leading-relaxed">
          Transparent seasonal offers and value privileges designed to make your domestic exploration exceptional.
        </p>
      </div>

      {/* Offers Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-full min-w-0">
        {specialOffers.map((offer) => (
          <div
            key={offer.id}
            className="group w-full max-w-full min-w-0 bg-white rounded-3xl border border-[#EADFC7] overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-300 flex flex-col justify-between"
          >
            {/* Top Image & Badge */}
            <div className="relative aspect-[16/10] sm:aspect-[16/9] md:h-80 md:aspect-auto w-full overflow-hidden">
              <Image
                src={getThumbUrl(offer.image)}
                alt={offer.title}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                placeholder="blur"
                blurDataURL={getBlurDataUrl(offer.image)}
                className="w-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/90 via-black/30 to-transparent" />

              <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-brand-yellow text-brand-brown font-bold text-xs shadow-sm">
                {offer.badge}
              </div>

              <div className="absolute bottom-4 left-4 right-4 text-white">
                <span className="font-serif text-2xl sm:text-3xl font-black text-brand-cream">
                  {offer.discount}
                </span>
                <h3 className="font-serif text-xl sm:text-2xl font-bold mt-0.5 text-white">
                  {offer.title}
                </h3>
              </div>
            </div>

            {/* Offer Perks & Code */}
            <div className="p-6 sm:p-7 flex flex-col justify-between flex-1">
              <div>
                <p className="text-xs sm:text-sm text-brand-brown-muted leading-relaxed">
                  {offer.description}
                </p>

                {/* Perk List */}
                <div className="mt-5 space-y-2">
                  {offer.perks.map((perk, i) => (
                    <div key={i} className="flex items-start gap-2 text-xs text-brand-brown">
                      <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{perk}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom Promo Code & Apply CTA */}
              <div className="mt-6 pt-5 border-t border-[#EADFC7] flex flex-col sm:flex-row items-center justify-between gap-3">
                <div className="flex items-center gap-2 w-full sm:w-auto">
                  <span className="text-[10px] uppercase font-bold text-brand-brown-muted">
                    Promo Code:
                  </span>
                  <button
                    type="button"
                    onClick={() => handleCopy(offer.promoCode)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-brand-cream border border-brand-yellow/50 font-mono text-xs font-bold text-brand-brown hover:bg-brand-yellow transition-colors"
                  >
                    <span>{offer.promoCode}</span>
                    <Copy className="w-3 h-3 text-brand-brown" />
                  </button>
                  {copiedCode === offer.promoCode && (
                    <span className="text-[11px] font-semibold text-emerald-600">
                      Copied!
                    </span>
                  )}
                </div>

                <Link
                  href="/#enquire"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-full bg-brand-brown text-white text-xs font-bold hover:bg-brand-yellow hover:text-brand-brown transition-colors shadow-sm"
                >
                  <span>Enquire With Offer</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

