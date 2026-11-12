"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { DestinationStory } from "@/data/stories";
import { X, ChevronLeft, ChevronRight, MapPin, ArrowRight, Play, Pause } from "lucide-react";

interface StoryViewerProps {
  stories: DestinationStory[];
  initialStoryIndex: number;
  onClose: () => void;
}

export default function StoryViewer({
  stories,
  initialStoryIndex,
  onClose,
}: StoryViewerProps) {
  const [storyIndex, setStoryIndex] = useState(initialStoryIndex);
  const [slideIndex, setSlideIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [touchStartY, setTouchStartY] = useState<number | null>(null);

  const currentStory = stories[storyIndex];
  const currentSlide = currentStory.slides[slideIndex];
  const totalSlides = currentStory.slides.length;

  // Check prefers-reduced-motion
  const [reducedMotion, setReducedMotion] = useState(false);
  useEffect(() => {
    if (typeof window !== "undefined") {
      const media = window.matchMedia("(prefers-reduced-motion: reduce)");
      setReducedMotion(media.matches);
    }
  }, []);

  const goToNextSlide = useCallback(() => {
    if (slideIndex < totalSlides - 1) {
      setSlideIndex((prev) => prev + 1);
      setProgress(0);
    } else if (storyIndex < stories.length - 1) {
      setStoryIndex((prev) => prev + 1);
      setSlideIndex(0);
      setProgress(0);
    } else {
      onClose();
    }
  }, [slideIndex, totalSlides, storyIndex, stories.length, onClose]);

  const goToPrevSlide = useCallback(() => {
    if (slideIndex > 0) {
      setSlideIndex((prev) => prev - 1);
      setProgress(0);
    } else if (storyIndex > 0) {
      setStoryIndex((prev) => prev - 1);
      setSlideIndex(stories[storyIndex - 1].slides.length - 1);
      setProgress(0);
    }
  }, [slideIndex, storyIndex, stories]);

  // Autoplay timer (5 seconds per slide, disabled when reducedMotion is true or paused)
  useEffect(() => {
    if (isPaused || reducedMotion) return;

    const interval = 50; // update every 50ms
    const step = 100 / (5000 / interval);

    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          goToNextSlide();
          return 0;
        }
        return prev + step;
      });
    }, interval);

    return () => clearInterval(timer);
  }, [isPaused, reducedMotion, goToNextSlide]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowRight") {
        goToNextSlide();
      } else if (e.key === "ArrowLeft") {
        goToPrevSlide();
      } else if (e.key === " ") {
        setIsPaused((prev) => !prev);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose, goToNextSlide, goToPrevSlide]);

  // Tap navigation: left 30% goes back, right 70% goes forward
  const handleScreenClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    if (x < rect.width * 0.3) {
      goToPrevSlide();
    } else {
      goToNextSlide();
    }
  };

  // Swipe down to close
  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStartY(e.touches[0].clientY);
    setIsPaused(true);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    setIsPaused(false);
    if (touchStartY === null) return;
    const touchEndY = e.changedTouches[0].clientY;
    const diff = touchEndY - touchStartY;
    if (diff > 80) {
      // Swiped down
      onClose();
    }
    setTouchStartY(null);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${currentStory.destinationName} Travel Story`}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-md animate-in fade-in duration-200"
    >
      {/* Close Button */}
      <button
        type="button"
        onClick={onClose}
        className="absolute top-5 right-5 z-50 p-2.5 rounded-full bg-white/20 hover:bg-white/40 text-white transition-all shadow-lg focus:outline-none"
        aria-label="Close story"
      >
        <X className="w-5 h-5" />
      </button>

      {/* Main Story Phone Aspect Container */}
      <div
        className="relative w-full max-w-md h-[90vh] max-h-[820px] rounded-3xl overflow-hidden shadow-2xl bg-[#141006] select-none flex flex-col justify-between"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        onMouseDown={() => setIsPaused(true)}
        onMouseUp={() => setIsPaused(false)}
      >
        {/* Progress Bars */}
        <div className="absolute top-3 inset-x-3 z-30 flex items-center gap-1.5">
          {currentStory.slides.map((s, idx) => {
            let width = "0%";
            if (idx < slideIndex) width = "100%";
            else if (idx === slideIndex) width = `${progress}%`;

            return (
              <div
                key={s.id}
                className="flex-1 h-1 bg-white/30 rounded-full overflow-hidden"
              >
                <div
                  className="h-full bg-[#F5B700] transition-all duration-75 ease-linear"
                  style={{ width }}
                />
              </div>
            );
          })}
        </div>

        {/* Story Top Header Bar */}
        <div className="relative z-30 p-4 pt-6 flex items-center justify-between text-white">
          <div className="flex items-center gap-2.5">
            <div className="relative w-9 h-9 rounded-full overflow-hidden border-2 border-[#F5B700] shadow-sm">
              <Image
                src={currentStory.avatar}
                alt={currentStory.destinationName}
                fill
                className="object-cover"
              />
            </div>
            <div>
              <h4 className="font-serif font-black text-sm text-white drop-shadow">
                {currentStory.destinationName}
              </h4>
              <span className="text-[10px] text-[#F5B700] font-semibold drop-shadow block">
                {currentStory.state} • Slide {slideIndex + 1}/{totalSlides}
              </span>
            </div>
          </div>

          {/* Pause / Play Indicator */}
          <div className="text-white/80 pr-2">
            {isPaused ? <Pause className="w-4 h-4" /> : null}
          </div>
        </div>

        {/* Story Photograph */}
        <div
          className="absolute inset-0 z-10 cursor-pointer"
          onClick={handleScreenClick}
        >
          <Image
            src={currentSlide.image}
            alt={currentSlide.location}
            fill
            priority
            sizes="(max-width: 768px) 100vw, 480px"
            className="object-cover"
          />
          {/* Subtle gradient overlays */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-black/40" />
        </div>

        {/* Bottom Narrative & Package CTA */}
        <div className="relative z-30 p-6 space-y-3 pointer-events-auto">
          <div className="flex items-center gap-1.5 text-xs text-[#F5B700] font-semibold">
            <MapPin className="w-3.5 h-3.5" />
            <span>{currentSlide.location}</span>
          </div>

          <p className="font-serif text-lg sm:text-xl font-bold text-white leading-snug drop-shadow-md">
            {currentSlide.caption}
          </p>

          <div className="flex items-center justify-between pt-2">
            <span className="text-[10px] text-white/60">
              {currentSlide.credit}
            </span>

            <Link
              href={`/packages/${currentStory.packageSlug}`}
              onClick={onClose}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#F5B700] text-[#2B2410] font-black text-xs shadow-lg hover:bg-white hover:text-[#2B2410] transition-colors"
            >
              <span>View Packages</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
