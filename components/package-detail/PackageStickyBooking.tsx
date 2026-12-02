"use client";

import React, { useState } from "react";
import { Check, Info, MessageCircle } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { useSiteConfig } from "@/context/SiteConfigContext";

interface PackageStickyBookingProps {
  packageId: string;
  slug: string;
  title: string;
  destinationName: string;
  days: number;
  nights: number;
  price: number;
  originalPrice?: number;
  variant: "sidebar" | "mobile-bar";
}

export default function PackageStickyBooking({
  packageId,
  slug,
  title,
  destinationName,
  days,
  nights,
  price,
  originalPrice,
  variant,
}: PackageStickyBookingProps) {
  const { user, requireAuth, showToast } = useAuth();
  const { getWhatsAppLink } = useSiteConfig();
  const [busy, setBusy] = useState(false);

  const handleWhatsAppEnquire = () => {
    requireAuth(
      {
        type: "whatsapp_pkg",
        label: "enquire about this tour on WhatsApp",
        packageId,
        slug,
      },
      async () => {
        setBusy(true);
        const msg = `Hello VG Holidays! My name is ${user?.name || "Traveller"}${
          user?.phone ? ` (+91 ${user.phone})` : ""
        }. I am interested in booking the "${title}" (${days}D/${nights}N). Please share a detailed quotation and availability for my dates.`;

        try {
          const res = await fetch("/api/enquiries", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              packageId,
              packageSlug: slug,
              name: user?.name || "Traveller",
              phone: user?.phone || undefined,
              destination: destinationName,
              travellers: "2",
              source: "PACKAGE",
              message: msg,
            }),
          });
          if (!res.ok) {
            const data = (await res.json().catch(() => ({}))) as {
              error?: string;
            };
            showToast(data.error || "Could not log enquiry.", "error");
            setBusy(false);
            return;
          }
          showToast("Enquiry saved! Opening WhatsApp...", "success");
          window.open(getWhatsAppLink(msg), "_blank", "noopener,noreferrer");
        } catch {
          window.open(getWhatsAppLink(msg), "_blank", "noopener,noreferrer");
        } finally {
          setBusy(false);
        }
      }
    );
  };

  if (variant === "mobile-bar") {
    return (
      <div className="fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-md border-t border-[#EADFC7] p-3 px-4 flex items-center justify-between lg:hidden shadow-2xl">
        <div>
          <span className="text-[10px] uppercase font-bold text-brand-brown-muted block">
            Starting from
          </span>
          <span className="font-serif font-black text-xl text-brand-brown">
            ₹{price.toLocaleString("en-IN")}
          </span>
        </div>

        <button
          type="button"
          onClick={handleWhatsAppEnquire}
          disabled={busy}
          className="inline-flex items-center gap-2 px-6 py-2.5 min-h-[44px] rounded-full bg-[#25D366] text-white font-bold text-xs shadow-md disabled:opacity-75"
        >
          <MessageCircle className="w-4 h-4" />
          <span>{busy ? "Opening..." : "Enquire Now"}</span>
        </button>
      </div>
    );
  }

  return (
    <div className="sticky top-28 bg-white rounded-3xl border border-[#EADFC7] shadow-xl p-6 sm:p-8 space-y-6">
      <div>
        <span className="text-xs uppercase font-bold text-brand-brown-muted">
          Indicative Starting Rate
        </span>
        <div className="flex items-baseline gap-2 mt-1">
          <span className="font-serif text-4xl font-black text-brand-brown">
            ₹{price.toLocaleString("en-IN")}
          </span>
          {originalPrice && (
            <span className="text-sm text-brand-brown-muted line-through">
              ₹{originalPrice.toLocaleString("en-IN")}
            </span>
          )}
        </div>
        <span className="text-xs text-brand-brown-muted">
          per person on twin-sharing basis
        </span>
      </div>

      {/* Quick Inclusions Summary */}
      <div className="space-y-2.5 text-xs text-brand-brown py-4 border-y border-[#EADFC7]">
        <div className="flex items-center gap-2">
          <Check className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>
            {days} Days / {nights} Nights Private Tour
          </span>
        </div>
        <div className="flex items-center gap-2">
          <Check className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>Daily Breakfast & Dedicated Private Car</span>
        </div>
        <div className="flex items-center gap-2">
          <Check className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>Verified Handpicked Stays & Permits</span>
        </div>
      </div>

      {/* CTA Buttons */}
      <div className="space-y-3">
        <button
          type="button"
          onClick={handleWhatsAppEnquire}
          disabled={busy}
          className="w-full flex items-center justify-center gap-2 py-3.5 rounded-full bg-[#25D366] text-white font-bold text-sm hover:bg-[#20ba59] transition-colors shadow-md disabled:opacity-75"
        >
          <MessageCircle className="w-4 h-4" />
          <span>{busy ? "Saving Enquiry..." : "Enquire via WhatsApp"}</span>
        </button>

        <a
          href="#enquire-section"
          className="w-full flex items-center justify-center gap-2 py-3 rounded-full bg-brand-brown text-white font-bold text-sm hover:bg-brand-yellow hover:text-brand-brown transition-colors"
        >
          <span>Customize This Package</span>
        </a>
      </div>

      {/* Disclaimer */}
      <div className="flex items-start gap-2 text-[11px] text-brand-brown-muted bg-brand-bg p-3 rounded-xl border border-[#EADFC7]/60">
        <Info className="w-3.5 h-3.5 text-brand-yellow shrink-0 mt-0.5" />
        <span>
          Final price is customized based on your exact travel dates, chosen hotel category, and party size.
        </span>
      </div>
    </div>
  );
}
