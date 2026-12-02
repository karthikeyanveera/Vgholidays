"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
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
  Shield,
  Trash2,
  WifiOff,
  AlertCircle,
} from "lucide-react";
import { destinations } from "@/data/destinations";
import { useAuth } from "@/context/AuthContext";
import { useSiteConfig } from "@/context/SiteConfigContext";

const enquirySchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, { message: "Please enter your full name (at least 2 characters)" })
    .max(100, { message: "Full name must be under 100 characters" }),
  phone: z
    .string()
    .trim()
    .max(20)
    .regex(/^[6-9]\d{9}$/, {
      message: "Please enter a valid 10-digit Indian mobile number (starting with 6-9)",
    }),
  email: z.string().trim().email({ message: "Please enter a valid email address" }).max(160),
  destination: z.string().trim().min(1, { message: "Please select a destination" }).max(150),
  travelDate: z.string().trim().min(1, { message: "Please select your planned travel date" }).max(100),
  travellers: z.string().trim().min(1, { message: "Please enter number of travellers" }).max(80),
  travelType: z.string().trim().min(1, { message: "Please select travel type" }).max(80),
  budget: z.string().trim().min(1, { message: "Please select budget range" }).max(100),
  requirements: z.string().trim().max(2000, { message: "Notes must be under 2000 characters" }).optional(),
});

type EnquiryFormData = z.infer<typeof enquirySchema>;

interface EnquiryFormProps {
  defaultDestination?: string;
  packageId?: string;
  packageSlug?: string;
}

