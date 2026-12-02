"use client";

import React, { useCallback, useEffect, useState } from "react";
import {
  Search,
  KeyRound,
  Lock,
  Copy,
  Check,
  Loader2,
  X,
  Users,
  MessageSquare,
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import type { AdminCustomerItem, AdminEnquiryItem } from "./types";

export default function CustomersPasswordResetTab() {
  const { showToast } = useAuth();
  const [customers, setCustomers] = useState<AdminCustomerItem[]>([]);
  const [enquiries, setEnquiries] = useState<AdminEnquiryItem[]>([]);
  const [search, setSearch] = useState("");
  const [loadingCustomers, setLoadingCustomers] = useState(true);
  const [loadingEnquiries, setLoadingEnquiries] = useState(true);

  const [recoveryResult, setRecoveryResult] = useState<{
    name: string;
    phone: string;
    code: string;
  } | null>(null);
  const [copiedCode, setCopiedCode] = useState(false);
  const [busyCustomerId, setBusyCustomerId] = useState<string | null>(null);

  const [tempPwTarget, setTempPwTarget] = useState<AdminCustomerItem | null>(null);
  const [tempPasswordInput, setTempPasswordInput] = useState("");
  const [savingTempPw, setSavingTempPw] = useState(false);

  const fetchCustomers = useCallback(
    async (query = "") => {
      setLoadingCustomers(true);
      try {
        const res = await fetch(
          `/api/admin/customers${query ? `?q=${encodeURIComponent(query)}` : ""}`
        );
        const data = await res.json();
        if (res.ok && Array.isArray(data.items)) {
          setCustomers(data.items);
        }
      } catch {
        showToast("Could not load customers", "error");
      } finally {
        setLoadingCustomers(false);
      }
    },
    [showToast]
  );

  const fetchEnquiries = useCallback(async () => {
    setLoadingEnquiries(true);
    try {
      const res = await fetch("/api/admin/enquiries");
      const data = await res.json();
      if (res.ok && Array.isArray(data.items)) {
        setEnquiries(data.items);
      }
    } catch {
      showToast("Could not load enquiries", "error");
    } finally {
      setLoadingEnquiries(false);
    }
  }, [showToast]);

  useEffect(() => {
    fetchCustomers("");
    fetchEnquiries();
  }, [fetchCustomers, fetchEnquiries]);

  const handleGenerateRecoveryCode = async (customer: AdminCustomerItem) => {
    setBusyCustomerId(customer.id);
    try {
      const res = await fetch(
        `/api/admin/customers/${customer.id}/reset-password`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ mode: "recovery_code" }),
        }
      );
      const data = await res.json();
      if (!res.ok) {
        showToast(data.error || "Could not generate code", "error");
        return;
      }

      setRecoveryResult({
        name: customer.name,
        phone: customer.phone,
        code: data.recoveryCode,
      });
      setCustomers((prev) =>
        prev.map((c) => (c.id === customer.id ? { ...c, hasRecoveryCode: true } : c))
      );
      showToast(`Recovery code created for ${customer.name}.`, "success");
    } catch {
      showToast("Network error generating recovery code", "error");
    } finally {
      setBusyCustomerId(null);
    }
  };

  const handleSaveTempPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!tempPwTarget) return;
    setSavingTempPw(true);
    try {
      const res = await fetch(
        `/api/admin/customers/${tempPwTarget.id}/reset-password`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            mode: "temp_password",
            tempPassword: tempPasswordInput,
          }),
        }
      );
      const data = await res.json();
      if (!res.ok) {
        showToast(data.error || "Could not set temporary password", "error");
        return;
      }
      showToast(data.message || "Temporary password saved.", "success");
      setTempPwTarget(null);
      setTempPasswordInput("");
    } catch {
      showToast("Network error setting temporary password", "error");
    } finally {
      setSavingTempPw(false);
    }
  };

  const updateEnquiryStatus = async (
    enquiryId: string,
    status: "NEW" | "CONTACTED" | "CLOSED"
  ) => {
    try {
      const res = await fetch(`/api/admin/enquiries/${enquiryId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      if (!res.ok) {
        showToast("Could not update status", "error");
        return;
      }
      setEnquiries((prev) =>
        prev.map((e) => (e.id === enquiryId ? { ...e, status } : e))
      );
      showToast(`Enquiry marked ${status}.`, "success");
    } catch {
      showToast("Network error updating status", "error");
    }
  };

  return (
    <div className="space-y-8">
      {/* Registered Customers & Password Reset */}
      <section className="bg-white rounded-3xl border border-[#EADFC7] p-5 sm:p-6 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Users className="w-5 h-5 text-[#D99B00]" />
            <div>
              <h2 className="font-serif text-lg sm:text-xl font-black text-[#2B2410]">
                Customers & Admin-Assisted Password Reset
              </h2>
              <p className="text-xs text-[#6E6243]">
                Generate a fresh one-time recovery code or set a temporary password for any registered traveller.
              </p>
            </div>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              fetchCustomers(search);
            }}
            className="flex gap-2"
          >
            <div className="relative">
              <Search className="w-4 h-4 text-[#8B7D5B] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search mobile or name..."
                className="h-10 rounded-full border border-[#EADFC7] bg-[#FAF7F0] pl-9 pr-4 text-xs w-56"
              />
            </div>
            <button
              type="submit"
              className="px-4 h-10 rounded-full bg-[#2B2410] text-[#F5B700] text-xs font-bold"
            >
              Search
            </button>
          </form>
        </div>

        {loadingCustomers ? (
          <div className="py-10 text-center text-xs text-[#6E6243] flex items-center justify-center gap-2">
            <Loader2 className="w-4 h-4 animate-spin text-[#D99B00]" />
            <span>Loading customers...</span>
          </div>
        ) : customers.length === 0 ? (
          <div className="py-10 text-center text-xs text-[#6E6243] border border-dashed border-[#EADFC7] rounded-2xl">
            No registered customers found.
          </div>
        ) : (
          <div className="space-y-2.5">
            {customers.map((customer) => (
              <div
                key={customer.id}
                className="p-4 rounded-2xl bg-[#FAF7F0] border border-[#EADFC7] flex flex-col md:flex-row md:items-center justify-between gap-3"
              >
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-serif text-base font-bold text-[#2B2410]">
                      {customer.name}
                    </span>
                    <span className="text-xs font-mono font-bold text-[#5C5238]">
                      +91 {customer.phone}
                    </span>
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                        customer.hasRecoveryCode
                          ? "bg-emerald-100 text-emerald-800"
                          : "bg-stone-200 text-stone-700"
                      }`}
                    >
                      {customer.hasRecoveryCode ? "Recovery Ready" : "No Code Yet"}
                    </span>
                  </div>
                  <p className="text-xs text-[#6E6243]">
                    {customer.email || "No email"} · {customer.enquiryCount} enquiries ·{" "}
                    {customer.wishlistCount} saved packages
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <button
                    type="button"
                    disabled={busyCustomerId === customer.id}
                    onClick={() => handleGenerateRecoveryCode(customer)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#FFF3C4] hover:bg-[#F5B700] text-[#2B2410] text-xs font-bold whitespace-nowrap border border-[#F5B700]/40 disabled:opacity-60"
                  >
                    {busyCustomerId === customer.id ? (
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    ) : (
                      <KeyRound className="w-3.5 h-3.5" />
                    )}
                    <span>Generate Recovery Code</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setTempPwTarget(customer);
                      setTempPasswordInput("");
                    }}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#2B2410] hover:bg-[#3A3015] text-[#F5B700] text-xs font-bold whitespace-nowrap"
                  >
                    <Lock className="w-3.5 h-3.5" />
                    <span>Set Temp Password</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Customer Enquiries List */}
      <section className="bg-white rounded-3xl border border-[#EADFC7] p-5 sm:p-6 shadow-sm space-y-4">
        <div className="flex items-center gap-2">
          <MessageSquare className="w-5 h-5 text-[#D99B00]" />
          <div>
            <h2 className="font-serif text-lg sm:text-xl font-black text-[#2B2410]">
              Recent Customer Enquiries
            </h2>
            <p className="text-xs text-[#6E6243]">
              Track lead status from NEW to CONTACTED and CLOSED.
            </p>
          </div>
        </div>

        {loadingEnquiries ? (
          <div className="py-10 text-center text-xs text-[#6E6243] flex items-center justify-center gap-2">
            <Loader2 className="w-4 h-4 animate-spin text-[#D99B00]" />
            <span>Loading enquiries...</span>
          </div>
        ) : enquiries.length === 0 ? (
          <div className="py-10 text-center text-xs text-[#6E6243] border border-dashed border-[#EADFC7] rounded-2xl">
            No customer enquiries recorded yet.
          </div>
        ) : (
          <div className="space-y-2.5">
            {enquiries.map((enq) => (
              <div
                key={enq.id}
                className="p-4 rounded-2xl bg-[#FAF7F0] border border-[#EADFC7] flex flex-col md:flex-row md:items-center justify-between gap-3"
              >
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-serif text-base font-bold text-[#2B2410]">
                      {enq.name}
                    </span>
                    <span className="text-xs font-mono text-[#5C5238]">
                      +91 {enq.phone}
                    </span>
                    <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-white border border-[#EADFC7]">
                      {enq.source}
                    </span>
                  </div>
                  <p className="text-xs text-[#5C5238]">
                    {enq.package?.title || enq.destination || "General Holiday Plan"}
                    {enq.travelDate ? ` · Travel: ${enq.travelDate}` : ""}
                    {enq.guests ? ` · Guests: ${enq.guests}` : ""}
                  </p>
                  {enq.message && (
                    <p className="text-xs text-[#6E6243] italic">
                      &ldquo;{enq.message}&rdquo;
                    </p>
                  )}
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <select
                    value={enq.status}
                    onChange={(e) =>
                      updateEnquiryStatus(
                        enq.id,
                        e.target.value as "NEW" | "CONTACTED" | "CLOSED"
                      )
                    }
                    className="h-9 rounded-full border border-[#EADFC7] bg-white px-3 text-xs font-bold text-[#2B2410]"
                  >
                    <option value="NEW">NEW</option>
                    <option value="CONTACTED">CONTACTED</option>
                    <option value="CLOSED">CLOSED</option>
                  </select>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Recovery Code Output Modal */}
      {recoveryResult && (
        <div
          className="fixed inset-0 z-[80] bg-[#1A1509]/70 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="bg-white rounded-3xl border border-[#EADFC7] shadow-2xl max-w-md w-full p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-serif text-xl font-black text-[#2B2410]">
                One-Time Recovery Code
              </h3>
              <button
                type="button"
                onClick={() => setRecoveryResult(null)}
                className="p-1.5 rounded-full hover:bg-[#FAF7F0]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-xs text-[#5C5238]">
              Share this code privately with <strong>{recoveryResult.name}</strong> (+91{" "}
              {recoveryResult.phone}). They can enter it at <strong>/forgot-password</strong> to choose a new password.
            </p>
            <div className="p-4 rounded-2xl bg-[#FFFDF5] border-2 border-dashed border-[#F5B700] flex items-center justify-between gap-2">
              <code className="font-mono text-lg font-black tracking-widest text-[#2B2410] select-all">
                {recoveryResult.code}
              </code>
              <button
                type="button"
                onClick={async () => {
                  try {
                    await navigator.clipboard.writeText(recoveryResult.code);
                    setCopiedCode(true);
                    setTimeout(() => setCopiedCode(false), 2000);
                  } catch {
                    // ignore
                  }
                }}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#2B2410] text-[#F5B700] text-xs font-bold"
              >
                {copiedCode ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedCode ? "Copied" : "Copy"}</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Set Temporary Password Modal */}
      {tempPwTarget && (
        <div
          className="fixed inset-0 z-[80] bg-[#1A1509]/70 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
        >
          <form
            onSubmit={handleSaveTempPassword}
            className="bg-white rounded-3xl border border-[#EADFC7] shadow-2xl max-w-md w-full p-6 space-y-4"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-serif text-xl font-black text-[#2B2410]">
                Set Temporary Password
              </h3>
              <button
                type="button"
                onClick={() => setTempPwTarget(null)}
                className="p-1.5 rounded-full hover:bg-[#FAF7F0]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-xs text-[#5C5238]">
              Set a temporary password for <strong>{tempPwTarget.name}</strong> (+91{" "}
              {tempPwTarget.phone}). Minimum 8 characters including letters & digits.
            </p>
            <input
              type="text"
              required
              minLength={8}
              value={tempPasswordInput}
              onChange={(e) => setTempPasswordInput(e.target.value)}
              placeholder="e.g. VgTrip#2026"
              className="w-full h-11 rounded-xl border border-[#EADFC7] bg-[#FAF7F0] px-3 text-sm font-mono"
            />
            <div className="flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => setTempPwTarget(null)}
                className="px-4 py-2 rounded-full border border-[#EADFC7] text-xs font-bold text-[#5C5238]"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={savingTempPw}
                className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full bg-[#2B2410] text-[#F5B700] text-xs font-bold disabled:opacity-60"
              >
                {savingTempPw && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                <span>Save Password</span>
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
