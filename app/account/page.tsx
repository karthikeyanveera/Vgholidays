import React from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { ShieldCheck, Phone, Mail, Heart, ArrowRight, LayoutDashboard, KeyRound } from "lucide-react";
import { getServerSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function AccountPage() {
  const session = await getServerSession();
  if (!session) {
    redirect("/login?callbackUrl=/account");
  }

  const [wishlistCount, enquiryCount] = await Promise.all([
    prisma.wishlist.count({ where: { userId: session.id } }),
    prisma.enquiry.count({ where: { userId: session.id } }),
  ]);

  return (
    <div className="min-h-[85vh] bg-[#FAF7F0] pt-28 pb-16 px-4 sm:px-6">
      <div className="max-w-3xl mx-auto space-y-6">
        <div className="bg-white rounded-3xl border border-[#EADFC7] shadow-lg p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFF3C4] text-[#2B2410] text-xs font-bold border border-[#F5B700]/40 mb-2">
              {session.role === "ADMIN" ? "Super Admin Account" : "VG Holidays Member"}
            </span>
            <h1 className="font-serif text-2xl sm:text-3xl font-black text-[#2B2410]">
              {session.name}
            </h1>
            <div className="flex flex-wrap items-center gap-4 mt-2 text-xs sm:text-sm text-[#5C5238]">
              <span className="inline-flex items-center gap-1.5">
                <Phone className="w-4 h-4 text-[#D99B00]" />
                {session.phone}
              </span>
              {session.email && (
                <span className="inline-flex items-center gap-1.5">
                  <Mail className="w-4 h-4 text-[#D99B00]" />
                  {session.email}
                </span>
              )}
            </div>
          </div>

          {session.role === "ADMIN" && (
            <Link
              href="/admin"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#2B2410] hover:bg-[#3A3015] text-[#F5B700] text-sm font-bold whitespace-nowrap shadow-md"
            >
              <LayoutDashboard className="w-4 h-4" />
              <span>Open Admin Panel</span>
            </Link>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Link
            href="/account/security"
            className="bg-white rounded-3xl border border-[#EADFC7] p-6 hover:border-[#F5B700] transition-colors flex items-start justify-between gap-4 group"
          >
            <div className="space-y-1.5">
              <div className="w-10 h-10 rounded-2xl bg-[#FFF3C4] flex items-center justify-center text-[#2B2410]">
                <KeyRound className="w-5 h-5 text-[#D99B00]" />
              </div>
              <h2 className="font-serif text-lg font-bold text-[#2B2410]">
                Password & Recovery Code
              </h2>
              <p className="text-xs text-[#6E6243]">
                Update your password or generate a fresh one-time account recovery code.
              </p>
            </div>
            <ArrowRight className="w-4 h-4 text-[#6E6243] group-hover:translate-x-1 transition-transform shrink-0 mt-1" />
          </Link>

          <Link
            href="/packages"
            className="bg-white rounded-3xl border border-[#EADFC7] p-6 hover:border-[#F5B700] transition-colors flex items-start justify-between gap-4 group"
          >
            <div className="space-y-1.5">
              <div className="w-10 h-10 rounded-2xl bg-[#FFF3C4] flex items-center justify-center text-[#2B2410]">
                <Heart className="w-5 h-5 text-[#D99B00]" />
              </div>
              <h2 className="font-serif text-lg font-bold text-[#2B2410]">
                Trips & Activity
              </h2>
              <p className="text-xs text-[#6E6243]">
                {wishlistCount} saved package{wishlistCount === 1 ? "" : "s"} ·{" "}
                {enquiryCount} enquir{enquiryCount === 1 ? "y" : "ies"} submitted.
              </p>
            </div>
            <ArrowRight className="w-4 h-4 text-[#6E6243] group-hover:translate-x-1 transition-transform shrink-0 mt-1" />
          </Link>
        </div>

        <div className="rounded-3xl bg-[#FFFDF5] border border-[#EADFC7] p-5 flex items-center gap-3 text-xs text-[#5C5238]">
          <ShieldCheck className="w-5 h-5 text-emerald-700 shrink-0" />
          <span>
            Your session is signed and synced cleanly across mobile, tablet, and desktop.
          </span>
        </div>
      </div>
    </div>
  );
}
