import React from "react";
import Hero from "@/components/Hero";
import StoryBar from "@/components/StoryBar";
import DestinationMarquee from "@/components/DestinationMarquee";
import TripFinder from "@/components/TripFinder";
import PopularPackages from "@/components/PopularPackages";
import SeasonalSpotlight from "@/components/SeasonalSpotlight";
import HolidayThemes from "@/components/HolidayThemes";
import SpecialOffers from "@/components/SpecialOffers";
import {
  LazyDestinationExplorer,
  LazyHorizontalDestinations,
  LazyTravelGallery,
  LazyIndiaMap,
  LazyTestimonials,
  LazyEnquiryForm,
  LazyFAQ,
} from "@/components/HomeLazySections";
import WhyChooseUs from "@/components/WhyChooseUs";
import About from "@/components/About";
import {
  getDestinationPackageSlugMap,
  getPopularPackageCards,
  getPublishedPackageCards,
} from "@/lib/packages-db";
import { getSiteSettings } from "@/lib/site-db";

export const revalidate = 3600;

export default async function HomePage() {
  const [popularPackages, allPackages, destinationPackageSlugs, siteSettings] =
    await Promise.all([
      getPopularPackageCards(),
      getPublishedPackageCards(),
      getDestinationPackageSlugMap(),
      getSiteSettings(),
    ]);

  const hp = siteSettings.homepageConfig;

  return (
    <div className="flex flex-col w-full max-w-full min-w-0 overflow-x-clip">
      {/* 1. Cinematic Hero Section */}
      <Hero
        heroPill={hp.heroPill}
        heroTitle={hp.heroTitle}
        heroSubtitle={hp.heroSubtitle}
        heroImage={hp.heroImage}
        heroCtaPrimaryLabel={hp.heroCtaPrimaryLabel}
        heroCtaPrimaryHref={hp.heroCtaPrimaryHref}
        heroCtaSecondaryLabel={hp.heroCtaSecondaryLabel}
        banners={hp.banners}
      />

      {/* Stories Bar (Instagram-style Destination Stories) */}
      <StoryBar />

      {/* 2. Destination Marquee (DB-linked packages & destinations) */}
      <DestinationMarquee
        destinationPackageSlugs={destinationPackageSlugs}
        items={hp.marqueeDestinations}
      />

      {/* 3. Interactive Destination Explorer */}
      <LazyDestinationExplorer />

      <div className="editorial-divider max-w-6xl mx-auto w-full px-4" />

      {/* 4. Advanced Scroll-based Destination Storytelling */}
      <LazyHorizontalDestinations />

      {/* 5. Smart Trip Finder Tool */}
      <TripFinder packages={allPackages} />

      <div className="editorial-divider max-w-6xl mx-auto w-full px-4" />

      {/* Seasonal Spotlight: Best in this season */}
      <SeasonalSpotlight packages={allPackages} />

      <div className="editorial-divider max-w-6xl mx-auto w-full px-4" />

      {/* 6. Popular Tour Packages (DB-ordered) */}
      <PopularPackages packages={popularPackages} />

      <div className="editorial-divider max-w-6xl mx-auto w-full px-4" />

      {/* 7. Six Kinds of Holiday Themes */}
      <HolidayThemes />

      <div className="editorial-divider max-w-6xl mx-auto w-full px-4" />

      {/* 8. Special Offers */}
      <SpecialOffers />

      <div className="editorial-divider max-w-6xl mx-auto w-full px-4" />

      {/* 9. Travel Inspiration Gallery */}
      <LazyTravelGallery />

      {/* 10. Interactive India Map */}
      <LazyIndiaMap />

      {/* 11. Why Choose VG Holidays */}
      <WhyChooseUs />

      <div className="editorial-divider max-w-6xl mx-auto w-full px-4" />

      {/* 12. Customer Testimonials */}
      <LazyTestimonials />

      <div className="editorial-divider max-w-6xl mx-auto w-full px-4" />

      {/* 13. About VG Holidays Overview */}
      <About />

      {/* 14. Interactive Enquiry Form */}
      <LazyEnquiryForm />

      <div className="editorial-divider max-w-6xl mx-auto w-full px-4" />

      {/* 15. FAQ Section */}
      <LazyFAQ />
    </div>
  );
}
