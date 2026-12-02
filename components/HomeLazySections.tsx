"use client";

import React from "react";
import dynamic from "next/dynamic";

export const LazyDestinationExplorer = dynamic(
  () => import("@/components/DestinationExplorer"),
  {
    ssr: false,
    loading: () => (
      <section className="py-20 sm:py-28 px-4 sm:px-8 max-w-7xl mx-auto">
        <div className="h-[520px] rounded-3xl bg-white border border-[#EADFC7] animate-pulse" />
      </section>
    ),
  }
);

export const LazyHorizontalDestinations = dynamic(
  () => import("@/components/HorizontalDestinations"),
  {
    ssr: false,
    loading: () => (
      <section className="py-16 px-4 sm:px-8 max-w-7xl mx-auto">
        <div className="aspect-[16/10] sm:aspect-[16/9] md:h-80 md:aspect-auto rounded-3xl bg-brand-dark/10 animate-pulse" />
      </section>
    ),
  }
);

export const LazyTravelGallery = dynamic(
  () => import("@/components/TravelGallery"),
  {
    ssr: false,
    loading: () => (
      <section className="py-20 sm:py-28 px-4 sm:px-8 max-w-7xl mx-auto">
        <div className="aspect-[16/10] sm:aspect-[16/9] md:h-96 md:aspect-auto rounded-3xl bg-white border border-[#EADFC7] animate-pulse" />
      </section>
    ),
  }
);

export const LazyIndiaMap = dynamic(() => import("@/components/IndiaMap"), {
  ssr: false,
  loading: () => (
    <section className="py-20 sm:py-28 px-4 sm:px-8 max-w-7xl mx-auto">
      <div className="h-[460px] rounded-3xl bg-[#201A0B]/90 border border-[#EADFC7]/20 animate-pulse" />
    </section>
  ),
});

export const LazyTestimonials = dynamic(
  () => import("@/components/Testimonials"),
  {
    ssr: false,
    loading: () => (
      <section className="py-20 sm:py-28 px-4 sm:px-8 max-w-7xl mx-auto">
        <div className="aspect-[16/10] sm:aspect-[16/9] md:h-80 md:aspect-auto rounded-3xl bg-white border border-[#EADFC7] animate-pulse" />
      </section>
    ),
  }
);

export const LazyEnquiryForm = dynamic(
  () => import("@/components/EnquiryForm"),
  {
    ssr: false,
    loading: () => (
      <section id="enquire" className="py-20 sm:py-28 px-4 sm:px-8 max-w-7xl mx-auto">
        <div className="h-[520px] rounded-3xl bg-white border border-[#EADFC7] animate-pulse" />
      </section>
    ),
  }
);

export const LazyFAQ = dynamic(() => import("@/components/FAQ"), {
  ssr: false,
  loading: () => (
    <section className="py-20 sm:py-28 px-4 sm:px-8 max-w-5xl mx-auto">
      <div className="aspect-[16/10] sm:aspect-[16/9] md:h-72 md:aspect-auto rounded-3xl bg-white border border-[#EADFC7] animate-pulse" />
    </section>
  ),
});
