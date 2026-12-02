import React from "react";
import type { Metadata } from "next";
import {
  Users,
  Building2,
  GraduationCap,
  HeartHandshake,
} from "lucide-react";
import GroupToursForm from "@/components/GroupToursForm";

export const metadata: Metadata = {
  title: "Group Journeys & Corporate Offsites | VG Holidays",
  description:
    "Tailored extended family tours, corporate offsites, college reunions, and wedding guest transport across India.",
};

const groupTypes = [
  { id: "family", label: "Large Extended Family (10+ guests)", icon: Users },
  {
    id: "corporate",
    label: "Corporate Offsite / Team Retreat",
    icon: Building2,
  },
  { id: "alumni", label: "College / Alumni Reunion", icon: GraduationCap },
  {
    id: "wedding",
    label: "Destination Wedding Guest Travel",
    icon: HeartHandshake,
  },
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
  return (
    <div className="pt-24 sm:pt-28 pb-28 max-w-7xl mx-auto px-4 sm:px-8">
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
            <div
              key={s.step}
              className="p-5 rounded-2xl bg-white/10 border border-white/15 space-y-3"
            >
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

      <GroupToursForm />
    </div>
  );
}
