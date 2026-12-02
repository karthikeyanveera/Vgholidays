"use client";

import React, { createContext, useContext } from "react";
import type { PublicSiteSettings } from "@/lib/site-db";
import { WHATSAPP_NUMBER } from "@/lib/config";

interface SiteConfigContextValue {
  settings: PublicSiteSettings;
  getWhatsAppLink: (message?: string) => string;
}

const SiteConfigContext = createContext<SiteConfigContextValue | null>(null);

export function SiteConfigProvider({
  children,
  initialSettings,
}: {
  children: React.ReactNode;
  initialSettings: PublicSiteSettings;
}) {
  const digits =
    initialSettings.whatsappNumber.replace(/\D/g, "") || WHATSAPP_NUMBER;

  const getWhatsAppLink = (message?: string): string => {
    const base = `https://wa.me/${digits}`;
    const text = message ?? initialSettings.defaultEnquiryMessage;
    return text ? `${base}?text=${encodeURIComponent(text)}` : base;
  };

  return (
    <SiteConfigContext.Provider
      value={{
        settings: initialSettings,
        getWhatsAppLink,
      }}
    >
      {children}
    </SiteConfigContext.Provider>
  );
}

export function useSiteConfig(): SiteConfigContextValue {
  const ctx = useContext(SiteConfigContext);
  if (!ctx) {
    throw new Error("useSiteConfig must be used within SiteConfigProvider");
  }
  return ctx;
}
