"use client";

import React, { useState, useEffect } from "react";
import { WifiOff, Wifi, RefreshCw } from "lucide-react";

export default function OfflineBanner() {
  const [isOffline, setIsOffline] = useState(false);
  const [justReconnected, setJustReconnected] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const updateStatus = () => {
      const offline = !navigator.onLine;
      if (isOffline && !offline) {
        setJustReconnected(true);
        const timer = setTimeout(() => setJustReconnected(false), 4000);
        return () => clearTimeout(timer);
      }
      setIsOffline(offline);
    };

    setIsOffline(!navigator.onLine);

    window.addEventListener("online", updateStatus);
    window.addEventListener("offline", updateStatus);

    return () => {
      window.removeEventListener("online", updateStatus);
      window.removeEventListener("offline", updateStatus);
    };
  }, [isOffline]);

  if (justReconnected) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="w-full bg-emerald-600 text-white text-xs font-bold py-2 px-4 flex items-center justify-center gap-2 shadow-md animate-in slide-in-from-top-2 duration-300"
      >
        <Wifi className="w-4 h-4" />
        <span>You are back online! Latest package rates and live dates restored.</span>
      </div>
    );
  }

  if (!isOffline) return null;

  return (
    <div
      role="alert"
      className="w-full bg-[#2B2410] border-b-2 border-brand-yellow text-white text-xs py-2.5 px-4 flex items-center justify-between gap-3 shadow-lg z-50 sticky top-0"
    >
      <div className="flex items-center gap-2 max-w-4xl mx-auto">
        <WifiOff className="w-4 h-4 text-brand-yellow shrink-0 animate-pulse" />
        <span>
          <strong className="text-brand-yellow">Offline Mode:</strong> You are browsing cached itineraries. Wishlist, Compare, and Draft Enquiries are saved safely on your device.
        </span>
      </div>
      <button
        type="button"
        onClick={() => window.location.reload()}
        className="shrink-0 hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-brand-yellow/20 hover:bg-brand-yellow text-brand-yellow hover:text-[#2B2410] text-[11px] font-bold transition-colors"
      >
        <RefreshCw className="w-3 h-3" />
        <span>Retry</span>
      </button>
    </div>
  );
}
