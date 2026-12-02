"use client";

import React, { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { LazyMotion, domAnimation, m, useReducedMotion } from "framer-motion";
import {
  User,
  Phone,
  Mail,
  Loader2,
  ArrowRight,
  Sparkles,
  AlertCircle,
  CheckCircle2,
  ShieldCheck,
  Copy,
  Check,
  KeyRound,
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import PasswordField from "@/components/auth/PasswordField";
import OfflineAuthNotice from "@/components/auth/OfflineAuthNotice";
import { sanitizeNextUrl } from "@/lib/validation";

function SignupFormContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const nextUrl = sanitizeNextUrl(
    searchParams.get("callbackUrl") || searchParams.get("next")
  );

  const { user, completePendingAction, showToast } = useAuth();
  const prefersReducedMotion = useReducedMotion();

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [duplicateField, setDuplicateField] = useState<"phone" | "email" | null>(null);
  const [shakeKey, setShakeKey] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [created, setCreated] = useState(false);
  const [recoveryCode, setRecoveryCode] = useState<string | null>(null);
  const [copiedCode, setCopiedCode] = useState(false);

  useEffect(() => {
    if (user && !created) {
      router.replace(nextUrl);
    }
  }, [user, nextUrl, router, created]);

  const handleCopyRecovery = async () => {
    if (!recoveryCode) return;
    try {
      await navigator.clipboard.writeText(recoveryCode);
      setCopiedCode(true);
      showToast("Recovery code copied to clipboard.", "success");
      setTimeout(() => setCopiedCode(false), 2500);
    } catch {
      showToast("Please copy the recovery code manually.", "info");
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setDuplicateField(null);

    if (typeof navigator !== "undefined" && !navigator.onLine) {
      setError("You appear to be offline. Reconnect to create an account.");
      setShakeKey((k) => k + 1);
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, phone, email, password, confirmPassword }),
      });
      const data = await res.json();

      if (!res.ok) {
        if (data.code === "PHONE_EXISTS") setDuplicateField("phone");
        if (data.code === "EMAIL_EXISTS") setDuplicateField("email");
        setError(data.error || "Unable to create account");
        setShakeKey((k) => k + 1);
        return;
      }

      setCreated(true);
      setRecoveryCode(data.recoveryCode || null);
      completePendingAction(data.user);
      if (!data.recoveryCode) {
        setTimeout(() => {
          router.push(nextUrl);
        }, 650);
      }
    } catch {
      setError("Network error while creating account. Please try again.");
      setShakeKey((k) => k + 1);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <LazyMotion features={domAnimation}>
      <div className="min-h-screen bg-[#FAF7F0] pt-28 pb-20 px-4 sm:px-6 flex items-center justify-center">
        <m.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="w-full max-w-md bg-white rounded-3xl border border-[#EADFC7] shadow-2xl overflow-hidden"
        >
          <div className="px-6 sm:px-8 pt-7 pb-5 bg-[#FAF7F0] border-b border-[#EADFC7]">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F5B700]/20 text-[#2B2410] text-[11px] font-bold mb-3">
              <Sparkles className="w-3.5 h-3.5 text-[#D99B00]" />
              <span>VG Holidays Traveller Account</span>
            </div>
            <h1 className="font-serif text-2xl sm:text-3xl font-black text-[#2B2410]">
              Create your account
            </h1>
            <p className="mt-1.5 text-xs sm:text-sm text-[#5C5238]">
              Register once to unlock detailed itineraries, save wishlists across devices, and send trip enquiries.
            </p>
          </div>

          <div className="p-6 sm:p-8 space-y-5">
            <OfflineAuthNotice />

            {created ? (
              <div className="py-4 text-center space-y-4">
                <div className="w-14 h-14 mx-auto rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <div className="space-y-1">
                  <h2 className="font-serif text-xl font-black text-[#2B2410]">
                    Account created!
                  </h2>
                  <p className="text-xs text-[#5C5238]">
                    {recoveryCode
                      ? "Save your one-time recovery code below in case you ever forget your password."
                      : "Redirecting you to your destination..."}
                  </p>
                </div>

                {recoveryCode && (
                  <div className="p-4 rounded-2xl bg-[#FFFDF5] border-2 border-dashed border-[#F5B700] text-left space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-[#2B2410]">
                        <KeyRound className="w-3.5 h-3.5 text-[#D99B00]" />
                        One-Time Recovery Code
                      </span>
                      <button
                        type="button"
                        onClick={handleCopyRecovery}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#2B2410] text-[#F5B700] text-[11px] font-bold"
                      >
                        {copiedCode ? (
                          <>
                            <Check className="w-3 h-3" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3 h-3" />
                            <span>Copy</span>
                          </>
                        )}
                      </button>
                    </div>
                    <p className="font-mono text-lg font-black tracking-widest text-[#2B2410] select-all">
                      {recoveryCode}
                    </p>
                    <p className="text-[11px] text-[#6E6243]">
                      This code is shown only once and works on Forgot Password with your mobile number.
                    </p>
                  </div>
                )}

                {recoveryCode && (
                  <button
                    type="button"
                    onClick={() => router.push(nextUrl)}
                    className="w-full min-h-[46px] rounded-full bg-[#2B2410] hover:bg-[#3A3015] text-[#F5B700] font-bold text-sm inline-flex items-center justify-center gap-2 shadow-md"
                  >
                    <span>I Saved My Code — Continue</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                )}
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label
                    htmlFor="signup-name"
                    className="block text-xs font-bold uppercase tracking-wider text-[#2B2410] mb-1.5"
                  >
                    Full Name
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-[#8B7D5B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      id="signup-name"
                      type="text"
                      required
                      autoComplete="name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Aarav Sharma"
                      className="w-full h-11 rounded-2xl border border-[#EADFC7] bg-[#FAF7F0] pl-10 pr-4 text-sm text-[#2B2410] focus:outline-none focus:ring-2 focus:ring-[#F5B700]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="signup-phone"
                    className="block text-xs font-bold uppercase tracking-wider text-[#2B2410] mb-1.5"
                  >
                    Mobile Number
                  </label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-[#8B7D5B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      id="signup-phone"
                      type="tel"
                      inputMode="tel"
                      required
                      autoComplete="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="9876543210 or +91 ..."
                      className="w-full h-11 rounded-2xl border border-[#EADFC7] bg-[#FAF7F0] pl-10 pr-4 text-sm text-[#2B2410] focus:outline-none focus:ring-2 focus:ring-[#F5B700]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="signup-email"
                    className="block text-xs font-bold uppercase tracking-wider text-[#2B2410] mb-1.5"
                  >
                    Email ID
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-[#8B7D5B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      id="signup-email"
                      type="email"
                      required
                      autoComplete="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full h-11 rounded-2xl border border-[#EADFC7] bg-[#FAF7F0] pl-10 pr-4 text-sm text-[#2B2410] focus:outline-none focus:ring-2 focus:ring-[#F5B700]"
                    />
                  </div>
                  <p className="mt-1 text-[11px] text-[#6E6243]">
                    Used for secure password recovery links across devices.
                  </p>
                </div>

                <PasswordField
                  id="signup-password"
                  label="Password"
                  value={password}
                  onChange={setPassword}
                  autoComplete="new-password"
                  showStrengthMeter
                />

                <PasswordField
                  id="signup-confirm"
                  label="Confirm Password"
                  value={confirmPassword}
                  onChange={setConfirmPassword}
                  placeholder="Re-enter password"
                  autoComplete="new-password"
                />

                {error && (
                  <div
                    key={shakeKey}
                    role="alert"
                    className="flex flex-col gap-1.5 rounded-2xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs text-rose-700"
                  >
                    <div className="flex items-start gap-2">
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                      <span>{error}</span>
                    </div>
                    {duplicateField && (
                      <Link
                        href={
                          duplicateField === "phone"
                            ? `/login?callbackUrl=${encodeURIComponent(nextUrl)}`
                            : `/forgot-password?callbackUrl=${encodeURIComponent(nextUrl)}`
                        }
                        className="font-bold text-[#2B2410] underline underline-offset-2 ml-6"
                      >
                        {duplicateField === "phone"
                          ? "Sign in with this mobile number →"
                          : "Reset password with this email →"}
                      </Link>
                    )}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full min-h-[46px] rounded-full bg-[#2B2410] hover:bg-[#3A3015] text-[#F5B700] font-bold text-sm flex items-center justify-center gap-2 transition-colors shadow-md disabled:opacity-60"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Creating account...</span>
                    </>
                  ) : (
                    <>
                      <span>Create Account</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>

                <div className="flex items-center gap-2 text-[11px] text-[#6E6243] pt-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                  <span>
                    Instant registration — synced across mobile, tablet, and desktop.
                  </span>
                </div>
              </form>
            )}

            <div className="pt-3 border-t border-[#EADFC7] text-center text-xs text-[#5C5238]">
              Already have an account?{" "}
              <Link
                href={`/login?callbackUrl=${encodeURIComponent(nextUrl)}`}
                className="font-bold text-[#2B2410] hover:text-[#B88200] underline underline-offset-2"
              >
                Log in
              </Link>
            </div>
          </div>
        </m.div>
      </div>
    </LazyMotion>
  );
}

export default function SignupPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#FAF7F0] flex items-center justify-center">
          <Loader2 className="w-6 h-6 animate-spin text-[#2B2410]" />
        </div>
      }
    >
      <SignupFormContent />
    </Suspense>
  );
}
