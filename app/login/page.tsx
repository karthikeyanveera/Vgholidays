"use client";

import React, { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { LazyMotion, domAnimation, m, useReducedMotion } from "framer-motion";
import {
  Phone,
  Loader2,
  ArrowRight,
  Sparkles,
  AlertCircle,
  CheckCircle2,
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import PasswordField from "@/components/auth/PasswordField";
import OfflineAuthNotice from "@/components/auth/OfflineAuthNotice";
import { sanitizeNextUrl } from "@/lib/validation";

function LoginFormContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const rawNext = searchParams.get("callbackUrl") || searchParams.get("next");
  const nextUrl = sanitizeNextUrl(rawNext);
  const resetSuccess = searchParams.get("reset") === "1";

  const { user, completePendingAction, showToast } = useAuth();
  const prefersReducedMotion = useReducedMotion();

  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [shakeKey, setShakeKey] = useState(0);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (resetSuccess) {
      showToast("Your password has been updated. Please sign in.", "success");
    }
  }, [resetSuccess, showToast]);

  useEffect(() => {
    if (user) {
      const target =
        !rawNext && user.role === "ADMIN" ? "/admin" : nextUrl;
      router.replace(target);
    }
  }, [user, rawNext, nextUrl, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (typeof navigator !== "undefined" && !navigator.onLine) {
      setError("You appear to be offline. Reconnect to sign in.");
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

      completePendingAction(data.user);
      const target =
        !rawNext && data.user?.role === "ADMIN" ? "/admin" : nextUrl;
      router.push(target);
      router.refresh();
    } catch {
      setError("Unable to sign in right now. Please try again.");
      setShakeKey((k) => k + 1);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <LazyMotion features={domAnimation}>
      <div className="min-h-[85vh] pt-28 pb-16 px-4 flex items-center justify-center">
        <m.div
          key={shakeKey}
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
          animate={
            prefersReducedMotion
              ? { opacity: 1 }
              : error && shakeKey > 0
              ? { opacity: 1, y: 0, x: [0, -8, 8, -5, 5, 0] }
              : { opacity: 1, y: 0, x: 0 }
          }
          transition={{ duration: 0.3 }}
          className="w-full max-w-md bg-white rounded-3xl border border-[#EADFC7] shadow-xl p-6 sm:p-8"
        >
          <div className="mb-6">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFF3C4] text-[#2B2410] text-[11px] font-bold border border-[#F5B700]/40 mb-3">
              <Sparkles className="w-3.5 h-3.5 text-[#F5B700]" />
              <span>Welcome Back</span>
            </div>
            <h1 className="font-serif text-3xl font-black text-[#2B2410]">
              Login to VG Holidays
            </h1>
            <p className="text-xs sm:text-sm text-[#6E6243] mt-1">
              {nextUrl !== "/"
                ? "Sign in with your mobile number to view full itinerary details and enquire."
                : "Access your saved trips, enquiries, and personalized holiday plans."}
            </p>
          </div>

          <OfflineAuthNotice />

          {resetSuccess && !error && (
            <div
              role="status"
              className="mb-4 p-3 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold flex items-start gap-2"
            >
              <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-emerald-600" />
              <span>Password updated successfully. Sign in with your new password.</span>
            </div>
          )}

          {error && (
            <div
              role="alert"
              aria-live="assertive"
              className="mb-4 p-3.5 rounded-2xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold flex items-start gap-2"
            >
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <label
                htmlFor="login-phone"
                className="block text-xs font-bold uppercase tracking-wider text-[#2B2410]/80"
              >
                Indian Mobile Number
              </label>
              <div className="relative">
                <Phone className="w-4 h-4 text-[#F5B700] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="login-phone"
                  type="tel"
                  inputMode="numeric"
                  autoComplete="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="10-digit mobile (e.g. 9876543210)"
                  className="w-full min-h-[48px] pl-10 pr-4 py-3 rounded-2xl bg-[#FFFDF5] border border-[#EADFC7] text-base text-[#2B2410] placeholder:text-[#6E6243]/60 focus:outline-none focus:ring-2 focus:ring-[#F5B700]"
                />
              </div>
            </div>

            <PasswordField
              id="login-password"
              label="Password"
              value={password}
              onChange={setPassword}
              autoComplete="current-password"
            />

            <div className="flex items-center justify-end">
              <Link
                href={`/forgot-password?callbackUrl=${encodeURIComponent(nextUrl)}`}
                className="text-xs font-bold text-[#2B2410] hover:text-[#E0A600] py-1.5"
              >
                Forgot password?
              </Link>
            </div>

            <div className="sticky bottom-2 pt-1">
              <button
                type="submit"
                disabled={submitting}
                className="w-full min-h-[48px] rounded-full bg-[#2B2410] hover:bg-[#F5B700] text-[#F5B700] hover:text-[#2B2410] font-black text-sm flex items-center justify-center gap-2 shadow-lg transition-colors disabled:opacity-70"
              >
                {submitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Signing in...</span>
                  </>
                ) : (
                  <>
                    <span>Login</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </div>
          </form>

          <div className="mt-6 pt-4 border-t border-[#EADFC7] text-center text-xs sm:text-sm text-[#6E6243]">
            Don&apos;t have an account?{" "}
            <Link
              href={`/signup?callbackUrl=${encodeURIComponent(nextUrl)}`}
              className="font-bold text-[#2B2410] underline underline-offset-2 hover:text-[#E0A600]"
            >
              Sign up
            </Link>
          </div>
        </m.div>
      </div>
    </LazyMotion>
  );
}

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-[80vh] pt-28 flex items-center justify-center">
          <div className="w-full max-w-md h-96 rounded-3xl bg-white border border-[#EADFC7] animate-pulse" />
        </div>
      }
    >
      <LoginFormContent />
    </Suspense>
  );
}
