"use client";

import React, { useEffect, useState } from "react";
import { WifiOff } from "lucide-react";

export default function PackageOfflinePill() {
  const [isOffline, setIsOffline] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    setIsOffline(!navigator.onLine);
    const onOff = () => setIsOffline(true);
    const onOn = () => setIsOffline(false);
    window.addEventListener("offline", onOff);
    window.addEventListener("online", onOn);
    return () => {
      window.removeEventListener("offline", onOff);
      window.removeEventListener("online", onOn);
    };
  }, []);

  if (!isOffline) return null;

  return (
    <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-bold border border-amber-300 flex items-center gap-1.5 shadow-sm animate-pulse">
      <WifiOff className="w-3.5 h-3.5 text-amber-700" />
      <span>Offline Copy (Cached)</span>
    </span>
  );
}
