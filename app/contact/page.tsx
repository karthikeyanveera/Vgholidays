import React from "react";
import EnquiryForm from "@/components/EnquiryForm";
import ContactShareExperienceButton from "@/components/ContactShareExperienceButton";
import { Phone, Mail, MapPin, MessageCircle, Clock, Sparkles } from "lucide-react";
import { Metadata } from "next";
import { getSiteSettings } from "@/lib/site-db";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Contact Us | VG Holidays – Get in Touch for Custom Indian Tours",
  description:
    "Contact the VG Holidays travel desk. Call, email, or chat with our Indian holiday coordinators directly on WhatsApp for tailored tour packages and quotations.",
};

export default async function ContactPage() {
  const settings = await getSiteSettings();
  const digits = settings.whatsappNumber.replace(/\D/g, "");
  const telHref = `tel:+${digits}`;
  const whatsappUrl = `https://wa.me/${digits}?text=${encodeURIComponent(
    settings.defaultEnquiryMessage || "Hello VG Holidays!"
  )}`;

  return (
    <div className="pt-28 pb-20 max-w-7xl mx-auto px-4 sm:px-8">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-14 sm:mb-18">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-brand-cream text-brand-brown text-xs font-semibold mb-3 border border-brand-yellow/30">
          <Sparkles className="w-3.5 h-3.5 text-brand-yellow" />
          <span>We&apos;re Here to Help</span>
        </div>
        <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-black text-brand-brown tracking-tight">
          Let’s start planning your trip.
        </h1>
        <p className="mt-3 text-brand-brown-muted text-sm sm:text-base leading-relaxed">
          Have questions about an upcoming holiday, need a custom itinerary, or want to check hotel availability? Reach out to our travel specialists anytime.
        </p>
      </div>

      {/* 4 Contact Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
        {/* Phone */}
        <div className="bg-white rounded-3xl border border-[#EADFC7] p-6 shadow-sm flex flex-col justify-between">
          <div>
            <div className="w-12 h-12 rounded-2xl bg-brand-cream flex items-center justify-center text-brand-brown mb-4">
              <Phone className="w-5 h-5 text-brand-brown" />
            </div>
            <h3 className="font-serif font-bold text-lg text-brand-brown">
              Call Our Desk
            </h3>
            <p className="text-xs text-brand-brown-muted mt-1">
              Speak directly with a holiday consultant
            </p>
          </div>
          <div className="mt-6 pt-4 border-t border-[#EADFC7]">
            <a
              href={telHref}
              className="font-bold text-sm text-brand-brown hover:text-brand-yellow-hover"
            >
              {settings.phoneDisplay}
            </a>
          </div>
        </div>

        {/* WhatsApp */}
        <div className="bg-white rounded-3xl border border-[#EADFC7] p-6 shadow-sm flex flex-col justify-between">
          <div>
            <div className="w-12 h-12 rounded-2xl bg-emerald-50 flex items-center justify-center text-emerald-600 mb-4">
              <MessageCircle className="w-5 h-5 text-emerald-600" />
            </div>
            <h3 className="font-serif font-bold text-lg text-brand-brown">
              WhatsApp Chat
            </h3>
            <p className="text-xs text-brand-brown-muted mt-1">
              Instant responses & itinerary sharing
            </p>
          </div>
          <div className="mt-6 pt-4 border-t border-[#EADFC7]">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-sm text-emerald-600 hover:text-emerald-700"
            >
              Chat on WhatsApp →
            </a>
          </div>
        </div>

        {/* Email */}
        <div className="bg-white rounded-3xl border border-[#EADFC7] p-6 shadow-sm flex flex-col justify-between">
          <div>
            <div className="w-12 h-12 rounded-2xl bg-brand-cream flex items-center justify-center text-brand-brown mb-4">
              <Mail className="w-5 h-5 text-brand-brown" />
            </div>
            <h3 className="font-serif font-bold text-lg text-brand-brown">
              Email Enquiries
            </h3>
            <p className="text-xs text-brand-brown-muted mt-1">
              Send us corporate or group briefs
            </p>
          </div>
          <div className="mt-6 pt-4 border-t border-[#EADFC7]">
            <a
              href={`mailto:${settings.contactEmail}`}
              className="font-bold text-sm text-brand-brown hover:text-brand-yellow-hover"
            >
              {settings.contactEmail}
            </a>
          </div>
        </div>

        {/* Office Hours */}
        <div className="bg-white rounded-3xl border border-[#EADFC7] p-6 shadow-sm flex flex-col justify-between">
          <div>
            <div className="w-12 h-12 rounded-2xl bg-brand-cream flex items-center justify-center text-brand-brown mb-4">
              <Clock className="w-5 h-5 text-brand-brown" />
            </div>
            <h3 className="font-serif font-bold text-lg text-brand-brown">
              Operating Hours
            </h3>
            <p className="text-xs text-brand-brown-muted mt-1">
              {settings.workingHours}
            </p>
          </div>
          <div className="mt-6 pt-4 border-t border-[#EADFC7] text-xs font-semibold text-brand-brown">
            Sunday on WhatsApp Standby
          </div>
        </div>
      </div>

      {/* Address Banner */}
      <div className="bg-brand-sand border border-[#EADFC7] rounded-3xl p-6 sm:p-8 mb-16 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-start gap-4">
          <div className="w-10 h-10 rounded-full bg-brand-yellow flex items-center justify-center text-brand-brown shrink-0 mt-0.5">
            <MapPin className="w-5 h-5" />
          </div>
          <div>
            <h4 className="font-serif font-bold text-base text-brand-brown">
              Head Office Address
            </h4>
            <p className="text-xs sm:text-sm text-brand-brown-muted mt-0.5">
              {settings.address}
            </p>
          </div>
        </div>

        <span className="text-xs font-semibold text-brand-brown/70 bg-white px-3.5 py-1.5 rounded-full border border-[#EADFC7]">
          Registered Travel Agency in India
        </span>
      </div>

      {/* Share Your Experience Section */}
      <ContactShareExperienceButton />

      {/* Embedded Enquiry Form */}
      <EnquiryForm />
    </div>
  );
}

