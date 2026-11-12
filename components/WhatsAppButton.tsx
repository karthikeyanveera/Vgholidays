"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { MessageCircle } from "lucide-react";

export default function WhatsAppButton() {
  const pathname = usePathname();
  const isPackageDetail = pathname?.startsWith("/packages/") && pathname !== "/packages";

  const businessNumber =
    process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "919876543210";
  const defaultText = encodeURIComponent(
    "Hello VG Holidays! I am interested in planning a domestic holiday in India. Please share your available tour packages and details."
  );
  const whatsappUrl = `https://wa.me/${businessNumber}?text=${defaultText}`;

  // Hide the global floating button on mobile if on package detail page (since detail page has its own fixed bottom bar)
  return (
    <aside
      aria-label="Contact on WhatsApp"
      className={`fixed right-5 sm:right-7 z-40 group pointer-events-auto ${
        isPackageDetail ? "hidden lg:block bottom-7" : "bottom-5 sm:bottom-7"
      }`}
    >
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-2 bg-[#25D366] hover:bg-[#1EBE5D] text-white px-3.5 py-3 sm:px-4 sm:py-3 rounded-full shadow-2xl hover:shadow-[#25D366]/40 transition-all duration-300 transform hover:scale-105 active:scale-95 border-2 border-white/40 focus:outline-none focus:ring-4 focus:ring-[#25D366]/30"
        aria-label="Chat with VG Holidays on WhatsApp"
      >
        <MessageCircle className="w-5 h-5 sm:w-6 sm:h-6 fill-white text-[#25D366] shrink-0" />
        <span className="hidden sm:inline font-bold text-xs tracking-wide">
          WhatsApp Us
        </span>

        {/* Pulse effect badge */}
        <span className="absolute -top-1 -right-1 flex h-3 w-3">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-300 opacity-75" />
          <span className="relative inline-flex rounded-full h-3 w-3 bg-white" />
        </span>
      </a>
    </aside>
  );
}
