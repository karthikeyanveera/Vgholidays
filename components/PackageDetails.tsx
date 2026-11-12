"use client";

import React, { useState, useEffect } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { TourPackage } from "@/data/types";
import { destinations } from "@/data/destinations";
import { travelEssentials } from "@/data/essentials";
import { getRouteForPackage } from "@/data/routes";

const PackageRouteMap = dynamic(() => import("@/components/PackageRouteMap"), {
  ssr: false,
  loading: () => (
    <div className="h-[320px] sm:h-[420px] w-full rounded-3xl bg-[#EADFC7]/30 flex items-center justify-center text-xs text-brand-brown-muted font-serif">
      Loading OpenStreetMap circuit route...
    </div>
  ),
});
import {
  Heart,
  Scale,
  Calendar,
  Clock,
  MapPin,
  Check,
  X,
  Hotel,
  Car,
  Utensils,
  Share2,
  ChevronDown,
  MessageCircle,
  Sparkles,
  ArrowRight,
  Info,
  ShieldCheck,
  Printer,
  WifiOff,
} from "lucide-react";
import { useTravel } from "@/context/TravelContext";
import EnquiryForm from "./EnquiryForm";
import PreferenceTagBadge from "@/components/PreferenceTagBadge";
import HowToReachBlock from "@/components/HowToReachBlock";
import TravelEssentialsPanel from "@/components/TravelEssentialsPanel";
import PackageCustomizer from "@/components/PackageCustomizer";

interface PackageDetailsProps {
  pkg: TourPackage;
}

