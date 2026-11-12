import React from "react";
import Hero from "@/components/Hero";
import DestinationMarquee from "@/components/DestinationMarquee";
import DestinationExplorer from "@/components/DestinationExplorer";
import HorizontalDestinations from "@/components/HorizontalDestinations";
import TripFinder from "@/components/TripFinder";
import PopularPackages from "@/components/PopularPackages";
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

      {/* 2. Destination Marquee */}
      <DestinationMarquee />

      {/* 3. Interactive Destination Explorer */}
      <DestinationExplorer />

      {/* 4. Advanced Scroll-based Destination Storytelling */}
      <HorizontalDestinations />

      {/* 5. Smart Trip Finder Tool */}
      <TripFinder />

      {/* 6. Popular Tour Packages */}
      <PopularPackages />

      {/* 7. Six Kinds of Holiday Themes */}
      <HolidayThemes />

      {/* 8. Special Offers */}
      <SpecialOffers />

      {/* 9. Travel Inspiration Gallery */}
      <TravelGallery />

      {/* 10. Interactive India Map */}
      <IndiaMap />

      {/* 11. Why Choose VG Holidays */}
      <WhyChooseUs />

      {/* 12. Customer Testimonials */}
      <Testimonials />

      {/* 13. About VG Holidays Overview */}
      <About />

      {/* 14. Interactive Enquiry Form */}
      <EnquiryForm />

      {/* 15. FAQ Section */}
      <FAQ />
    </div>
  );
}

