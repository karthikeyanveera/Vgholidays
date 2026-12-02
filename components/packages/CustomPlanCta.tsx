import React from "react";
import { Compass } from "lucide-react";
import CustomPlanWhatsAppButton from "@/components/packages/CustomPlanWhatsAppButton";

export default function CustomPlanCta() {
  return (
    <section className="my-16 bg-[#2B2410] text-white rounded-3xl sm:rounded-[36px] p-8 sm:p-12 border border-[#F5B700]/30 shadow-2xl relative overflow-hidden">
      <div className="relative z-10 max-w-3xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-[#F5B700] text-xs font-bold mb-3 border border-[#F5B700]/30">
            <Compass className="w-3.5 h-3.5" />
            <span>Tailor-Made Tour Planning</span>
          </div>

          <h3 className="font-serif text-2xl sm:text-4xl font-black text-white leading-tight">
            Can’t find what you want? Let us plan it.
          </h3>

          <p className="mt-2 text-xs sm:text-sm text-white/75 font-light leading-relaxed">
            Tell our Indian holiday specialists which places you wish to explore. We’ll curate a day-by-day customized route with transparent pricing in under 24 hours.
          </p>
        </div>

        <CustomPlanWhatsAppButton />
      </div>
    </section>
  );
}
