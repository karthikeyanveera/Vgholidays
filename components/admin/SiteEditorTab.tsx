"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  Save,
  Upload,
  Plus,
  Trash2,
  ArrowUp,
  ArrowDown,
  Loader2,
  Sparkles,
  Globe,
  Phone,
  Megaphone,
  MapPin,
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import type {
  HomepageBanner,
  MarqueeDestinationItem,
} from "@/lib/site-defaults";
import type { PublicSiteSettings } from "@/lib/site-db";

function slugifyItem(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export default function SiteEditorTab() {
  const { showToast } = useAuth();
  const heroUploadRef = useRef<HTMLInputElement | null>(null);
  const [settings, setSettings] = useState<PublicSiteSettings | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploadingHero, setUploadingHero] = useState(false);
  const [uploadingBannerId, setUploadingBannerId] = useState<string | null>(null);

  const loadSettings = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/site-settings");
      const data = await res.json();
      if (res.ok && data.settings) {
        setSettings(data.settings);
      } else {
        showToast(data.error || "Could not load site settings", "error");
      }
    } catch {
      showToast("Network error loading site settings", "error");
    } finally {
      setLoading(false);
    }
  }, [showToast]);

  useEffect(() => {
    loadSettings();
  }, [loadSettings]);

  const uploadSiteImage = async (file: File): Promise<string | null> => {
    const formData = new FormData();
    formData.append("file", file);
    formData.append("category", "SITE");

    const res = await fetch("/api/admin/upload", {
      method: "POST",
      body: formData,
    });
    const data = await res.json();
    if (!res.ok) {
      showToast(data.error || "Failed to upload image", "error");
      return null;
    }
    return data.image?.url || data.images?.[0]?.url || null;
  };

  const handleHeroUpload = async (files: FileList | null) => {
    if (!files || !files[0] || !settings) return;
    setUploadingHero(true);
    try {
      const url = await uploadSiteImage(files[0]);
      if (url) {
        setSettings({
          ...settings,
          homepageConfig: {
            ...settings.homepageConfig,
            heroImage: url,
          },
        });
        showToast("Hero banner uploaded. Click Save Site Changes to publish.", "info");
      }
    } catch {
      showToast("Error uploading hero image", "error");
    } finally {
      setUploadingHero(false);
      if (heroUploadRef.current) heroUploadRef.current.value = "";
    }
  };

  const handleBannerUpload = async (bannerId: string, files: FileList | null) => {
    if (!files || !files[0] || !settings) return;
    setUploadingBannerId(bannerId);
    try {
      const url = await uploadSiteImage(files[0]);
      if (url) {
        setSettings({
          ...settings,
          homepageConfig: {
            ...settings.homepageConfig,
            banners: settings.homepageConfig.banners.map((b) =>
              b.id === bannerId ? { ...b, image: url } : b
            ),
          },
        });
        showToast("Banner image uploaded.", "info");
      }
    } catch {
      showToast("Error uploading banner image", "error");
    } finally {
      setUploadingBannerId(null);
    }
  };

  const handleSaveAll = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!settings) return;
    setSaving(true);
    try {
      const res = await fetch("/api/admin/site-settings", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          businessName: settings.businessName,
          tagline: settings.tagline,
          whatsappNumber: settings.whatsappNumber,
          phoneDisplay: settings.phoneDisplay,
          contactEmail: settings.contactEmail,
          address: settings.address,
          workingHours: settings.workingHours,
          instagramUrl: settings.instagramUrl,
          facebookUrl: settings.facebookUrl,
          youtubeUrl: settings.youtubeUrl,
          defaultEnquiryMessage: settings.defaultEnquiryMessage,
          packageEnquiryTemplate: settings.packageEnquiryTemplate,
          footerDescription: settings.footerDescription,
          copyrightText: settings.copyrightText,
          homepageConfig: settings.homepageConfig,
          websiteContent: settings.websiteContent,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        showToast(data.error || "Could not save changes", "error");
        return;
      }
      if (data.settings) setSettings(data.settings);
      showToast("Site & Homepage settings published cleanly!", "success");
    } catch {
      showToast("Network error while saving settings", "error");
    } finally {
      setSaving(false);
    }
  };

  if (loading || !settings) {
    return (
      <div className="py-16 text-center text-sm text-[#5C5238] flex items-center justify-center gap-2">
        <Loader2 className="w-5 h-5 animate-spin text-[#D99B00]" />
        <span>Loading homepage & site settings...</span>
      </div>
    );
  }

  const hp = settings.homepageConfig;

  const updateMarqueeItem = (
    idx: number,
    patch: Partial<MarqueeDestinationItem>
  ) => {
    const next = [...hp.marqueeDestinations];
    next[idx] = { ...next[idx], ...patch };
    setSettings({
      ...settings,
      homepageConfig: { ...hp, marqueeDestinations: next },
    });
  };

  const moveMarquee = (idx: number, delta: -1 | 1) => {
    const target = idx + delta;
    if (target < 0 || target >= hp.marqueeDestinations.length) return;
    const next = [...hp.marqueeDestinations];
    const [item] = next.splice(idx, 1);
    next.splice(target, 0, item);
    setSettings({
      ...settings,
      homepageConfig: { ...hp, marqueeDestinations: next },
    });
  };

  const updateBanner = (id: string, patch: Partial<HomepageBanner>) => {
    setSettings({
      ...settings,
      homepageConfig: {
        ...hp,
        banners: hp.banners.map((b) => (b.id === id ? { ...b, ...patch } : b)),
      },
    });
  };

  return (
    <form onSubmit={handleSaveAll} className="space-y-6">
      {/* Top sticky save bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-4 rounded-2xl border border-[#EADFC7] shadow-sm">
        <div>
          <h2 className="font-serif text-lg sm:text-xl font-black text-[#2B2410]">
            Site, Homepage & Contact Editor
          </h2>
          <p className="text-xs text-[#6E6243]">
            Changes apply immediately across Navbar, Footer, Homepage Hero, Ticker, and WhatsApp links.
          </p>
        </div>

        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-full bg-[#2B2410] hover:bg-[#3A3015] text-[#F5B700] text-xs sm:text-sm font-extrabold whitespace-nowrap shadow-md disabled:opacity-60"
        >
          {saving ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Saving...</span>
            </>
          ) : (
            <>
              <Save className="w-4 h-4" />
              <span>Save Site Changes</span>
            </>
          )}
        </button>
      </div>

      {/* 1. Hero Section Editor */}
      <section className="bg-white rounded-3xl border border-[#EADFC7] p-5 sm:p-6 shadow-sm space-y-4">
        <div className="flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-[#D99B00]" />
          <h3 className="font-serif text-lg font-bold text-[#2B2410]">
            1. Homepage Hero Section
          </h3>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <label className="block text-xs font-bold uppercase tracking-wider text-[#2B2410] mb-1">
                Hero Eyebrow Pill
              </label>
              <input
                type="text"
                value={hp.heroPill}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    homepageConfig: { ...hp, heroPill: e.target.value },
                  })
                }
                className="w-full h-10 rounded-xl border border-[#EADFC7] bg-[#FAF7F0] px-3 text-sm"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-bold uppercase tracking-wider text-[#2B2410] mb-1">
                Hero Headline
              </label>
              <input
                type="text"
                required
                value={hp.heroTitle}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    homepageConfig: { ...hp, heroTitle: e.target.value },
                  })
                }
                className="w-full h-10 rounded-xl border border-[#EADFC7] bg-[#FAF7F0] px-3 text-sm font-bold"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-bold uppercase tracking-wider text-[#2B2410] mb-1">
                Hero Subtitle
              </label>
              <textarea
                rows={2}
                required
                value={hp.heroSubtitle}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    homepageConfig: { ...hp, heroSubtitle: e.target.value },
                  })
                }
                className="w-full rounded-xl border border-[#EADFC7] bg-[#FAF7F0] p-3 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#2B2410] mb-1">
                Primary CTA Button Text
              </label>
              <input
                type="text"
                required
                value={hp.heroCtaPrimaryLabel}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    homepageConfig: { ...hp, heroCtaPrimaryLabel: e.target.value },
                  })
                }
                className="w-full h-10 rounded-xl border border-[#EADFC7] bg-[#FAF7F0] px-3 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#2B2410] mb-1">
                Secondary CTA Label
              </label>
              <input
                type="text"
                required
                value={hp.heroCtaSecondaryLabel}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    homepageConfig: { ...hp, heroCtaSecondaryLabel: e.target.value },
                  })
                }
                className="w-full h-10 rounded-xl border border-[#EADFC7] bg-[#FAF7F0] px-3 text-sm"
              />
            </div>
          </div>

          {/* Hero banner image */}
          <div className="space-y-2.5">
            <label className="block text-xs font-bold uppercase tracking-wider text-[#2B2410]">
              Hero Banner Photo
            </label>
            <div className="h-44 rounded-2xl overflow-hidden border border-[#EADFC7] bg-[#EFE6D2]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={hp.heroImage}
                alt="Hero banner preview"
                className="w-full h-full object-cover object-center"
              />
            </div>
            <input
              type="text"
              value={hp.heroImage}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  homepageConfig: { ...hp, heroImage: e.target.value },
                })
              }
              placeholder="/images/kashmir-dal-lake.jpg"
              className="w-full h-9 rounded-xl border border-[#EADFC7] bg-[#FAF7F0] px-3 text-xs"
            />
            <input
              ref={heroUploadRef}
              type="file"
              accept="image/jpeg,image/png,image/webp"
              className="hidden"
              onChange={(e) => handleHeroUpload(e.target.files)}
            />
            <button
              type="button"
              disabled={uploadingHero}
              onClick={() => heroUploadRef.current?.click()}
              className="w-full inline-flex items-center justify-center gap-2 h-10 rounded-full bg-[#FFF3C4] hover:bg-[#F5B700] text-[#2B2410] text-xs font-bold"
            >
              {uploadingHero ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Upload className="w-4 h-4" />
              )}
              <span>Upload / Replace Hero Banner</span>
            </button>
          </div>
        </div>
      </section>

      {/* 2. Destination Ticker / Marquee Editor */}
      <section className="bg-white rounded-3xl border border-[#EADFC7] p-5 sm:p-6 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <MapPin className="w-5 h-5 text-[#D99B00]" />
            <div>
              <h3 className="font-serif text-lg font-bold text-[#2B2410]">
                2. Destination Ticker / Marquee Strip
              </h3>
              <p className="text-xs text-[#6E6243]">
                Control destinations scrolling below the hero section (links automatically to package pages when matched).
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() =>
              setSettings({
                ...settings,
                homepageConfig: {
                  ...hp,
                  marqueeDestinations: [
                    ...hp.marqueeDestinations,
                    { name: "New Destination", state: "State · Region", slug: "new-destination" },
                  ],
                },
              })
            }
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#FFF3C4] hover:bg-[#F5B700] text-[#2B2410] text-xs font-bold whitespace-nowrap"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Ticker Item</span>
          </button>
        </div>

        <div className="space-y-2.5">
          {hp.marqueeDestinations.map((dest, idx) => (
            <div
              key={`${dest.slug}-${idx}`}
              className="grid grid-cols-1 sm:grid-cols-12 gap-2.5 items-center p-3 rounded-2xl bg-[#FAF7F0] border border-[#EADFC7]"
            >
              <input
                type="text"
                value={dest.name}
                onChange={(e) =>
                  updateMarqueeItem(idx, {
                    name: e.target.value,
                    slug: slugifyItem(e.target.value) || dest.slug,
                  })
                }
                placeholder="Destination Name"
                className="sm:col-span-3 h-9 rounded-lg border border-[#EADFC7] bg-white px-2.5 text-xs font-bold"
              />
              <input
                type="text"
                value={dest.state}
                onChange={(e) => updateMarqueeItem(idx, { state: e.target.value })}
                placeholder="Subtitle (e.g. Pilgrimage · Kerala)"
                className="sm:col-span-4 h-9 rounded-lg border border-[#EADFC7] bg-white px-2.5 text-xs"
              />
              <input
                type="text"
                value={dest.defaultPackageSlug || dest.slug}
                onChange={(e) =>
                  updateMarqueeItem(idx, {
                    slug: slugifyItem(e.target.value),
                    defaultPackageSlug: slugifyItem(e.target.value),
                  })
                }
                placeholder="Slug / package slug"
                className="sm:col-span-3 h-9 rounded-lg border border-[#EADFC7] bg-white px-2.5 text-xs font-mono"
              />
              <div className="sm:col-span-2 flex items-center justify-end gap-1">
                <button
                  type="button"
                  onClick={() => moveMarquee(idx, -1)}
                  disabled={idx === 0}
                  className="p-1.5 rounded-lg bg-white border border-[#EADFC7] disabled:opacity-40"
                >
                  <ArrowUp className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => moveMarquee(idx, 1)}
                  disabled={idx === hp.marqueeDestinations.length - 1}
                  className="p-1.5 rounded-lg bg-white border border-[#EADFC7] disabled:opacity-40"
                >
                  <ArrowDown className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setSettings({
                      ...settings,
                      homepageConfig: {
                        ...hp,
                        marqueeDestinations: hp.marqueeDestinations.filter((_, i) => i !== idx),
                      },
                    })
                  }
                  className="p-1.5 rounded-lg bg-rose-50 border border-rose-200 text-rose-700"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Announcement Bar & Featured Banners */}
      <section className="bg-white rounded-3xl border border-[#EADFC7] p-5 sm:p-6 shadow-sm space-y-5">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Megaphone className="w-5 h-5 text-[#D99B00]" />
            <h3 className="font-serif text-lg font-bold text-[#2B2410]">
              3. Announcement Bar & Featured Banners
            </h3>
          </div>

          <button
            type="button"
            onClick={() =>
              setSettings({
                ...settings,
                homepageConfig: {
                  ...hp,
                  banners: [
                    ...hp.banners,
                    {
                      id: `banner-${Date.now()}`,
                      title: "New Seasonal Offer",
                      subtitle: "Handpicked family & group tour departures open now.",
                      image: "/images/kashmir-dal-lake.jpg",
                      ctaLabel: "Explore Packages",
                      ctaHref: "/packages",
                      isActive: true,
                    },
                  ],
                },
              })
            }
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#FFF3C4] hover:bg-[#F5B700] text-[#2B2410] text-xs font-bold"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Banner</span>
          </button>
        </div>

        {/* Announcement bar */}
        <div className="p-4 rounded-2xl bg-[#FAF7F0] border border-[#EADFC7] space-y-3">
          <label className="inline-flex items-center gap-2 text-xs font-bold text-[#2B2410] cursor-pointer">
            <input
              type="checkbox"
              checked={hp.announcementEnabled}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  homepageConfig: { ...hp, announcementEnabled: e.target.checked },
                })
              }
              className="w-4 h-4 accent-[#F5B700]"
            />
            <span>Show Floating Announcement Pill on Website</span>
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            <input
              type="text"
              value={hp.announcementText}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  homepageConfig: { ...hp, announcementText: e.target.value },
                })
              }
              placeholder="Announcement text..."
              className="sm:col-span-2 h-9 rounded-xl border border-[#EADFC7] bg-white px-3 text-xs"
            />
            <input
              type="text"
              value={hp.announcementHref || "/packages"}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  homepageConfig: { ...hp, announcementHref: e.target.value },
                })
              }
              placeholder="Target link (e.g. /packages/sabarimala-pilgrimage)"
              className="h-9 rounded-xl border border-[#EADFC7] bg-white px-3 text-xs font-mono"
            />
          </div>
        </div>

        {/* Featured Banners */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {hp.banners.map((banner) => (
            <div
              key={banner.id}
              className="rounded-2xl border border-[#EADFC7] bg-[#FAF7F0] p-4 space-y-3"
            >
              <div className="flex items-center justify-between gap-2">
                <label className="inline-flex items-center gap-2 text-xs font-bold text-[#2B2410] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={banner.isActive}
                    onChange={(e) => updateBanner(banner.id, { isActive: e.target.checked })}
                    className="w-4 h-4 accent-[#F5B700]"
                  />
                  <span>Active Banner</span>
                </label>
                <button
                  type="button"
                  onClick={() =>
                    setSettings({
                      ...settings,
                      homepageConfig: {
                        ...hp,
                        banners: hp.banners.filter((b) => b.id !== banner.id),
                      },
                    })
                  }
                  className="text-xs font-bold text-rose-600 hover:underline"
                >
                  Delete
                </button>
              </div>

              <input
                type="text"
                value={banner.title}
                onChange={(e) => updateBanner(banner.id, { title: e.target.value })}
                placeholder="Banner title"
                className="w-full h-9 rounded-lg border border-[#EADFC7] bg-white px-3 text-xs font-bold"
              />
              <input
                type="text"
                value={banner.subtitle}
                onChange={(e) => updateBanner(banner.id, { subtitle: e.target.value })}
                placeholder="Banner subtitle"
                className="w-full h-9 rounded-lg border border-[#EADFC7] bg-white px-3 text-xs"
              />
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="text"
                  value={banner.ctaLabel}
                  onChange={(e) => updateBanner(banner.id, { ctaLabel: e.target.value })}
                  placeholder="CTA text"
                  className="h-9 rounded-lg border border-[#EADFC7] bg-white px-2.5 text-xs"
                />
                <input
                  type="text"
                  value={banner.ctaHref}
                  onChange={(e) => updateBanner(banner.id, { ctaHref: e.target.value })}
                  placeholder="/packages"
                  className="h-9 rounded-lg border border-[#EADFC7] bg-white px-2.5 text-xs font-mono"
                />
              </div>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={banner.image}
                  onChange={(e) => updateBanner(banner.id, { image: e.target.value })}
                  placeholder="/images/..."
                  className="flex-1 h-9 rounded-lg border border-[#EADFC7] bg-white px-2.5 text-xs"
                />
                <label className="inline-flex items-center gap-1 px-3 h-9 rounded-lg bg-[#2B2410] text-[#F5B700] text-[11px] font-bold cursor-pointer">
                  {uploadingBannerId === banner.id ? (
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  ) : (
                    <Upload className="w-3.5 h-3.5" />
                  )}
                  <span>Upload</span>
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    className="hidden"
                    onChange={(e) => handleBannerUpload(banner.id, e.target.files)}
                  />
                </label>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Global Contact, WhatsApp & Social Links */}
      <section className="bg-white rounded-3xl border border-[#EADFC7] p-5 sm:p-6 shadow-sm space-y-4">
        <div className="flex items-center gap-2">
          <Phone className="w-5 h-5 text-[#D99B00]" />
          <h3 className="font-serif text-lg font-bold text-[#2B2410]">
            4. Global Contact, WhatsApp & Footer Config
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#2B2410] mb-1">
              Business Phone Display
            </label>
            <input
              type="text"
              required
              value={settings.phoneDisplay}
              onChange={(e) =>
                setSettings({ ...settings, phoneDisplay: e.target.value })
              }
              placeholder="+91 88703 82989"
              className="w-full h-10 rounded-xl border border-[#EADFC7] bg-[#FAF7F0] px-3 text-sm font-semibold"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#2B2410] mb-1">
              WhatsApp Number (with 91)
            </label>
            <input
              type="text"
              required
              value={settings.whatsappNumber}
              onChange={(e) =>
                setSettings({ ...settings, whatsappNumber: e.target.value })
              }
              placeholder="918870382989"
              className="w-full h-10 rounded-xl border border-[#EADFC7] bg-[#FAF7F0] px-3 text-sm font-mono"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#2B2410] mb-1">
              Contact Email
            </label>
            <input
              type="email"
              required
              value={settings.contactEmail}
              onChange={(e) =>
                setSettings({ ...settings, contactEmail: e.target.value })
              }
              className="w-full h-10 rounded-xl border border-[#EADFC7] bg-[#FAF7F0] px-3 text-sm"
            />
          </div>

          <div className="sm:col-span-2">
            <label className="block text-xs font-bold uppercase tracking-wider text-[#2B2410] mb-1">
              Office Address
            </label>
            <input
              type="text"
              required
              value={settings.address}
              onChange={(e) =>
                setSettings({ ...settings, address: e.target.value })
              }
              className="w-full h-10 rounded-xl border border-[#EADFC7] bg-[#FAF7F0] px-3 text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#2B2410] mb-1">
              Working Hours
            </label>
            <input
              type="text"
              value={settings.workingHours}
              onChange={(e) =>
                setSettings({ ...settings, workingHours: e.target.value })
              }
              className="w-full h-10 rounded-xl border border-[#EADFC7] bg-[#FAF7F0] px-3 text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#2B2410] mb-1">
              Instagram URL
            </label>
            <input
              type="url"
              value={settings.instagramUrl}
              onChange={(e) =>
                setSettings({ ...settings, instagramUrl: e.target.value })
              }
              className="w-full h-10 rounded-xl border border-[#EADFC7] bg-[#FAF7F0] px-3 text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#2B2410] mb-1">
              Facebook URL
            </label>
            <input
              type="url"
              value={settings.facebookUrl}
              onChange={(e) =>
                setSettings({ ...settings, facebookUrl: e.target.value })
              }
              className="w-full h-10 rounded-xl border border-[#EADFC7] bg-[#FAF7F0] px-3 text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#2B2410] mb-1">
              YouTube URL (Optional)
            </label>
            <input
              type="text"
              value={settings.youtubeUrl}
              onChange={(e) =>
                setSettings({ ...settings, youtubeUrl: e.target.value })
              }
              placeholder="https://youtube.com/@..."
              className="w-full h-10 rounded-xl border border-[#EADFC7] bg-[#FAF7F0] px-3 text-sm"
            />
          </div>

          <div className="sm:col-span-2 lg:col-span-3">
            <label className="block text-xs font-bold uppercase tracking-wider text-[#2B2410] mb-1">
              Default WhatsApp Enquiry Message
            </label>
            <input
              type="text"
              value={settings.defaultEnquiryMessage}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  defaultEnquiryMessage: e.target.value,
                })
              }
              className="w-full h-10 rounded-xl border border-[#EADFC7] bg-[#FAF7F0] px-3 text-sm"
            />
          </div>

          <div className="sm:col-span-2 lg:col-span-3 flex items-center justify-between pt-2">
            <div className="flex items-center gap-2 text-xs text-[#6E6243]">
              <Globe className="w-4 h-4 text-[#D99B00]" />
              <span>Remember to click Save Site Changes after editing.</span>
            </div>
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#2B2410] hover:bg-[#3A3015] text-[#F5B700] text-xs font-extrabold shadow-md disabled:opacity-60"
            >
              {saving ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Save className="w-4 h-4" />
              )}
              <span>Save All Changes</span>
            </button>
          </div>
        </div>
      </section>
      {/* 5. Homepage Sections Visibility & Order */}
      <section className="bg-white rounded-3xl border border-[#EADFC7] p-5 sm:p-6 shadow-sm space-y-4">
        <h3 className="font-serif text-lg font-bold text-[#2B2410]">
          5. Show / Hide &amp; Reorder All 16 Homepage Sections
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {[...(hp.sections || [])].sort((a, b) => a.order - b.order).map((sec, idx, arr) => (
            <div key={sec.id} className="flex items-center justify-between gap-2 p-3 rounded-xl bg-[#FAF7F0] border border-[#EADFC7]">
              <label className="inline-flex items-center gap-2 text-xs font-bold cursor-pointer">
                <input
                  type="checkbox"
                  checked={sec.visible}
                  onChange={(e) => {
                    const next = arr.map((s) => s.id === sec.id ? { ...s, visible: e.target.checked } : s);
                    setSettings({ ...settings, homepageConfig: { ...hp, sections: next } });
                  }}
                />
                <span>{sec.label}</span>
              </label>
              <div className="flex items-center gap-1">
                <button type="button" disabled={idx === 0} onClick={() => {
                  const copy = [...arr];
                  [copy[idx - 1], copy[idx]] = [copy[idx], copy[idx - 1]];
                  const reordered = copy.map((s, i) => ({ ...s, order: i + 1 }));
                  setSettings({ ...settings, homepageConfig: { ...hp, sections: reordered } });
                }} className="p-1 rounded bg-white border border-[#EADFC7] disabled:opacity-40"><ArrowUp className="w-3 h-3" /></button>
                <button type="button" disabled={idx === arr.length - 1} onClick={() => {
                  const copy = [...arr];
                  [copy[idx + 1], copy[idx]] = [copy[idx], copy[idx + 1]];
                  const reordered = copy.map((s, i) => ({ ...s, order: i + 1 }));
                  setSettings({ ...settings, homepageConfig: { ...hp, sections: reordered } });
                }} className="p-1 rounded bg-white border border-[#EADFC7] disabled:opacity-40"><ArrowDown className="w-3 h-3" /></button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 6. About Page, Contact Page, FAQs & Footer Text */}
      {settings.websiteContent && (
        <section className="bg-white rounded-3xl border border-[#EADFC7] p-5 sm:p-6 shadow-sm space-y-4">
          <h3 className="font-serif text-lg font-bold text-[#2B2410]">
            6. About Page, Contact Page, FAQs &amp; Footer Content
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold mb-1">About Headline</label>
              <input value={settings.websiteContent.about.headline} onChange={(e) => setSettings({ ...settings, websiteContent: { ...settings.websiteContent, about: { ...settings.websiteContent.about, headline: e.target.value } } })} className="w-full h-10 rounded-xl border border-[#EADFC7] bg-[#FAF7F0] px-3 text-xs font-bold" />
            </div>
            <div>
              <label className="block text-xs font-bold mb-1">Contact Headline</label>
              <input value={settings.websiteContent.contact.headline} onChange={(e) => setSettings({ ...settings, websiteContent: { ...settings.websiteContent, contact: { ...settings.websiteContent.contact, headline: e.target.value } } })} className="w-full h-10 rounded-xl border border-[#EADFC7] bg-[#FAF7F0] px-3 text-xs font-bold" />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-bold mb-1">About Story Paragraph 1</label>
              <textarea rows={2} value={settings.websiteContent.about.paragraph1} onChange={(e) => setSettings({ ...settings, websiteContent: { ...settings.websiteContent, about: { ...settings.websiteContent.about, paragraph1: e.target.value } } })} className="w-full rounded-xl border border-[#EADFC7] bg-[#FAF7F0] p-2.5 text-xs" />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-bold mb-1">About Story Paragraph 2</label>
              <textarea rows={2} value={settings.websiteContent.about.paragraph2} onChange={(e) => setSettings({ ...settings, websiteContent: { ...settings.websiteContent, about: { ...settings.websiteContent.about, paragraph2: e.target.value } } })} className="w-full rounded-xl border border-[#EADFC7] bg-[#FAF7F0] p-2.5 text-xs" />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-bold mb-1">Footer Description</label>
              <textarea rows={2} value={settings.footerDescription} onChange={(e) => setSettings({ ...settings, footerDescription: e.target.value })} className="w-full rounded-xl border border-[#EADFC7] bg-[#FAF7F0] p-2.5 text-xs" />
            </div>
          </div>

          <div className="space-y-2 pt-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold">Website FAQs ({settings.websiteContent.faqs.length})</span>
              <button type="button" onClick={() => setSettings({ ...settings, websiteContent: { ...settings.websiteContent, faqs: [...settings.websiteContent.faqs, { question: "New Question?", answer: "Answer here." }] } })} className="px-3 py-1 rounded-full bg-[#FFF3C4] text-xs font-bold">+ Add FAQ</button>
            </div>
            {settings.websiteContent.faqs.map((faq, idx) => (
              <div key={idx} className="p-3 rounded-xl bg-[#FAF7F0] border border-[#EADFC7] space-y-2">
                <div className="flex gap-2">
                  <input value={faq.question} onChange={(e) => {
                    const next = [...settings.websiteContent.faqs];
                    next[idx] = { ...next[idx], question: e.target.value };
                    setSettings({ ...settings, websiteContent: { ...settings.websiteContent, faqs: next } });
                  }} className="flex-1 h-9 rounded-lg border border-[#EADFC7] bg-white px-2.5 text-xs font-bold" />
                  <button type="button" onClick={() => {
                    const next = settings.websiteContent.faqs.filter((_, i) => i !== idx);
                    setSettings({ ...settings, websiteContent: { ...settings.websiteContent, faqs: next } });
                  }} className="px-2.5 rounded-lg bg-rose-50 text-rose-700 text-xs font-bold">Delete</button>
                </div>
                <textarea rows={2} value={faq.answer} onChange={(e) => {
                  const next = [...settings.websiteContent.faqs];
                  next[idx] = { ...next[idx], answer: e.target.value };
                  setSettings({ ...settings, websiteContent: { ...settings.websiteContent, faqs: next } });
                }} className="w-full rounded-lg border border-[#EADFC7] bg-white p-2 text-xs" />
              </div>
            ))}
          </div>
        </section>
      )}
    </form>
  );
}