export default function PackageDetails({ pkg }: PackageDetailsProps) {
  const { wishlist, toggleWishlist, compareList, toggleCompare } = useTravel();
  const [activeImage, setActiveImage] = useState(pkg.image);
  const [activeDay, setActiveDay] = useState<number | null>(1);
  const [copiedLink, setCopiedLink] = useState(false);
  const [isOffline, setIsOffline] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined") {
      setIsOffline(!navigator.onLine);
      const onOff = () => setIsOffline(true);
      const onOn = () => setIsOffline(false);
      window.addEventListener("offline", onOff);
      window.addEventListener("online", onOn);
      return () => {
        window.removeEventListener("offline", onOff);
        window.removeEventListener("online", onOn);
      };
    }
  }, []);

  const destinationData = destinations.find(
    (d) => d.id === pkg.destinationId || d.name.toLowerCase() === pkg.destinationName.toLowerCase()
  );

  const packageRoute = getRouteForPackage(pkg.id);

  const isSaved = wishlist.includes(pkg.id);
  const isCompared = compareList.includes(pkg.id);

  const handleShare = () => {
    if (typeof window !== "undefined") {
      navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    }
  };

  const handlePrint = () => {
    if (typeof window !== "undefined") {
      window.print();
    }
  };

  const businessNumber =
    process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "919876543210";
  const whatsappEnquiryMessage = encodeURIComponent(
    `Hello VG Holidays! I am interested in booking the "${pkg.title}" (${pkg.duration.days}D/${pkg.duration.nights}N). Please share detailed quotation and hotel availability for my dates.`
  );
  const directWhatsAppUrl = `https://wa.me/${businessNumber}?text=${whatsappEnquiryMessage}`;

  return (
    <div className="pt-24 pb-20 max-w-7xl mx-auto px-4 sm:px-8 print-container">
      {/* Branded Brochure Print Header (Visible strictly in print / PDF save) */}
      <div className="hidden print:block mb-8 pb-4 border-b-2 border-[#2B2410]">
        <div className="flex items-center justify-between">
          <div>
            <div className="font-serif font-black text-3xl tracking-tight text-[#2B2410]">
              VG <span className="text-[#F5B700]">HOLIDAYS</span>
            </div>
            <p className="text-xs text-[#2B2410]/80 font-bold uppercase tracking-wider mt-0.5">
              Journeys Across India • Verified Domestic Itineraries
            </p>
          </div>
          <div className="text-right text-xs text-[#2B2410] space-y-0.5 font-medium">
            <div><strong>Central Desk:</strong> +91 98765 43210</div>
            <div><strong>Email:</strong> info@vgholidays.in</div>
            <div><strong>Official Portal:</strong> www.vgholidays.in</div>
          </div>
        </div>
      </div>

      {/* Breadcrumbs */}
      <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-xs text-brand-brown-muted">
        <Link href="/" className="hover:text-brand-brown">Home</Link>
        <span>/</span>
        <Link href="/packages" className="hover:text-brand-brown">Packages</Link>
        <span>/</span>
        <span className="text-brand-brown font-semibold">{pkg.title}</span>
      </nav>

      {/* Hero Header Area */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
        <div>
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <span className="px-3 py-1 rounded-full bg-brand-cream text-brand-brown text-xs font-bold border border-brand-yellow/40">
              {pkg.region}
            </span>
            <span className="px-3 py-1 rounded-full bg-brand-bg text-brand-brown text-xs font-semibold border border-[#EADFC7]">
              {pkg.theme}
            </span>
            <span className="px-3 py-1 rounded-full bg-brand-bg text-brand-brown text-xs font-semibold border border-[#EADFC7] flex items-center gap-1">
              <MapPin className="w-3 h-3 text-brand-yellow" />
              {pkg.destinationName}, {pkg.state}
            </span>
            {isOffline && (
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-bold border border-amber-300 flex items-center gap-1.5 shadow-sm animate-pulse">
                <WifiOff className="w-3.5 h-3.5 text-amber-700" />
                <span>Offline Copy (Cached)</span>
              </span>
            )}
          </div>

          <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-black text-brand-brown tracking-tight">
            {pkg.title}
          </h1>

          <div className="mt-3 flex items-center gap-4 text-xs sm:text-sm text-brand-brown-muted">
            <span className="flex items-center gap-1 font-semibold text-brand-brown">
              <Clock className="w-4 h-4 text-brand-yellow" />
              {pkg.duration.days} Days / {pkg.duration.nights} Nights
            </span>
            <span>•</span>
            <span className="font-bold text-brand-brown flex items-center gap-1.5">
              <span className="text-brand-yellow">★</span> {pkg.rating}{" "}
              <span className="font-normal text-brand-brown-muted">({pkg.reviewCount} sample reviews)</span>
              <span className="text-[10px] uppercase font-bold text-brand-brown bg-brand-cream border border-brand-yellow/40 px-2 py-0.5 rounded-full">
                Sample Rating
              </span>
            </span>
          </div>
        </div>

        {/* Share, Compare, Print & Wishlist Action Bar */}
        <div className="flex items-center gap-2 sm:gap-3 flex-wrap">
          <button
            type="button"
            onClick={handlePrint}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 min-h-[44px] rounded-full bg-white border border-[#EADFC7] text-xs font-bold text-brand-brown hover:bg-brand-cream transition-colors shadow-sm"
            title="Download Printable PDF Brochure"
          >
            <Printer className="w-4 h-4 text-[#F5B700]" />
            <span>Download Brochure</span>
          </button>

          <button
            type="button"
            onClick={handleShare}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 min-h-[44px] rounded-full bg-white border border-[#EADFC7] text-xs font-bold text-brand-brown hover:bg-brand-cream transition-colors shadow-sm"
          >
            <Share2 className="w-4 h-4" />
            <span>{copiedLink ? "Link Copied!" : "Share"}</span>
          </button>

          <button
            type="button"
            onClick={() => toggleCompare(pkg.id)}
            className={`inline-flex items-center gap-1.5 px-4 py-2.5 min-h-[44px] rounded-full border text-xs font-bold transition-colors shadow-sm ${
              isCompared
                ? "bg-brand-yellow border-brand-yellow text-brand-brown"
                : "bg-white border-[#EADFC7] text-brand-brown hover:bg-brand-cream"
            }`}
          >
            <Scale className="w-4 h-4" />
            <span>{isCompared ? "In Comparison" : "Compare"}</span>
          </button>

          <button
            type="button"
            onClick={() => toggleWishlist(pkg.id)}
            className={`w-11 h-11 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full border shadow-sm transition-colors ${
              isSaved
                ? "bg-rose-50 border-rose-200 text-rose-500"
                : "bg-white border-[#EADFC7] text-brand-brown hover:bg-brand-cream"
            }`}
            title="Save to wishlist"
            aria-label="Save to wishlist"
          >
            <Heart className={`w-4 h-4 ${isSaved ? "fill-rose-500" : ""}`} />
          </button>
        </div>
      </div>

      {/* Main Photographic Gallery Showcase */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 mb-12">
        {/* Large Featured Photo */}
        <div className="lg:col-span-8 relative h-80 sm:h-[460px] rounded-3xl overflow-hidden shadow-card border border-[#EADFC7]">
          <Image
            src={activeImage}
            alt={pkg.title}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 66vw"
            className="object-cover"
          />
        </div>

        {/* Thumbnails Column */}
        <div className="lg:col-span-4 grid grid-cols-3 lg:grid-cols-1 gap-3 sm:gap-4">
          {pkg.gallery.map((img, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setActiveImage(img)}
              className={`relative h-24 sm:h-32 lg:h-[142px] rounded-2xl overflow-hidden border-2 transition-all ${
                activeImage === img ? "border-brand-yellow ring-2 ring-brand-yellow/30" : "border-transparent opacity-80 hover:opacity-100"
              }`}
            >
              <Image src={img} alt={`Gallery ${i}`} fill className="object-cover" />
            </button>
          ))}
        </div>
      </div>

      {/* Layout Grid: Content vs Sticky Booking Sidebar */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 sm:gap-14">
        {/* Left 8 Columns: Detailed Information */}
        <div className="lg:col-span-8 space-y-12">
          {/* Overview */}
          <div>
            <h2 className="font-serif text-2xl sm:text-3xl font-black text-brand-brown mb-4">
              Tour Overview
            </h2>
            <p className="text-sm sm:text-base text-brand-brown-muted leading-relaxed">
              {pkg.overview}
            </p>

            {/* Quick Feature Badges */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6">
              <div className="p-4 rounded-2xl bg-white border border-[#EADFC7] shadow-sm flex items-start gap-3">
                <Hotel className="w-5 h-5 text-brand-yellow shrink-0 mt-0.5" />
                <div>
                  <div className="text-[11px] font-bold uppercase text-brand-brown-muted">
                    Stays
                  </div>
                  <div className="text-xs font-semibold text-brand-brown mt-0.5">
                    {pkg.accommodation}
                  </div>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-white border border-[#EADFC7] shadow-sm flex items-start gap-3">
                <Car className="w-5 h-5 text-brand-yellow shrink-0 mt-0.5" />
                <div>
                  <div className="text-[11px] font-bold uppercase text-brand-brown-muted">
                    Travel
                  </div>
                  <div className="text-xs font-semibold text-brand-brown mt-0.5">
                    {pkg.transportation}
                  </div>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-white border border-[#EADFC7] shadow-sm flex items-start gap-3">
                <Utensils className="w-5 h-5 text-brand-yellow shrink-0 mt-0.5" />
                <div>
                  <div className="text-[11px] font-bold uppercase text-brand-brown-muted">
                    Meals
                  </div>
                  <div className="text-xs font-semibold text-brand-brown mt-0.5">
                    {pkg.meals}
                  </div>
                </div>
              </div>
            </div>

            {/* Traveller Preferences & Readiness */}
            <div className="mt-8 p-6 rounded-3xl bg-white border border-[#EADFC7] shadow-sm space-y-4">
              <div className="flex items-center justify-between flex-wrap gap-2">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-[#F5B700]" />
                  <h3 className="font-serif font-bold text-lg text-[#2B2410]">
                    Traveller Preferences & On-Ground Readiness
                  </h3>
                </div>
                <span className="text-xs text-brand-brown-muted">
                  Curated for Indian domestic travellers
                </span>
              </div>

              <div className="flex flex-wrap gap-2 pt-1">
                <PreferenceTagBadge tag={pkg.fitnessLevel} size="md" />
                {pkg.preferenceTags?.map((t) => (
                  <PreferenceTagBadge key={t} tag={t} size="md" />
                ))}
                {pkg.unverifiedTags?.map((t) => (
                  <PreferenceTagBadge key={t} tag={t} isUnverified size="md" />
                ))}
              </div>

              {pkg.unverifiedTags && pkg.unverifiedTags.length > 0 && (
                <p className="text-xs text-amber-800 bg-amber-50/80 p-3 rounded-2xl border border-amber-200/60 leading-relaxed">
                  <strong>Note on unverified amenities:</strong> Features tagged with &ldquo;Confirm with VG Holidays&rdquo; vary by specific partner hotel category or seasonal mountain transit. Our travel coordinators will verify and confirm custom arrangements prior to booking confirmation.
                </p>
              )}
            </div>
          </div>

          {/* Interactive Route Map Per Package */}
          {packageRoute && (
            <PackageRouteMap
              route={packageRoute}
              activeDay={activeDay}
              onSelectStop={(day) => setActiveDay(day)}
            />
          )}

          {/* Day-by-Day Interactive Itinerary */}
          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-serif text-2xl sm:text-3xl font-black text-brand-brown">
                Day-by-Day Itinerary
              </h2>
              <span className="text-xs text-brand-brown-muted">
                {pkg.itinerary.length} Curated Days
              </span>
            </div>

            <div className="space-y-4">
              {pkg.itinerary.map((day) => {
                const isOpen = activeDay === day.day;
                return (
                  <div
                    key={day.day}
                    className={`rounded-2xl sm:rounded-3xl border transition-all duration-300 overflow-hidden ${
                      isOpen
                        ? "bg-white border-brand-yellow shadow-md"
                        : "bg-white/80 border-[#EADFC7] hover:bg-white"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setActiveDay(isOpen ? null : day.day)}
                      className="w-full text-left p-5 sm:p-6 flex items-center justify-between gap-4 focus:outline-none"
                    >
                      <div className="flex items-center gap-4">
                        <span className="w-9 h-9 rounded-full bg-brand-yellow flex items-center justify-center text-brand-brown font-serif font-black text-sm shrink-0">
                          0{day.day}
                        </span>
                        <div>
                          <span className="text-[11px] font-bold uppercase tracking-wider text-brand-brown-muted">
                            Day {day.day}
                          </span>
                          <h3 className="font-serif font-bold text-base sm:text-lg text-brand-brown">
                            {day.title}
                          </h3>
                        </div>
                      </div>

                      <ChevronDown
                        className={`w-5 h-5 text-brand-brown transition-transform ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    {isOpen && (
                      <div className="px-6 pb-6 pt-2 border-t border-[#EADFC7]/50 space-y-3">
                        <p className="text-xs sm:text-sm text-brand-brown-muted leading-relaxed">
                          {day.description}
                        </p>

                        <div className="flex flex-wrap items-center gap-3 pt-2 text-xs font-semibold text-brand-brown">
                          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-bg border border-[#EADFC7]">
                            <Utensils className="w-3.5 h-3.5 text-brand-yellow" />
                            {day.meals}
                          </span>

                          {day.hotel && (
                            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-bg border border-[#EADFC7]">
                              <Hotel className="w-3.5 h-3.5 text-brand-yellow" />
                              {day.hotel}
                            </span>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Inclusions & Exclusions */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white rounded-3xl border border-[#EADFC7] p-6 shadow-sm">
              <h3 className="font-serif font-bold text-lg text-brand-brown mb-4 flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center text-xs">
                  ✓
                </span>
                <span>What’s Included</span>
              </h3>
              <ul className="space-y-2.5 text-xs sm:text-sm text-brand-brown">
                {pkg.inclusions.map((inc, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{inc}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white rounded-3xl border border-[#EADFC7] p-6 shadow-sm">
              <h3 className="font-serif font-bold text-lg text-brand-brown mb-4 flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center text-xs">
                  ✕
                </span>
                <span>What’s Excluded</span>
              </h3>
              <ul className="space-y-2.5 text-xs sm:text-sm text-brand-brown-muted">
                {pkg.exclusions.map((exc, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <X className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                    <span>{exc}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Interactive Package Customizer (Add-ons with Live Price) */}
          <PackageCustomizer pkg={pkg} />

          {/* Activities & Best Time to Visit */}
          <div className="bg-white rounded-3xl border border-[#EADFC7] p-6 sm:p-8 shadow-sm space-y-6">
            <div>
              <h3 className="font-serif font-bold text-lg text-brand-brown mb-3">
                Key Activities Included in this Circuit
              </h3>
              <div className="flex flex-wrap gap-2">
                {pkg.activities.map((act, i) => (
                  <span
                    key={i}
                    className="px-3.5 py-1.5 rounded-full bg-brand-cream text-brand-brown font-semibold text-xs border border-brand-yellow/30"
                  >
                    {act}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-[#EADFC7]">
              <h4 className="text-xs font-bold uppercase tracking-wider text-brand-brown-muted mb-1">
                Best Season to Visit
              </h4>
              <p className="text-sm font-semibold text-brand-brown">
                {pkg.bestTimeToVisit}
              </p>
            </div>
          </div>

          {/* Transit & How To Reach */}
          {destinationData?.howToReach && (
            <HowToReachBlock
              destinationName={pkg.destinationName}
              howToReach={destinationData.howToReach}
            />
          )}

          {/* Travel Essentials & Permits Guide (Before You Go) */}
          {travelEssentials[pkg.destinationId] && (
            <TravelEssentialsPanel
              essential={travelEssentials[pkg.destinationId]}
            />
          )}

          {/* Package Specific FAQs */}
          {pkg.faqs.length > 0 && (
            <div>
              <h3 className="font-serif text-2xl font-bold text-brand-brown mb-4">
                Package Questions
              </h3>
              <div className="space-y-3">
                {pkg.faqs.map((f, i) => (
                  <div key={i} className="p-5 rounded-2xl bg-white border border-[#EADFC7]">
                    <h4 className="font-serif font-bold text-sm text-brand-brown">
                      {f.question}
                    </h4>
                    <p className="mt-1.5 text-xs sm:text-sm text-brand-brown-muted leading-relaxed">
                      {f.answer}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Enquiry Form anchor with pre-filled destination */}
          <div id="enquire-section" className="pt-8">
            <EnquiryForm defaultDestination={pkg.destinationName} />
          </div>
        </div>

        {/* Right 4 Columns: Sticky Pricing & Enquiry Card */}
        <div className="lg:col-span-4">
          <div className="sticky top-28 bg-white rounded-3xl border border-[#EADFC7] shadow-xl p-6 sm:p-8 space-y-6">
            <div>
              <span className="text-xs uppercase font-bold text-brand-brown-muted">
                Indicative Starting Rate
              </span>
              <div className="flex items-baseline gap-2 mt-1">
                <span className="font-serif text-4xl font-black text-brand-brown">
                  ₹{pkg.price.toLocaleString("en-IN")}
                </span>
                {pkg.originalPrice && (
                  <span className="text-sm text-brand-brown-muted line-through">
                    ₹{pkg.originalPrice.toLocaleString("en-IN")}
                  </span>
                )}
              </div>
              <span className="text-xs text-brand-brown-muted">
                per person on twin-sharing basis
              </span>
            </div>

            {/* Quick Inclusions Summary */}
            <div className="space-y-2.5 text-xs text-brand-brown py-4 border-y border-[#EADFC7]">
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>{pkg.duration.days} Days / {pkg.duration.nights} Nights Private Tour</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Daily Breakfast & Dedicated Private Car</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Verified Handpicked Stays & Permits</span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="space-y-3">
              <a
                href={directWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 py-3.5 rounded-full bg-[#25D366] text-white font-bold text-sm hover:bg-[#20ba59] transition-colors shadow-md"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Enquire via WhatsApp</span>
              </a>

              <a
                href="#enquire-section"
                className="w-full flex items-center justify-center gap-2 py-3 rounded-full bg-brand-brown text-white font-bold text-sm hover:bg-brand-yellow hover:text-brand-brown transition-colors"
              >
                <span>Customize This Package</span>
              </a>
            </div>

            {/* Disclaimer */}
            <div className="flex items-start gap-2 text-[11px] text-brand-brown-muted bg-brand-bg p-3 rounded-xl border border-[#EADFC7]/60">
              <Info className="w-3.5 h-3.5 text-brand-yellow shrink-0 mt-0.5" />
              <span>
                Final price is customized based on your exact travel dates, chosen hotel category, and party size.
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Branded Brochure Print Footer */}
      <div className="hidden print:block mt-12 pt-6 border-t-2 border-[#2B2410] text-xs text-[#2B2410]/80">
        <div className="flex justify-between items-start gap-8">
          <div className="max-w-xl">
            <strong className="text-[#2B2410] block mb-1">Pricing Terms & Itinerary Notice:</strong>
            <p className="text-[10pt] leading-relaxed">
              Indicative starting rate: ₹{pkg.price.toLocaleString("en-IN")} per person on twin-sharing basis. Exact quotation is finalized according to your chosen dates, seasonal hotel category availability, and private vehicle transit. All domestic visits and entry permits are subject to local district administration regulations.
            </p>
          </div>
          <div className="text-right shrink-0">
            <div className="font-bold text-[#2B2410]">VG Holidays Private Itinerary Desk</div>
            <div className="text-[10pt] text-gray-600 mt-1">
              www.vgholidays.in • info@vgholidays.in
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Fixed Bottom CTA Bar */}
      <div className="fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-md border-t border-[#EADFC7] p-3 px-4 flex items-center justify-between lg:hidden shadow-2xl">
        <div>
          <span className="text-[10px] uppercase font-bold text-brand-brown-muted block">
            Starting from
          </span>
          <span className="font-serif font-black text-xl text-brand-brown">
            ₹{pkg.price.toLocaleString("en-IN")}
          </span>
        </div>

        <a
          href={directWhatsAppUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#25D366] text-white font-bold text-xs shadow-md"
        >
          <MessageCircle className="w-4 h-4" />
          <span>Enquire Now</span>
        </a>
      </div>
    </div>
  );
}

