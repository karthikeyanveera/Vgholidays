"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { Download, X, Sparkles, Smartphone } from "lucide-react";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

export default function PwaInstallPrompt() {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;

    // Check if dismissed previously
    const dismissed = localStorage.getItem("vg_pwa_install_dismissed");
    if (dismissed === "true") return;

    const handler = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
      // Show prompt after brief delay for smooth UX
      setTimeout(() => setIsVisible(true), 3000);
    };

    window.addEventListener("beforeinstallprompt", handler);

    return () => {
      window.removeEventListener("beforeinstallprompt", handler);
    };
  }, []);

  const handleInstallClick = async () => {
    if (!deferredPrompt) return;
    deferredPrompt.prompt();
    const choice = await deferredPrompt.userChoice;
    if (choice.outcome === "accepted") {
      setIsVisible(false);
    }
    setDeferredPrompt(null);
  };

  const handleDismiss = () => {
    setIsVisible(false);
    try {
      localStorage.setItem("vg_pwa_install_dismissed", "true");
    } catch {}
  };

  if (!isVisible || !deferredPrompt) return null;

  return (
    <div
      role="banner"
      aria-label="Install VG Holidays App"
      className="fixed bottom-24 right-4 sm:right-8 z-40 max-w-sm w-full bg-white rounded-3xl border border-[#EADFC7] shadow-2xl p-5 text-[#2B2410] animate-in slide-in-from-bottom-5 duration-300"
    >
      {/* Dismiss Button */}
      <button
        type="button"
        onClick={handleDismiss}
        className="absolute top-3.5 right-3.5 p-1.5 rounded-full hover:bg-brand-cream text-brand-brown-muted hover:text-brand-brown transition-colors"
        aria-label="Dismiss app installation prompt"
      >
        <X className="w-4 h-4" />
      </button>

      <div className="flex items-start gap-3.5">
        <div className="w-12 h-12 rounded-2xl bg-brand-yellow/20 border border-brand-yellow/40 flex items-center justify-center shrink-0">
          <Smartphone className="w-6 h-6 text-brand-brown" />
        </div>

        <div className="flex-1 pr-4">
          <div className="flex items-center gap-1.5">
            <span className="text-[10px] uppercase font-black tracking-widest text-[#2B2410]/70">
              Web App
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
            <span className="text-[10px] text-emerald-700 font-bold">Offline Ready</span>
          </div>
          <h4 className="font-serif font-bold text-sm text-brand-brown mt-0.5">
            Install VG Holidays App
          </h4>
          <p className="text-xs text-brand-brown-muted mt-1 leading-relaxed">
            Fast access to day-by-day itineraries, offline wishlist, and custom travel plans without app store downloads.
          </p>
        </div>
      </div>

      <div className="mt-4 pt-3 border-t border-[#EADFC7] flex items-center justify-end gap-2">
        <button
          type="button"
          onClick={handleDismiss}
          className="px-3.5 py-1.5 rounded-xl text-xs font-semibold text-brand-brown hover:bg-brand-cream transition-colors"
        >
          Not now
        </button>

        <button
          type="button"
          onClick={handleInstallClick}
          className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-xl bg-brand-yellow hover:bg-brand-yellow-hover text-[#2B2410] text-xs font-bold shadow-sm transition-all active:scale-95"
        >
          <Download className="w-3.5 h-3.5 text-[#2B2410]" />
          <span>Install</span>
        </button>
      </div>
    </div>
  );
}
