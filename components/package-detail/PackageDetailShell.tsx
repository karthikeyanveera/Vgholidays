import React, { Suspense } from "react";
import Link from "next/link";
import {
  Clock,
  MapPin,
  Check,
  X,
  Hotel,
  Car,
  Utensils,
  ShieldCheck,
} from "lucide-react";
import type { Destination } from "@/data/types";
import type { TravelEssential } from "@/data/essentials";
import type { PackageAddon } from "@/data/addons";
import type { PackageRoute } from "@/data/routes";
import type { DbTourPackage } from "@/lib/packages-db";
import { getSiteSettings } from "@/lib/site-db";
import { getBlurDataUrl, getThumbUrl } from "@/lib/image-blur";
import PreferenceTagBadge from "@/components/PreferenceTagBadge";
import HowToReachBlock from "@/components/HowToReachBlock";
import TravelEssentialsPanel from "@/components/TravelEssentialsPanel";
import PackageOfflinePill from "@/components/package-detail/PackageOfflinePill";
import PackageHeaderActions from "@/components/package-detail/PackageHeaderActions";
import PackageGalleryIsland, {
  GalleryPhotoItem,
} from "@/components/package-detail/PackageGalleryIsland";
import PackageInteractiveItinerary from "@/components/package-detail/PackageInteractiveItinerary";
import PackageStickyBooking from "@/components/package-detail/PackageStickyBooking";
import {
  LazyPackageCustomizer,
  LazyPackageEnquiryForm,
} from "@/components/package-detail/PackageDetailLazySections";

interface PackageDetailShellProps {
  pkg: DbTourPackage;
  destinationData: Destination | null;
  essential: TravelEssential | null;
  route: PackageRoute | null;
  addons: PackageAddon[];
}

