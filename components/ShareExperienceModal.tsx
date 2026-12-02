"use client";

import React, { useEffect, useState } from "react";
import { Star, X, MessageCircle, Mail, Sparkles, Camera, CheckCircle2, AlertCircle } from "lucide-react";
import { destinations } from "@/data/destinations";
import { useAuth } from "@/context/AuthContext";
import { useSiteConfig } from "@/context/SiteConfigContext";

interface ShareExperienceModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ShareExperienceModal({ isOpen, onClose }: ShareExperienceModalProps) {
  const { user, requireAuth, showToast } = useAuth();
  const { settings, getWhatsAppLink } = useSiteConfig();
  const [name, setName] = useState("");
  const [destination, setDestination] = useState("");
  const [customDestination, setCustomDestination] = useState("");
  const [tripMonth, setTripMonth] = useState("October");
  const [tripYear, setTripYear] = useState("2026");
  const [rating, setRating] = useState(5);
  const [highlight, setHighlight] = useState("");
  const [review, setReview] = useState("");
  const [fileName, setFileName] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (user?.name && !name) {
      setName(user.name);
    }
  }, [user, name]);

  if (!isOpen) return null;

  const targetDestination = destination === "other" ? customDestination : destination;

  const buildReviewMessage = () =>
    [
      `*TRAVEL EXPERIENCE SUBMISSION - VG HOLIDAYS*`,
      `---------------------------------------`,
      `*Traveller Name:* ${name.trim()}`,
      `*Destination:* ${targetDestination || "India Tour"}`,
      `*Travel Date:* ${tripMonth} ${tripYear}`,
      `*Rating:* ${"★".repeat(rating)}${"☆".repeat(5 - rating)} (${rating}/5)`,
      highlight ? `*Favourite Highlight:* ${highlight.trim()}` : "",
      `*Review / Feedback:*\n"${review.trim()}"`,
      fileName ? `*Attached Photo:* ${fileName}` : "",
      `---------------------------------------`,
      `_Submitted via vgholidays.in review portal. Please review for publication._`,
    ]
      .filter(Boolean)
      .join("\n");

  const persistExperience = async (message: string) => {
    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          phone: user?.phone || undefined,
          destination: targetDestination || "India Tour",
          travelDate: `${tripMonth} ${tripYear}`,
          travellers: "1",
          source: "SHARE_EXPERIENCE",
          message,
        }),
      });
      return res.ok;
    } catch {
      return false;
    }
  };

  const handleWhatsAppShare = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !review.trim()) return;

    requireAuth(
      {
        type: "share_experience",
        label: "submit your travel experience",
      },
      async () => {
        setSaving(true);
        const message = buildReviewMessage();
        const ok = await persistExperience(message);
        setSaving(false);
        if (ok) {
          showToast("Experience submitted for editorial review!", "success");
        }
        const url = getWhatsAppLink(message);
        window.open(url, "_blank", "noopener,noreferrer");
        setSubmitted(true);
      }
    );
  };

  const handleEmailShare = () => {
    if (!name.trim() || !review.trim()) return;

    requireAuth(
      {
        type: "share_experience",
        label: "submit your travel experience",
      },
      async () => {
        setSaving(true);
        await persistExperience(buildReviewMessage());
        setSaving(false);

        const subject = encodeURIComponent(
          `Traveller Experience: ${name} (${targetDestination || "India"})`
        );
        const body = encodeURIComponent(
          `Name: ${name}\n` +
            `Destination: ${targetDestination}\n` +
            `Trip Date: ${tripMonth} ${tripYear}\n` +
            `Rating: ${rating}/5\n` +
            (highlight ? `Favourite Highlight: ${highlight}\n` : "") +
            `Review:\n${review}\n\n` +
            `Note: Submissions are reviewed by our team before appearing on the site.`
        );

        window.location.href = `mailto:${settings.contactEmail}?subject=${subject}&body=${body}`;
        setSubmitted(true);
      }
    );
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Share Your Travel Experience"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-brand-dark/80 backdrop-blur-sm animate-in fade-in duration-200"
    >
      <div className="relative w-full max-w-xl max-h-[90vh] overflow-y-auto bg-white rounded-3xl border border-[#EADFC7] shadow-2xl p-6 sm:p-8 text-[#2B2410]">
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full bg-brand-cream hover:bg-brand-yellow/30 text-brand-brown transition-colors"
          aria-label="Close dialog"
        >
          <X className="w-5 h-5" />
        </button>

        {submitted ? (
          <div className="py-12 text-center space-y-4">
            <div className="w-16 h-16 mx-auto rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center">
              <CheckCircle2 className="w-9 h-9" />
            </div>
            <h3 className="font-serif text-2xl font-black text-brand-brown">
              Thank You, {name}!
            </h3>
            <p className="text-sm text-brand-brown-muted max-w-md mx-auto leading-relaxed">
              Your travel story has been dispatched to our editorial desk.
            </p>
            <div className="p-4 rounded-2xl bg-brand-cream/60 border border-brand-yellow/30 text-xs text-[#2B2410] max-w-md mx-auto">
              <p className="font-bold mb-1">Editorial Notice:</p>
              Submissions are reviewed by our team before appearing on the site. We verify itinerary details with tour managers to ensure genuine traveller stories.
            </div>
            <div className="pt-4">
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  onClose();
                }}
                className="btn-primary"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <div>
            {/* Header */}
            <div className="mb-6">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-cream text-brand-brown text-[11px] font-bold border border-brand-yellow/30 mb-2">
                <Sparkles className="w-3.5 h-3.5 text-brand-yellow" />
                <span>Traveller Stories</span>
              </div>
              <h2 className="font-serif text-2xl sm:text-3xl font-black text-brand-brown">
                Share Your Experience
              </h2>
              <p className="text-xs sm:text-sm text-brand-brown-muted mt-1 leading-relaxed">
                Tell us about your holiday with VG Holidays. Your tips and photos help fellow travellers choose their dream getaway.
              </p>
            </div>

            {/* Mandatory Moderation Notice */}
            <div className="mb-6 p-3.5 rounded-2xl bg-amber-50 border border-amber-200 text-xs text-amber-900 flex items-start gap-2.5">
              <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
              <div>
                <span className="font-bold">Editorial verification:</span> Submissions are reviewed by our team before appearing on the site.
              </div>
            </div>

            <form onSubmit={handleWhatsAppShare} className="space-y-4">
              {/* Name */}
              <div>
                <label className="block text-xs font-bold text-brand-brown mb-1">
                  Your Full Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Aditi Sharma"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#EADFC7] focus:outline-none focus:border-brand-yellow bg-brand-bg/50 text-sm"
                />
              </div>

              {/* Destination & Date Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-brand-brown mb-1">
                    Destination Visited <span className="text-red-500">*</span>
                  </label>
                  <select
                    value={destination}
                    onChange={(e) => setDestination(e.target.value)}
                    required
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#EADFC7] focus:outline-none focus:border-brand-yellow bg-brand-bg/50 text-sm"
                  >
                    <option value="">Select destination...</option>
                    {destinations.map((d) => (
                      <option key={d.id} value={d.name}>
                        {d.name} ({d.region})
                      </option>
                    ))}
                    <option value="other">Other Indian destination</option>
                  </select>
                  {destination === "other" && (
                    <input
                      type="text"
                      placeholder="Enter destination name"
                      value={customDestination}
                      onChange={(e) => setCustomDestination(e.target.value)}
                      className="mt-2 w-full px-3.5 py-2 rounded-xl border border-[#EADFC7] text-xs bg-brand-bg/50"
                      required
                    />
                  )}
                </div>

                <div>
                  <label className="block text-xs font-bold text-brand-brown mb-1">
                    Trip Month & Year
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    <select
                      value={tripMonth}
                      onChange={(e) => setTripMonth(e.target.value)}
                      className="w-full px-2.5 py-2.5 rounded-xl border border-[#EADFC7] text-xs bg-brand-bg/50"
                    >
                      {[
                        "January", "February", "March", "April", "May", "June",
                        "July", "August", "September", "October", "November", "December"
                      ].map((m) => (
                        <option key={m} value={m}>{m}</option>
                      ))}
                    </select>
                    <select
                      value={tripYear}
                      onChange={(e) => setTripYear(e.target.value)}
                      className="w-full px-2.5 py-2.5 rounded-xl border border-[#EADFC7] text-xs bg-brand-bg/50"
                    >
                      {["2024", "2025", "2026", "2027"].map((y) => (
                        <option key={y} value={y}>{y}</option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              {/* Rating */}
              <div>
                <label className="block text-xs font-bold text-brand-brown mb-1.5">
                  Your Overall Rating
                </label>
                <div className="flex items-center gap-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      type="button"
                      key={star}
                      onClick={() => setRating(star)}
                      className="p-1 text-2xl transition-transform hover:scale-110 focus:outline-none"
                      aria-label={`Rate ${star} stars`}
                    >
                      <Star
                        className={`w-7 h-7 ${
                          star <= rating
                            ? "fill-brand-yellow text-brand-yellow"
                            : "text-[#EADFC7]"
                        }`}
                      />
                    </button>
                  ))}
                  <span className="text-xs font-bold ml-2 text-brand-brown-muted">
                    {rating === 5 ? "Exceptional" : rating === 4 ? "Very Good" : rating === 3 ? "Good" : "Average"}
                  </span>
                </div>
              </div>

              {/* Favourite Highlight */}
              <div>
                <label className="block text-xs font-bold text-brand-brown mb-1">
                  Favourite Highlight of the Trip (optional)
                </label>
                <input
                  type="text"
                  value={highlight}
                  onChange={(e) => setHighlight(e.target.value)}
                  placeholder="e.g. Sunset houseboat cruise, tea tasting in Munnar"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#EADFC7] focus:outline-none focus:border-brand-yellow bg-brand-bg/50 text-sm"
                />
              </div>

              {/* Review */}
              <div>
                <label className="block text-xs font-bold text-brand-brown mb-1">
                  Your Candid Review <span className="text-red-500">*</span>
                </label>
                <textarea
                  required
                  rows={4}
                  value={review}
                  onChange={(e) => setReview(e.target.value)}
                  placeholder="How was the driver, hotel hygiene, pacing, and assistance from VG Holidays?"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#EADFC7] focus:outline-none focus:border-brand-yellow bg-brand-bg/50 text-sm resize-none"
                />
              </div>

              {/* Photo Upload Placeholder */}
              <div>
                <label className="block text-xs font-bold text-brand-brown mb-1">
                  Trip Photo (optional)
                </label>
                <div className="border border-dashed border-[#EADFC7] rounded-xl p-3 text-center bg-brand-cream/30 hover:bg-brand-cream/50 transition-colors cursor-pointer relative">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => {
                      if (e.target.files && e.target.files[0]) {
                        setFileName(e.target.files[0].name);
                      }
                    }}
                    className="absolute inset-0 opacity-0 cursor-pointer"
                  />
                  <div className="flex items-center justify-center gap-2 text-xs text-brand-brown">
                    <Camera className="w-4 h-4 text-brand-yellow" />
                    <span>
                      {fileName ? `Selected: ${fileName}` : "Click to select a favourite photo"}
                    </span>
                  </div>
                  <p className="text-[10px] text-brand-brown-muted mt-0.5">
                    JPG or PNG. Photos are confirmed via WhatsApp before publishing.
                  </p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-3 border-t border-[#EADFC7] flex flex-col sm:flex-row gap-3">
                <button
                  type="submit"
                  disabled={saving}
                  className="flex-1 py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm flex items-center justify-center gap-2 shadow-sm transition-all disabled:opacity-70"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>{saving ? "Submitting..." : "Send via WhatsApp"}</span>
                </button>

                <button
                  type="button"
                  onClick={handleEmailShare}
                  disabled={saving}
                  className="py-3 px-4 rounded-xl bg-brand-bg hover:bg-brand-cream border border-[#EADFC7] text-brand-brown font-bold text-sm flex items-center justify-center gap-2 transition-all disabled:opacity-70"
                >
                  <Mail className="w-4 h-4" />
                  <span>Email Review</span>
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
