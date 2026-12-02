"use client";

import React, { useState } from "react";
import Image from "next/image";

export interface GalleryPhotoItem {
  src: string;
  thumb: string;
  blur: string;
}

interface PackageGalleryIslandProps {
  title: string;
  initialPhoto: GalleryPhotoItem;
  gallery: GalleryPhotoItem[];
}

export default function PackageGalleryIsland({
  title,
  initialPhoto,
  gallery,
}: PackageGalleryIslandProps) {
  const [activePhoto, setActivePhoto] = useState<GalleryPhotoItem>(initialPhoto);
  const [galleryUnlocked, setGalleryUnlocked] = useState(false);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 mb-12">
      {/* Large Featured Photo (priority LCP image) */}
      <div className="lg:col-span-8 relative aspect-[16/10] sm:aspect-[16/9] md:h-80 lg:h-[460px] md:aspect-auto rounded-3xl overflow-hidden shadow-card border border-[#EADFC7]">
        <Image
          src={activePhoto.src}
          alt={title}
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 66vw"
          placeholder="blur"
          blurDataURL={activePhoto.blur}
          className="object-cover object-center"
        />
      </div>

      {/* Thumbnails Column: defer extra gallery images until tap or hover */}
      <div className="lg:col-span-4 grid grid-cols-3 lg:grid-cols-1 gap-3 sm:gap-4">
        {gallery.map((item, i) => {
          const shouldLoad = i === 0 || galleryUnlocked || activePhoto.src === item.src;
          return (
            <button
              key={`${item.src}-${i}`}
              type="button"
              onClick={() => {
                setGalleryUnlocked(true);
                setActivePhoto(item);
              }}
              onMouseEnter={() => setGalleryUnlocked(true)}
              onFocus={() => setGalleryUnlocked(true)}
              className={`relative h-24 sm:h-32 lg:h-[142px] rounded-2xl overflow-hidden border-2 transition-all bg-[#EADFC7]/30 ${
                activePhoto.src === item.src
                  ? "border-brand-yellow ring-2 ring-brand-yellow/30"
                  : "border-transparent opacity-85 hover:opacity-100"
              }`}
              aria-label={`View photo ${i + 1} of ${title}`}
            >
              {shouldLoad ? (
                <Image
                  src={item.thumb}
                  alt={`${title} gallery ${i + 1}`}
                  fill
                  loading="lazy"
                  sizes="(max-width: 1024px) 33vw, 25vw"
                  placeholder="blur"
                  blurDataURL={item.blur}
                  className="object-cover object-center"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center bg-brand-cream/60 text-[11px] font-bold text-brand-brown px-2 text-center">
                  <span>Photo {i + 1}</span>
                  <span className="text-[10px] font-normal text-brand-brown-muted">
                    Tap to view
                  </span>
                </div>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
