"use client";

import React, { useState, useMemo } from "react";
import type { TourPackage } from "@/data/types";
import type { PackageCardData } from "@/lib/packages-db";
import { PackageAddon, getAddonsForPackage } from "@/data/addons";
import {
  Sparkles,
  Check,
  Plus,
  MessageCircle,
  Hotel,
  Car,
  CalendarPlus,
  Compass,
  Heart,
  Camera,
  Info,
  AlertCircle,
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { useSiteConfig } from "@/context/SiteConfigContext";

interface PackageCustomizerProps {
  pkg: PackageCardData | TourPackage;
  addons?: PackageAddon[] | null;
}

export function getAddonIcon(category: string) {
  switch (category) {
    case "hotel":
      return Hotel;
    case "transfer":
      return Car;
    case "stay":
      return CalendarPlus;
    case "adventure":
      return Compass;
    case "romance":
      return Heart;
    case "photography":
      return Camera;
    default:
      return Sparkles;
  }
}

export default function PackageCustomizer({
  pkg,
  addons: addonsProp,
}: PackageCustomizerProps) {
  const { user, requireAuth, showToast } = useAuth();
  const { getWhatsAppLink } = useSiteConfig();
  const addons = useMemo(
    () =>
      addonsProp && addonsProp.length > 0
        ? addonsProp
        : getAddonsForPackage(pkg.id),
    [addonsProp, pkg.id]
  );
  const [selectedAddonIds, setSelectedAddonIds] = useState<string[]>([]);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const toggleAddon = (id: string) => {
    requireAuth(
      {
        type: "customizer",
        label: "customize package add-ons",
        packageId: pkg.id,
        slug: pkg.slug,
      },
      () => {
        setSelectedAddonIds((prev) =>
          prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
        );
      }
    );
  };

  const selectedAddons = useMemo(() => {
    return addons.filter((a) => selectedAddonIds.includes(a.id));
  }, [addons, selectedAddonIds]);

  const addonTotal = useMemo(() => {
    return selectedAddons.reduce((sum, a) => sum + a.price, 0);
  }, [selectedAddons]);

  const liveGrandTotal = pkg.price + addonTotal;

  const buildWhatsappMessage = (name?: string, phone?: string) => {
    let msg = `Hello VG Holidays!\n\nI have customized a journey plan on your website:\n`;
    if (name) {
      msg += `👤 Traveller: ${name}${phone ? ` (+91 ${phone})` : ""}\n`;
    }
    msg += `📦 Package: ${pkg.title} (${pkg.duration.days}D/${pkg.duration.nights}N)\n`;
    msg += `📍 Destination: ${pkg.destinationName}, ${pkg.state}\n`;
    msg += `💵 Base Package Price: ₹${pkg.price.toLocaleString("en-IN")} per person\n\n`;

    if (selectedAddons.length > 0) {
      msg += `✨ Selected Add-ons (${selectedAddons.length}):\n`;
      selectedAddons.forEach((a, i) => {
        msg += `  ${i + 1}. ${a.name} (+₹${a.price.toLocaleString("en-IN")} ${a.unit})\n`;
      });
      msg += `\n🎯 Total Indicative Estimate: ₹${liveGrandTotal.toLocaleString("en-IN")}\n`;
    } else {
      msg += `🎯 Base Indicative Price: ₹${pkg.price.toLocaleString("en-IN")}\n`;
    }

    msg += `\n(Indicative estimate. Please check hotel availability and quote exact final price for our dates.)`;
    return msg;
  };

  const handleSendCustomizedPlan = () => {
    setError(null);
    requireAuth(
      {
        type: "customizer",
        label: "send your customized plan on WhatsApp",
        packageId: pkg.id,
        slug: pkg.slug,
      },
      async () => {
        setSending(true);
        const msg = buildWhatsappMessage(user?.name, user?.phone);
        try {
          const res = await fetch("/api/enquiries", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              packageId: pkg.id,
              packageSlug: pkg.slug,
              name: user?.name || "Traveller",
              phone: user?.phone || undefined,
              destination: `${pkg.destinationName}, ${pkg.state}`,
              travellers: "2",
              source: "CUSTOMIZER",
              addons: selectedAddons.map((a) => ({
                id: a.id,
                name: a.name,
                price: a.price,
                unit: a.unit,
              })),
              message: msg,
            }),
          });
          const data = (await res.json().catch(() => ({}))) as {
            error?: string;
          };
          if (!res.ok) {
            setError(
              data.error || "Could not save your customized plan. Please retry."
            );
            showToast(data.error || "Could not save customized plan.", "error");
            setSending(false);
            return;
          }
          showToast("Customized plan saved! Opening WhatsApp...", "success");
          window.open(getWhatsAppLink(msg), "_blank", "noopener,noreferrer");
        } catch {
          setError("Network error while saving your customized plan.");
        } finally {
          setSending(false);
        }
      }
    );
  };

  return (
    <div className="bg-white rounded-3xl border border-[#EADFC7] shadow-sm p-6 sm:p-8 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#EADFC7]">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F5B700]/20 text-[#2B2410] text-[11px] font-bold border border-[#F5B700]/40 mb-2">
            <Sparkles className="w-3.5 h-3.5 text-[#F5B700]" />
            <span>Interactive Trip Customizer • Live Price Calculator</span>
          </div>
          <h3 className="font-serif font-black text-2xl sm:text-3xl text-[#2B2410]">
            Customize Your Experience
          </h3>
          <p className="text-xs sm:text-sm text-brand-brown-muted mt-1">
            Toggle luxury hotel upgrades, dedicated private SUV transfers, romantic setups, or activities.
          </p>
        </div>

        {/* Live Total Pill */}
        <div className="bg-brand-bg border border-[#EADFC7] p-3.5 px-5 rounded-2xl text-right self-start sm:self-auto shrink-0 shadow-inner">
          <span className="text-[10px] uppercase font-bold text-brand-brown-muted block">
            Live Indicative Total
          </span>
          <div className="font-serif font-black text-2xl sm:text-3xl text-[#2B2410] transition-all">
            ₹{liveGrandTotal.toLocaleString("en-IN")}
          </div>
          <span className="text-[10px] text-emerald-700 font-semibold block">
            {selectedAddons.length > 0
              ? `Base (₹${pkg.price.toLocaleString("en-IN")}) + ${selectedAddons.length} Add-on${selectedAddons.length > 1 ? "s" : ""}`
              : "Base Tour Price"}
          </span>
        </div>
      </div>

      {/* Add-on Toggles Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {addons.map((addon) => {
          const isSelected = selectedAddonIds.includes(addon.id);
          const Icon = getAddonIcon(addon.category);

          return (
            <div
              key={addon.id}
              onClick={() => toggleAddon(addon.id)}
              className={`p-4 sm:p-5 rounded-2xl border cursor-pointer transition-all duration-200 flex flex-col justify-between ${
                isSelected
                  ? "bg-[#FFF9E6] border-[#F5B700] shadow-md ring-2 ring-[#F5B700]/40"
                  : "bg-brand-bg/70 hover:bg-white border-[#EADFC7] hover:border-[#F5B700]/50"
              }`}
            >
              <div className="space-y-2">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <div
                      className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                        isSelected
                          ? "bg-[#F5B700] text-[#2B2410]"
                          : "bg-white text-brand-brown-muted border border-[#EADFC7]"
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="font-serif font-bold text-sm text-[#2B2410] leading-snug">
                        {addon.name}
                      </h4>
                      <span className="text-[11px] text-brand-brown-muted">
                        {addon.unit}
                      </span>
                    </div>
                  </div>

                  <div className="text-right shrink-0">
                    <span className="font-serif font-black text-sm text-[#2B2410] block">
                      +₹{addon.price.toLocaleString("en-IN")}
                    </span>
                    <button
                      type="button"
                      aria-label={isSelected ? "Remove add-on" : "Add add-on"}
                      className={`mt-1 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold transition-transform ${
                        isSelected
                          ? "bg-[#2B2410] text-[#F5B700] scale-110"
                          : "bg-white border border-[#EADFC7] text-gray-500 hover:border-[#F5B700]"
                      }`}
                    >
                      {isSelected ? <Check className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                </div>

                <p className="text-xs text-brand-brown-muted leading-relaxed pt-1">
                  {addon.description}
                </p>
              </div>

              {addon.popular && (
                <div className="mt-3 pt-2 border-t border-[#EADFC7]/50 flex items-center gap-1 text-[10px] font-bold text-amber-800">
                  <Sparkles className="w-3 h-3 text-[#F5B700]" />
                  <span>Frequently requested by travellers</span>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Summary Breakdown & WhatsApp Action */}
      <div className="p-5 sm:p-6 rounded-2xl bg-[#FFFDF5] border border-[#EADFC7] space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <span className="text-xs font-bold text-[#2B2410] block">
              Estimated Trip Total: ₹{liveGrandTotal.toLocaleString("en-IN")}
            </span>
            <div className="flex items-center gap-1.5 text-xs text-brand-brown-muted">
              <Info className="w-3.5 h-3.5 text-[#F5B700] shrink-0" />
              <span>Indicative price. Final price depends on travel dates and hotel availability.</span>
            </div>
          </div>

          <button
            type="button"
            onClick={handleSendCustomizedPlan}
            disabled={sending}
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white font-bold text-xs sm:text-sm shadow-md hover:shadow-lg transition-all active:scale-95 shrink-0 disabled:opacity-70"
          >
            <MessageCircle className="w-4 h-4" />
            <span>
              {sending ? "Saving Plan..." : "Send Customized Plan on WhatsApp"}
            </span>
          </button>
        </div>

        {error && (
          <div
            role="alert"
            className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-700 flex items-center gap-2"
          >
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {selectedAddons.length > 0 && (
          <div className="pt-3 border-t border-[#EADFC7] text-xs text-[#2B2410] space-y-1">
            <span className="font-bold text-brand-brown-muted block text-[11px] uppercase tracking-wider mb-1">
              Included Customizations ({selectedAddons.length}):
            </span>
            <div className="flex flex-wrap gap-2">
              {selectedAddons.map((a) => (
                <span
                  key={a.id}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-[#EADFC7] text-xs font-semibold text-[#2B2410]"
                >
                  <Check className="w-3 h-3 text-emerald-600" />
                  <span>{a.name} (+₹{a.price.toLocaleString("en-IN")})</span>
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
