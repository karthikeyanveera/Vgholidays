"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Sparkles } from "lucide-react";
import {
  DEFAULT_HOMEPAGE_CONFIG,
  type MarqueeDestinationItem,
} from "@/lib/site-defaults";

interface DestinationMarqueeProps {
  /** Optional map of destinationId/slug -> published package slug from DB */
  destinationPackageSlugs?: Record<string, string>;
  items?: MarqueeDestinationItem[];
}

export default function DestinationMarquee({
  destinationPackageSlugs,
  items,
}: DestinationMarqueeProps) {
  const activeDestinations =
    items && items.length > 0
      ? items
      : DEFAULT_HOMEPAGE_CONFIG.marqueeDestinations;
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [isPaused, setIsPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const resumeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (reducedMotion || isPaused) return;
    const el = scrollerRef.current;
    if (!el) return;

    let rafId = 0;
    let lastTime = performance.now();
    // ~42px per second smooth horizontal drift
    const speedPxPerSec = 42;

    const tick = (now: number) => {
      const dt = Math.min(50, now - lastTime);
      lastTime = now;
      const halfWidth = el.scrollWidth / 2;
      if (halfWidth > 0) {
        el.scrollLeft += (speedPxPerSec * dt) / 1000;
        if (el.scrollLeft >= halfWidth) {
          el.scrollLeft -= halfWidth;
        }
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [reducedMotion, isPaused]);

  const handleTouchStart = () => {
    if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
    setIsPaused(true);
  };

  const handleTouchEnd = () => {
    if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
    resumeTimerRef.current = setTimeout(() => setIsPaused(false), 1800);
  };

  const itemsToRender = reducedMotion
    ? activeDestinations
    : [...activeDestinations, ...activeDestinations];

  return (
    <div
      className="relative w-full bg-brand-brown text-white py-2.5 sm:py-3 border-y border-brand-yellow/30"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      onTouchCancel={handleTouchEnd}
    >
      {/* Decorative side fades */}
      <div className="absolute left-0 top-0 bottom-0 w-10 sm:w-24 bg-gradient-to-r from-brand-brown to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-10 sm:w-24 bg-gradient-to-l from-brand-brown to-transparent z-10 pointer-events-none" />

      {/* Horizontally scrollable & auto-drifting strip */}
      <div
        ref={scrollerRef}
        className="flex items-center overflow-x-auto scrollbar-none touch-pan-x select-none"
        aria-label="Popular India destinations"
      >
        {itemsToRender.map((dest, index) => {
          const matchedPkgSlug =
            dest.defaultPackageSlug ||
            destinationPackageSlugs?.[dest.slug] ||
            (dest.slug === "sabarimala" ? "sabarimala-pilgrimage" : undefined);
          const href = matchedPkgSlug
            ? `/packages/${matchedPkgSlug}`
            : `/destinations#${dest.slug}`;

          return (
            <Link
              key={`${dest.slug}-${index}`}
              href={href}
              prefetch={false}
              className="flex items-center gap-3 sm:gap-4 px-5 sm:px-7 min-h-[44px] py-1.5 group/item hover:text-brand-yellow transition-colors whitespace-nowrap shrink-0"
            >
              <span className="font-serif text-lg sm:text-2xl font-bold tracking-tight">
                {dest.name}
              </span>
              <span className="text-[11px] uppercase tracking-widest text-brand-cream/70 group-hover/item:text-brand-yellow/90">
                {dest.state}
              </span>
              <Sparkles className="w-3.5 h-3.5 text-brand-yellow/60 group-hover/item:text-brand-yellow transition-transform group-hover/item:rotate-45" />
            </Link>
          );
        })}
      </div>
    </div>
  );
}
