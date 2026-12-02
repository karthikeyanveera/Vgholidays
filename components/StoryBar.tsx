"use client";

import React, { useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { destinationStories } from "@/data/stories";
import { Camera } from "lucide-react";
import { getBlurDataUrl, getThumbUrl } from "@/lib/image-blur";

const StoryViewer = dynamic(() => import("@/components/StoryViewer"), {
  ssr: false,
});

export default function StoryBar() {
  const [activeStoryIndex, setActiveStoryIndex] = useState<number | null>(null);

  return (
    <>
      <section
        aria-label="Destination Stories"
        className="py-6 px-4 sm:px-8 max-w-7xl mx-auto border-b border-[#EADFC7]/70 w-full min-w-0"
      >
        <div className="flex items-center gap-4 sm:gap-6 overflow-x-auto max-w-full min-w-0 scrollbar-none py-2">
          {/* Label Badge */}
          <div className="flex flex-col items-center justify-center shrink-0 pr-2 border-r border-[#EADFC7]">
            <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-brand-cream border-2 border-dashed border-[#F5B700] flex items-center justify-center text-[#2B2410] mb-1">
              <Camera className="w-5 h-5 text-[#F5B700]" />
            </div>
            <span className="text-[10px] font-black uppercase tracking-wider text-[#2B2410] text-center">
              Stories
            </span>
          </div>

          {/* Avatars */}
          {destinationStories.map((story, index) => (
            <button
              key={story.id}
              type="button"
              onClick={() => setActiveStoryIndex(index)}
              className="flex flex-col items-center group focus:outline-none shrink-0"
              aria-label={`Open ${story.destinationName} travel story`}
            >
              {/* Outer Golden Gradient Ring */}
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full p-0.5 bg-gradient-to-tr from-[#F5B700] via-[#FFE28A] to-[#2B2410] group-hover:scale-105 group-hover:p-1 transition-all duration-300 shadow-md">
                <div className="relative w-full h-full rounded-full overflow-hidden border-2 border-white bg-brand-dark">
                  <Image
                    src={getThumbUrl(story.avatar)}
                    alt={story.destinationName}
                    fill
                    sizes="80px"
                    placeholder="blur"
                    blurDataURL={getBlurDataUrl(story.avatar)}
                    className="object-cover object-center group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
              </div>

              {/* Destination Label */}
              <span className="mt-1.5 text-xs font-bold text-[#2B2410] group-hover:text-[#F5B700] transition-colors truncate max-w-[80px]">
                {story.destinationName}
              </span>
              <span className="text-[9px] text-brand-brown-muted">
                {story.slides.length} photos
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* Story Viewer Modal */}
      {activeStoryIndex !== null && (
        <StoryViewer
          stories={destinationStories}
          initialStoryIndex={activeStoryIndex}
          onClose={() => setActiveStoryIndex(null)}
        />
      )}
    </>
  );
}
