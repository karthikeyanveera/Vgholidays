"use client";

import React from "react";
import Link from "next/link";
import {
  Phone,
  Mail,
  MapPin,
  MessageCircle,
  Instagram,
  Facebook,
  Youtube,
} from "lucide-react";
import { useSiteConfig } from "@/context/SiteConfigContext";

export default function Footer() {
  const { settings, getWhatsAppLink } = useSiteConfig();
  const currentYear = new Date().getFullYear();
  const telDigits = settings.whatsappNumber.replace(/\D/g, "");
  const telHref = `tel:+${telDigits}`;

  return (
    <footer className="bg-[#1C170A] text-white pt-16 sm:pt-20 pb-12 border-t border-brand-yellow/30">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12 pb-16 border-b border-white/10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <Link href="/" className="inline-flex items-center gap-2.5 group">
              <div className="w-10 h-10 rounded-full bg-brand-yellow flex items-center justify-center text-brand-brown font-serif font-black text-xl shadow-md">
                VG
              </div>
              <div className="flex flex-col">
                <span className="font-serif font-black tracking-tight text-xl text-white">
                  VG <span className="text-brand-yellow font-normal">Holidays</span>
                </span>
                <span className="text-[10px] tracking-widest uppercase text-brand-cream/70 font-medium">
                  Journeys Across India
                </span>
              </div>
            </Link>

            <p className="text-xs sm:text-sm text-white/70 leading-relaxed font-light">
              {settings.footerDescription}
            </p>

            <div className="flex items-center gap-3 pt-2">
              {settings.instagramUrl && (
                <a
                  href={settings.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full bg-white/10 hover:bg-brand-yellow hover:text-brand-brown text-white flex items-center justify-center transition-colors"
                  aria-label="Instagram"
                >
                  <Instagram className="w-4 h-4" />
                </a>
              )}
              {settings.facebookUrl && (
                <a
                  href={settings.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full bg-white/10 hover:bg-brand-yellow hover:text-brand-brown text-white flex items-center justify-center transition-colors"
                  aria-label="Facebook"
                >
                  <Facebook className="w-4 h-4" />
                </a>
              )}
              {settings.youtubeUrl && (
                <a
                  href={settings.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full bg-white/10 hover:bg-brand-yellow hover:text-brand-brown text-white flex items-center justify-center transition-colors"
                  aria-label="YouTube"
                >
                  <Youtube className="w-4 h-4" />
                </a>
              )}
              <a
                href={getWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-brand-yellow hover:text-brand-brown text-white flex items-center justify-center transition-colors"
                aria-label="WhatsApp"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="font-serif font-bold text-sm uppercase tracking-wider text-brand-yellow">
              Quick Links
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm text-white/75">
              <li>
                <Link href="/" className="hover:text-brand-yellow transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/destinations" className="hover:text-brand-yellow transition-colors">
                  Destinations
                </Link>
              </li>
              <li>
                <Link href="/packages" className="hover:text-brand-yellow transition-colors">
                  Tour Packages
                </Link>
              </li>
              <li>
                <Link href="/#themes" className="hover:text-brand-yellow transition-colors">
                  Travel Themes
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-brand-yellow transition-colors">
                  About VG Holidays
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-brand-yellow transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Top Destinations */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="font-serif font-bold text-sm uppercase tracking-wider text-brand-yellow">
              Popular Circuits
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm text-white/75">
              <li>
                <Link href="/packages/manali-escape" prefetch={false} className="hover:text-brand-yellow transition-colors flex items-center justify-between">
                  <span>Manali Snow & Valleys</span>
                  <span className="text-[10px] text-white/40">Himachal</span>
                </Link>
              </li>
              <li>
                <Link href="/packages/kashmir-valley-tour" prefetch={false} className="hover:text-brand-yellow transition-colors flex items-center justify-between">
                  <span>Kashmir Dal Lake & Gulmarg</span>
                  <span className="text-[10px] text-white/40">Kashmir</span>
                </Link>
              </li>
              <li>
                <Link href="/packages/kerala-backwater-experience" prefetch={false} className="hover:text-brand-yellow transition-colors flex items-center justify-between">
                  <span>Kerala Houseboats & Munnar</span>
                  <span className="text-[10px] text-white/40">Kerala</span>
                </Link>
              </li>
              <li>
                <Link href="/packages/jaipur-heritage-tour" prefetch={false} className="hover:text-brand-yellow transition-colors flex items-center justify-between">
                  <span>Jaipur Royal Heritage</span>
                  <span className="text-[10px] text-white/40">Rajasthan</span>
                </Link>
              </li>
              <li>
                <Link href="/packages/andaman-island-escape" prefetch={false} className="hover:text-brand-yellow transition-colors flex items-center justify-between">
                  <span>Andaman Radhanagar Beach</span>
                  <span className="text-[10px] text-white/40">Islands</span>
                </Link>
              </li>
              <li>
                <Link href="/packages/ladakh-adventure" prefetch={false} className="hover:text-brand-yellow transition-colors flex items-center justify-between">
                  <span>Ladakh & Pangong Tso</span>
                  <span className="text-[10px] text-white/40">Ladakh</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="font-serif font-bold text-sm uppercase tracking-wider text-brand-yellow">
              Contact & Desk
            </h4>
            <div className="space-y-3 text-xs sm:text-sm text-white/80">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-brand-yellow shrink-0 mt-0.5" />
                <span>{settings.address}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-brand-yellow shrink-0" />
                <a href={telHref} className="hover:text-brand-yellow">
                  {settings.phoneDisplay}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-brand-yellow shrink-0" />
                <a
                  href={`mailto:${settings.contactEmail}`}
                  className="hover:text-brand-yellow"
                >
                  {settings.contactEmail}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <MessageCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>{settings.workingHours}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Legal */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/50">
          <p>© {currentYear} {settings.copyrightText}</p>
          <div className="flex items-center gap-6">
            <Link href="/about" className="hover:text-white transition-colors">
              About
            </Link>
            <Link href="/contact" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link href="/contact" className="hover:text-white transition-colors">
              Terms & Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

