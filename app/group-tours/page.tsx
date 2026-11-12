"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import {
  Users,
  Building2,
  GraduationCap,
  HeartHandshake,
  CheckCircle2,
  Calendar,
  Send,
  MessageCircle,
  Phone,
  Mail,
  ShieldCheck,
  Compass,
  ArrowRight,
  Sparkles,
} from "lucide-react";

const groupEnquirySchema = z.object({
  contactName: z
    .string()
    .min(2, { message: "Please enter your full name (at least 2 characters)" }),
  phone: z
    .string()
    .regex(/^[6-9]\d{9}$/, {
      message: "Please enter a valid 10-digit Indian mobile number",
    }),
  email: z.string().email({ message: "Please enter a valid email address" }),
  companyOrOrg: z.string().optional(),
  groupType: z.string().min(1, { message: "Please select group type" }),
  groupSize: z.string().min(1, { message: "Please enter estimated group size" }),
  travelDates: z.string().min(1, { message: "Please enter tentative dates or month" }),
  isFlexible: z.boolean().default(false),
  destinationIdeas: z.string().min(2, { message: "Please mention preferred destinations or themes" }),
  budgetPerPerson: z.string().min(1, { message: "Please select budget per person" }),
  specialNeeds: z.string().optional(),
});

type GroupEnquiryData = z.infer<typeof groupEnquirySchema>;

const groupTypes = [
  { id: "family", label: "Large Extended Family (10+ guests)", icon: Users },
  { id: "corporate", label: "Corporate Offsite / Team Retreat", icon: Building2 },
  { id: "alumni", label: "College / Alumni Reunion", icon: GraduationCap },
  { id: "wedding", label: "Destination Wedding Guest Travel", icon: HeartHandshake },
];

const planningSteps = [
  {
    step: "01",
    title: "Requirement Brief",
    description:
      "Share your party size, tentative dates, destination ideas, and meal preferences. No deposit required at this stage.",
  },
  {
    step: "02",
    title: "Custom Circuit & Hotel Proposal",
    description:
      "We prepare a multi-option itinerary with verified hotels capable of group dining, conference rooms, and chartered transport.",
  },
  {
    step: "03",
    title: "Special Arrangements & Dietary Audit",
    description:
      "We confirm Pure Veg/Jain kitchen logistics, luggage logistics, and group team-building activities.",
  },
  {
    step: "04",
    title: "Dedicated On-Ground Coordinator",
    description:
      "A dedicated VG Holidays tour manager is assigned to coordinate smooth coach transit and express hotel check-ins.",
  },
];

