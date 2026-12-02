"use client";

import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import {
  CheckCircle2,
  Send,
  MessageCircle,
  ShieldCheck,
  AlertCircle,
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { useSiteConfig } from "@/context/SiteConfigContext";

const groupEnquirySchema = z.object({
  contactName: z
    .string()
    .trim()
    .min(2, { message: "Please enter your full name (at least 2 characters)" })
    .max(100),
  phone: z
    .string()
    .trim()
    .max(20)
    .regex(/^[6-9]\d{9}$/, {
      message: "Please enter a valid 10-digit Indian mobile number",
    }),
  email: z.string().trim().email({ message: "Please enter a valid email address" }).max(160),
  companyOrOrg: z.string().trim().max(150).optional(),
  groupType: z.string().trim().min(1, { message: "Please select group type" }).max(80),
  groupSize: z.string().trim().min(1, { message: "Please enter estimated group size" }).max(60),
  travelDates: z.string().trim().min(1, { message: "Please enter tentative dates or month" }).max(100),
  isFlexible: z.boolean().default(false),
  destinationIdeas: z.string().trim().min(2, { message: "Please mention preferred destinations or themes" }).max(300),
  budgetPerPerson: z.string().trim().min(1, { message: "Please select budget per person" }).max(100),
  specialNeeds: z.string().trim().max(2000).optional(),
});

type GroupEnquiryData = z.infer<typeof groupEnquirySchema>;

export default function GroupToursForm() {
  const { user, requireAuth, showToast } = useAuth();
  const { getWhatsAppLink } = useSiteConfig();
  const [isPrepared, setIsPrepared] = useState(false);
  const [whatsappUrl, setWhatsappUrl] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    setValue,
    watch,
  } = useForm<GroupEnquiryData>({
    resolver: zodResolver(groupEnquirySchema),
    defaultValues: {
      groupType: "Large Extended Family (10+ guests)",
      budgetPerPerson: "₹15,000–₹25,000 per person",
      isFlexible: true,
    },
  });

  useEffect(() => {
    if (!user) return;
    if (!watch("contactName") && user.name) {
      setValue("contactName", user.name);
    }
    if (!watch("phone") && user.phone) {
      setValue("phone", user.phone);
    }
  }, [user, setValue, watch]);

  const onSubmit = (data: GroupEnquiryData) => {
    setSubmitError(null);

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

    const url = getWhatsAppLink(message);

    requireAuth(
      {
        type: "group_tour",
        label: "submit a group tour proposal",
      },
      async () => {
        setSubmitting(true);
        setSubmitError(null);
        try {
          const res = await fetch("/api/enquiries", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              name: data.contactName,
              phone: data.phone,
              email: data.email,
              destination: data.destinationIdeas,
              travelDate: data.travelDates,
              travellers: String(data.groupSize),
              travelType: data.groupType,
              budget: data.budgetPerPerson,
              source: "GROUP_TOUR",
              message,
            }),
          });
          const resData = (await res.json().catch(() => ({}))) as {
            error?: string;
          };
          if (!res.ok) {
            setSubmitError(
              resData.error || "Could not save your group request. Please try again."
            );
            showToast(resData.error || "Failed to save group enquiry.", "error");
            setSubmitting(false);
            return;
          }
          setWhatsappUrl(url);
          setIsPrepared(true);
          showToast("Group enquiry saved! Opening WhatsApp...", "success");
          window.open(url, "_blank", "noopener,noreferrer");
        } catch {
          setSubmitError(
            "Network error while saving your group enquiry. Please retry."
          );
        } finally {
          setSubmitting(false);
        }
      }
    );
  };

  return (
    <div className="bg-white rounded-3xl sm:rounded-[36px] border border-[#EADFC7] shadow-xl p-6 sm:p-10 lg:p-12 max-w-4xl mx-auto">
      <div className="text-center max-w-xl mx-auto mb-8">
        <span className="text-[11px] font-bold uppercase tracking-wider text-brand-brown-muted block mb-1">
          Fast Response Desk
        </span>
        <h3 className="font-serif font-black text-2xl sm:text-3xl text-[#2B2410]">
          Request a Group Proposal
        </h3>
        <p className="text-xs sm:text-sm text-brand-brown-muted mt-1">
          Fill out your preliminary requirements. We compile your brief and connect directly via WhatsApp.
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
            Your group travel brief has been saved and compiled. Please click below to send the message to our group coordinators. We respond within business hours with verified options.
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
                <p className="text-[11px] text-rose-500 mt-1">
                  {errors.contactName.message}
                </p>
              )}
            </div>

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
                <p className="text-[11px] text-rose-500 mt-1">
                  {errors.phone.message}
                </p>
              )}
            </div>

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
                <p className="text-[11px] text-rose-500 mt-1">
                  {errors.email.message}
                </p>
              )}
            </div>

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

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#2B2410] mb-1.5">
                Group Category *
              </label>
              <select
                {...register("groupType")}
                className="w-full bg-brand-bg border border-[#EADFC7] rounded-2xl p-3 text-sm font-semibold text-[#2B2410] focus:ring-2 focus:ring-[#F5B700]"
              >
                <option value="Large Extended Family (10+ guests)">
                  Extended Family Holiday (10+ guests)
                </option>
                <option value="Corporate Offsite / Team Retreat">
                  Corporate Offsite / Conference
                </option>
                <option value="College / Alumni Reunion">
                  College / School Reunion
                </option>
                <option value="Destination Wedding Guest Travel">
                  Destination Wedding Guest Transit
                </option>
              </select>
            </div>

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
                <p className="text-[11px] text-rose-500 mt-1">
                  {errors.groupSize.message}
                </p>
              )}
            </div>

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
                <p className="text-[11px] text-rose-500 mt-1">
                  {errors.travelDates.message}
                </p>
              )}
              <div className="flex items-center gap-2 mt-2">
                <input
                  type="checkbox"
                  id="flexible-dates"
                  {...register("isFlexible")}
                  className="accent-[#F5B700] w-4 h-4 rounded"
                />
                <label
                  htmlFor="flexible-dates"
                  className="text-xs text-brand-brown-muted font-medium"
                >
                  Our travel dates are flexible by a few days
                </label>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#2B2410] mb-1.5">
                Budget per Person *
              </label>
              <select
                {...register("budgetPerPerson")}
                className="w-full bg-brand-bg border border-[#EADFC7] rounded-2xl p-3 text-sm font-semibold text-[#2B2410] focus:ring-2 focus:ring-[#F5B700]"
              >
                <option value="Below ₹12,000 per person">
                  Below ₹12,000 per person
                </option>
                <option value="₹12,000–₹20,000 per person">
                  ₹12,000 – ₹20,000 per person
                </option>
                <option value="₹15,000–₹25,000 per person">
                  ₹15,000 – ₹25,000 per person
                </option>
                <option value="₹20,000–₹35,000 per person">
                  ₹20,000 – ₹35,000 per person
                </option>
                <option value="Above ₹35,000 per person (Luxury)">
                  Above ₹35,000 per person (Luxury)
                </option>
              </select>
            </div>
          </div>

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
              <p className="text-[11px] text-rose-500 mt-1">
                {errors.destinationIdeas.message}
              </p>
            )}
          </div>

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

          {submitError && (
            <div
              role="alert"
              className="p-3.5 rounded-2xl bg-rose-50 border border-rose-200 text-xs text-rose-700 flex items-center gap-2"
            >
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{submitError}</span>
            </div>
          )}

          <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-[#EADFC7]">
            <div className="flex items-center gap-2 text-xs text-brand-brown-muted">
              <ShieldCheck className="w-4 h-4 text-[#F5B700]" />
              <span>
                Zero spam guarantee. Custom quotations sent directly to you.
              </span>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-[#F5B700] text-[#2B2410] font-black text-sm shadow-md hover:bg-[#2B2410] hover:text-[#F5B700] transition-colors disabled:opacity-70"
            >
              <span>
                {submitting
                  ? "Saving Group Brief..."
                  : "Format & Send WhatsApp Group Brief"}
              </span>
              <Send className="w-4 h-4" />
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