export default async function PackageDetailShell({
  pkg,
  destinationData,
  essential,
  route,
  addons,
}: PackageDetailShellProps) {
  const siteSettings = await getSiteSettings();
  const initialPhoto: GalleryPhotoItem = {
    src: pkg.image,
    thumb: getThumbUrl(pkg.image),
    blur: pkg.blurDataUrl || getBlurDataUrl(pkg.image),
  };

  const gallerySources =
    pkg.gallery && pkg.gallery.length > 0 ? pkg.gallery : [pkg.image];

  const galleryPhotos: GalleryPhotoItem[] = gallerySources.map((src) => ({
    src,
    thumb: getThumbUrl(src),
    blur: getBlurDataUrl(src),
  }));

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
            <div>
              <strong>Central Desk:</strong> {siteSettings.phoneDisplay}
            </div>
            <div>
              <strong>Email:</strong> {siteSettings.contactEmail}
            </div>
            <div>
              <strong>Official Portal:</strong> www.vgholidays.in
            </div>
          </div>
        </div>
      </div>

      {/* Breadcrumbs */}
      <nav
        aria-label="Breadcrumb"
        className="mb-6 flex items-center gap-2 text-xs text-brand-brown-muted"
      >
        <Link href="/" className="hover:text-brand-brown">
          Home
        </Link>
        <span>/</span>
        <Link href="/packages" className="hover:text-brand-brown">
          Packages
        </Link>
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
            <PackageOfflinePill />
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
              <span className="font-normal text-brand-brown-muted">
                ({pkg.reviewCount} sample reviews)
              </span>
              <span className="text-[10px] uppercase font-bold text-brand-brown bg-brand-cream border border-brand-yellow/40 px-2 py-0.5 rounded-full">
                Sample Rating
              </span>
            </span>
          </div>
        </div>

        {/* Share, Compare, Print & Wishlist Action Bar */}
        <PackageHeaderActions packageId={pkg.id} slug={pkg.slug} />
      </div>

      {/* Main Photographic Gallery Showcase */}
      <PackageGalleryIsland
        title={pkg.title}
        initialPhoto={initialPhoto}
        gallery={galleryPhotos}
      />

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

          {/* Interactive Route Map & Day-by-Day Itinerary */}
          <Suspense
            fallback={
              <div className="aspect-[16/10] sm:aspect-[16/9] md:h-80 md:aspect-auto rounded-3xl bg-white border border-[#EADFC7] animate-pulse" />
            }
          >
            <PackageInteractiveItinerary
              itinerary={pkg.itinerary}
              route={route}
            />
          </Suspense>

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

          {/* Interactive Package Customizer */}
          <Suspense
            fallback={
              <div className="aspect-[16/10] sm:aspect-[16/9] md:h-96 md:aspect-auto rounded-3xl bg-white border border-[#EADFC7] animate-pulse" />
            }
          >
            <LazyPackageCustomizer pkg={pkg} addons={addons} />
          </Suspense>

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

          {/* Travel Essentials & Permits Guide */}
          {essential && (
            <Suspense
              fallback={
                <div className="h-64 rounded-3xl bg-white border border-[#EADFC7] animate-pulse" />
              }
            >
              <TravelEssentialsPanel essential={essential} />
            </Suspense>
          )}

          {/* Package Specific FAQs */}
          {pkg.faqs.length > 0 && (
            <div>
              <h3 className="font-serif text-2xl font-bold text-brand-brown mb-4">
                Package Questions
              </h3>
              <div className="space-y-3">
                {pkg.faqs.map((f, i) => (
                  <div
                    key={i}
                    className="p-5 rounded-2xl bg-white border border-[#EADFC7]"
                  >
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

          {/* Enquiry Form anchor */}
          <div id="enquire-section" className="pt-8">
            <Suspense
              fallback={
                <div className="h-[480px] rounded-3xl bg-white border border-[#EADFC7] animate-pulse" />
              }
            >
              <LazyPackageEnquiryForm
                defaultDestination={pkg.destinationName}
                packageId={pkg.id}
                packageSlug={pkg.slug}
              />
            </Suspense>
          </div>
        </div>

        {/* Right 4 Columns: Sticky Pricing & Enquiry Card */}
        <div className="lg:col-span-4">
          <PackageStickyBooking
            packageId={pkg.id}
            slug={pkg.slug}
            title={pkg.title}
            destinationName={pkg.destinationName}
            days={pkg.duration.days}
            nights={pkg.duration.nights}
            price={pkg.price}
            originalPrice={pkg.originalPrice}
            variant="sidebar"
          />
        </div>
      </div>

      {/* Branded Brochure Print Footer */}
      <div className="hidden print:block mt-12 pt-6 border-t-2 border-[#2B2410] text-xs text-[#2B2410]/80">
        <div className="flex justify-between items-start gap-8">
          <div className="max-w-xl">
            <strong className="text-[#2B2410] block mb-1">
              Pricing Terms & Itinerary Notice:
            </strong>
            <p className="text-[10pt] leading-relaxed">
              Indicative starting rate: ₹{pkg.price.toLocaleString("en-IN")} per person on twin-sharing basis. Exact quotation is finalized according to your chosen dates, seasonal hotel category availability, and private vehicle transit. All domestic visits and entry permits are subject to local district administration regulations.
            </p>
          </div>
          <div className="text-right shrink-0">
            <div className="font-bold text-[#2B2410]">
              VG Holidays Private Itinerary Desk
            </div>
            <div className="text-[10pt] text-gray-600 mt-1">
              www.vgholidays.in • {siteSettings.contactEmail}
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Fixed Bottom CTA Bar */}
      <PackageStickyBooking
        packageId={pkg.id}
        slug={pkg.slug}
        title={pkg.title}
        destinationName={pkg.destinationName}
        days={pkg.duration.days}
        nights={pkg.duration.nights}
        price={pkg.price}
        originalPrice={pkg.originalPrice}
        variant="mobile-bar"
      />
    </div>
  );
}
