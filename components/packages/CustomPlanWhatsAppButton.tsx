"use client";

import React, { useState } from "react";
import { MessageCircle, ArrowRight } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { useSiteConfig } from "@/context/SiteConfigContext";

export default function CustomPlanWhatsAppButton() {
  const { user, requireAuth, showToast } = useAuth();
  const { getWhatsAppLink } = useSiteConfig();
  const [busy, setBusy] = useState(false);

  const handleClick = () => {
    requireAuth(
      {
        type: "whatsapp_pkg",
        label: "request a custom itinerary on WhatsApp",
      },
      async () => {
        setBusy(true);
        const message = `Hello VG Holidays! My name is ${user?.name || "Traveller"}${
          user?.phone ? ` (+91 ${user.phone})` : ""
        }. I looked through your tour packages and would like a customized itinerary designed specifically for my dates and travel style. Please guide me!`;

        try {
          const res = await fetch("/api/enquiries", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              name: user?.name || "Traveller",
              phone: user?.phone || undefined,
              destination: "Custom India Itinerary",
              travellers: "2",
              source: "GENERAL",
              message,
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
          showToast("Request saved! Opening WhatsApp...", "success");
          window.open(getWhatsAppLink(message), "_blank", "noopener,noreferrer");
        } catch {
          showToast("Network error. Opening WhatsApp directly...", "info");
          window.open(getWhatsAppLink(message), "_blank", "noopener,noreferrer");
        } finally {
          setBusy(false);
        }
      }
    );
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={busy}
      className="inline-flex items-center gap-2.5 px-6 sm:px-8 py-3.5 sm:py-4 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white font-bold text-xs sm:text-sm transition-all duration-300 shadow-xl shrink-0 transform hover:scale-105 active:scale-95 disabled:opacity-75"
    >
      <MessageCircle className="w-4 h-4 fill-white" />
      <span>{busy ? "Opening WhatsApp..." : "Chat on WhatsApp"}</span>
      <ArrowRight className="w-4 h-4" />
    </button>
  );
}
