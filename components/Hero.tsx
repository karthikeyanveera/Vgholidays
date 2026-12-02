"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { LazyMotion, domAnimation, m } from "framer-motion";
import { ArrowUpRight, Compass, Sparkles, MapPin, ChevronDown } from "lucide-react";
import { getBlurDataUrl } from "@/lib/image-blur";
import { DEFAULT_HOMEPAGE_CONFIG, type HomepageBanner } from "@/lib/site-defaults";

interface HeroProps {
  heroPill?: string;
  heroTitle?: string;
  heroSubtitle?: string;
  heroImage?: string;
  heroCtaPrimaryLabel?: string;
  heroCtaPrimaryHref?: string;
  heroCtaSecondaryLabel?: string;
  banners?: HomepageBanner[];
}

export default function Hero({
  heroPill = DEFAULT_HOMEPAGE_CONFIG.heroPill,
  heroTitle = DEFAULT_HOMEPAGE_CONFIG.heroTitle,
  heroSubtitle = DEFAULT_HOMEPAGE_CONFIG.heroSubtitle,
  heroImage = DEFAULT_HOMEPAGE_CONFIG.heroImage,
  heroCtaPrimaryLabel = DEFAULT_HOMEPAGE_CONFIG.heroCtaPrimaryLabel,
  heroCtaPrimaryHref = DEFAULT_HOMEPAGE_CONFIG.heroCtaPrimaryHref || "/#finder",
  heroCtaSecondaryLabel = DEFAULT_HOMEPAGE_CONFIG.heroCtaSecondaryLabel,
  banners = [],
}: HeroProps) {
  const headingText = heroTitle || DEFAULT_HOMEPAGE_CONFIG.heroTitle;
  const words = headingText.split(" ");
  const activeHeroImage = heroImage || DEFAULT_HOMEPAGE_CONFIG.heroImage;
  const activeBanner = banners.find((b) => b.isActive);

  return (
    <LazyMotion features={domAnimation}>
      <section className="relative min-h-[95vh] sm:min-h-screen flex items-center justify-center overflow-hidden bg-brand-dark pt-20 pb-16">
        {/* Background Cinematic Photograph (rendered without JS animation delay for fast LCP) */}
        <div className="absolute inset-0 z-0">
          {activeHeroImage.startsWith("/uploads/") ? (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img
              src={activeHeroImage}
              alt="VG Holidays featured Indian destination"
              className="w-full h-full object-cover object-center"
            />
          ) : (
            <Image
              src={activeHeroImage}
              alt="Dal Lake, Srinagar, Kashmir - Authentic Indian Destination"
              fill
              priority
              sizes="100vw"
              placeholder="blur"
              blurDataURL={getBlurDataUrl(activeHeroImage)}
              className="object-cover object-center"
            />
          )}
          {/* Editorial Gradients & Overlays for perfect legibility */}
          <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-brand-dark/45 to-brand-dark/30 mix-blend-multiply" />
          <div className="absolute inset-0 bg-black/25" />
        </div>

        {/* Floating Rotating Sun Badge (Journeys Across India Motif) */}
        <m.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="hidden md:flex absolute top-28 right-8 lg:right-16 z-20 items-center justify-center pointer-events-none"
        >
          <div className="relative w-28 h-28 lg:w-32 lg:h-32 flex items-center justify-center">
            {/* Rotating Circular Text SVG */}
            <m.div
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 24, ease: "linear" }}
              className="absolute inset-0"
            >
              <svg viewBox="0 0 100 100" className="w-full h-full fill-brand-yellow font-sans text-[9px] tracking-[0.2em] uppercase font-bold">
                <path
                  id="circlePath"
                  d="M 50, 50 m -38, 0 a 38,38 0 1,1 76,0 a 38,38 0 1,1 -76,0"
                  fill="none"
                />
                <text>
                  <textPath href="#circlePath" startOffset="0%">
                    â€¢ JOURNEYS ACROSS INDIA â€¢ VG HOLIDAYS â€¢ CURATED ROUTES
                  </textPath>
                </text>
              </svg>
            </m.div>

            {/* Central Sun Graphic */}
            <div className="w-12 h-12 rounded-full bg-brand-yellow text-brand-brown flex items-center justify-center shadow-lg border-2 border-white/30">
              <Sparkles className="w-5 h-5 text-brand-brown" />
            </div>
          </div>
        </m.div>

        {/* Hero Content Container */}
        <div className="relative z-10 w-full max-w-5xl mx-auto px-5 sm:px-8 text-center text-white flex flex-col items-center">
          {/* Curated Travel Pill */}
          <m.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/15 backdrop-blur-md border border-white/25 text-brand-cream text-xs sm:text-sm font-medium mb-6 shadow-sm"
          >
            <span className="w-2 h-2 rounded-full bg-brand-yellow animate-ping" />
            <span className="font-semibold text-brand-yellow">{heroPill}</span>
          </m.div>

          {/* Main Heading */}
          <h1 className="font-serif text-3xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tight leading-[1.08] max-w-4xl text-balance drop-shadow-md">
            {words.map((word, idx) => (
              <span
                key={idx}
                className="inline-block mr-2 sm:mr-4 last:mr-0"
              >
                {word === "shade" ? (
                  <span className="text-brand-yellow italic underline decoration-brand-yellow/50 underline-offset-8">
                    {word}
                  </span>
                ) : (
                  word
                )}
              </span>
            ))}
          </h1>

          {/* Description */}
          <m.p
            initial={{ opacity: 1, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.15 }}
            className="mt-6 text-base sm:text-xl md:text-2xl text-brand-sand/90 font-light max-w-2xl leading-relaxed text-balance"
          >
            {heroSubtitle}
          </m.p>

          {/* Staggered CTA Buttons */}
          <m.div
            initial={{ opacity: 1, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="mt-8 sm:mt-10 flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto"
          >
            <Link
              href={heroCtaPrimaryHref || "/#finder"}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-brand-yellow text-brand-brown font-bold text-base shadow-xl hover:bg-white hover:text-brand-brown transition-all duration-300 transform hover:-translate-y-0.5 group"
            >
              <Compass className="w-5 h-5 text-brand-brown group-hover:rotate-45 transition-transform" />
              <span>{heroCtaPrimaryLabel}</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>

            <Link
              href="/packages"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/30 text-white font-semibold text-base transition-all duration-300"
            >
              <span>{heroCtaSecondaryLabel}</span>
            </Link>
          </m.div>

          {/* Active Featured Banner Pill (configured via Admin) */}
          {activeBanner && (
            <Link
              href={activeBanner.ctaHref || "/packages"}
              prefetch={false}
              className="mt-6 inline-flex items-center gap-2.5 px-4 py-2 rounded-2xl bg-brand-yellow/20 hover:bg-brand-yellow/30 backdrop-blur-md border border-brand-yellow/50 text-xs sm:text-sm text-white transition-colors"
            >
              <span className="px-2 py-0.5 rounded-full bg-brand-yellow text-brand-brown font-extrabold text-[10px] uppercase">
                Featured
              </span>
              <span className="font-semibold">{activeBanner.title}</span>
              <span className="text-brand-yellow font-bold inline-flex items-center gap-0.5">
                {activeBanner.ctaLabel}
                <ArrowUpRight className="w-3.5 h-3.5" />
              </span>
            </Link>
          )}

          {/* Verified Real Indian Photography Label */}
          <m.div
            initial={{ opacity: 0.8 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-10 sm:mt-14 flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-black/40 backdrop-blur-md border border-white/15 text-white/80 text-xs"
          >
            <MapPin className="w-3.5 h-3.5 text-brand-yellow" />
            <span>
              {activeHeroImage === DEFAULT_HOMEPAGE_CONFIG.heroImage
                ? "Dal Lake, Srinagar, Kashmir â€“ Authentic Location Photography"
                : "Handcrafted India Journeys â€“ VG Holidays Featured Visual"}
            </span>
          </m.div>
        </div>

        {/* Subtle Scroll Indicator */}
        <m.div
          initial={{ opacity: 0.8 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="absolute bottom-4 inset-x-0 flex justify-center pointer-events-none"
        >
          <div className="flex flex-col items-center gap-1 text-white/50 text-[11px] tracking-widest uppercase">
            <span>Scroll to explore</span>
            <ChevronDown className="w-4 h-4 animate-bounce text-brand-yellow" />
          </div>
        </m.div>
      </section>
    </LazyMotion>
  );
}
