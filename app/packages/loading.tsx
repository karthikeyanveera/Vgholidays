import React from "react";

export default function PackagesLoading() {
  return (
    <div className="min-h-screen bg-brand-bg text-[#2B2410] pb-24">
      <div className="aspect-[16/10] sm:aspect-[16/9] md:h-96 md:aspect-auto w-full bg-brand-dark/90 animate-pulse" />
      <div className="pt-6 px-3 sm:px-6 max-w-7xl mx-auto space-y-8">
        <div className="h-16 rounded-2xl bg-white border border-[#EADFC7] animate-pulse" />
        <div className="aspect-[16/10] sm:aspect-[16/9] md:h-80 md:aspect-auto rounded-3xl bg-white border border-[#EADFC7] animate-pulse" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5, 6].map((idx) => (
            <div
              key={idx}
              className="aspect-[16/10] sm:aspect-[16/9] md:h-80 md:aspect-auto rounded-3xl bg-white border border-[#EADFC7] animate-pulse"
            />
          ))}
        </div>
      </div>
    </div>
  );
}
