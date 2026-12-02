import React from "react";

export default function PackageDetailLoading() {
  return (
    <div className="pt-24 pb-20 max-w-7xl mx-auto px-4 sm:px-8 space-y-8">
      <div className="h-4 w-48 rounded bg-[#EADFC7]/60 animate-pulse" />
      <div className="space-y-3">
        <div className="h-6 w-64 rounded-full bg-[#EADFC7]/50 animate-pulse" />
        <div className="h-12 w-3/4 rounded-2xl bg-[#EADFC7]/60 animate-pulse" />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="lg:col-span-8 aspect-[16/10] sm:aspect-[16/9] md:h-80 lg:h-[460px] md:aspect-auto rounded-3xl bg-[#EADFC7]/50 animate-pulse" />
        <div className="lg:col-span-4 grid grid-cols-3 lg:grid-cols-1 gap-3">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="h-24 sm:h-32 lg:h-[142px] rounded-2xl bg-[#EADFC7]/40 animate-pulse"
            />
          ))}
        </div>
      </div>
    </div>
  );
}
