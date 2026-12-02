import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, HeartHandshake } from "lucide-react";
import { getBlurDataUrl } from "@/lib/image-blur";

export default function About() {
  return (
    <section id="about" className="py-20 sm:py-28 px-4 sm:px-8 max-w-7xl mx-auto w-full min-w-0">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center w-full min-w-0">
        {/* Left Column: Image Composition */}
        <div className="lg:col-span-6 relative min-w-0">
          <div className="relative aspect-[16/10] sm:aspect-[16/9] md:h-80 lg:h-[480px] md:aspect-auto w-full rounded-3xl sm:rounded-[36px] overflow-hidden shadow-2xl border border-[#EADFC7]">
            <Image
              src="/images/photo-1593693397690-362cb9666fc2.webp"
              alt="Munnar Tea Hills Kerala - VG Holidays"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              placeholder="blur"
              blurDataURL={getBlurDataUrl("/images/photo-1593693397690-362cb9666fc2.webp")}
              className="object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

            <div className="absolute bottom-6 left-6 right-6 text-white">
              <span className="text-xs uppercase tracking-widest text-brand-yellow font-bold">
                Our Root Philosophy
              </span>
              <p className="font-serif text-xl sm:text-2xl font-bold mt-1">
                Travel should feel personal, authentic, and unhurried.
              </p>
            </div>
          </div>

          {/* Floating Accent Card */}
          <div className="hidden sm:block absolute -bottom-6 -right-6 bg-brand-cream border-2 border-brand-yellow rounded-2xl p-4 shadow-xl max-w-xs">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-brand-yellow flex items-center justify-center text-brand-brown font-serif font-black text-base">
                VG
              </div>
              <div>
                <h4 className="font-bold text-xs text-brand-brown">
                  Dedicated Indian Travel Specialists
                </h4>
                <p className="text-[11px] text-brand-brown-muted mt-0.5">
                  100% Domestic Focus
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Narrative */}
        <div className="lg:col-span-6 space-y-6">
          <div className="inline-flex items-center gap-2 mb-1">
            <span className="font-serif font-black text-xs text-[#2B2410]/50 tracking-widest section-badge">
              11 — PHILOSOPHY
            </span>
            <div className="w-8 h-px bg-[#EADFC7]" />
            <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-brand-cream text-[#2B2410] text-[11px] font-bold border border-brand-yellow/30">
              <HeartHandshake className="w-3 h-3 text-brand-yellow" />
              <span>About VG Holidays</span>
            </div>
          </div>

          <h2 className="font-serif text-3xl sm:text-5xl font-black text-brand-brown tracking-tight leading-[1.15]">
            We help you see India with depth, comfort and joy.
          </h2>

          <p className="text-sm sm:text-base text-brand-brown-muted leading-relaxed">
            VG Holidays was founded on a simple conviction: India holds some of the most spectacular landscapes, rich living cultures, and hospitality on Earth, yet planning domestic travel is often fraught with uncertainty and impersonal itineraries.
          </p>

          <p className="text-sm sm:text-base text-brand-brown-muted leading-relaxed">
            We specialize solely in Indian domestic tourism. We don’t sell mass-packaged bus tours with rushed stops. Instead, our team curates private, comfortable journeys featuring handpicked stays, reliable chauffeurs, and authentic local experiences.
          </p>

          {/* Three Key Tenets */}
          <div className="space-y-3 pt-2">
            {[
              "Handpicked hotels & boutique resorts inspected for hygiene and hospitality.",
              "Private sanitized vehicles with verified chauffeurs who know mountain roads.",
              "Direct WhatsApp concierge support throughout your entire journey.",
            ].map((point, idx) => (
              <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-brand-brown">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>{point}</span>
              </div>
            ))}
          </div>

          <div className="pt-4">
            <Link
              href="/about"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-brand-brown text-white text-xs sm:text-sm font-bold hover:bg-brand-yellow hover:text-brand-brown transition-all shadow-md group"
            >
              <span>Read Our Full Story</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

