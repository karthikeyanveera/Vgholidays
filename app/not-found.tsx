import React from "react";
import Link from "next/link";
import { Compass, ArrowLeft, Home, Sparkles } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 sm:px-8 pt-28 pb-20">
      <div className="max-w-xl w-full text-center bg-white rounded-3xl border border-[#EADFC7] shadow-xl p-8 sm:p-12 space-y-6">
        <div className="w-16 h-16 rounded-full bg-brand-cream border-2 border-brand-yellow flex items-center justify-center mx-auto text-brand-brown">
          <Compass className="w-8 h-8 animate-spin-slow" />
        </div>

        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-brand-bg text-brand-brown text-xs font-semibold border border-[#EADFC7]">
          <Sparkles className="w-3.5 h-3.5 text-brand-yellow" />
          <span>Page Not Found • Error 404</span>
        </div>

        <h1 className="font-serif text-3xl sm:text-5xl font-black text-brand-brown tracking-tight">
          Wandered off the beaten path?
        </h1>

        <p className="text-xs sm:text-sm text-brand-brown-muted leading-relaxed max-w-md mx-auto">
          The destination or package itinerary you are looking for may have moved or no longer exists. Let’s guide you back to our curated journeys across India.
        </p>

        <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            href="/"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-brand-yellow text-brand-brown font-bold text-xs hover:bg-brand-brown hover:text-white transition-colors shadow-sm"
          >
            <Home className="w-4 h-4" />
            <span>Return to Homepage</span>
          </Link>

          <Link
            href="/packages"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-brand-cream text-brand-brown font-bold text-xs hover:bg-brand-yellow transition-colors border border-brand-yellow/30"
          >
            <span>Browse Tour Packages</span>
          </Link>
        </div>
      </div>
    </div>
  );
}

