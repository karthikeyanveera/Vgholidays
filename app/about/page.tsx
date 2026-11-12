import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Sparkles, HeartHandshake, CheckCircle2, MapPin, ArrowRight } from "lucide-react";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us | VG Holidays – Handcrafted Indian Domestic Travel",
  description:
    "Learn about VG Holidays, our core philosophy, commitment to Indian domestic tourism, verified accommodations, and private comfortable journeys.",
};

export default function AboutPage() {
  return (
    <div className="pt-28 pb-20 max-w-7xl mx-auto px-4 sm:px-8">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-14 sm:mb-20">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-brand-cream text-brand-brown text-xs font-semibold mb-3 border border-brand-yellow/30">
          <HeartHandshake className="w-3.5 h-3.5 text-brand-yellow" />
          <span>Our Story & Philosophy</span>
        </div>
        <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-black text-brand-brown tracking-tight leading-[1.1]">
          Discovering India with depth, care and authenticity.
        </h1>
        <p className="mt-4 text-brand-brown-muted text-sm sm:text-base leading-relaxed">
          At VG Holidays, our mission is to make domestic travel across India truly seamless, deeply memorable, and free from the stress of impersonal mass package tourism.
        </p>
      </div>

      {/* Main Photographic Story Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-20">
        <div className="lg:col-span-6 relative">
          <div className="relative h-96 sm:h-[500px] w-full rounded-3xl overflow-hidden shadow-2xl border border-[#EADFC7]">
            <Image
              src="https://images.unsplash.com/photo-1566837945700-30057527ade0?auto=format&fit=crop&w=1200&q=80"
              alt="Shikara on Dal Lake Kashmir - VG Holidays"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 text-white">
              <span className="text-xs uppercase tracking-widest text-brand-yellow font-bold">
                Kashmir Valley
              </span>
              <p className="font-serif text-xl font-bold mt-1">
                Preserving authentic encounters across India&apos;s diverse terrains.
              </p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6 space-y-6">
          <h2 className="font-serif text-3xl sm:text-4xl font-black text-brand-brown leading-tight">
            Why we focus 100% on Domestic Indian Tourism
          </h2>

          <p className="text-sm sm:text-base text-brand-brown-muted leading-relaxed">
            India is not just a destination; it is an extraordinary subcontinent of 28 states, dozens of languages, eight distinct climate zones, and thousands of years of living architectural heritage.
          </p>

          <p className="text-sm sm:text-base text-brand-brown-muted leading-relaxed">
            Yet many domestic travellers encounter frustrating roadblocks: rigid tour groups that rush through places, misleading hotel photos, tired vehicles, and lack of genuine on-ground support. VG Holidays was created to solve these exact problems.
          </p>

          <div className="p-6 rounded-3xl bg-brand-bg border border-[#EADFC7] space-y-4">
            <h3 className="font-serif font-bold text-lg text-brand-brown">
              Our Guiding Principles
            </h3>
            <ul className="space-y-3 text-xs sm:text-sm text-brand-brown">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span><strong>No Forced Group Schedules:</strong> Every itinerary is private for your family or couple, so you set the pace.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span><strong>Transparent Pricing in INR:</strong> Clear inclusions, no sudden hidden surcharges, and indicative seasonal rates.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span><strong>24/7 WhatsApp Concierge:</strong> A real human trip specialist on WhatsApp ready to assist from takeoff to landing.</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* 3 Value Columns */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
        <div className="p-8 rounded-3xl bg-white border border-[#EADFC7] shadow-sm">
          <div className="w-12 h-12 rounded-2xl bg-brand-cream flex items-center justify-center text-brand-brown font-serif font-black text-xl mb-6">
            01
          </div>
          <h3 className="font-serif font-bold text-xl text-brand-brown mb-2">
            Verified Stays Only
          </h3>
          <p className="text-xs sm:text-sm text-brand-brown-muted leading-relaxed">
            We personally vet our partner properties—from cedarwood houseboats on Dal Lake to heritage Rajput havelis in Jaipur and plantation cottages in Munnar.
          </p>
        </div>

        <div className="p-8 rounded-3xl bg-white border border-[#EADFC7] shadow-sm">
          <div className="w-12 h-12 rounded-2xl bg-brand-cream flex items-center justify-center text-brand-brown font-serif font-black text-xl mb-6">
            02
          </div>
          <h3 className="font-serif font-bold text-xl text-brand-brown mb-2">
            Safe, Private Travel
          </h3>
          <p className="text-xs sm:text-sm text-brand-brown-muted leading-relaxed">
            All ground transportation is provided in clean, well-maintained, private air-conditioned vehicles driven by experienced, polite local chauffeurs.
          </p>
        </div>

        <div className="p-8 rounded-3xl bg-white border border-[#EADFC7] shadow-sm">
          <div className="w-12 h-12 rounded-2xl bg-brand-cream flex items-center justify-center text-brand-brown font-serif font-black text-xl mb-6">
            03
          </div>
          <h3 className="font-serif font-bold text-xl text-brand-brown mb-2">
            Tailored Experiences
          </h3>
          <p className="text-xs sm:text-sm text-brand-brown-muted leading-relaxed">
            Whether you need wheelchair assistance for senior parents, baby cots, special vegetarian/Jain cuisine, or romantic candlelit setups, we make it happen.
          </p>
        </div>
      </div>

      {/* Call to Action */}
      <div className="bg-[#201A0B] text-white rounded-3xl sm:rounded-[36px] p-8 sm:p-14 text-center max-w-4xl mx-auto shadow-2xl relative overflow-hidden">
        <h2 className="font-serif text-3xl sm:text-4xl font-black text-white mb-3">
          Ready to experience the beauty of India?
        </h2>
        <p className="text-xs sm:text-sm text-white/75 max-w-lg mx-auto mb-8 leading-relaxed">
          Talk to our travel designers today. We’ll craft a customized itinerary suited to your dates and preferences.
        </p>
        <Link
          href="/#enquire"
          className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-brand-yellow text-brand-brown font-bold text-sm hover:bg-white transition-colors shadow-lg"
        >
          <span>Plan Your Journey With Us</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}

