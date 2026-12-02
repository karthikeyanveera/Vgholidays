"use client";

import React, { useEffect, useState } from "react";
import { WifiOff } from "lucide-react";

export default function OfflineAuthNotice() {
  const [offline, setOffline] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    setOffline(!navigator.onLine);
    const onOff = () => setOffline(true);
    const onOn = () => setOffline(false);
    window.addEventListener("offline", onOff);
    window.addEventListener("online", onOn);
    return () => {
      window.removeEventListener("offline", onOff);
      window.removeEventListener("online", onOn);
    };
  }, []);

  if (!offline) return null;

  return (
    <div
      role="alert"
      className="mb-4 p-3.5 rounded-2xl bg-amber-50 border border-amber-300 text-amber-900 text-xs flex items-start gap-2.5"
    >
      <WifiOff className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
      <div>
        <strong className="font-bold">You are currently offline.</strong>{" "}
        <span>
          Please reconnect to the internet to sign in, verify an OTP, or update your account security.
        </span>
      </div>
    </div>
  );
}
