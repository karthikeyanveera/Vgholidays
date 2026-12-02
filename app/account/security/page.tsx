"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { LazyMotion, domAnimation, m, useReducedMotion } from "framer-motion";
import {
  ShieldCheck,
  Loader2,
  ArrowRight,
  AlertCircle,
  CheckCircle2,
  ArrowLeft,
  KeyRound,
  RefreshCw,
  Copy,
  Check,
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import PasswordField from "@/components/auth/PasswordField";
import OfflineAuthNotice from "@/components/auth/OfflineAuthNotice";

export default function AccountSecurityPage() {
  const { user, showToast } = useAuth();
  const prefersReducedMotion = useReducedMotion();

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [shakeKey, setShakeKey] = useState(0);
  const [submitting, setSubmitting] = useState(false);

  const [hasRecoveryCode, setHasRecoveryCode] = useState<boolean | null>(null);
  const [generatedCode, setGeneratedCode] = useState<string | null>(null);
  const [generatingCode, setGeneratingCode] = useState(false);
  const [copiedCode, setCopiedCode] = useState(false);

  useEffect(() => {
    if (!user || user.role === "ADMIN") return;
    fetch("/api/auth/recovery-code")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data && typeof data.hasRecoveryCode === "boolean") {
          setHasRecoveryCode(data.hasRecoveryCode);
        }
      })
      .catch(() => {
        // ignore
      });
  }, [user]);

  const handleGenerateRecoveryCode = async () => {
    setGeneratingCode(true);
    try {
      const res = await fetch("/api/auth/recovery-code", { method: "POST" });
      const data = await res.json();
      if (!res.ok) {
        showToast(data.error || "Could not generate recovery code", "error");
        return;
      }
      setGeneratedCode(data.recoveryCode);
      setHasRecoveryCode(true);
      showToast("Fresh one-time recovery code generated!", "success");
    } catch {
      showToast("Network error while generating recovery code", "error");
    } finally {
      setGeneratingCode(false);
    }
  };

  const handleCopyCode = async () => {
    if (!generatedCode) return;
    try {
      await navigator.clipboard.writeText(generatedCode);
      setCopiedCode(true);
      showToast("Recovery code copied!", "success");
      setTimeout(() => setCopiedCode(false), 2500);
    } catch {
      showToast("Copy the recovery code manually.", "info");
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccessMsg(null);

    if (typeof navigator !== "undefined" && !navigator.onLine) {
      setError("You are offline. Reconnect to change your password.");
      setShakeKey((k) => k + 1);
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/auth/change-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ currentPassword, newPassword, confirmPassword }),
      });
      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Could not change password");
        setShakeKey((k) => k + 1);
        return;
      }

      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
      const msg =
        data.message ||
        "Password changed. All other devices have been signed out.";
      setSuccessMsg(msg);
      showToast(msg, "success");
    } catch {
      setError("Unable to update password right now.");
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
          transition={{ duration: 0.3 }}
          className="w-full max-w-md bg-white rounded-3xl border border-[#EADFC7] shadow-xl p-6 sm:p-8"
        >
          <div className="mb-5">
            <Link
              href="/account"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#6E6243] hover:text-[#2B2410] mb-3 py-1"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Account</span>
            </Link>

            <div className="flex items-center gap-2 mb-2">
              <div className="w-9 h-9 rounded-2xl bg-[#FFF3C4] flex items-center justify-center text-[#2B2410]">
                <ShieldCheck className="w-5 h-5 text-[#F5B700]" />
              </div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#6E6243]">
                Account Security
              </span>
            </div>

            <h1 className="font-serif text-2xl sm:text-3xl font-black text-[#2B2410]">
              Change Password
            </h1>
            <p className="text-xs sm:text-sm text-[#6E6243] mt-1">
              Changing your password signs out all other devices while keeping this session active.
            </p>
          </div>

          <OfflineAuthNotice />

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

          {successMsg && (
            <div
              role="status"
              className="mb-4 p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold flex items-start gap-2"
            >
              <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-emerald-600" />
              <span>{successMsg}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <PasswordField
              id="sec-current-password"
              label="Current Password"
              value={currentPassword}
              onChange={setCurrentPassword}
              autoComplete="current-password"
              placeholder="Enter current password"
            />

            <div className="flex items-center justify-end">
              <Link
                href={
                  user?.phone
                    ? `/forgot-password?phone=${encodeURIComponent(user.phone)}`
                    : "/forgot-password"
                }
                className="text-xs font-bold text-[#2B2410] hover:text-[#E0A600] py-1"
              >
                Forgot current password?
              </Link>
            </div>

            <PasswordField
              id="sec-new-password"
              label="New Password"
              value={newPassword}
              onChange={setNewPassword}
              autoComplete="new-password"
              placeholder="Choose a new password"
              showStrengthMeter
            />

            <PasswordField
              id="sec-confirm-password"
              label="Confirm New Password"
              value={confirmPassword}
              onChange={setConfirmPassword}
              autoComplete="new-password"
              placeholder="Re-enter new password"
            />

            <div className="sticky bottom-2 pt-2">
              <button
                type="submit"
                disabled={submitting}
                className="w-full min-h-[48px] rounded-full bg-[#2B2410] hover:bg-[#F5B700] text-[#F5B700] hover:text-[#2B2410] font-black text-sm flex items-center justify-center gap-2 shadow-lg transition-colors disabled:opacity-70"
              >
                {submitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Updating Password...</span>
                  </>
                ) : (
                  <>
                    <span>Update Password</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </div>
          </form>

          {user?.role !== "ADMIN" && (
            <div className="mt-8 pt-6 border-t border-[#EADFC7] space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <KeyRound className="w-4 h-4 text-[#D99B00]" />
                  <h2 className="font-serif text-lg font-bold text-[#2B2410]">
                    One-Time Recovery Code
                  </h2>
                </div>
                {hasRecoveryCode !== null && (
                  <span
                    className={`text-[10px] font-extrabold uppercase px-2.5 py-0.5 rounded-full ${
                      hasRecoveryCode
                        ? "bg-emerald-100 text-emerald-800"
                        : "bg-amber-100 text-amber-800"
                    }`}
                  >
                    {hasRecoveryCode ? "Active" : "Not generated"}
                  </span>
                )}
              </div>

              <p className="text-xs text-[#6E6243] leading-relaxed">
                Keep a one-time recovery code saved offline to reset your password anytime without waiting. Generating a new code invalidates your previous one.
              </p>

              {generatedCode && (
                <div className="p-3.5 rounded-2xl bg-[#FFFDF5] border-2 border-dashed border-[#F5B700] flex items-center justify-between gap-2">
                  <code className="font-mono text-base font-black tracking-widest text-[#2B2410] select-all">
                    {generatedCode}
                  </code>
                  <button
                    type="button"
                    onClick={handleCopyCode}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#2B2410] text-[#F5B700] text-xs font-bold shrink-0"
                  >
                    {copiedCode ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              )}

              <button
                type="button"
                onClick={handleGenerateRecoveryCode}
                disabled={generatingCode}
                className="w-full min-h-[44px] rounded-full border border-[#EADFC7] bg-[#FAF7F0] hover:bg-[#FFF3C4] text-[#2B2410] font-bold text-xs flex items-center justify-center gap-2 transition-colors disabled:opacity-60"
              >
                {generatingCode ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Generating new code...</span>
                  </>
                ) : (
                  <>
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>
                      {hasRecoveryCode
                        ? "Regenerate One-Time Recovery Code"
                        : "Generate One-Time Recovery Code"}
                    </span>
                  </>
                )}
              </button>
            </div>
          )}
        </m.div>
      </div>
    </LazyMotion>
  );
}
