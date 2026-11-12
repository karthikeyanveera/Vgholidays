"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, Scale, Menu, X, ArrowUpRight, Compass, PhoneCall } from "lucide-react";
import { useTravel } from "@/context/TravelContext";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Destinations", href: "/destinations" },
  { name: "Packages", href: "/packages" },
  { name: "Themes", href: "/#themes" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { wishlist, compareList, setIsWishlistOpen, setIsCompareOpen } = useTravel();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 30) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header className="fixed top-4 inset-x-0 z-50 flex justify-center px-4 sm:px-6 pointer-events-none transition-all duration-300">
        <nav
          aria-label="Main Navigation"
          className={`pointer-events-auto w-full max-w-6xl mx-auto flex items-center justify-between px-4 sm:px-6 py-2.5 sm:py-3 rounded-full transition-all duration-300 ${
            isScrolled
              ? "bg-[#2B2410]/95 backdrop-blur-md shadow-2xl text-white border border-[#F5B700]/30"
              : "bg-[#FFFDF5]/90 backdrop-blur-md shadow-lg text-[#2B2410] border border-[#EADFC7]"
          }`}
        >
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-2.5 group focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-yellow rounded-full px-1"
          >
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-brand-yellow flex items-center justify-center text-brand-brown font-serif font-black text-lg shadow-sm group-hover:scale-105 transition-transform">
              <span>VG</span>
            </div>
            <div className="flex flex-col">
              <span className="font-serif font-black tracking-tight text-base sm:text-lg leading-none">
                VG <span className="text-brand-yellow font-normal">Holidays</span>
              </span>
              <span className="text-[10px] tracking-widest uppercase opacity-75 font-medium">
                Incredible India
              </span>
            </div>
          </Link>

          {/* Desktop Nav Links */}
          <div className="hidden lg:flex items-center gap-1 xl:gap-2">
            {navLinks.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href.replace("/#", "/"));

              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`relative px-3.5 py-1.5 text-sm font-medium rounded-full transition-colors duration-200 ${
                    isActive
                      ? isScrolled
                        ? "text-brand-yellow"
                        : "text-brand-brown font-semibold"
                      : isScrolled
                      ? "text-white/80 hover:text-white hover:bg-white/10"
                      : "text-brand-brown/80 hover:text-brand-brown hover:bg-brand-cream/60"
                  }`}
                >
                  {link.name}
                  {isActive && (
                    <motion.div
                      layoutId="navPill"
                      className="absolute inset-0 bg-brand-yellow/20 rounded-full -z-10"
                      transition={{ type: "spring", stiffness: 350, damping: 30 }}
                    />
                  )}
                </Link>
              );
            })}
          </div>

          {/* Right Action Buttons */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Compare Tool Toggle Button */}
            {compareList.length > 0 && (
              <button
                type="button"
                onClick={() => setIsCompareOpen(true)}
                className={`relative p-2 rounded-full transition-all ${
                  isScrolled
                    ? "bg-white/10 text-brand-yellow hover:bg-white/20"
                    : "bg-brand-cream text-brand-brown hover:bg-brand-yellow"
                }`}
                title="Compare Tour Packages"
                aria-label={`Compare ${compareList.length} packages`}
              >
                <Scale className="w-4 h-4" />
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-brand-yellow text-brand-brown text-[10px] font-bold flex items-center justify-center">
                  {compareList.length}
                </span>
              </button>
            )}

            {/* Wishlist Toggle Button */}
            <button
              type="button"
              onClick={() => setIsWishlistOpen(true)}
              className={`relative p-2 rounded-full transition-all ${
                isScrolled
                  ? "bg-white/10 text-white hover:bg-white/20 hover:text-brand-yellow"
                  : "bg-brand-sand text-brand-brown hover:bg-brand-cream"
              }`}
              title="Saved Wishlist"
              aria-label={`Wishlist with ${wishlist.length} saved packages`}
            >
              <Heart
                className={`w-4 h-4 ${
                  wishlist.length > 0 ? "fill-rose-500 text-rose-500" : ""
                }`}
              />
              {wishlist.length > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-rose-500 text-white text-[10px] font-bold flex items-center justify-center">
                  {wishlist.length}
                </span>
              )}
            </button>

            {/* Enquire CTA Button */}
            <Link
              href="/#enquire"
              className={`hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 shadow-sm hover:shadow-md ${
                isScrolled
                  ? "bg-brand-yellow text-brand-brown hover:bg-white hover:text-brand-brown"
                  : "bg-brand-brown text-white hover:bg-brand-brown/90 hover:text-brand-yellow"
              }`}
            >
              <span>Enquire Now</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>

            {/* Mobile Hamburger Toggle */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`lg:hidden p-2 rounded-full transition-colors ${
                isScrolled
                  ? "text-white hover:bg-white/10"
                  : "text-brand-brown hover:bg-brand-cream"
              }`}
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-x-4 top-20 z-40 bg-[#FFFDF5] border border-[#EADFC7] shadow-2xl rounded-3xl p-6 lg:hidden overflow-hidden"
          >
            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between pb-3 border-b border-[#EADFC7]">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-brand-yellow flex items-center justify-center text-brand-brown font-serif font-black text-sm">
                    VG
                  </div>
                  <span className="font-serif font-bold text-brand-brown">
                    VG Holidays Menu
                  </span>
                </div>
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-1 rounded-full text-brand-brown hover:bg-brand-cream"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="py-2 flex flex-col gap-1">
                {navLinks.map((link) => (
                  <Link
                    key={link.name}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center justify-between px-3 py-2.5 rounded-xl font-medium text-brand-brown hover:bg-brand-cream hover:text-brand-brown transition-colors"
                  >
                    <span>{link.name}</span>
                    <ArrowUpRight className="w-4 h-4 opacity-50" />
                  </Link>
                ))}
              </div>

              <div className="pt-3 border-t border-[#EADFC7] flex flex-col gap-2">
                <Link
                  href="/#enquire"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full flex items-center justify-center gap-2 py-3 bg-brand-yellow text-brand-brown font-bold rounded-2xl shadow-sm hover:bg-brand-yellow-hover transition-colors"
                >
                  <Compass className="w-4 h-4" />
                  <span>Plan My Trip</span>
                </Link>

                <a
                  href="tel:+919876543210"
                  className="w-full flex items-center justify-center gap-2 py-2.5 border border-brand-brown/20 text-brand-brown text-sm font-semibold rounded-2xl hover:bg-brand-cream transition-colors"
                >
                  <PhoneCall className="w-4 h-4 text-brand-yellow" />
                  <span>Call Us: +91 98765 43210</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