export default function GroupToursPage() {
  const [isPrepared, setIsPrepared] = useState(false);
  const [whatsappUrl, setWhatsappUrl] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<GroupEnquiryData>({
    resolver: zodResolver(groupEnquirySchema),
    defaultValues: {
      groupType: "Large Extended Family (10+ guests)",
      budgetPerPerson: "₹15,000–₹25,000 per person",
      isFlexible: true,
    },
  });

  const onSubmit = (data: GroupEnquiryData) => {
    const businessNumber =
      process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "919876543210";

    let message = `*GROUP & CORPORATE TRIP ENQUIRY – VG HOLIDAYS*\n`;
    message += `━━━━━━━━━━━━━━━━━━\n`;
    message += `👤 *Organizer:* ${data.contactName}\n`;
    message += `📱 *Phone:* +91 ${data.phone}\n`;
    message += `✉️ *Email:* ${data.email}\n`;
    if (data.companyOrOrg) {
      message += `🏢 *Company / Organization:* ${data.companyOrOrg}\n`;
    }
    message += `👥 *Group Type:* ${data.groupType}\n`;
    message += `🔢 *Group Size:* ${data.groupSize} travellers\n`;
    message += `📅 *Dates:* ${data.travelDates} ${data.isFlexible ? "(Dates are flexible)" : "(Fixed dates)"}\n`;
    message += `📍 *Destination Ideas:* ${data.destinationIdeas}\n`;
    message += `💰 *Budget / Person:* ${data.budgetPerPerson}\n`;
    message += `📝 *Special Needs:* ${data.specialNeeds || "None specified"}\n`;
    message += `━━━━━━━━━━━━━━━━━━\n`;
    message += `_Sent from VG Holidays Group Planner_`;

    const encoded = encodeURIComponent(message);
    const url = `https://wa.me/${businessNumber}?text=${encoded}`;
    setWhatsappUrl(url);
    setIsPrepared(true);

    if (typeof window !== "undefined") {
      window.open(url, "_blank", "noopener,noreferrer");
    }
  };

  return (
    <div className="pt-24 sm:pt-28 pb-28 max-w-7xl mx-auto px-4 sm:px-8">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-14 sm:mb-20">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-cream text-[#2B2410] text-xs font-bold mb-4 border border-[#F5B700]/30 shadow-sm">
          <Building2 className="w-3.5 h-3.5 text-[#F5B700]" />
          <span>Tailored Group Journeys Across India</span>
        </div>
        <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-black text-[#2B2410] tracking-tight leading-[1.08]">
          Group Journeys & Corporate Offsites
        </h1>
        <p className="mt-4 text-brand-brown-muted text-sm sm:text-base leading-relaxed">
          From extended multigenerational family vacations to executive leadership offsites, college reunions, and destination wedding guest transport across India.
        </p>
      </div>

      {/* 4 Feature Type Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
        {groupTypes.map((gt) => {
          const Icon = gt.icon;
          return (
            <div
              key={gt.id}
              className="p-6 rounded-3xl bg-white border border-[#EADFC7] shadow-sm flex flex-col justify-between space-y-4"
            >
              <div className="w-12 h-12 rounded-2xl bg-brand-cream flex items-center justify-center text-[#2B2410]">
                <Icon className="w-6 h-6 text-[#2B2410]" />
              </div>
              <h3 className="font-serif font-bold text-lg text-[#2B2410]">
                {gt.label}
              </h3>
              <p className="text-xs text-brand-brown-muted leading-relaxed">
                Private buses or SUV convoys, synchronized check-ins, custom pure veg buffets, and private sightseeing schedules.
              </p>
            </div>
          );
        })}
      </div>

      {/* How Group Planning Works Section */}
      <div className="bg-[#2B2410] text-white rounded-3xl sm:rounded-[36px] p-8 sm:p-12 mb-16 border-2 border-[#F5B700]">
        <div className="max-w-2xl mb-10">
          <span className="text-xs font-black uppercase tracking-widest text-[#F5B700] block mb-2">
            Non-Invented Transparent Process
          </span>
          <h2 className="font-serif text-2xl sm:text-4xl font-black text-white">
            How Our Group Planning Works
          </h2>
          <p className="text-xs sm:text-sm text-white/70 mt-2">
            No automated guesswork. We partner directly with verified hotels and verified charter bus operators across India.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {planningSteps.map((s) => (
            <div key={s.step} className="p-5 rounded-2xl bg-white/10 border border-white/15 space-y-3">
              <span className="font-serif font-black text-2xl text-[#F5B700]">
                {s.step}
              </span>
              <h4 className="font-serif font-bold text-base text-white">
                {s.title}
              </h4>
              <p className="text-xs text-white/70 leading-relaxed">
                {s.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Enquiry Form Section */}
      <div className="bg-white rounded-3xl sm:rounded-[36px] border border-[#EADFC7] shadow-xl p-6 sm:p-10 lg:p-12 max-w-4xl mx-auto">
        <div className="text-center max-w-xl mx-auto mb-8">
          <span className="text-[11px] font-bold uppercase tracking-wider text-brand-brown-muted block mb-1">
            Fast Response Desk
          </span>
          <h3 className="font-serif font-black text-2xl sm:text-3xl text-[#2B2410]">
            Request a Group Proposal
          </h3>
          <p className="text-xs sm:text-sm text-brand-brown-muted mt-1">
            Fill out your preliminary requirements. We format a complete brief for direct consultation via WhatsApp.
          </p>
        </div>

        {isPrepared ? (
          <div className="p-8 rounded-2xl bg-brand-bg border border-[#EADFC7] text-center space-y-4">
            <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-7 h-7" />
            </div>
            <h4 className="font-serif font-black text-xl text-[#2B2410]">
              WhatsApp Enquiry Prepared!
            </h4>
            <p className="text-xs text-brand-brown-muted max-w-md mx-auto leading-relaxed">
              Your group travel brief has been compiled. Please click below to send the message to our group coordinators. We respond within business hours with verified options.
            </p>
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#25D366] text-white font-bold text-xs shadow-md"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Open WhatsApp Chat</span>
              </a>
              <button
                type="button"
                onClick={() => {
                  setIsPrepared(false);
                  reset();
                }}
                className="px-5 py-3 rounded-full bg-white border border-[#EADFC7] text-xs font-bold text-[#2B2410]"
              >
                Submit Another Request
              </button>
            </div>
            <p className="text-[10px] text-brand-brown-muted/70 pt-2 italic">
              Notice: Opening WhatsApp does not confirm your booking. All group bookings are subject to contract verification and hotel room blocking.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {/* Organizer Name */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#2B2410] mb-1.5">
                  Organizer Full Name *
                </label>
                <input
                  type="text"
                  placeholder="e.g. Anand Sharma"
                  {...register("contactName")}
                  className={`w-full bg-brand-bg border rounded-2xl p-3 text-sm text-[#2B2410] focus:ring-2 focus:ring-[#F5B700] ${
                    errors.contactName ? "border-rose-500" : "border-[#EADFC7]"
                  }`}
                />
                {errors.contactName && (
                  <p className="text-[11px] text-rose-500 mt-1">{errors.contactName.message}</p>
                )}
              </div>

              {/* Mobile Number */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#2B2410] mb-1.5">
                  Indian Mobile Number *
                </label>
                <div className="relative">
                  <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-xs font-bold text-brand-brown-muted">
                    +91
                  </span>
                  <input
                    type="tel"
                    maxLength={10}
                    placeholder="98765 43210"
                    {...register("phone")}
                    className={`w-full pl-12 bg-brand-bg border rounded-2xl p-3 text-sm text-[#2B2410] focus:ring-2 focus:ring-[#F5B700] ${
                      errors.phone ? "border-rose-500" : "border-[#EADFC7]"
                    }`}
                  />
                </div>
                {errors.phone && (
                  <p className="text-[11px] text-rose-500 mt-1">{errors.phone.message}</p>
                )}
              </div>

              {/* Email */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#2B2410] mb-1.5">
                  Work / Personal Email *
                </label>
                <input
                  type="email"
                  placeholder="name@company.com"
                  {...register("email")}
                  className={`w-full bg-brand-bg border rounded-2xl p-3 text-sm text-[#2B2410] focus:ring-2 focus:ring-[#F5B700] ${
                    errors.email ? "border-rose-500" : "border-[#EADFC7]"
                  }`}
                />
                {errors.email && (
                  <p className="text-[11px] text-rose-500 mt-1">{errors.email.message}</p>
                )}
              </div>

              {/* Company / Group Name */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#2B2410] mb-1.5">
                  Organization / Family Group Name (Optional)
                </label>
                <input
                  type="text"
                  placeholder="e.g. Infosys Cloud Team / Sharma Family"
                  {...register("companyOrOrg")}
                  className="w-full bg-brand-bg border border-[#EADFC7] rounded-2xl p-3 text-sm text-[#2B2410] focus:ring-2 focus:ring-[#F5B700]"
                />
              </div>

              {/* Group Type */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#2B2410] mb-1.5">
                  Group Category *
                </label>
                <select
                  {...register("groupType")}
                  className="w-full bg-brand-bg border border-[#EADFC7] rounded-2xl p-3 text-sm font-semibold text-[#2B2410] focus:ring-2 focus:ring-[#F5B700]"
                >
                  <option value="Large Extended Family (10+ guests)">Extended Family Holiday (10+ guests)</option>
                  <option value="Corporate Offsite / Team Retreat">Corporate Offsite / Conference</option>
                  <option value="College / Alumni Reunion">College / School Reunion</option>
                  <option value="Destination Wedding Guest Travel">Destination Wedding Guest Transit</option>
                </select>
              </div>

              {/* Estimated Group Size */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#2B2410] mb-1.5">
                  Number of Guests / Travellers *
                </label>
                <input
                  type="text"
                  placeholder="e.g. 15 to 20 adults, 4 kids"
                  {...register("groupSize")}
                  className={`w-full bg-brand-bg border rounded-2xl p-3 text-sm text-[#2B2410] focus:ring-2 focus:ring-[#F5B700] ${
                    errors.groupSize ? "border-rose-500" : "border-[#EADFC7]"
                  }`}
                />
                {errors.groupSize && (
                  <p className="text-[11px] text-rose-500 mt-1">{errors.groupSize.message}</p>
                )}
              </div>

              {/* Planned Dates */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#2B2410] mb-1.5">
                  Target Travel Dates / Month *
                </label>
                <input
                  type="text"
                  placeholder="e.g. Mid November or Diwali Week"
                  {...register("travelDates")}
                  className={`w-full bg-brand-bg border rounded-2xl p-3 text-sm text-[#2B2410] focus:ring-2 focus:ring-[#F5B700] ${
                    errors.travelDates ? "border-rose-500" : "border-[#EADFC7]"
                  }`}
                />
                {errors.travelDates && (
                  <p className="text-[11px] text-rose-500 mt-1">{errors.travelDates.message}</p>
                )}
                <div className="flex items-center gap-2 mt-2">
                  <input
                    type="checkbox"
                    id="flexible-dates"
                    {...register("isFlexible")}
                    className="accent-[#F5B700] w-4 h-4 rounded"
                  />
                  <label htmlFor="flexible-dates" className="text-xs text-brand-brown-muted font-medium">
                    Our travel dates are flexible by a few days
                  </label>
                </div>
              </div>

              {/* Budget Range */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#2B2410] mb-1.5">
                  Budget per Person *
                </label>
                <select
                  {...register("budgetPerPerson")}
                  className="w-full bg-brand-bg border border-[#EADFC7] rounded-2xl p-3 text-sm font-semibold text-[#2B2410] focus:ring-2 focus:ring-[#F5B700]"
                >
                  <option value="Below ₹12,000 per person">Below ₹12,000 per person</option>
                  <option value="₹12,000–₹20,000 per person">₹12,000 – ₹20,000 per person</option>
                  <option value="₹20,000–₹35,000 per person">₹20,000 – ₹35,000 per person</option>
                  <option value="Above ₹35,000 per person (Luxury)">Above ₹35,000 per person (Luxury)</option>
                </select>
              </div>
            </div>

            {/* Destination Ideas */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#2B2410] mb-1.5">
                Preferred Destination Ideas or Regions *
              </label>
              <input
                type="text"
                placeholder="e.g. Goa beach resort, Manali snow mountains, Udaipur palace stay..."
                {...register("destinationIdeas")}
                className={`w-full bg-brand-bg border rounded-2xl p-3 text-sm text-[#2B2410] focus:ring-2 focus:ring-[#F5B700] ${
                  errors.destinationIdeas ? "border-rose-500" : "border-[#EADFC7]"
                }`}
              />
              {errors.destinationIdeas && (
                <p className="text-[11px] text-rose-500 mt-1">{errors.destinationIdeas.message}</p>
              )}
            </div>

            {/* Special Needs */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#2B2410] mb-1.5">
                Special Dietary or Event Requirements (Optional)
              </label>
              <textarea
                rows={3}
                placeholder="e.g. Strictly Pure Vegetarian and Jain food required, need a conference room for 4 hours, elderly wheelchair assistance, DJ night..."
                {...register("specialNeeds")}
                className="w-full bg-brand-bg border border-[#EADFC7] rounded-2xl p-3 text-sm text-[#2B2410] focus:ring-2 focus:ring-[#F5B700]"
              />
            </div>

            {/* Submit Action */}
            <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-[#EADFC7]">
              <div className="flex items-center gap-2 text-xs text-brand-brown-muted">
                <ShieldCheck className="w-4 h-4 text-[#F5B700]" />
                <span>Zero spam guarantee. Custom quotations sent directly to you.</span>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-[#F5B700] text-[#2B2410] font-black text-sm shadow-md hover:bg-[#2B2410] hover:text-[#F5B700] transition-colors"
              >
                <span>Format & Send WhatsApp Group Brief</span>
                <Send className="w-4 h-4" />
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
