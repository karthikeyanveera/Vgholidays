"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { LazyMotion, domAnimation, m, AnimatePresence } from "framer-motion";
import { MapPin } from "lucide-react";
import { easeEditorial } from "@/lib/motion";
import { getBlurDataUrl } from "@/lib/image-blur";

const heroSlides = [
  {
    image: "/images/kashmir-dal-lake.jpg",
    location: "Dal Lake, Srinagar, Kashmir",
    caption: "Alpine lakes & cedar houseboats",
  },
  {
    image: "/images/photo-1593693397690-362cb9666fc2.webp",
    location: "Munnar, Western Ghats, Kerala",
    caption: "Misty emerald tea horizons",
  },
  {
    image: "/images/photo-1477587458883-47145ed94245.webp",
    location: "Hawa Mahal, Jaipur, Rajasthan",
    caption: "Pink sandstone royal palaces",
  },
];

interface PackagesHeroProps {
  packageCount: number;
}

export default function PackagesHero({ packageCount }: PackagesHeroProps) {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const slide = heroSlides[currentSlide];

  return (
    <LazyMotion features={domAnimation}>
    <section className="relative w-full h-[52vh] sm:h-[58vh] lg:h-[62vh] min-h-[380px] sm:min-h-[440px] max-h-[640px] flex items-center justify-center overflow-hidden bg-[#1A1509] text-white">
      {/* Background Slides with Crossfade */}
      <AnimatePresence mode="sync">
        <m.div
          key={slide.image}
          initial={{ opacity: 0, scale: 1.08 }}
          animate={{ opacity: 1, scale: 1.02 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.4, ease: easeEditorial }}
          className="absolute inset-0 z-0"
        >
          <Image
            src={slide.image}
            alt={slide.location}
            fill
            priority
            sizes="100vw"
            placeholder="blur"
            blurDataURL={getBlurDataUrl(slide.image)}
            className="object-cover object-center"
          />
          {/* Editorial dark vignette overlay for optimal typography legibility */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#1A1509] via-[#1A1509]/55 to-black/40" />
          <div className="absolute inset-0 bg-black/30" />
        </m.div>
      </AnimatePresence>

      {/* Content Container */}
      <div className="relative z-10 w-full max-w-6xl mx-auto px-4 sm:px-8 text-center flex flex-col items-center">
        {/* Top Tag & Live Counter */}
        <m.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-black/40 backdrop-blur-md border border-white/20 text-brand-cream text-xs font-semibold mb-4 shadow-sm"
        >
          <span className="w-2 h-2 rounded-full bg-[#F5B700] animate-pulse" />
          <span>Curated Tour Catalog</span>
          <span className="text-white/40">•</span>
          <span className="text-[#F5B700] font-bold">{packageCount} Signature Packages</span>
        </m.div>

        {/* Large Masked Headline Reveal */}
        <div className="overflow-hidden">
          <m.h1
            initial={{ y: "100%", opacity: 0 }}
            animate={{ y: "0%", opacity: 1 }}
            transition={{ duration: 0.8, ease: easeEditorial }}
            className="font-serif text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-black tracking-tight text-white leading-[1.08] max-w-4xl"
          >
            Journeys Crafted for the Curious.
          </m.h1>
        </div>

        <m.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-3 text-xs sm:text-base md:text-lg text-brand-sand/90 max-w-2xl font-light leading-relaxed"
        >
          Explore private itineraries across India with handpicked heritage stays, verified chauffeurs, and personalized pacing.
        </m.p>

        {/* Rotating Location Label Badge */}
        <m.div
          key={slide.location}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="mt-6 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-black/50 backdrop-blur-md border border-white/15 text-white text-[11px]"
        >
          <MapPin className="w-3.5 h-3.5 text-[#F5B700]" />
          <span className="font-semibold text-[#F5B700]">{slide.location}</span>
          <span className="text-white/60 hidden sm:inline">— {slide.caption}</span>
        </m.div>

        {/* Slide Indicators */}
        <div className="flex items-center gap-1.5 mt-4">
          {heroSlides.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setCurrentSlide(i)}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                currentSlide === i ? "w-6 bg-[#F5B700]" : "w-1.5 bg-white/40"
              }`}
              aria-label={`Slide ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
    </LazyMotion>
  );
}

