"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { useTravel } from "@/context/TravelContext";
import { X, Scale, ArrowUpRight, Check, Trash2 } from "lucide-react";

export default function PackageComparisonModal() {
  const {
    isCompareOpen,
    setIsCompareOpen,
    comparePackages,
    removeFromCompare,
    clearCompare,
  } = useTravel();

  if (!isCompareOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-sm overflow-y-auto">
      <div className="relative w-full max-w-5xl bg-white rounded-3xl border border-[#EADFC7] shadow-2xl p-6 sm:p-8 my-8 max-h-[90vh] flex flex-col overflow-hidden">
        {/* Modal Header */}
        <div className="flex items-center justify-between pb-4 border-b border-[#EADFC7]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-brand-yellow/20 flex items-center justify-center text-brand-brown">
              <Scale className="w-5 h-5 text-brand-brown" />
            </div>
            <div>
              <h3 className="font-serif text-2xl font-bold text-brand-brown">
                Package Comparison
              </h3>
              <p className="text-xs text-brand-brown-muted">
                Comparing {comparePackages.length} of 3 tour packages
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {comparePackages.length > 0 && (
              <button
                type="button"
                onClick={clearCompare}
                className="hidden sm:inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-semibold text-rose-600 hover:bg-rose-50 transition-colors"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Clear All</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => setIsCompareOpen(false)}
              className="p-2 rounded-full hover:bg-brand-cream text-brand-brown transition-colors"
              aria-label="Close Comparison"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Content */}
        <div className="overflow-y-auto py-6 flex-1 pr-1">
          {comparePackages.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-base font-semibold text-brand-brown">
                No packages selected for comparison yet.
              </p>
              <p className="mt-2 text-xs text-brand-brown-muted max-w-sm mx-auto">
                Click the scale icon on any tour package card across the website to compare up to 3 itineraries side by side.
              </p>
              <button
                type="button"
                onClick={() => setIsCompareOpen(false)}
                className="mt-6 px-6 py-2.5 rounded-full bg-brand-yellow text-brand-brown font-bold text-xs"
              >
                Browse Packages
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {comparePackages.map((pkg) => (
                <div
                  key={pkg.id}
                  className="bg-brand-bg rounded-2xl border border-[#EADFC7] p-4 flex flex-col justify-between"
                >
                  <div>
                    {/* Top Package Card Banner */}
                    <div className="relative h-40 w-full rounded-xl overflow-hidden mb-3">
                      <Image
                        src={pkg.image}
                        alt={pkg.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 320px"
                        className="object-cover object-center"
                      />
                      <button
                        type="button"
                        onClick={() => removeFromCompare(pkg.id)}
                        className="absolute top-2 right-2 p-1.5 rounded-full bg-black/60 hover:bg-rose-600 text-white transition-colors"
                        title="Remove package"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <h4 className="font-serif font-bold text-lg text-brand-brown">
                      {pkg.title}
                    </h4>

                    {/* Comparison Fields */}
                    <div className="mt-4 space-y-3 text-xs divide-y divide-[#EADFC7]/60">
                      <div className="pt-2">
                        <span className="font-bold text-brand-brown-muted uppercase tracking-wider text-[10px]">
                          Destination
                        </span>
                        <div className="font-medium text-brand-brown mt-0.5">
                          {pkg.destinationName}, {pkg.state} ({pkg.region})
                        </div>
                      </div>

                      <div className="pt-2">
                        <span className="font-bold text-brand-brown-muted uppercase tracking-wider text-[10px]">
                          Duration
                        </span>
                        <div className="font-medium text-brand-brown mt-0.5">
                          {pkg.duration.days} Days / {pkg.duration.nights} Nights
                        </div>
                      </div>

                      <div className="pt-2">
                        <span className="font-bold text-brand-brown-muted uppercase tracking-wider text-[10px]">
                          Starting Price
                        </span>
                        <div className="font-serif font-black text-lg text-brand-brown mt-0.5">
                          ₹{pkg.price.toLocaleString("en-IN")}{" "}
                          <span className="text-[10px] font-normal text-brand-brown-muted">
                            / person
                          </span>
                        </div>
                      </div>

                      <div className="pt-2">
                        <span className="font-bold text-brand-brown-muted uppercase tracking-wider text-[10px]">
                          Accommodation
                        </span>
                        <div className="text-brand-brown mt-0.5">
                          {pkg.accommodation}
                        </div>
                      </div>

                      <div className="pt-2">
                        <span className="font-bold text-brand-brown-muted uppercase tracking-wider text-[10px]">
                          Transportation
                        </span>
                        <div className="text-brand-brown mt-0.5">
                          {pkg.transportation}
                        </div>
                      </div>

                      <div className="pt-2">
                        <span className="font-bold text-brand-brown-muted uppercase tracking-wider text-[10px]">
                          Top Activities
                        </span>
                        <ul className="mt-1 space-y-1">
                          {pkg.activities.slice(0, 3).map((act) => (
                            <li key={act} className="flex items-center gap-1.5 text-brand-brown">
                              <Check className="w-3 h-3 text-emerald-600 shrink-0" />
                              <span className="line-clamp-1">{act}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="pt-2">
                        <span className="font-bold text-brand-brown-muted uppercase tracking-wider text-[10px]">
                          Key Inclusions
                        </span>
                        <ul className="mt-1 space-y-1">
                          {pkg.inclusions.slice(0, 3).map((inc) => (
                            <li key={inc} className="flex items-center gap-1.5 text-brand-brown">
                              <Check className="w-3 h-3 text-brand-yellow shrink-0" />
                              <span className="line-clamp-1">{inc}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>

                  {/* Action Link */}
                  <div className="mt-5 pt-3 border-t border-[#EADFC7]">
                    <Link
                      href={`/packages/${pkg.slug}`}
                      onClick={() => setIsCompareOpen(false)}
                      className="w-full inline-flex items-center justify-center gap-1.5 py-2.5 rounded-full bg-brand-brown text-white text-xs font-bold hover:bg-brand-yellow hover:text-brand-brown transition-colors"
                    >
                      <span>Full Itinerary</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

