"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, Scale, Menu, X, ArrowUpRight, Compass, PhoneCall } from "lucide-react";
import { useTravel } from "@/context/TravelContext";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Packages", href: "/packages" },
  { name: "Destinations", href: "/destinations" },
  { name: "Group Tours", href: "/group-tours" },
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
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header className="fixed top-3 sm:top-4 inset-x-0 z-50 flex justify-center px-3 sm:px-6 pointer-events-none transition-all duration-300">
        <nav
          aria-label="Main Navigation"
          className={`pointer-events-auto w-full max-w-6xl mx-auto flex items-center justify-between px-3.5 sm:px-6 py-2.5 sm:py-3 rounded-full transition-all duration-300 bg-[#F5B700] text-[#2B2410] border border-[#2B2410]/20 ${
            isScrolled
              ? "shadow-2xl shadow-[#2B2410]/15 ring-2 ring-[#2B2410]/10 scale-[0.99]"
              : "shadow-xl shadow-[#F5B700]/25"
          }`}
        >
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-2 sm:gap-2.5 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2B2410] rounded-full px-1"
          >
            <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-[#2B2410] text-[#F5B700] flex items-center justify-center font-serif font-black text-base sm:text-lg shadow-sm group-hover:scale-105 transition-transform">
              <span>VG</span>
            </div>
            <div className="flex flex-col">
              <span className="font-serif font-black tracking-tight text-base sm:text-lg leading-none text-[#2B2410]">
                VG <span className="font-bold opacity-90">Holidays</span>
              </span>
              <span className="text-[9px] sm:text-[10px] tracking-wider uppercase font-bold text-[#2B2410]/75">
                Journeys across India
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
                  className={`relative px-3.5 py-1.5 text-xs xl:text-sm font-bold rounded-full transition-colors duration-200 ${
                    isActive
                      ? "text-[#2B2410] bg-[#2B2410]/15 shadow-inner"
                      : "text-[#2B2410]/80 hover:text-[#2B2410] hover:bg-[#2B2410]/10"
                  }`}
                >
                  {link.name}
                  {isActive && (
                    <motion.div
                      layoutId="activeNavPill"
                      className="absolute inset-0 bg-[#2B2410]/10 rounded-full -z-10"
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
                className="relative p-2 rounded-full bg-[#2B2410]/10 text-[#2B2410] hover:bg-[#2B2410] hover:text-[#F5B700] transition-all"
                title="Compare Tour Packages"
                aria-label={`Compare ${compareList.length} packages`}
              >
                <Scale className="w-4 h-4" />
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#2B2410] text-[#F5B700] text-[10px] font-black flex items-center justify-center">
                  {compareList.length}
                </span>
              </button>
            )}

            {/* Wishlist Toggle Button */}
            <button
              type="button"
              onClick={() => setIsWishlistOpen(true)}
              className="relative p-2 rounded-full bg-[#2B2410]/10 text-[#2B2410] hover:bg-[#2B2410] hover:text-[#F5B700] transition-all"
              title="Saved Wishlist"
              aria-label={`Wishlist with ${wishlist.length} saved packages`}
            >
              <Heart
                className={`w-4 h-4 ${
                  wishlist.length > 0 ? "fill-rose-600 text-rose-600" : ""
                }`}
              />
              {wishlist.length > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-rose-600 text-white text-[10px] font-bold flex items-center justify-center">
                  {wishlist.length}
                </span>
              )}
            </button>

            {/* Dark Enquire Now CTA Button */}
            <Link
              href="/#enquire"
              className="hidden sm:inline-flex items-center gap-1.5 px-4 sm:px-5 py-2 rounded-full text-xs sm:text-sm font-bold bg-[#2B2410] text-[#F5B700] hover:bg-[#1A1509] hover:text-white transition-all duration-200 shadow-md hover:shadow-lg active:scale-95"
            >
              <span>Enquire Now</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>

            {/* Mobile Hamburger Toggle */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-full text-[#2B2410] hover:bg-[#2B2410]/10 transition-colors"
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
            className="fixed inset-x-3 top-20 z-40 bg-[#FFFDF5] border border-[#EADFC7] shadow-2xl rounded-3xl p-6 lg:hidden overflow-hidden"
          >
            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between pb-3 border-b border-[#EADFC7]">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-[#F5B700] flex items-center justify-center text-[#2B2410] font-serif font-black text-sm">
                    VG
                  </div>
                  <div className="flex flex-col">
                    <span className="font-serif font-bold text-[#2B2410] text-sm">
                      VG Holidays
                    </span>
                    <span className="text-[10px] text-[#2B2410]/70">
                      Journeys across India
                    </span>
                  </div>
                </div>
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-1 rounded-full text-[#2B2410] hover:bg-[#FFF3C4]"
                  aria-label="Close menu"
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
                    className="flex items-center justify-between px-3.5 py-3 rounded-2xl font-bold text-sm text-[#2B2410] hover:bg-[#FFF3C4] transition-colors"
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
                  className="w-full flex items-center justify-center gap-2 py-3 bg-[#2B2410] text-[#F5B700] font-bold rounded-2xl shadow-md hover:bg-[#1A1509] transition-colors"
                >
                  <Compass className="w-4 h-4" />
                  <span>Plan My Trip</span>
                </Link>

                <a
                  href="tel:+919876543210"
                  className="w-full flex items-center justify-center gap-2 py-2.5 border border-[#2B2410]/20 text-[#2B2410] text-xs font-bold rounded-2xl hover:bg-[#FFF3C4] transition-colors"
                >
                  <PhoneCall className="w-4 h-4 text-[#2B2410]" />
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
