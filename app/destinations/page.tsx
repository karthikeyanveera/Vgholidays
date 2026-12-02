import React from "react";
import type { Metadata } from "next";
import { Compass } from "lucide-react";
import { destinations } from "@/data/destinations";
import CustomPlanCta from "@/components/packages/CustomPlanCta";
import DestinationsCatalogClient from "@/components/destinations/DestinationsCatalogClient";

export const metadata: Metadata = {
  title: "India Destinations Directory | VG Holidays",
  description:
    "Explore verified Indian destinations across North India, Rajasthan, South India, East & North-East, Beaches, and Sabarimala pilgrimage routes.",
};

export default function DestinationsPage() {
  return (
    <div className="pt-24 sm:pt-28 pb-28 max-w-7xl mx-auto px-4 sm:px-8">
      <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-cream text-[#2B2410] text-xs font-bold mb-4 border border-[#F5B700]/30 shadow-sm">
          <Compass className="w-3.5 h-3.5 text-[#F5B700]" />
          <span>India Destination Directory • {destinations.length} Verified Spots</span>
        </div>
        <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-black text-[#2B2410] tracking-tight leading-[1.08]">
          Where would you like to wander?
        </h1>
        <p className="mt-3 text-brand-brown-muted text-xs sm:text-base leading-relaxed">
          From the soaring snowy crests of the Himalayas and sacred Sahyadri shrines to the golden dunes of Rajasthan and the coral atolls of Andaman.
        </p>
      </div>

      <DestinationsCatalogClient destinations={destinations} />

      <CustomPlanCta />
    </div>
  );
}
