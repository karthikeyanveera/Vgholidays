"use client";

import React, { useState } from "react";
import { faqs } from "@/data/faq";
import { ChevronDown, HelpCircle } from "lucide-react";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-20 sm:py-28 px-4 sm:px-8 max-w-5xl mx-auto">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-14 sm:mb-18">
        <div className="inline-flex items-center gap-2 mb-3">
          <span className="font-serif font-black text-xs text-[#2B2410]/50 tracking-widest section-badge">
            13 — CLARITY
          </span>
          <div className="w-8 h-px bg-[#EADFC7]" />
          <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-brand-cream text-[#2B2410] text-[11px] font-bold border border-brand-yellow/30">
            <HelpCircle className="w-3 h-3 text-brand-yellow" />
            <span>Help & Clarity</span>
          </div>
        </div>
        <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-black text-brand-brown tracking-tight">
          Frequently asked questions.
        </h2>
        <p className="mt-3 text-brand-brown-muted text-sm sm:text-base leading-relaxed">
          Everything you need to know about booking, customizing, and travelling with VG Holidays.
        </p>
      </div>

      {/* Accordion Container */}
      <div className="space-y-4">
        {faqs.map((faq, index) => {
          const isOpen = openIndex === index;
          return (
            <div
              key={index}
              className={`rounded-2xl sm:rounded-3xl border transition-all duration-300 overflow-hidden ${
                isOpen
                  ? "bg-white border-brand-yellow shadow-md"
                  : "bg-white/80 border-[#EADFC7] hover:bg-white"
              }`}
            >
              <button
                type="button"
                onClick={() => toggle(index)}
                className="w-full text-left px-6 py-5 sm:px-8 sm:py-6 flex items-center justify-between gap-4 focus:outline-none"
                aria-expanded={isOpen}
              >
                <span className="font-serif font-bold text-base sm:text-lg text-brand-brown">
                  {faq.question}
                </span>
                <span
                  className={`p-2 rounded-full transition-transform duration-300 shrink-0 ${
                    isOpen
                      ? "bg-brand-yellow text-brand-brown rotate-180"
                      : "bg-brand-bg text-brand-brown-muted"
                  }`}
                >
                  <ChevronDown className="w-4 h-4" />
                </span>
              </button>

              {isOpen && (
                <div className="px-6 pb-6 sm:px-8 sm:pb-7 text-xs sm:text-sm text-brand-brown-muted leading-relaxed border-t border-[#EADFC7]/50 pt-4">
                  <p>{faq.answer}</p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}

