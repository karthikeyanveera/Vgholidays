"use client";

import React, { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { LazyMotion, domAnimation, m, useReducedMotion } from "framer-motion";
import { Phone, Loader2, AlertCircle, CheckCircle2 } from "lucide-react";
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
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
          animate={
            prefersReducedMotion
              ? { opacity: 1 }
              : error && shakeKey > 0
              ? { opacity: 1, y: 0, x: [0, -8, 8, -5, 5, 0] }
              : { opacity: 1, y: 0, x: 0 }
          }
          transition={{ duration: 0.25 }}
          className="w-full max-w-sm bg-white rounded-3xl border border-[#EADFC7] shadow-xl p-6 sm:p-8"
        >
          <h1 className="font-serif text-2xl sm:text-3xl font-black text-[#2B2410] mb-6 text-center">
            Sign in
          </h1>

          <OfflineAuthNotice />

          {resetSuccess && !error && (
            <div
              role="status"
              className="mb-4 p-3 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold flex items-start gap-2"
            >
              <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-emerald-600" />
              <span>Password updated. Sign in with your new password.</span>
            </div>
          )}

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
                htmlFor="login-phone"
                className="block text-xs font-bold uppercase tracking-wider text-[#2B2410]/80"
              >
                Phone Number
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
                  placeholder="10-digit mobile number"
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
                <span>Sign in</span>
              )}
            </button>

            <div className="pt-2 flex items-center justify-between text-xs">
              <Link
                href={`/forgot-password?callbackUrl=${encodeURIComponent(nextUrl)}`}
                className="font-semibold text-[#6E6243] hover:text-[#2B2410] underline underline-offset-2"
              >
                Forgot password?
              </Link>
              <Link
                href={`/signup?callbackUrl=${encodeURIComponent(nextUrl)}`}
                className="font-semibold text-[#2B2410] hover:text-[#E0A600] underline underline-offset-2"
              >
                Sign up
              </Link>
            </div>
          </form>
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
          <div className="w-full max-w-sm aspect-[16/10] sm:aspect-[16/9] md:h-80 md:aspect-auto rounded-3xl bg-white border border-[#EADFC7] animate-pulse" />
        </div>
      }
    >
      <LoginFormContent />
    </Suspense>
  );
}
