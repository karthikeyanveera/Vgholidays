"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  LazyMotion,
  domAnimation,
  m,
  AnimatePresence,
  useReducedMotion,
} from "framer-motion";
import { X, Phone, Loader2, ArrowRight, Sparkles, AlertCircle } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import PasswordField from "@/components/auth/PasswordField";
import OfflineAuthNotice from "@/components/auth/OfflineAuthNotice";

export default function LoginSheetModal() {
  const {
    isLoginPromptOpen,
    closeLoginPrompt,
    pendingAction,
    completePendingAction,
  } = useAuth();
  const prefersReducedMotion = useReducedMotion();

  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [shakeKey, setShakeKey] = useState(0);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!isLoginPromptOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closeLoginPrompt();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isLoginPromptOpen, closeLoginPrompt]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (typeof navigator !== "undefined" && !navigator.onLine) {
      setError("You are offline. Reconnect to sign in.");
      setShakeKey((k) => k + 1);
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Invalid phone or password");
        setShakeKey((k) => k + 1);
        return;
      }

      setPassword("");
      completePendingAction(data.user);
    } catch {
      setError("Unable to sign in right now. Please try again.");
      setShakeKey((k) => k + 1);
    } finally {
      setSubmitting(false);
    }
  };

  const currentPath =
    typeof window !== "undefined"
      ? `${window.location.pathname}${window.location.search}`
      : "/";

  return (
    <LazyMotion features={domAnimation}>
      <AnimatePresence>
        {isLoginPromptOpen && (
          <div
            className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center sm:p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="login-sheet-title"
          >
            {/* Backdrop */}
            <m.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={closeLoginPrompt}
              className="fixed inset-0 bg-[#1A1509]/70 backdrop-blur-sm"
            />

            {/* Bottom sheet on mobile, modal on desktop */}
            <m.div
              key={shakeKey}
              initial={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, y: 40 }
              }
              animate={
                prefersReducedMotion
                  ? { opacity: 1 }
                  : error && shakeKey > 0
                  ? { opacity: 1, y: 0, x: [0, -8, 8, -5, 5, 0] }
                  : { opacity: 1, y: 0, x: 0 }
              }
              exit={
                prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 40 }
              }
              transition={{ duration: 0.28 }}
              className="relative z-10 w-full sm:max-w-md bg-white rounded-t-3xl sm:rounded-3xl border border-[#EADFC7] shadow-2xl p-6 sm:p-8 max-h-[92dvh] overflow-y-auto"
            >
              {/* Mobile Drag Handle */}
              <div className="sm:hidden w-12 h-1.5 rounded-full bg-[#EADFC7] mx-auto mb-4" />

              <button
                type="button"
                onClick={closeLoginPrompt}
                className="absolute top-4 right-4 w-11 h-11 flex items-center justify-center rounded-full text-[#6E6243] hover:bg-[#FFF3C4] hover:text-[#2B2410] transition-colors"
                aria-label="Close login prompt"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="mb-5 pr-10">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFF3C4] text-[#2B2410] text-[11px] font-bold border border-[#F5B700]/40 mb-2">
                  <Sparkles className="w-3.5 h-3.5 text-[#F5B700]" />
                  <span>VG Holidays Member Access</span>
                </div>

                <h2
                  id="login-sheet-title"
                  className="font-serif text-2xl font-black text-[#2B2410]"
                >
                  Login to continue
                </h2>
                <p className="text-xs sm:text-sm text-[#6E6243] mt-1">
                  {pendingAction?.label
                    ? `Sign in to ${pendingAction.label.toLowerCase()}.`
                    : "Sign in with your mobile number to save trips, customize plans, and enquire."}
                </p>
              </div>

              <OfflineAuthNotice />

              {error && (
                <div
                  role="alert"
                  aria-live="assertive"
                  className="mb-4 p-3 rounded-2xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold flex items-start gap-2"
                >
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{error}</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-1.5">
                  <label
                    htmlFor="sheet-phone"
                    className="block text-xs font-bold uppercase tracking-wider text-[#2B2410]/80"
                  >
                    Indian Mobile Number
                  </label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-[#F5B700] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      id="sheet-phone"
                      type="tel"
                      inputMode="numeric"
                      autoComplete="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="10-digit mobile (e.g. 9876543210)"
                      className="w-full min-h-[46px] pl-10 pr-4 py-2.5 rounded-2xl bg-[#FFFDF5] border border-[#EADFC7] text-base text-[#2B2410] placeholder:text-[#6E6243]/60 focus:outline-none focus:ring-2 focus:ring-[#F5B700]"
                    />
                  </div>
                </div>

                <PasswordField
                  id="sheet-password"
                  label="Password"
                  value={password}
                  onChange={setPassword}
                  autoComplete="current-password"
                />

                <div className="flex items-center justify-end">
                  <Link
                    href={`/forgot-password?callbackUrl=${encodeURIComponent(currentPath)}`}
                    onClick={closeLoginPrompt}
                    className="text-xs font-bold text-[#2B2410] hover:text-[#E0A600] py-1"
                  >
                    Forgot password?
                  </Link>
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full min-h-[48px] rounded-full bg-[#2B2410] hover:bg-[#F5B700] text-[#F5B700] hover:text-[#2B2410] font-black text-sm flex items-center justify-center gap-2 shadow-md transition-colors disabled:opacity-70"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Signing in...</span>
                    </>
                  ) : (
                    <>
                      <span>Login & Continue</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>

              <div className="mt-5 pt-4 border-t border-[#EADFC7] text-center text-xs text-[#6E6243]">
                New to VG Holidays?{" "}
                <Link
                  href={`/signup?callbackUrl=${encodeURIComponent(currentPath)}`}
                  onClick={closeLoginPrompt}
                  className="font-bold text-[#2B2410] underline underline-offset-2 hover:text-[#E0A600]"
                >
                  Create an account
                </Link>
              </div>
            </m.div>
          </div>
        )}
      </AnimatePresence>
    </LazyMotion>
  );
}
