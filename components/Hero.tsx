"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Compass, Sparkles, MapPin, ChevronDown } from "lucide-react";

export default function Hero() {
  const headingText = "Discover every shade of India.";
  const words = headingText.split(" ");

  return (
    <section className="relative min-h-[95vh] sm:min-h-screen flex items-center justify-center overflow-hidden bg-brand-dark pt-20 pb-16">
      {/* Background Cinematic Photograph with slow zoom */}
      <motion.div
        initial={{ scale: 1.15, opacity: 0 }}
        animate={{ scale: 1.05, opacity: 1 }}
        transition={{ duration: 1.8, ease: "easeOut" }}
        className="absolute inset-0 z-0"
      >
        <Image
          src="https://images.unsplash.com/photo-1566837945700-30057527ade0?auto=format&fit=crop&w=2400&q=85"
          alt="Dal Lake, Srinagar, Kashmir - Authentic Indian Destination"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        {/* Editorial Gradients & Overlays for perfect legibility */}
        <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-brand-dark/45 to-brand-dark/30 mix-blend-multiply" />
        <div className="absolute inset-0 bg-black/25" />
      </motion.div>

      {/* Floating Rotating Sun Badge (Journeys Across India Motif) */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.8, duration: 0.8 }}
        className="hidden md:flex absolute top-28 right-8 lg:right-16 z-20 items-center justify-center pointer-events-none"
      >
        <div className="relative w-28 h-28 lg:w-32 lg:h-32 flex items-center justify-center">
          {/* Rotating Circular Text SVG */}
          <motion.div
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
                  • JOURNEYS ACROSS INDIA • VG HOLIDAYS • CURATED ROUTES
                </textPath>
              </text>
            </svg>
          </motion.div>

          {/* Central Sun Graphic */}
          <div className="w-12 h-12 rounded-full bg-brand-yellow text-brand-brown flex items-center justify-center shadow-lg border-2 border-white/30">
            <Sparkles className="w-5 h-5 text-brand-brown" />
          </div>
        </div>
      </motion.div>

      {/* Hero Content Container */}
      <div className="relative z-10 w-full max-w-5xl mx-auto px-5 sm:px-8 text-center text-white flex flex-col items-center">
        {/* Curated Travel Pill */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/15 backdrop-blur-md border border-white/25 text-brand-cream text-xs sm:text-sm font-medium mb-6 shadow-sm"
        >
          <span className="w-2 h-2 rounded-full bg-brand-yellow animate-ping" />
          <span className="font-semibold text-brand-yellow">Handcrafted Domestic Tours</span>
          <span className="text-white/60">•</span>
          <span>Authentic India Explorations</span>
        </motion.div>

        {/* Main Heading Word by Word Reveal */}
        <h1 className="font-serif text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tight leading-[1.08] max-w-4xl text-balance drop-shadow-md">
          {words.map((word, idx) => (
            <motion.span
              key={idx}
              initial={{ opacity: 0, y: 25, filter: "blur(6px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{
                duration: 0.6,
                delay: 0.3 + idx * 0.12,
                ease: [0.2, 0.65, 0.3, 0.9],
              }}
              className="inline-block mr-2 sm:mr-4 last:mr-0"
            >
              {word === "shade" ? (
                <span className="text-brand-yellow italic underline decoration-brand-yellow/50 underline-offset-8">
                  {word}
                </span>
              ) : (
                word
              )}
            </motion.span>
          ))}
        </h1>

        {/* Description Fade Up */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.9 }}
          className="mt-6 text-base sm:text-xl md:text-2xl text-brand-sand/90 font-light max-w-2xl leading-relaxed text-balance"
        >
          From peaceful mountain escapes to beautiful beaches, discover unforgettable journeys with VG Holidays.
        </motion.p>

        {/* Staggered CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.1 }}
          className="mt-8 sm:mt-10 flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto"
        >
          <Link
            href="/#finder"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-brand-yellow text-brand-brown font-bold text-base shadow-xl hover:bg-white hover:text-brand-brown transition-all duration-300 transform hover:-translate-y-0.5 group"
          >
            <Compass className="w-5 h-5 text-brand-brown group-hover:rotate-45 transition-transform" />
            <span>Plan My Trip</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>

          <Link
            href="/packages"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/30 text-white font-semibold text-base transition-all duration-300"
          >
            <span>Explore Packages</span>
          </Link>
        </motion.div>

        {/* Verified Real Indian Photography Label */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.4 }}
          className="mt-12 sm:mt-16 flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-black/40 backdrop-blur-md border border-white/15 text-white/80 text-xs"
        >
          <MapPin className="w-3.5 h-3.5 text-brand-yellow" />
          <span>Dal Lake, Srinagar, Kashmir – Actual Location Photography</span>
        </motion.div>
      </div>

      {/* Subtle Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.7 }}
        className="absolute bottom-4 inset-x-0 flex justify-center pointer-events-none"
      >
        <div className="flex flex-col items-center gap-1 text-white/50 text-[11px] tracking-widest uppercase">
          <span>Scroll to explore</span>
          <ChevronDown className="w-4 h-4 animate-bounce text-brand-yellow" />
        </div>
      </motion.div>
    </section>
  );
}