function EnquiryFormInner({
  defaultDestination,
  packageId,
  packageSlug,
}: EnquiryFormProps) {
  const { user, requireAuth, showToast } = useAuth();
  const { getWhatsAppLink } = useSiteConfig();
  const searchParams = useSearchParams();
  const urlDestination = searchParams?.get("destination");
  const urlPackage = searchParams?.get("package");
  const urlTravelType = searchParams?.get("travelType");

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [generatedWhatsAppUrl, setGeneratedWhatsAppUrl] = useState<string>("");
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [hasSavedDetails, setHasSavedDetails] = useState(false);
  const [clearMessage, setClearMessage] = useState(false);
  const [isOffline, setIsOffline] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    setIsOffline(!navigator.onLine);
    const onOff = () => setIsOffline(true);
    const onOn = () => setIsOffline(false);
    window.addEventListener("offline", onOff);
    window.addEventListener("online", onOn);
    return () => {
      window.removeEventListener("offline", onOff);
      window.removeEventListener("online", onOn);
    };
  }, []);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    setValue,
    watch,
  } = useForm<EnquiryFormData>({
    resolver: zodResolver(enquirySchema),
    defaultValues: {
      destination: urlDestination || defaultDestination || "Manali",
      travelType: urlTravelType || "Family",
      budget: "₹20,000–₹40,000 per person",
      travellers: "2",
      requirements: urlPackage ? `Inquiring about package: ${urlPackage}` : "",
    },
  });

  // Hydration-safe initial draft retrieval & prefill
  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      const saved = localStorage.getItem("vg_enquiry_draft_v1");
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.fullName) setValue("fullName", parsed.fullName);
        if (parsed.phone) setValue("phone", parsed.phone);
        if (parsed.email) setValue("email", parsed.email);
        setHasSavedDetails(true);
      }
    } catch {}

    if (urlDestination) setValue("destination", urlDestination);
    if (urlTravelType) setValue("travelType", urlTravelType);
    if (urlPackage) {
      setValue("requirements", `Inquiring about package: ${urlPackage}`);
    }
  }, [setValue, urlDestination, urlTravelType, urlPackage]);

  // Prefill from logged-in user if blank
  useEffect(() => {
    if (!user) return;
    if (!watch("fullName") && user.name) {
      setValue("fullName", user.name);
    }
    if (!watch("phone") && user.phone) {
      setValue("phone", user.phone);
    }
  }, [user, setValue, watch]);

  // Autosave contact details to localStorage
  const watchedFullName = watch("fullName");
  const watchedPhone = watch("phone");
  const watchedEmail = watch("email");

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (watchedFullName || watchedPhone || watchedEmail) {
      try {
        localStorage.setItem(
          "vg_enquiry_draft_v1",
          JSON.stringify({
            fullName: watchedFullName || "",
            phone: watchedPhone || "",
            email: watchedEmail || "",
          })
        );
        setHasSavedDetails(true);
      } catch {}
    }
  }, [watchedFullName, watchedPhone, watchedEmail]);

  const handleClearSavedDetails = (e: React.MouseEvent) => {
    e.preventDefault();
    if (typeof window === "undefined") return;
    try {
      localStorage.removeItem("vg_enquiry_draft_v1");
      setValue("fullName", "");
      setValue("phone", "");
      setValue("email", "");
      setHasSavedDetails(false);
      setClearMessage(true);
      setTimeout(() => setClearMessage(false), 2500);
    } catch {}
  };

  const onSubmit = async (data: EnquiryFormData) => {
    setSubmitError(null);

    const effectiveName = data.fullName.trim() || user?.name || "";
    const effectivePhone = data.phone.trim() || user?.phone || "";

    // Format neat WhatsApp enquiry message
    const message = `*NEW TRIP ENQUIRY – VG HOLIDAYS*
━━━━━━━━━━━━━━━━━━
👤 *Name:* ${effectiveName}
📱 *Phone:* +91 ${effectivePhone}
✉️ *Email:* ${data.email}
📍 *Destination:* ${data.destination}
📅 *Travel Date:* ${data.travelDate}
👥 *Travellers:* ${data.travellers}
🎯 *Travel Type:* ${data.travelType}
💰 *Budget:* ${data.budget}
📝 *Special Notes:* ${data.requirements || "None specified"}
━━━━━━━━━━━━━━━━━━
_Sent via VG Holidays Travel Planner_`;

    const whatsappUrl = getWhatsAppLink(message);

    if (typeof window !== "undefined" && !navigator.onLine) {
      try {
        localStorage.setItem("vg_offline_enquiry_draft", JSON.stringify(data));
      } catch {}
      setGeneratedWhatsAppUrl(whatsappUrl);
      setIsSubmitted(true);
      return;
    }

    const executeSubmit = async () => {
      setSubmitting(true);
      setSubmitError(null);
      try {
        const res = await fetch("/api/enquiries", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            packageId: packageId || undefined,
            packageSlug: packageSlug || urlPackage || undefined,
            name: effectiveName || "Traveller",
            phone: effectivePhone || undefined,
            email: data.email || undefined,
            destination: data.destination,
            travelDate: data.travelDate,
            travellers: String(data.travellers),
            travelType: data.travelType,
            budget: data.budget,
            source: packageId || packageSlug ? "PACKAGE" : "GENERAL",
            message,
          }),
        });

        const result = (await res.json().catch(() => ({}))) as {
          error?: string;
        };

        if (!res.ok) {
          setSubmitError(
            result.error || "Could not save your enquiry. Please try again."
          );
          showToast(
            result.error || "Could not save your enquiry.",
            "error"
          );
          setSubmitting(false);
          return;
        }

        setGeneratedWhatsAppUrl(whatsappUrl);
        setIsSubmitted(true);
        setSubmitting(false);
        showToast("Enquiry saved! Opening WhatsApp...", "success");

        if (typeof window !== "undefined") {
          window.open(whatsappUrl, "_blank", "noopener,noreferrer");
        }
      } catch {
        setSubmitError(
          "Network error while saving your enquiry. Please check your connection and try again."
        );
        setSubmitting(false);
      }
    };

    requireAuth(
      {
        type: "enquire",
        label: "submit an enquiry and connect on WhatsApp",
        packageId,
        slug: packageSlug || urlPackage || undefined,
      },
      () => {
        void executeSubmit();
      }
    );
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
              {isOffline ? "Enquiry Saved Offline!" : "WhatsApp Message Prepared!"}
            </h3>

            <p className="text-xs sm:text-sm text-brand-brown-muted leading-relaxed">
              {isOffline
                ? "Your enquiry details have been stored safely on your device. Once your device reconnects to the internet, click Open WhatsApp below to send your request."
                : "We opened WhatsApp with your complete trip request prefilled. If the window did not open automatically, please click the button below to send your prepared enquiry."}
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
            {/* Draft Autosave Status & Clear Link */}
            <div className="flex items-center justify-between text-xs pb-3 border-b border-[#EADFC7]/80">
              <div className="flex items-center gap-1.5 text-brand-brown-muted">
                <Sparkles className="w-3.5 h-3.5 text-[#F5B700]" />
                <span>
                  {hasSavedDetails ? "Contact draft autosaved locally on this device" : "Form autosaves your contact details locally"}
                </span>
                {clearMessage && (
                  <span className="text-emerald-700 font-bold ml-2">✓ Details Cleared</span>
                )}
              </div>
              {hasSavedDetails && (
                <button
                  type="button"
                  onClick={handleClearSavedDetails}
                  className="inline-flex items-center gap-1 text-[11px] font-bold text-rose-600 hover:text-rose-800 transition-colors"
                  title="Clear saved contact details from this browser"
                >
                  <Trash2 className="w-3 h-3" />
                  <span>Clear saved details</span>
                </button>
              )}
            </div>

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

            {/* Inline API error if saving fails */}
            {submitError && (
              <div
                role="alert"
                className="p-4 rounded-2xl bg-rose-50 border border-rose-300 text-xs text-rose-800 flex items-start gap-2.5"
              >
                <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                <span>{submitError}</span>
              </div>
            )}

            {/* Offline notification banner if user is disconnected */}
            {isOffline && (
              <div className="p-4 rounded-2xl bg-amber-50 border border-amber-300 text-xs text-amber-900 flex items-start gap-3">
                <WifiOff className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                <div>
                  <strong className="font-bold">Offline:</strong> Your enquiry will be saved and sent when you reconnect. You can complete the form now, and details will be preserved on your device.
                </div>
              </div>
            )}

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
                <span>
                  {submitting
                    ? "Saving Enquiry..."
                    : isOffline
                    ? "Save Enquiry Offline"
                    : "Send WhatsApp Enquiry"}
                </span>
                <Send className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </button>
            </div>

            {/* Privacy Note */}
            <div className="pt-4 border-t border-[#EADFC7]/60 flex items-start gap-2 text-[11px] text-brand-brown-muted leading-relaxed">
              <Shield className="w-3.5 h-3.5 text-[#F5B700] shrink-0 mt-0.5" />
              <span>
                <strong>Device Privacy Note:</strong> For your convenience, your contact details (full name, phone, email) are autosaved locally in your browser&apos;s localStorage so you don&apos;t have to re-enter them on your next visit. No payment or confidential credentials are ever stored. You can clear your stored details anytime using the link above.
              </span>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}

export default function EnquiryForm(props: EnquiryFormProps) {
  return (
    <Suspense fallback={<div className="py-20 max-w-7xl mx-auto px-4 sm:px-8"><div className="aspect-[16/10] sm:aspect-[16/9] md:h-96 md:aspect-auto rounded-3xl bg-white border border-[#EADFC7] animate-pulse" /></div>}>
      <EnquiryFormInner {...props} />
    </Suspense>
  );
}

