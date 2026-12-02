"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { useTravel } from "@/context/TravelContext";
import { X, Heart, Trash2, ArrowUpRight, MessageCircle } from "lucide-react";

export default function WishlistDrawer() {
  const { isWishlistOpen, setIsWishlistOpen, wishlistPackages, toggleWishlist } =
    useTravel();

  if (!isWishlistOpen) return null;

  const totalEstimate = wishlistPackages.reduce((acc, p) => acc + p.price, 0);

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/60 backdrop-blur-sm">
      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-white border-l border-[#EADFC7] shadow-2xl flex flex-col">
          {/* Header */}
          <div className="p-6 border-b border-[#EADFC7] flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-rose-50 flex items-center justify-center text-rose-500">
                <Heart className="w-4 h-4 fill-rose-500" />
              </div>
              <div>
                <h3 className="font-serif font-bold text-xl text-brand-brown">
                  Saved Wishlist
                </h3>
                <p className="text-xs text-brand-brown-muted">
                  {wishlistPackages.length} journeys saved in your browser
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setIsWishlistOpen(false)}
              className="p-2 rounded-full hover:bg-brand-cream text-brand-brown transition-colors"
              aria-label="Close Wishlist"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Body */}
          <div className="flex-1 overflow-y-auto p-6 divide-y divide-[#EADFC7]">
            {wishlistPackages.length === 0 ? (
              <div className="text-center py-16">
                <Heart className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                <p className="font-serif font-bold text-lg text-brand-brown">
                  Your wishlist is empty
                </p>
                <p className="text-xs text-brand-brown-muted mt-1 max-w-xs mx-auto">
                  Click the heart icon on any tour package to save it here for quick reference anytime.
                </p>
                <button
                  type="button"
                  onClick={() => setIsWishlistOpen(false)}
                  className="mt-6 px-6 py-2.5 rounded-full bg-brand-yellow text-brand-brown font-bold text-xs"
                >
                  Explore Packages
                </button>
              </div>
            ) : (
              wishlistPackages.map((pkg) => (
                <div key={pkg.id} className="py-4 first:pt-0 last:pb-0 flex gap-4">
                  <div className="relative w-20 h-20 rounded-xl overflow-hidden shrink-0">
                    <Image
                      src={pkg.image}
                      alt={pkg.title}
                      fill
                      sizes="80px"
                      className="object-cover object-center"
                    />
                  </div>

                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between">
                        <h4 className="font-serif font-bold text-sm text-brand-brown line-clamp-1">
                          {pkg.title}
                        </h4>
                        <button
                          type="button"
                          onClick={() => toggleWishlist(pkg.id)}
                          className="text-gray-400 hover:text-rose-500 p-1"
                          title="Remove"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <p className="text-[11px] text-brand-brown-muted">
                        {pkg.duration.days}D / {pkg.duration.nights}N • {pkg.destinationName}
                      </p>
                    </div>

                    <div className="flex items-center justify-between mt-2">
                      <span className="font-serif font-black text-sm text-brand-brown">
                        ₹{pkg.price.toLocaleString("en-IN")}
                      </span>

                      <Link
                        href={`/packages/${pkg.slug}`}
                        onClick={() => setIsWishlistOpen(false)}
                        className="inline-flex items-center gap-1 text-[11px] font-bold text-brand-brown hover:text-brand-yellow-hover"
                      >
                        <span>Details</span>
                        <ArrowUpRight className="w-3 h-3" />
                      </Link>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer CTA */}
          {wishlistPackages.length > 0 && (
            <div className="p-6 border-t border-[#EADFC7] bg-brand-bg space-y-3">
              <div className="flex items-center justify-between text-xs font-bold text-brand-brown">
                <span>Indicative Total:</span>
                <span className="font-serif text-lg font-black">
                  ₹{totalEstimate.toLocaleString("en-IN")}
                </span>
              </div>

              <Link
                href="/#enquire"
                onClick={() => setIsWishlistOpen(false)}
                className="w-full flex items-center justify-center gap-2 py-3 rounded-full bg-brand-yellow text-brand-brown font-bold text-xs hover:bg-brand-yellow-hover transition-colors shadow-sm"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Enquire For Saved Packages</span>
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

