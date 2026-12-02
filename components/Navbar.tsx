"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LazyMotion, domAnimation, m, AnimatePresence } from "framer-motion";
import {
  Heart,
  Scale,
  Menu,
  X,
  ArrowUpRight,
  Compass,
  PhoneCall,
  User,
  LogOut,
  Shield,
  LogIn,
} from "lucide-react";
import { useTravel } from "@/context/TravelContext";
import { useAuth } from "@/context/AuthContext";
import { useSiteConfig } from "@/context/SiteConfigContext";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Packages", href: "/packages" },
  { name: "Destinations", href: "/destinations" },
  { name: "Group Tours", href: "/group-tours" },
  { name: "Themes", href: "/#themes" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
];

function getUserInitials(name?: string | null, role?: "USER" | "ADMIN"): string {
  const cleaned = (name || "").trim();
  if (!cleaned) {
    return role === "ADMIN" ? "VG" : "U";
  }
  const parts = cleaned.split(/\s+/).filter(Boolean);
  if (parts.length >= 2) {
    return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
  }
  return cleaned.slice(0, 2).toUpperCase();
}

export default function Navbar() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [avatarMenuOpen, setAvatarMenuOpen] = useState(false);

  const avatarContainerRef = useRef<HTMLDivElement>(null);
  const avatarButtonRef = useRef<HTMLButtonElement>(null);
  const dropdownItemsRef = useRef<Array<HTMLElement | null>>([]);

  const { wishlist, compareList, setIsWishlistOpen, setIsCompareOpen } =
    useTravel();
  const { user, logout } = useAuth();
  const { settings } = useSiteConfig();

  const telHref = `tel:+${settings.whatsappNumber.replace(/\D/g, "")}`;
  const initials = user ? getUserInitials(user.name, user.role) : "";

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close menus on route change
  useEffect(() => {
    setAvatarMenuOpen(false);
    setMobileMenuOpen(false);
  }, [pathname]);

  // Close avatar dropdown on outside click or Escape key
  useEffect(() => {
    if (!avatarMenuOpen) return;

    const handlePointerDown = (e: MouseEvent | TouchEvent) => {
      if (
        avatarContainerRef.current &&
        !avatarContainerRef.current.contains(e.target as Node)
      ) {
        setAvatarMenuOpen(false);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setAvatarMenuOpen(false);
        avatarButtonRef.current?.focus();
      }
    };

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("touchstart", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("touchstart", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [avatarMenuOpen]);

  // Focus first dropdown menuitem when opened via keyboard
  useEffect(() => {
    if (avatarMenuOpen) {
      const timer = setTimeout(() => {
        const first = dropdownItemsRef.current.find(Boolean);
        first?.focus();
      }, 20);
      return () => clearTimeout(timer);
    }
  }, [avatarMenuOpen]);

  const handleMenuKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const activeItems = dropdownItemsRef.current.filter(
      (el): el is HTMLElement => Boolean(el)
    );
    if (activeItems.length === 0) return;

    const currentIdx = activeItems.findIndex(
      (el) => el === document.activeElement
    );

    if (e.key === "ArrowDown") {
      e.preventDefault();
      const nextIdx = currentIdx < 0 ? 0 : (currentIdx + 1) % activeItems.length;
      activeItems[nextIdx]?.focus();
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      const prevIdx =
        currentIdx <= 0 ? activeItems.length - 1 : currentIdx - 1;
      activeItems[prevIdx]?.focus();
    } else if (e.key === "Home") {
      e.preventDefault();
      activeItems[0]?.focus();
    } else if (e.key === "End") {
      e.preventDefault();
      activeItems[activeItems.length - 1]?.focus();
    } else if (e.key === "Tab") {
      setAvatarMenuOpen(false);
    }
  };

  // Clear stale refs before rendering dropdown items
  dropdownItemsRef.current = [];
  let itemRefIdx = 0;

  return (
    <LazyMotion features={domAnimation}>
      <header className="fixed top-3 inset-x-0 z-50 flex justify-center px-3 sm:px-6 pointer-events-none transition-all duration-300">
        <nav
          aria-label="Main Navigation"
          className={`pointer-events-auto w-full max-w-7xl mx-auto min-h-[56px] flex items-center justify-between gap-2 xl:gap-3 px-3 sm:px-4 xl:px-5 py-1.5 rounded-full transition-all duration-300 bg-[#F5B700] text-[#2B2410] border border-[#2B2410]/20 ${
            isScrolled
              ? "shadow-2xl shadow-[#2B2410]/15 ring-2 ring-[#2B2410]/10"
              : "shadow-xl shadow-[#F5B700]/25"
          }`}
        >
          {/* 1. Left: Brand Logo (static flow, no absolute) */}
          <Link
            href="/"
            className="flex items-center gap-2 min-h-[44px] shrink-0 whitespace-nowrap group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2B2410] rounded-full px-1"
          >
            <div className="w-8 h-8 rounded-full bg-[#2B2410] text-[#F5B700] flex items-center justify-center font-serif font-black text-sm shadow-sm group-hover:scale-105 transition-transform shrink-0">
              <span>VG</span>
            </div>
            <div className="flex flex-col leading-none">
              <span className="font-serif font-black tracking-tight text-base text-[#2B2410] whitespace-nowrap">
                {settings.businessName || "VG Holidays"}
              </span>
              <span className="hidden xl:block text-[9px] tracking-wider uppercase font-bold text-[#2B2410]/75 whitespace-nowrap">
                {settings.tagline || "Journeys across India"}
              </span>
            </div>
          </Link>

          {/* 2. Middle: Nav Links (flex-1, centered, whitespace-nowrap, no overlap) */}
          <div className="hidden xl:flex flex-1 items-center justify-center gap-0.5 xl:gap-1 min-w-0">
            {navLinks.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href.replace("/#", "/"));
              const isThemes = link.name === "Themes";

              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`${
                    isThemes ? "hidden xl:inline-flex" : "inline-flex"
                  } items-center justify-center min-h-[44px] px-2.5 xl:px-3.5 text-xs xl:text-sm font-bold rounded-full whitespace-nowrap shrink-0 transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2B2410] ${
                    isActive
                      ? "text-[#2B2410] bg-[#2B2410]/15 shadow-inner"
                      : "text-[#2B2410]/85 hover:text-[#2B2410] hover:bg-[#2B2410]/10"
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </div>

          {/* 3. Right: Actions (shrink-0, gap-2) */}
          <div className="flex items-center gap-2 shrink-0">
            {/* Desktop/lg Right Side: ONLY Wishlist heart, Avatar (or Login), Enquire Now */}
            <div className="hidden xl:flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setIsWishlistOpen(true)}
                className="relative w-11 h-11 min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-full bg-[#2B2410]/10 text-[#2B2410] hover:bg-[#2B2410] hover:text-[#F5B700] transition-colors shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2B2410]"
                title="Saved Wishlist"
                aria-label={`Wishlist with ${wishlist.length} saved packages`}
              >
                <Heart
                  className={`w-4 h-4 ${
                    wishlist.length > 0 ? "fill-rose-600 text-rose-600" : ""
                  }`}
                />
                {wishlist.length > 0 && (
                  <span className="absolute top-0.5 right-0.5 w-4 h-4 rounded-full bg-rose-600 text-white text-[10px] font-bold flex items-center justify-center pointer-events-none">
                    {wishlist.length}
                  </span>
                )}
              </button>

              {user ? (
                <div ref={avatarContainerRef} className="relative shrink-0">
                  <button
                    ref={avatarButtonRef}
                    type="button"
                    onClick={() => setAvatarMenuOpen((prev) => !prev)}
                    aria-haspopup="menu"
                    aria-expanded={avatarMenuOpen}
                    aria-controls="user-account-menu"
                    aria-label={`Account menu for ${user.name}`}
                    title={user.name}
                    className="w-11 h-11 min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-full bg-[#2B2410] text-[#F5B700] hover:bg-[#1A1509] font-serif font-black text-xs tracking-wider shadow-sm transition-colors shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2B2410] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F5B700]"
                  >
                    {initials}
                  </button>

                  <AnimatePresence>
                    {avatarMenuOpen && (
                      <m.div
                        id="user-account-menu"
                        role="menu"
                        aria-label="Account options"
                        onKeyDown={handleMenuKeyDown}
                        initial={{ opacity: 0, y: -8, scale: 0.96 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -8, scale: 0.96 }}
                        transition={{ duration: 0.16 }}
                        className="absolute right-0 top-14 w-60 rounded-2xl bg-[#FFFDF5] border border-[#EADFC7] shadow-2xl p-2 text-[#2B2410] z-50"
                      >
                        <div className="px-3 py-2 border-b border-[#EADFC7] mb-1">
                          <p className="text-xs font-black text-[#2B2410] truncate">
                            {user.name}
                          </p>
                          <p className="text-[11px] text-[#2B2410]/70 font-medium truncate">
                            +91 {user.phone}
                          </p>
                        </div>

                        <Link
                          href="/account"
                          role="menuitem"
                          ref={(el) => {
                            dropdownItemsRef.current[itemRefIdx++] = el;
                          }}
                          onClick={() => setAvatarMenuOpen(false)}
                          className="flex items-center gap-2.5 w-full min-h-[44px] px-3 rounded-xl text-xs font-bold text-[#2B2410] hover:bg-[#FFF3C4] focus:bg-[#FFF3C4] focus:outline-none transition-colors"
                        >
                          <User className="w-4 h-4 shrink-0" />
                          <span>Account</span>
                        </Link>

                        {user.role === "ADMIN" && (
                          <Link
                            href="/admin"
                            role="menuitem"
                            ref={(el) => {
                              dropdownItemsRef.current[itemRefIdx++] = el;
                            }}
                            onClick={() => setAvatarMenuOpen(false)}
                            className="flex items-center gap-2.5 w-full min-h-[44px] px-3 rounded-xl text-xs font-black text-[#2B2410] bg-[#F5B700]/25 hover:bg-[#F5B700]/50 focus:bg-[#F5B700]/50 focus:outline-none transition-colors mt-0.5"
                          >
                            <Shield className="w-4 h-4 shrink-0" />
                            <span>Admin</span>
                          </Link>
                        )}

                        <button
                          type="button"
                          role="menuitem"
                          ref={(el) => {
                            dropdownItemsRef.current[itemRefIdx++] = el;
                          }}
                          onClick={() => {
                            setAvatarMenuOpen(false);
                            logout();
                          }}
                          className="flex items-center gap-2.5 w-full min-h-[44px] px-3 rounded-xl text-xs font-bold text-rose-700 hover:bg-rose-50 focus:bg-rose-50 focus:outline-none transition-colors mt-0.5"
                        >
                          <LogOut className="w-4 h-4 shrink-0" />
                          <span>Logout</span>
                        </button>
                      </m.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <Link
                  href="/login"
                  className="min-h-[44px] inline-flex items-center gap-1.5 px-4 rounded-full text-xs xl:text-sm font-bold bg-[#2B2410]/10 text-[#2B2410] hover:bg-[#2B2410] hover:text-[#F5B700] transition-colors whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2B2410]"
                >
                  <LogIn className="w-3.5 h-3.5 shrink-0" />
                  <span>Login</span>
                </Link>
              )}

              <Link
                href="/#enquire"
                className="min-h-[44px] inline-flex items-center gap-1.5 px-3.5 xl:px-4 rounded-full text-xs xl:text-sm font-bold bg-[#2B2410] text-[#F5B700] hover:bg-[#1A1509] hover:text-white transition-all duration-200 shadow-md hover:shadow-lg active:scale-95 whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2B2410]"
              >
                <span>Enquire Now</span>
                <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
              </Link>
            </div>

            {/* Hamburger Toggle visible below xl (1280px) */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="xl:hidden w-11 h-11 min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-full text-[#2B2410] hover:bg-[#2B2410]/10 transition-colors shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2B2410]"
              aria-label="Toggle Navigation Menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </nav>
      </header>

      {/* Responsive Drawer Menu below xl (1280px) */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <m.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-x-3 top-20 z-40 max-h-[calc(100dvh-6rem)] overflow-y-auto bg-[#FFFDF5] border border-[#EADFC7] shadow-2xl rounded-3xl p-5 sm:p-6 xl:hidden"
          >
            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between pb-3 border-b border-[#EADFC7]">
                <div className="flex items-center gap-2 min-w-0">
                  <div className="w-8 h-8 rounded-full bg-[#F5B700] flex items-center justify-center text-[#2B2410] font-serif font-black text-sm shrink-0">
                    VG
                  </div>
                  <div className="flex flex-col min-w-0">
                    <span className="font-serif font-bold text-[#2B2410] text-sm truncate">
                      {settings.businessName || "VG Holidays"}
                    </span>
                    <span className="text-[10px] text-[#2B2410]/70 truncate">
                      {settings.tagline || "Journeys across India"}
                    </span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-11 h-11 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full text-[#2B2410] hover:bg-[#FFF3C4] shrink-0"
                  aria-label="Close menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* All Navigation Links inside drawer (including Themes at lg & below) */}
              <div className="py-2 flex flex-col gap-1">
                {navLinks.map((link) => (
                  <Link
                    key={link.name}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center justify-between px-3.5 min-h-[44px] rounded-2xl font-bold text-sm text-[#2B2410] hover:bg-[#FFF3C4] transition-colors"
                  >
                    <span>{link.name}</span>
                    <ArrowUpRight className="w-4 h-4 opacity-50" />
                  </Link>
                ))}
              </div>

              {/* Wishlist & Optional Compare inside drawer */}
              <div className="pt-2 border-t border-[#EADFC7] grid grid-cols-1 sm:grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setIsWishlistOpen(true);
                  }}
                  className="flex items-center justify-between px-4 min-h-[44px] rounded-2xl bg-white border border-[#EADFC7] text-xs font-bold text-[#2B2410] hover:bg-[#FFF3C4] transition-colors"
                >
                  <span className="inline-flex items-center gap-2">
                    <Heart
                      className={`w-4 h-4 ${
                        wishlist.length > 0 ? "fill-rose-600 text-rose-600" : ""
                      }`}
                    />
                    <span>Saved Wishlist</span>
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-[#F5B700]/30 text-[#2B2410] text-[11px] font-black">
                    {wishlist.length}
                  </span>
                </button>

                {compareList.length > 0 && (
                  <button
                    type="button"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      setIsCompareOpen(true);
                    }}
                    className="flex items-center justify-between px-4 min-h-[44px] rounded-2xl bg-white border border-[#EADFC7] text-xs font-bold text-[#2B2410] hover:bg-[#FFF3C4] transition-colors"
                  >
                    <span className="inline-flex items-center gap-2">
                      <Scale className="w-4 h-4" />
                      <span>Compare Tours</span>
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-[#2B2410] text-[#F5B700] text-[11px] font-black">
                      {compareList.length}
                    </span>
                  </button>
                )}
              </div>

              {/* Account Actions */}
              <div className="pt-3 border-t border-[#EADFC7] flex flex-col gap-2">
                {user ? (
                  <div className="flex flex-col gap-2">
                    <div className="flex items-center justify-between gap-2 px-3 py-2 rounded-2xl bg-[#FFF3C4]/60 border border-[#EADFC7]">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span className="w-8 h-8 rounded-full bg-[#2B2410] text-[#F5B700] font-serif font-black text-xs flex items-center justify-center shrink-0">
                          {initials}
                        </span>
                        <span className="font-bold text-xs text-[#2B2410] truncate">
                          {user.name}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setMobileMenuOpen(false);
                          logout();
                        }}
                        className="inline-flex items-center gap-1 px-3 min-h-[44px] rounded-xl text-xs font-bold text-rose-700 hover:bg-rose-50 shrink-0"
                      >
                        <LogOut className="w-3.5 h-3.5" />
                        <span>Logout</span>
                      </button>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <Link
                        href="/account"
                        onClick={() => setMobileMenuOpen(false)}
                        className="flex items-center justify-center gap-1.5 min-h-[44px] rounded-2xl bg-white border border-[#EADFC7] text-xs font-bold text-[#2B2410]"
                      >
                        <User className="w-3.5 h-3.5" />
                        <span>Account</span>
                      </Link>
                      {user.role === "ADMIN" ? (
                        <Link
                          href="/admin"
                          onClick={() => setMobileMenuOpen(false)}
                          className="flex items-center justify-center gap-1.5 min-h-[44px] rounded-2xl bg-[#F5B700] text-xs font-black text-[#2B2410]"
                        >
                          <Shield className="w-3.5 h-3.5" />
                          <span>Admin</span>
                        </Link>
                      ) : (
                        <Link
                          href="/account/security"
                          onClick={() => setMobileMenuOpen(false)}
                          className="flex items-center justify-center gap-1.5 min-h-[44px] rounded-2xl bg-white border border-[#EADFC7] text-xs font-bold text-[#2B2410]"
                        >
                          <Shield className="w-3.5 h-3.5" />
                          <span>Security</span>
                        </Link>
                      )}
                    </div>
                  </div>
                ) : (
                  <div className="grid grid-cols-2 gap-2">
                    <Link
                      href="/login"
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex items-center justify-center gap-1.5 min-h-[44px] rounded-2xl bg-white border border-[#EADFC7] text-xs font-bold text-[#2B2410]"
                    >
                      <LogIn className="w-3.5 h-3.5" />
                      <span>Login</span>
                    </Link>
                    <Link
                      href="/signup"
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex items-center justify-center gap-1.5 min-h-[44px] rounded-2xl bg-[#F5B700] text-xs font-black text-[#2B2410]"
                    >
                      <span>Sign Up</span>
                    </Link>
                  </div>
                )}

                <Link
                  href="/#enquire"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full flex items-center justify-center gap-2 min-h-[44px] bg-[#2B2410] text-[#F5B700] font-bold rounded-2xl shadow-md hover:bg-[#1A1509] transition-colors"
                >
                  <Compass className="w-4 h-4" />
                  <span>Enquire Now</span>
                </Link>

                <a
                  href={telHref}
                  className="w-full flex items-center justify-center gap-2 min-h-[44px] border border-[#2B2410]/20 text-[#2B2410] text-xs font-bold rounded-2xl hover:bg-[#FFF3C4] transition-colors"
                >
                  <PhoneCall className="w-4 h-4 text-[#2B2410]" />
                  <span>Call Us: {settings.phoneDisplay}</span>
                </a>
              </div>
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </LazyMotion>
  );
}

