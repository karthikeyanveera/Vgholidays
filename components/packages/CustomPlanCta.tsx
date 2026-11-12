"use client";

import React from "react";
import { MessageCircle, ArrowRight, Compass } from "lucide-react";

export default function CustomPlanCta() {
  const businessNumber =
    process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "919876543210";
  const customMessage = encodeURIComponent(
    "Hello VG Holidays! I looked through your tour packages and would like a customized itinerary designed specifically for my dates and travel style. Please guide me!"
  );
  const whatsappUrl = `https://wa.me/${businessNumber}?text=${customMessage}`;

  return (
    <section className="my-16 bg-[#2B2410] text-white rounded-3xl sm:rounded-[36px] p-8 sm:p-12 border border-[#F5B700]/30 shadow-2xl relative overflow-hidden">
      <div className="relative z-10 max-w-3xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-[#F5B700] text-xs font-bold mb-3 border border-[#F5B700]/30">
            <Compass className="w-3.5 h-3.5" />
            <span>Tailor-Made Tour Planning</span>
          </div>

          <h3 className="font-serif text-2xl sm:text-4xl font-black text-white leading-tight">
            Can’t find what you want? Let us plan it.
          </h3>

          <p className="mt-2 text-xs sm:text-sm text-white/75 font-light leading-relaxed">
            Tell our Indian holiday specialists which places you wish to explore. We’ll curate a day-by-day customized route with transparent pricing in under 24 hours.
          </p>
        </div>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2.5 px-6 sm:px-8 py-3.5 sm:py-4 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white font-bold text-xs sm:text-sm transition-all duration-300 shadow-xl shrink-0 transform hover:scale-105 active:scale-95"
        >
          <MessageCircle className="w-4 h-4 fill-white" />
          <span>Chat on WhatsApp</span>
          <ArrowRight className="w-4 h-4" />
        </a>
      </div>
    </section>
  );
}

