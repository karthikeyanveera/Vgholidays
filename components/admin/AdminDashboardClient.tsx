"use client";

import React, { useCallback, useState } from "react";
import Link from "next/link";
import {
  ShieldCheck,
  Package,
  Globe,
  Users,
  ExternalLink,
  Compass,
  MapPin,
  MessageCircle,
  Image as ImageIcon,
} from "lucide-react";
import PackagesManagerTab from "./PackagesManagerTab";
import DestinationsManagerTab from "./DestinationsManagerTab";
import ToursManagerTab from "./ToursManagerTab";
import SiteEditorTab from "./SiteEditorTab";
import CustomersPasswordResetTab from "./CustomersPasswordResetTab";

interface InitialCounts {
  packagesCount: number;
  toursCount: number;
  destinationsCount: number;
  usersCount: number;
  enquiriesCount: number;
  mediaCount: number;
}

interface AdminDashboardClientProps {
  adminName: string;
  adminPhone: string;
  initialCounts: InitialCounts;
}

export default function AdminDashboardClient({
  adminName,
  adminPhone,
  initialCounts,
}: AdminDashboardClientProps) {
  const [activeTab, setActiveTab] = useState<
    "packages" | "destinations" | "tours" | "site" | "customers"
  >("packages");
  const [counts, setCounts] = useState<InitialCounts>(initialCounts);

  const refreshCounts = useCallback(async () => {
    try {
      const res = await fetch("/api/admin/overview");
      const data = await res.json();
      if (res.ok && data.stats) {
        setCounts({
          packagesCount: data.stats.totalPackages,
          toursCount: data.stats.totalTours,
          destinationsCount: data.stats.totalDestinations,
          usersCount: data.stats.totalUsers,
          enquiriesCount: data.stats.totalEnquiries,
          mediaCount: data.stats.totalMedia,
        });
      }
    } catch {
      // keep existing counts
    }
  }, []);

  return (
    <div className="min-h-screen bg-[#FAF7F0] pt-24 sm:pt-28 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-[#2B2410]">
      <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#2B2410] text-[#F5B700] text-xs font-bold mb-2">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Super Admin (+91 {adminPhone})</span>
          </div>
          <h1 className="font-serif text-2xl sm:text-4xl font-black">
            VG Holidays Admin Studio
          </h1>
          <p className="text-xs sm:text-sm text-[#5C5238] mt-1">
            Signed in as {adminName}. Add, edit, and delete packages, destinations, group tours, website pages, and customer resets.
          </p>
        </div>

        <Link
          href="/"
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-white border border-[#EADFC7] text-xs font-bold hover:bg-[#FFF3C4] transition-colors whitespace-nowrap"
        >
          <span>View Live Website</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </Link>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mb-6">
        <div className="bg-white p-3.5 rounded-2xl border border-[#EADFC7] shadow-sm">
          <Package className="w-4 h-4 text-[#D99B00] mb-1" />
          <div className="font-serif text-xl font-black">{counts.packagesCount}</div>
          <div className="text-[11px] text-[#5C5238]">Packages</div>
        </div>
        <div className="bg-white p-3.5 rounded-2xl border border-[#EADFC7] shadow-sm">
          <Compass className="w-4 h-4 text-[#D99B00] mb-1" />
          <div className="font-serif text-xl font-black">{counts.toursCount}</div>
          <div className="text-[11px] text-[#5C5238]">Group Tours</div>
        </div>
        <div className="bg-white p-3.5 rounded-2xl border border-[#EADFC7] shadow-sm">
          <MapPin className="w-4 h-4 text-[#D99B00] mb-1" />
          <div className="font-serif text-xl font-black">{counts.destinationsCount}</div>
          <div className="text-[11px] text-[#5C5238]">Destinations</div>
        </div>
        <div className="bg-white p-3.5 rounded-2xl border border-[#EADFC7] shadow-sm">
          <Users className="w-4 h-4 text-[#D99B00] mb-1" />
          <div className="font-serif text-xl font-black">{counts.usersCount}</div>
          <div className="text-[11px] text-[#5C5238]">Customers</div>
        </div>
        <div className="bg-white p-3.5 rounded-2xl border border-[#EADFC7] shadow-sm">
          <MessageCircle className="w-4 h-4 text-[#D99B00] mb-1" />
          <div className="font-serif text-xl font-black">{counts.enquiriesCount}</div>
          <div className="text-[11px] text-[#5C5238]">Enquiries</div>
        </div>
        <div className="bg-white p-3.5 rounded-2xl border border-[#EADFC7] shadow-sm">
          <ImageIcon className="w-4 h-4 text-[#D99B00] mb-1" />
          <div className="font-serif text-xl font-black">{counts.mediaCount}</div>
          <div className="text-[11px] text-[#5C5238]">Uploaded Media</div>
        </div>
      </div>

      <div
        role="tablist"
        aria-label="Admin sections"
        className="flex flex-wrap items-center gap-2 p-1.5 rounded-2xl bg-white border border-[#EADFC7] shadow-sm mb-6"
      >
        <button
          type="button"
          onClick={() => setActiveTab("packages")}
          className={`flex-1 min-w-[140px] inline-flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl text-xs font-bold transition-colors ${
            activeTab === "packages" ? "bg-[#2B2410] text-[#F5B700]" : "text-[#5C5238] hover:bg-[#FAF7F0]"
          }`}
        >
          <Package className="w-4 h-4" />
          <span>1. Packages</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("destinations")}
          className={`flex-1 min-w-[140px] inline-flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl text-xs font-bold transition-colors ${
            activeTab === "destinations" ? "bg-[#2B2410] text-[#F5B700]" : "text-[#5C5238] hover:bg-[#FAF7F0]"
          }`}
        >
          <MapPin className="w-4 h-4" />
          <span>2. Destinations</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("tours")}
          className={`flex-1 min-w-[140px] inline-flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl text-xs font-bold transition-colors ${
            activeTab === "tours" ? "bg-[#2B2410] text-[#F5B700]" : "text-[#5C5238] hover:bg-[#FAF7F0]"
          }`}
        >
          <Compass className="w-4 h-4" />
          <span>3. Group Tours</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("site")}
          className={`flex-1 min-w-[160px] inline-flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl text-xs font-bold transition-colors ${
            activeTab === "site" ? "bg-[#2B2410] text-[#F5B700]" : "text-[#5C5238] hover:bg-[#FAF7F0]"
          }`}
        >
          <Globe className="w-4 h-4" />
          <span>4. All Pages &amp; Site</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("customers")}
          className={`flex-1 min-w-[140px] inline-flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl text-xs font-bold transition-colors ${
            activeTab === "customers" ? "bg-[#2B2410] text-[#F5B700]" : "text-[#5C5238] hover:bg-[#FAF7F0]"
          }`}
        >
          <Users className="w-4 h-4" />
          <span>5. Customers</span>
        </button>
      </div>

      {activeTab === "packages" && <PackagesManagerTab onStatsChanged={refreshCounts} />}
      {activeTab === "destinations" && <DestinationsManagerTab onStatsChanged={refreshCounts} />}
      {activeTab === "tours" && <ToursManagerTab onStatsChanged={refreshCounts} />}
      {activeTab === "site" && <SiteEditorTab />}
      {activeTab === "customers" && <CustomersPasswordResetTab />}
    </div>
  );
}