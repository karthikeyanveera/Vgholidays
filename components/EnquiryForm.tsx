"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import {
  Send,
  MessageCircle,
  CheckCircle2,
  Calendar,
  Users,
  Compass,
  Wallet,
  Phone,
  Mail,
  User,
  Sparkles,
  ExternalLink,
} from "lucide-react";
import { destinations } from "@/data/destinations";

const enquirySchema = z.object({
  fullName: z
    .string()
    .min(2, { message: "Please enter your full name (at least 2 characters)" }),
  phone: z
    .string()
    .regex(/^[6-9]\d{9}$/, {
      message: "Please enter a valid 10-digit Indian mobile number (starting with 6-9)",
    }),
  email: z.string().email({ message: "Please enter a valid email address" }),
  destination: z.string().min(1, { message: "Please select a destination" }),
  travelDate: z.string().min(1, { message: "Please select your planned travel date" }),
  travellers: z.string().min(1, { message: "Please enter number of travellers" }),
  travelType: z.string().min(1, { message: "Please select travel type" }),
  budget: z.string().min(1, { message: "Please select budget range" }),
  requirements: z.string().optional(),
});

type EnquiryFormData = z.infer<typeof enquirySchema>;

interface EnquiryFormProps {
  defaultDestination?: string;
}

export default function EnquiryForm({ defaultDestination }: EnquiryFormProps) {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [generatedWhatsAppUrl, setGeneratedWhatsAppUrl] = useState<string>("");
  const [submitting, setSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<EnquiryFormData>({
    resolver: zodResolver(enquirySchema),
    defaultValues: {
      destination: defaultDestination || "Manali",
      travelType: "Family",
      budget: "₹20,000–₹40,000 per person",
      travellers: "2",
    },
  });

  const onSubmit = async (data: EnquiryFormData) => {
    setSubmitting(true);

    const businessNumber =
      process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "919876543210";

    // Format neat WhatsApp enquiry message
    const message = `*NEW TRIP ENQUIRY – VG HOLIDAYS*
━━━━━━━━━━━━━━━━━━
👤 *Name:* ${data.fullName}
📱 *Phone:* +91 ${data.phone}
✉️ *Email:* ${data.email}
📍 *Destination:* ${data.destination}
📅 *Travel Date:* ${data.travelDate}
👥 *Travellers:* ${data.travellers}
🎯 *Travel Type:* ${data.travelType}
💰 *Budget:* ${data.budget}
📝 *Special Notes:* ${data.requirements || "None specified"}
━━━━━━━━━━━━━━━━━━
_Sent via VG Holidays Travel Planner_`;

    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${businessNumber}?text=${encodedMessage}`;

    // Simulate short processing step
    setTimeout(() => {
      setGeneratedWhatsAppUrl(whatsappUrl);
      setIsSubmitted(true);
      setSubmitting(false);

      // Open WhatsApp in a new tab
      if (typeof window !== "undefined") {
        window.open(whatsappUrl, "_blank", "noopener,noreferrer");
      }
    }, 400);
  };

  const handleResetForm = () => {
    setIsSubmitted(false);
    reset();
  };

  return (
    <section id="enquire" className="py-20 sm:py-28 px-4 sm:px-8 max-w-7xl mx-auto">
      <div className="bg-white rounded-3xl sm:rounded-[36px] border border-[#EADFC7] shadow-xl overflow-hidden p-6 sm:p-10 lg:p-14">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="font-serif font-black text-xs text-[#2B2410]/50 tracking-widest section-badge">
              12 — INITIATE
            </span>
            <div className="w-8 h-px bg-[#EADFC7]" />
            <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-brand-cream text-[#2B2410] text-[11px] font-bold border border-brand-yellow/30">
              <Sparkles className="w-3 h-3 text-brand-yellow" />
              <span>Fast WhatsApp Concierge</span>
            </div>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-black text-brand-brown tracking-tight">
            Your next journey starts here.
          </h2>
          <p className="mt-2 text-brand-brown-muted text-xs sm:text-sm leading-relaxed">
            Fill in your preferred travel details below. We instantly prepare a complete WhatsApp enquiry to connect you with our Indian tour specialists.
          </p>
        </div>

        {isSubmitted ? (
          /* Thank You & Follow Up Card */
          <div className="max-w-xl mx-auto text-center py-8 px-4 space-y-5 bg-brand-bg rounded-3xl border border-[#EADFC7] p-8">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-sm">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <h3 className="font-serif text-2xl font-bold text-brand-brown">
              WhatsApp Message Prepared!
            </h3>

            <p className="text-xs sm:text-sm text-brand-brown-muted leading-relaxed">
              We opened WhatsApp with your complete trip request prefilled. If the window did not open automatically, please click the button below to send your prepared enquiry.
            </p>

            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
              <a
                href={generatedWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-emerald-600 text-white font-bold text-sm hover:bg-emerald-700 shadow-md transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Open WhatsApp Now</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>

              <button
                type="button"
                onClick={handleResetForm}
                className="w-full sm:w-auto px-6 py-3 rounded-full bg-white text-brand-brown border border-[#EADFC7] text-sm font-semibold hover:bg-brand-cream transition-colors"
              >
                Submit Another Enquiry
              </button>
            </div>

            <p className="text-[11px] text-brand-brown-muted/80">
              *Note: Please press &quot;Send&quot; inside WhatsApp so our travel desk can receive your request and respond with custom quotes.
            </p>
          </div>
        ) : (
          /* Main Interactive Form */
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 max-w-4xl mx-auto">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {/* Full Name */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-brand-brown/80 mb-1.5 flex items-center gap-1.5">
                  <User className="w-3.5 h-3.5 text-brand-yellow" />
                  <span>Full Name *</span>
                </label>
                <input
                  type="text"
                  placeholder="e.g. Ramesh Kumar"
                  {...register("fullName")}
                  className={`w-full bg-brand-bg border rounded-2xl px-4 py-3 text-sm text-brand-brown focus:ring-2 focus:ring-brand-yellow focus:outline-none ${
                    errors.fullName ? "border-rose-500" : "border-[#EADFC7]"
                  }`}
                />
                {errors.fullName && (
                  <p className="text-[11px] text-rose-500 mt-1">
                    {errors.fullName.message}
                  </p>
                )}
              </div>

              {/* Phone (10 digits Indian) */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-brand-brown/80 mb-1.5 flex items-center gap-1.5">
                  <Phone className="w-3.5 h-3.5 text-brand-yellow" />
                  <span>Indian Mobile No. *</span>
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
                    className={`w-full bg-brand-bg border rounded-2xl pl-12 pr-4 py-3 text-sm text-brand-brown focus:ring-2 focus:ring-brand-yellow focus:outline-none ${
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

              {/* Email Address */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-brand-brown/80 mb-1.5 flex items-center gap-1.5">
                  <Mail className="w-3.5 h-3.5 text-brand-yellow" />
                  <span>Email Address *</span>
                </label>
                <input
                  type="email"
                  placeholder="name@example.com"
                  {...register("email")}
                  className={`w-full bg-brand-bg border rounded-2xl px-4 py-3 text-sm text-brand-brown focus:ring-2 focus:ring-brand-yellow focus:outline-none ${
                    errors.email ? "border-rose-500" : "border-[#EADFC7]"
                  }`}
                />
                {errors.email && (
                  <p className="text-[11px] text-rose-500 mt-1">
                    {errors.email.message}
                  </p>
                )}
              </div>

              {/* Destination Dropdown */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-brand-brown/80 mb-1.5 flex items-center gap-1.5">
                  <Compass className="w-3.5 h-3.5 text-brand-yellow" />
                  <span>Destination *</span>
                </label>
                <select
                  {...register("destination")}
                  className="w-full bg-brand-bg border border-[#EADFC7] rounded-2xl px-4 py-3 text-sm text-brand-brown focus:ring-2 focus:ring-brand-yellow focus:outline-none"
                >
                  {destinations.map((d) => (
                    <option key={d.id} value={d.name}>
                      {d.name} ({d.region})
                    </option>
                  ))}
                  <option value="Other / Multiple Destinations">
                    Other / Multiple Destinations
                  </option>
                </select>
              </div>

              {/* Planned Travel Date */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-brand-brown/80 mb-1.5 flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-brand-yellow" />
                  <span>Travel Date *</span>
                </label>
                <input
                  type="date"
                  {...register("travelDate")}
                  className={`w-full bg-brand-bg border rounded-2xl px-4 py-3 text-sm text-brand-brown focus:ring-2 focus:ring-brand-yellow focus:outline-none ${
                    errors.travelDate ? "border-rose-500" : "border-[#EADFC7]"
                  }`}
                />
                {errors.travelDate && (
                  <p className="text-[11px] text-rose-500 mt-1">
                    {errors.travelDate.message}
                  </p>
                )}
              </div>

              {/* Number of Travellers */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-brand-brown/80 mb-1.5 flex items-center gap-1.5">
                  <Users className="w-3.5 h-3.5 text-brand-yellow" />
                  <span>Number of Travellers *</span>
                </label>
                <select
                  {...register("travellers")}
                  className="w-full bg-brand-bg border border-[#EADFC7] rounded-2xl px-4 py-3 text-sm text-brand-brown focus:ring-2 focus:ring-brand-yellow focus:outline-none"
                >
                  <option value="1 Adult (Solo)">1 Adult (Solo)</option>
                  <option value="2 Adults (Couple)">2 Adults (Couple)</option>
                  <option value="3 to 4 (Family / Small Group)">3 to 4 (Family / Small Group)</option>
                  <option value="5 to 8 (Extended Family)">5 to 8 (Extended Family)</option>
                  <option value="9+ (Large Group)">9+ (Large Group)</option>
                </select>
              </div>

              {/* Travel Type */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-brand-brown/80 mb-1.5">
                  Travel Type
                </label>
                <select
                  {...register("travelType")}
                  className="w-full bg-brand-bg border border-[#EADFC7] rounded-2xl px-4 py-3 text-sm text-brand-brown focus:ring-2 focus:ring-brand-yellow focus:outline-none"
                >
                  <option value="Family">Family Vacation</option>
                  <option value="Couple">Couple Getaway</option>
                  <option value="Honeymoon">Honeymoon / Anniversary</option>
                  <option value="Friends">Friends Trip</option>
                  <option value="Solo">Solo Leisure</option>
                </select>
              </div>

              {/* Budget Range */}
              <div className="sm:col-span-2">
                <label className="block text-xs font-bold uppercase tracking-wider text-brand-brown/80 mb-1.5 flex items-center gap-1.5">
                  <Wallet className="w-3.5 h-3.5 text-brand-yellow" />
                  <span>Budget (Per Person)</span>
                </label>
                <select
                  {...register("budget")}
                  className="w-full bg-brand-bg border border-[#EADFC7] rounded-2xl px-4 py-3 text-sm text-brand-brown focus:ring-2 focus:ring-brand-yellow focus:outline-none"
                >
                  <option value="Below ₹10,000">Below ₹10,000</option>
                  <option value="₹10,000–₹20,000">₹10,000 – ₹20,000</option>
                  <option value="₹20,000–₹40,000">₹20,000 – ₹40,000</option>
                  <option value="₹40,000–₹75,000">₹40,000 – ₹75,000</option>
                  <option value="Above ₹75,000">Above ₹75,000</option>
                </select>
              </div>
            </div>

            {/* Additional Requirements */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-brand-brown/80 mb-1.5">
                Special Requests or Specific Places You Wish to Visit (Optional)
              </label>
              <textarea
                rows={3}
                placeholder="e.g. Need river view room, private vegetarian food on houseboat, senior citizen assistance..."
                {...register("requirements")}
                className="w-full bg-brand-bg border border-[#EADFC7] rounded-2xl px-4 py-3 text-sm text-brand-brown focus:ring-2 focus:ring-brand-yellow focus:outline-none"
              />
            </div>

            {/* Submit Button */}
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-xs text-brand-brown-muted">
                <MessageCircle className="w-4 h-4 text-emerald-600" />
                <span>Generates an instant prefilled WhatsApp enquiry</span>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-brand-yellow text-brand-brown font-bold text-sm hover:bg-brand-brown hover:text-white transition-all shadow-md group disabled:opacity-75"
              >
                <span>{submitting ? "Preparing Enquiry..." : "Send WhatsApp Enquiry"}</span>
                <Send className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </button>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}

