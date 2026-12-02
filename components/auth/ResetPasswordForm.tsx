"use client";

import React, { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  KeyRound,
  Loader2,
  AlertCircle,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
} from "lucide-react";
import PasswordField from "@/components/auth/PasswordField";
import OfflineAuthNotice from "@/components/auth/OfflineAuthNotice";
import { useAuth } from "@/context/AuthContext";

interface ResetPasswordFormProps {
  isAdmin?: boolean;
}

function ResetPasswordInner({ isAdmin = false }: ResetPasswordFormProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const token = searchParams.get("token")?.trim() || "";
  const { showToast, refreshUser } = useAuth();

  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!token) {
      setError("Reset token is missing or invalid. Please request a new reset link.");
      return;
    }

    if (typeof navigator !== "undefined" && !navigator.onLine) {
      setError("You appear to be offline. Reconnect to reset your password.");
      return;
    }

    setSubmitting(true);
    try {
      const endpoint = isAdmin
        ? "/api/auth/admin/reset-password"
        : "/api/auth/reset-password";
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token, newPassword, confirmPassword }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Unable to reset password.");
        return;
      }

      setDone(true);
      await refreshUser();
      showToast("Password updated successfully!", "success");
      setTimeout(() => {
        router.push(isAdmin ? "/admin/login" : "/login");
      }, 1500);
    } catch {
      setError("Network error while resetting password.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF7F0] pt-28 pb-20 px-4 sm:px-6 flex items-center justify-center">
      <div className="w-full max-w-md bg-white rounded-3xl border border-[#EADFC7] shadow-2xl overflow-hidden">
        <div className="px-6 sm:px-8 pt-7 pb-5 bg-[#FAF7F0] border-b border-[#EADFC7]">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F5B700]/20 text-[#2B2410] text-[11px] font-bold mb-3">
            <KeyRound className="w-3.5 h-3.5 text-[#D99B00]" />
            <span>
              {isAdmin ? "Super Admin Password Reset" : "Create New Password"}
            </span>
          </div>
          <h1 className="font-serif text-2xl sm:text-3xl font-black text-[#2B2410]">
            Set a new password
          </h1>
          <p className="mt-1.5 text-xs sm:text-sm text-[#5C5238]">
            Choose a strong password (min 8 characters, at least 1 letter and 1 number). Existing sessions will be signed out.
          </p>
        </div>

        <div className="p-6 sm:p-8 space-y-5">
          <OfflineAuthNotice />

          {!token ? (
            <div className="space-y-4 text-center py-4">
              <AlertCircle className="w-10 h-10 text-rose-500 mx-auto" />
              <p className="text-sm text-[#2B2410] font-semibold">
                Invalid or missing password reset link.
              </p>
              <Link
                href={isAdmin ? "/admin/forgot-password" : "/forgot-password"}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#2B2410] text-[#F5B700] text-xs font-bold"
              >
                <span>Request a new reset link</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          ) : done ? (
            <div className="py-6 text-center space-y-3">
              <div className="w-14 h-14 mx-auto rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h2 className="font-serif text-xl font-black text-[#2B2410]">
                Password updated!
              </h2>
              <p className="text-xs text-[#5C5238]">
                Redirecting you to sign in...
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <PasswordField
                id="reset-new-password"
                label="New Password"
                value={newPassword}
                onChange={setNewPassword}
                autoComplete="new-password"
                showStrengthMeter
              />

              <PasswordField
                id="reset-confirm-password"
                label="Confirm New Password"
                value={confirmPassword}
                onChange={setConfirmPassword}
                autoComplete="new-password"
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
                    <span>Saving password...</span>
                  </>
                ) : (
                  <>
                    <span>Update Password</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          )}

          <div className="pt-3 border-t border-[#EADFC7] text-center text-xs text-[#5C5238]">
            <Link
              href={isAdmin ? "/admin/login" : "/login"}
              className="font-bold text-[#2B2410] hover:text-[#B88200] inline-flex items-center gap-1"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>{isAdmin ? "Back to Admin Login" : "Back to Login"}</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ResetPasswordForm(props: ResetPasswordFormProps) {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#FAF7F0] flex items-center justify-center">
          <Loader2 className="w-6 h-6 animate-spin text-[#2B2410]" />
        </div>
      }
    >
      <ResetPasswordInner {...props} />
    </Suspense>
  );
}
