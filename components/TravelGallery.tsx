"use client";

import React, { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { galleryItems } from "@/data/gallery";
import { Camera, X, ChevronLeft, ChevronRight, MapPin, Maximize2 } from "lucide-react";
import { getBlurDataUrl, getThumbUrl } from "@/lib/image-blur";

const categories = ["All", "Mountains", "Beaches", "Heritage", "Backwaters", "Wildlife", "Culture"];

export default function TravelGallery() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredItems =
    selectedCategory === "All"
      ? galleryItems
      : galleryItems.filter((item) => item.category === selectedCategory);

  const openLightbox = (index: number) => {
    setLightboxIndex(index);
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
  };

  const nextImage = useCallback(() => {
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex + 1) % filteredItems.length);
    }
  }, [lightboxIndex, filteredItems.length]);

  const prevImage = useCallback(() => {
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex - 1 + filteredItems.length) % filteredItems.length);
    }
  }, [lightboxIndex, filteredItems.length]);

  // Keyboard controls
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (lightboxIndex === null) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowRight") nextImage();
      if (e.key === "ArrowLeft") prevImage();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxIndex, nextImage, prevImage]);

  return (
    <section className="py-20 sm:py-28 px-4 sm:px-8 max-w-7xl mx-auto w-full min-w-0">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
        <div className="inline-flex items-center gap-2 mb-3">
          <span className="font-serif font-black text-xs text-[#2B2410]/50 tracking-widest section-badge">
            07 — GALLERY
          </span>
          <div className="w-8 h-px bg-[#EADFC7]" />
          <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-brand-cream text-[#2B2410] text-[11px] font-bold border border-brand-yellow/30">
            <Camera className="w-3 h-3 text-brand-yellow" />
            <span>Real Visual Inspirations</span>
          </div>
        </div>
        <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-black text-brand-brown tracking-tight">
          India is waiting to be explored.
        </h2>
        <p className="mt-3 text-brand-brown-muted text-sm sm:text-base leading-relaxed">
          Glimpse real moments across India’s vibrant lands, frozen in time and waiting for your footsteps.
        </p>
      </div>

      {/* Category Pills */}
      <div className="flex flex-wrap items-center justify-center gap-2 pb-4 mb-10 w-full max-w-full min-w-0">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
              selectedCategory === cat
                ? "bg-brand-brown text-white shadow-md scale-105"
                : "bg-white text-brand-brown hover:bg-brand-cream border border-[#EADFC7]"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Asymmetric Masonry-style Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-full min-w-0">
        {filteredItems.map((item, index) => {
          // Asymmetric height alternation for editorial feel
          const isTaller = index % 4 === 0 || index % 5 === 2;
          const heightClass = isTaller ? "aspect-[16/10] sm:aspect-[16/9] md:h-96 md:aspect-auto" : "aspect-[16/10] sm:aspect-[16/9] md:h-80 md:aspect-auto";

          return (
            <div
              key={item.id}
              onClick={() => openLightbox(index)}
              className={`group relative w-full max-w-full min-w-0 ${heightClass} rounded-3xl overflow-hidden cursor-pointer shadow-card hover:shadow-card-hover transition-all duration-500 border border-[#EADFC7] bg-brand-dark`}
            >
              <Image
                src={getThumbUrl(item.image)}
                alt={item.title}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                placeholder="blur"
                blurDataURL={getBlurDataUrl(item.image)}
                className="w-full object-cover object-center group-hover:scale-108 transition-transform duration-700 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/85 via-black/20 to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />

              {/* Top Category Badge */}
              <div className="absolute top-4 left-4">
                <span className="px-3 py-1 rounded-full bg-white/90 backdrop-blur-md text-[10px] uppercase font-bold text-brand-brown">
                  {item.category}
                </span>
              </div>

              {/* Hover Zoom Icon */}
              <div className="absolute top-4 right-4 p-2 rounded-full bg-black/40 backdrop-blur-md text-white opacity-0 group-hover:opacity-100 transition-opacity">
                <Maximize2 className="w-4 h-4" />
              </div>

              {/* Bottom Caption Overlay */}
              <div className="absolute bottom-5 inset-x-5 text-white">
                <div className="flex items-center gap-1.5 text-xs text-brand-yellow font-semibold mb-1">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>{item.destination}</span>
                </div>
                <h3 className="font-serif text-xl sm:text-2xl font-bold leading-tight">
                  {item.title}
                </h3>
                <p className="text-xs text-white/80 mt-1.5 line-clamp-2 font-light">
                  {item.caption}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Full-Screen Lightbox Modal */}
      {lightboxIndex !== null && filteredItems[lightboxIndex] && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-md p-4 sm:p-8">
          {/* Top Bar with Counter & Close */}
          <div className="absolute top-4 sm:top-6 inset-x-4 sm:inset-x-8 flex items-center justify-between text-white z-20">
            <div className="flex items-center gap-3">
              <span className="text-xs font-mono text-brand-yellow">
                {lightboxIndex + 1} / {filteredItems.length}
              </span>
              <span className="hidden sm:inline-block text-xs text-white/60">
                • {filteredItems[lightboxIndex].destination}
              </span>
            </div>

            <button
              type="button"
              onClick={closeLightbox}
              className="p-2.5 rounded-full bg-white/10 hover:bg-brand-yellow hover:text-brand-brown text-white transition-colors"
              aria-label="Close Lightbox"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Navigation Prev Button */}
          <button
            type="button"
            onClick={prevImage}
            className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 hover:bg-brand-yellow hover:text-brand-brown text-white transition-colors z-20"
            aria-label="Previous Image"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          {/* Main Lightbox Image & Caption */}
          <div className="max-w-4xl w-full flex flex-col items-center">
            <div className="relative w-full h-[60vh] sm:h-[70vh] rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src={filteredItems[lightboxIndex].image}
                alt={filteredItems[lightboxIndex].title}
                fill
                sizes="100vw"
                placeholder="blur"
                blurDataURL={getBlurDataUrl(filteredItems[lightboxIndex].image)}
                className="object-contain"
              />
            </div>

            <div className="mt-4 text-center text-white max-w-xl">
              <h3 className="font-serif text-2xl font-bold">
                {filteredItems[lightboxIndex].title}
              </h3>
              <p className="text-sm text-brand-yellow mt-1">
                {filteredItems[lightboxIndex].destination} ({filteredItems[lightboxIndex].region})
              </p>
              <p className="text-xs sm:text-sm text-white/70 mt-2 font-light">
                {filteredItems[lightboxIndex].caption}
              </p>
            </div>
          </div>

          {/* Navigation Next Button */}
          <button
            type="button"
            onClick={nextImage}
            className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 hover:bg-brand-yellow hover:text-brand-brown text-white transition-colors z-20"
            aria-label="Next Image"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>
      )}
    </section>
  );
}

