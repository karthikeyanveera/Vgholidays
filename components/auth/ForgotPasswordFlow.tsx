"use client";

import React, { Suspense, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  Phone,
  Mail,
  Loader2,
  ArrowRight,
  ArrowLeft,
  KeyRound,
  AlertCircle,
  CheckCircle2,
  Copy,
  Check,
  MessageCircle,
} from "lucide-react";
import OfflineAuthNotice from "@/components/auth/OfflineAuthNotice";
import PasswordField from "@/components/auth/PasswordField";
import { useSiteConfig } from "@/context/SiteConfigContext";
import { sanitizeNextUrl } from "@/lib/validation";

interface ForgotPasswordFlowProps {
  isAdmin?: boolean;
}

function ForgotPasswordInner({ isAdmin = false }: ForgotPasswordFlowProps) {
  const searchParams = useSearchParams();
  const nextUrl = sanitizeNextUrl(
    searchParams.get("callbackUrl") || searchParams.get("next")
  );
  const initialPhone = searchParams.get("phone") || "";
  const { getWhatsAppLink } = useSiteConfig();

  const [mode, setMode] = useState<"recovery" | "email">("recovery");

  // Recovery code mode state
  const [phone, setPhone] = useState(initialPhone);
  const [recoveryCode, setRecoveryCode] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [nextRecoveryCode, setNextRecoveryCode] = useState<string | null>(null);
  const [copiedNewCode, setCopiedNewCode] = useState(false);

  // Email link mode state
  const [email, setEmail] = useState("");

  const [sentMessage, setSentMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleCopyNextCode = async () => {
    if (!nextRecoveryCode) return;
    try {
      await navigator.clipboard.writeText(nextRecoveryCode);
      setCopiedNewCode(true);
      setTimeout(() => setCopiedNewCode(false), 2500);
    } catch {
      // ignore
    }
  };

  const handleRecoverySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSentMessage(null);
    setNextRecoveryCode(null);

    if (typeof navigator !== "undefined" && !navigator.onLine) {
      setError("You appear to be offline. Reconnect to reset your password.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/auth/forgot-password/recovery", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          phone,
          recoveryCode,
          newPassword,
          confirmPassword,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Unable to reset password.");
        return;
      }
      setSentMessage(
        data.message || "Your password has been updated cleanly."
      );
      if (data.nextRecoveryCode) {
        setNextRecoveryCode(data.nextRecoveryCode);
      }
    } catch {
      setError("Network error while resetting password.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSentMessage(null);

    if (typeof navigator !== "undefined" && !navigator.onLine) {
      setError("You appear to be offline. Reconnect to reset your password.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/auth/forgot-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Unable to send reset link.");
        return;
      }
      setSentMessage(
        data.message ||
          "Check your email inbox for a single-use password reset link valid for 15 minutes."
      );
    } catch {
      setError("Network error while requesting password reset link.");
    } finally {
      setSubmitting(false);
    }
  };

  const adminHelpHref = getWhatsAppLink(
    `Hello VG Holidays Team, I need help resetting the password for my mobile number ${phone || "(not entered)"}.`
  );

  return (
    <div className="min-h-screen bg-[#FAF7F0] pt-28 pb-20 px-4 sm:px-6 flex items-center justify-center">
      <div className="w-full max-w-md bg-white rounded-3xl border border-[#EADFC7] shadow-2xl overflow-hidden">
        <div className="px-6 sm:px-8 pt-7 pb-5 bg-[#FAF7F0] border-b border-[#EADFC7]">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F5B700]/20 text-[#2B2410] text-[11px] font-bold mb-3">
            <KeyRound className="w-3.5 h-3.5 text-[#D99B00]" />
            <span>
              {isAdmin ? "Password Recovery" : "One-Time Recovery Code"}
            </span>
          </div>
          <h1 className="font-serif text-2xl sm:text-3xl font-black text-[#2B2410]">
            Forgot your password?
          </h1>
          <p className="mt-1.5 text-xs sm:text-sm text-[#5C5238]">
            Use your registered mobile number and one-time recovery code to set a new password right away.
          </p>
        </div>

        <div className="p-6 sm:p-8 space-y-5">
          <OfflineAuthNotice />

          {sentMessage ? (
            <div className="py-2 space-y-4 text-center">
              <div className="w-14 h-14 mx-auto rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <p className="text-sm font-medium text-[#2B2410] leading-relaxed">
                {sentMessage}
              </p>

              {nextRecoveryCode && (
                <div className="p-4 rounded-2xl bg-[#FFFDF5] border-2 border-dashed border-[#F5B700] text-left space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#2B2410]">
                      New One-Time Recovery Code
                    </span>
                    <button
                      type="button"
                      onClick={handleCopyNextCode}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#2B2410] text-[#F5B700] text-[11px] font-bold"
                    >
                      {copiedNewCode ? (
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
                    {nextRecoveryCode}
                  </p>
                  <p className="text-[11px] text-[#6E6243]">
                    Save this replacement code safely. Your old recovery code has been retired.
                  </p>
                </div>
              )}

              <Link
                href={`/login?callbackUrl=${encodeURIComponent(nextUrl)}`}
                className="w-full min-h-[44px] rounded-full bg-[#2B2410] text-[#F5B700] font-bold text-sm inline-flex items-center justify-center gap-2"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Sign In with New Password</span>
              </Link>
            </div>
          ) : (
            <>
              <div
                role="tablist"
                aria-label="Password recovery method"
                className="grid grid-cols-2 p-1 rounded-2xl bg-[#FAF7F0] border border-[#EADFC7]"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={mode === "recovery"}
                  onClick={() => {
                    setMode("recovery");
                    setError(null);
                  }}
                  className={`min-h-[38px] rounded-xl text-xs font-bold transition-colors ${
                    mode === "recovery"
                      ? "bg-[#2B2410] text-[#F5B700] shadow-sm"
                      : "text-[#5C5238] hover:text-[#2B2410]"
                  }`}
                >
                  Recovery Code
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={mode === "email"}
                  onClick={() => {
                    setMode("email");
                    setError(null);
                  }}
                  className={`min-h-[38px] rounded-xl text-xs font-bold transition-colors ${
                    mode === "email"
                      ? "bg-[#2B2410] text-[#F5B700] shadow-sm"
                      : "text-[#5C5238] hover:text-[#2B2410]"
                  }`}
                >
                  Email Reset Link
                </button>
              </div>

              {mode === "recovery" ? (
                <form onSubmit={handleRecoverySubmit} className="space-y-4">
                  <div>
                    <label
                      htmlFor="recovery-phone"
                      className="block text-xs font-bold uppercase tracking-wider text-[#2B2410] mb-1.5"
                    >
                      Registered Mobile Number
                    </label>
                    <div className="relative">
                      <Phone className="w-4 h-4 text-[#8B7D5B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        id="recovery-phone"
                        type="tel"
                        inputMode="numeric"
                        required
                        autoComplete="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="10-digit mobile number"
                        className="w-full h-11 rounded-2xl border border-[#EADFC7] bg-[#FAF7F0] pl-10 pr-4 text-sm text-[#2B2410] focus:outline-none focus:ring-2 focus:ring-[#F5B700]"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="recovery-code-input"
                      className="block text-xs font-bold uppercase tracking-wider text-[#2B2410] mb-1.5"
                    >
                      One-Time Recovery Code
                    </label>
                    <div className="relative">
                      <KeyRound className="w-4 h-4 text-[#8B7D5B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        id="recovery-code-input"
                        type="text"
                        required
                        value={recoveryCode}
                        onChange={(e) => setRecoveryCode(e.target.value.toUpperCase())}
                        placeholder="VG-XXXX-XXXX"
                        className="w-full h-11 rounded-2xl border border-[#EADFC7] bg-[#FAF7F0] pl-10 pr-4 text-sm font-mono uppercase tracking-wider text-[#2B2410] focus:outline-none focus:ring-2 focus:ring-[#F5B700]"
                      />
                    </div>
                    <p className="mt-1 text-[11px] text-[#6E6243]">
                      Issued when you signed up or generated by a VG Holidays Admin.
                    </p>
                  </div>

                  <PasswordField
                    id="recovery-new-password"
                    label="New Password"
                    value={newPassword}
                    onChange={setNewPassword}
                    autoComplete="new-password"
                    placeholder="Choose a new password"
                    showStrengthMeter
                  />

                  <PasswordField
                    id="recovery-confirm-password"
                    label="Confirm New Password"
                    value={confirmPassword}
                    onChange={setConfirmPassword}
                    autoComplete="new-password"
                    placeholder="Re-enter new password"
                  />

                  {error && (
                    <div
                      role="alert"
                      className="flex items-start gap-2 rounded-2xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs text-rose-700"
                    >
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                      <span>{error}</span>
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
                        <span>Resetting password...</span>
                      </>
                    ) : (
                      <>
                        <span>Reset Password</span>
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>

                  <div className="p-3 rounded-2xl bg-[#FAF7F0] border border-[#EADFC7] flex items-center justify-between gap-2">
                    <span className="text-[11px] text-[#5C5238]">
                      Lost your recovery code? Ask VG Holidays support for a reset code.
                    </span>
                    <a
                      href={adminHelpHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] font-bold shrink-0 whitespace-nowrap"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      <span>WhatsApp</span>
                    </a>
                  </div>
                </form>
              ) : (
                <form onSubmit={handleEmailSubmit} className="space-y-4">
                  <div>
                    <label
                      htmlFor="forgot-email"
                      className="block text-xs font-bold uppercase tracking-wider text-[#2B2410] mb-1.5"
                    >
                      Registered Email ID
                    </label>
                    <div className="relative">
                      <Mail className="w-4 h-4 text-[#8B7D5B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        id="forgot-email"
                        type="email"
                        required
                        autoComplete="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="w-full h-11 rounded-2xl border border-[#EADFC7] bg-[#FAF7F0] pl-10 pr-4 text-sm text-[#2B2410] focus:outline-none focus:ring-2 focus:ring-[#F5B700]"
                      />
                    </div>
                  </div>

                  {error && (
                    <div
                      role="alert"
                      className="flex items-start gap-2 rounded-2xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs text-rose-700"
                    >
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                      <span>{error}</span>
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
                        <span>Sending reset link...</span>
                      </>
                    ) : (
                      <>
                        <span>Send Email Reset Link</span>
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </>
          )}

          <div className="pt-3 border-t border-[#EADFC7] text-center text-xs text-[#5C5238]">
            <Link
              href={`/login?callbackUrl=${encodeURIComponent(nextUrl)}`}
              className="font-bold text-[#2B2410] hover:text-[#B88200] inline-flex items-center gap-1"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Return to Login</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ForgotPasswordFlow(props: ForgotPasswordFlowProps) {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#FAF7F0] flex items-center justify-center">
          <Loader2 className="w-6 h-6 animate-spin text-[#2B2410]" />
        </div>
      }
    >
      <ForgotPasswordInner {...props} />
    </Suspense>
  );
}
