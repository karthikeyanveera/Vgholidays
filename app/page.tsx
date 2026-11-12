import React from "react";
import Hero from "@/components/Hero";
import StoryBar from "@/components/StoryBar";
import DestinationMarquee from "@/components/DestinationMarquee";
import DestinationExplorer from "@/components/DestinationExplorer";
import HorizontalDestinations from "@/components/HorizontalDestinations";
import TripFinder from "@/components/TripFinder";
import PopularPackages from "@/components/PopularPackages";
import SeasonalSpotlight from "@/components/SeasonalSpotlight";
import HolidayThemes from "@/components/HolidayThemes";
import SpecialOffers from "@/components/SpecialOffers";
import TravelGallery from "@/components/TravelGallery";
import IndiaMap from "@/components/IndiaMap";
import WhyChooseUs from "@/components/WhyChooseUs";
import Testimonials from "@/components/Testimonials";
import About from "@/components/About";
import EnquiryForm from "@/components/EnquiryForm";
import FAQ from "@/components/FAQ";

export default function HomePage() {
  return (
    <div className="flex flex-col w-full overflow-hidden">
      {/* 1. Cinematic Hero Section */}
      <Hero />

      {/* Stories Bar (Instagram-style Destination Stories) */}
      <StoryBar />

      {/* 2. Destination Marquee */}
      <DestinationMarquee />

      {/* 3. Interactive Destination Explorer */}
      <DestinationExplorer />

      <div className="editorial-divider max-w-6xl mx-auto w-full px-4" />

      {/* 4. Advanced Scroll-based Destination Storytelling */}
      <HorizontalDestinations />

      {/* 5. Smart Trip Finder Tool */}
      <TripFinder />

      <div className="editorial-divider max-w-6xl mx-auto w-full px-4" />

      {/* Seasonal Spotlight: Best in this season */}
      <SeasonalSpotlight />

      <div className="editorial-divider max-w-6xl mx-auto w-full px-4" />

      {/* 6. Popular Tour Packages */}
      <PopularPackages />

      <div className="editorial-divider max-w-6xl mx-auto w-full px-4" />

      {/* 7. Six Kinds of Holiday Themes */}
      <HolidayThemes />

      <div className="editorial-divider max-w-6xl mx-auto w-full px-4" />

      {/* 8. Special Offers */}
      <SpecialOffers />

      <div className="editorial-divider max-w-6xl mx-auto w-full px-4" />

      {/* 9. Travel Inspiration Gallery */}
      <TravelGallery />

      {/* 10. Interactive India Map */}
      <IndiaMap />

      {/* 11. Why Choose VG Holidays */}
      <WhyChooseUs />

      <div className="editorial-divider max-w-6xl mx-auto w-full px-4" />

      {/* 12. Customer Testimonials */}
      <Testimonials />

      <div className="editorial-divider max-w-6xl mx-auto w-full px-4" />

      {/* 13. About VG Holidays Overview */}
      <About />

      {/* 14. Interactive Enquiry Form */}
      <EnquiryForm />

      <div className="editorial-divider max-w-6xl mx-auto w-full px-4" />

      {/* 15. FAQ Section */}
      <FAQ />
    </div>
  );
}
