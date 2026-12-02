"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import {
  Plus,
  Search,
  Star,
  ArrowUp,
  ArrowDown,
  Pencil,
  Trash2,
  Eye,
  EyeOff,
  Loader2,
  X,
  Save,
  AlertTriangle,
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import PackageImageManager from "./PackageImageManager";
import type { AdminItineraryDay, AdminPackageItem } from "./types";

const THEME_OPTIONS = [
  "Pilgrimage",
  "Hill Station",
  "Hills",
  "Beaches",
  "Heritage",
  "Wildlife",
  "Honeymoon",
  "Family",
  "Group Tour",
  "Adventure",
  "Cultural",
];

const REGION_OPTIONS = [
  "South India",
  "North India",
  "West India",
  "East India",
  "Northeast India",
  "Central India",
  "Himalayas",
];

function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function emptyDraft(): AdminPackageItem {
  return {
    id: "",
    slug: "",
    title: "",
    destination: "",
    destinationId: "",
    state: "",
    region: "South India",
    theme: "Family",
    durationDays: 4,
    durationNights: 3,
    price: 15999,
    originalPrice: null,
    summary: "",
    description: "",
    heroImage: "/images/kashmir-dal-lake.jpg",
    thumbnail: "/images/kashmir-dal-lake.jpg",
    images: ["/images/kashmir-dal-lake.jpg"],
    itinerary: [
      {
        day: 1,
        title: "Arrival & Local Sightseeing",
        description: "Meet our representative on arrival and transfer to your verified hotel.",
        meals: "Dinner",
        hotel: "3-Star Comfort Stay",
      },
    ],
    inclusions: ["Verified hotel accommodation", "Private AC transfers", "Daily breakfast"],
    exclusions: ["Airfare / train tickets", "Personal expenses & entry tickets"],
    activities: ["Sightseeing"],
    travelType: ["Family"],
    accommodation: "Verified handpicked stays",
    transportation: "Private AC vehicle",
    meals: "Daily Breakfast & Dinner",
    bestTimeToVisit: "October to March",
    preferenceTags: ["Senior-citizen friendly"],
    isPopular: true,
    popularOrder: 0,
    isPublished: true,
  };
}

interface PackagesManagerTabProps {
  onStatsChanged?: () => void;
}

export default function PackagesManagerTab({ onStatsChanged }: PackagesManagerTabProps) {
  const { showToast } = useAuth();
  const [items, setItems] = useState<AdminPackageItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<"ALL" | "FEATURED" | "PUBLISHED" | "DRAFT">("ALL");

  const [editing, setEditing] = useState<AdminPackageItem | null>(null);
  const [slugLocked, setSlugLocked] = useState(false);
  const [saving, setSaving] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<AdminPackageItem | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [newInclusion, setNewInclusion] = useState("");
  const [newExclusion, setNewExclusion] = useState("");

  const fetchPackages = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/packages?limit=100");
      const data = await res.json();
      if (res.ok && Array.isArray(data.items)) {
        setItems(data.items);
      } else {
        showToast(data.error || "Could not load packages", "error");
      }
    } catch {
      showToast("Network error while loading packages", "error");
    } finally {
      setLoading(false);
    }
  }, [showToast]);

  useEffect(() => {
    fetchPackages();
  }, [fetchPackages]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return items.filter((pkg) => {
      if (statusFilter === "FEATURED" && !pkg.isPopular) return false;
      if (statusFilter === "PUBLISHED" && !pkg.isPublished) return false;
      if (statusFilter === "DRAFT" && pkg.isPublished) return false;
      if (!q) return true;
      return (
        pkg.title.toLowerCase().includes(q) ||
        pkg.destination.toLowerCase().includes(q) ||
        pkg.theme.toLowerCase().includes(q) ||
        pkg.slug.toLowerCase().includes(q)
      );
    });
  }, [items, search, statusFilter]);

  const openCreate = () => {
    setEditing(emptyDraft());
    setSlugLocked(false);
  };

  const openEdit = (pkg: AdminPackageItem) => {
    setEditing({
      ...pkg,
      images: Array.isArray(pkg.images) && pkg.images.length > 0 ? pkg.images : [pkg.heroImage],
      itinerary: Array.isArray(pkg.itinerary) ? pkg.itinerary : [],
      inclusions: Array.isArray(pkg.inclusions) ? pkg.inclusions : [],
      exclusions: Array.isArray(pkg.exclusions) ? pkg.exclusions : [],
      travelType: Array.isArray(pkg.travelType) ? pkg.travelType : [pkg.theme],
    });
    setSlugLocked(true);
  };

  const toggleFlag = async (
    pkg: AdminPackageItem,
    field: "isPopular" | "isPublished"
  ) => {
    const nextVal = !pkg[field];
    try {
      const res = await fetch(`/api/admin/packages/${pkg.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ [field]: nextVal }),
      });
      const data = await res.json();
      if (!res.ok) {
        showToast(data.error || "Update failed", "error");
        return;
      }
      setItems((prev) => prev.map((p) => (p.id === pkg.id ? { ...p, [field]: nextVal } : p)));
      showToast(
        field === "isPopular"
          ? nextVal
            ? `"${pkg.title}" marked as Popular!`
            : `"${pkg.title}" removed from Popular.`
          : nextVal
          ? `"${pkg.title}" published live.`
          : `"${pkg.title}" moved to Drafts.`,
        "success"
      );
      onStatsChanged?.();
    } catch {
      showToast("Network error updating package", "error");
    }
  };

  const moveOrder = async (index: number, delta: -1 | 1) => {
    const targetIdx = index + delta;
    if (targetIdx < 0 || targetIdx >= filtered.length) return;

    const currentItem = filtered[index];
    const swapItem = filtered[targetIdx];
    const nextAll = [...items];
    const posA = nextAll.findIndex((p) => p.id === currentItem.id);
    const posB = nextAll.findIndex((p) => p.id === swapItem.id);
    if (posA === -1 || posB === -1) return;

    [nextAll[posA], nextAll[posB]] = [nextAll[posB], nextAll[posA]];
    setItems(nextAll);

    try {
      const res = await fetch("/api/admin/packages", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ orderedIds: nextAll.map((p) => p.id) }),
      });
      if (!res.ok) {
        showToast("Failed to save order", "error");
        fetchPackages();
        return;
      }
      showToast("Display priority updated.", "success");
    } catch {
      showToast("Network error saving order", "error");
      fetchPackages();
    }
  };

  const handleSavePackage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;

    if (!editing.heroImage) {
      showToast("Please upload or select a cover image.", "error");
      return;
    }

    setSaving(true);
    try {
      const isNew = !editing.id;
      const endpoint = isNew
        ? "/api/admin/packages"
        : `/api/admin/packages/${editing.id}`;
      const method = isNew ? "POST" : "PATCH";

      const payload = {
        title: editing.title,
        slug: editing.slug || slugify(editing.title),
        destination: editing.destination,
        destinationId: editing.destinationId || slugify(editing.destination),
        state: editing.state,
        region: editing.region,
        theme: editing.theme,
        durationDays: Number(editing.durationDays) || 1,
        durationNights: Number(editing.durationNights) || 0,
        price: Number(editing.price) || 1000,
        originalPrice: editing.originalPrice ? Number(editing.originalPrice) : null,
        summary: editing.summary,
        description: editing.description,
        heroImage: editing.heroImage,
        thumbnail: editing.heroImage,
        images: editing.images.length > 0 ? editing.images : [editing.heroImage],
        itinerary: editing.itinerary.map((day, i) => ({
          day: i + 1,
          title: day.title || `Day ${i + 1}`,
          description: day.description || "Sightseeing & transfer as per schedule.",
          meals: day.meals || "As per plan",
          hotel: day.hotel || "",
        })),
        inclusions: editing.inclusions,
        exclusions: editing.exclusions,
        travelType: Array.from(new Set([editing.theme, ...(editing.travelType || [])])),
        accommodation: editing.accommodation || "Verified handpicked stays",
        transportation: editing.transportation || "Private AC vehicle",
        meals: editing.meals || "Daily Breakfast",
        bestTimeToVisit: editing.bestTimeToVisit || "October to March",
        preferenceTags: editing.preferenceTags || [],
        isPopular: Boolean(editing.isPopular),
        popularOrder: Number(editing.popularOrder) || 0,
        isPublished: Boolean(editing.isPublished),
      };

      const res = await fetch(endpoint, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) {
        showToast(data.error || "Failed to save package", "error");
        return;
      }

      showToast(
        isNew ? `"${data.item.title}" created cleanly!` : `"${data.item.title}" updated!`,
        "success"
      );
      setEditing(null);
      await fetchPackages();
      onStatsChanged?.();
    } catch {
      showToast("Network error while saving package", "error");
    } finally {
      setSaving(false);
    }
  };

  const confirmDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      const res = await fetch(`/api/admin/packages/${deleteTarget.id}`, {
        method: "DELETE",
      });
      const data = await res.json();
      if (!res.ok) {
        showToast(data.error || "Could not delete package", "error");
        return;
      }
      setItems((prev) => prev.filter((p) => p.id !== deleteTarget.id));
      showToast(`Deleted "${deleteTarget.title}".`, "success");
      setDeleteTarget(null);
      onStatsChanged?.();
    } catch {
      showToast("Network error while deleting package", "error");
    } finally {
      setDeleting(false);
    }
  };

  const updateItineraryDay = (
    idx: number,
    patch: Partial<AdminItineraryDay>
  ) => {
    if (!editing) return;
    const next = [...editing.itinerary];
    next[idx] = { ...next[idx], ...patch, day: idx + 1 };
    setEditing({ ...editing, itinerary: next });
  };

  return (
    <div className="space-y-5">
      {/* Toolbar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 bg-white p-4 rounded-2xl border border-[#EADFC7] shadow-sm">
        <div className="flex flex-1 flex-col sm:flex-row gap-2.5">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-[#8B7D5B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search packages by title, destination, or theme..."
              className="w-full h-10 rounded-full border border-[#EADFC7] bg-[#FAF7F0] pl-10 pr-4 text-xs sm:text-sm text-[#2B2410] focus:outline-none focus:ring-2 focus:ring-[#F5B700]"
            />
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
            {(["ALL", "FEATURED", "PUBLISHED", "DRAFT"] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setStatusFilter(tab)}
                className={`px-3 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-colors ${
                  statusFilter === tab
                    ? "bg-[#2B2410] text-[#F5B700]"
                    : "bg-[#FAF7F0] text-[#5C5238] hover:bg-[#FFF3C4]"
                }`}
              >
                {tab === "FEATURED" ? "Popular" : tab.charAt(0) + tab.slice(1).toLowerCase()}
              </button>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={openCreate}
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#F5B700] hover:bg-[#E0A600] text-[#2B2410] font-extrabold text-xs sm:text-sm whitespace-nowrap shadow-sm"
        >
          <Plus className="w-4 h-4" />
          <span>Create New Package</span>
        </button>
      </div>

      {/* Packages list */}
      {loading ? (
        <div className="py-16 text-center text-sm text-[#5C5238] flex items-center justify-center gap-2">
          <Loader2 className="w-5 h-5 animate-spin text-[#D99B00]" />
          <span>Loading packages...</span>
        </div>
      ) : filtered.length === 0 ? (
        <div className="bg-white rounded-3xl border border-[#EADFC7] p-12 text-center space-y-3">
          <p className="font-serif text-xl font-bold text-[#2B2410]">
            No packages match this filter
          </p>
          <p className="text-xs text-[#6E6243]">
            Try clearing your search or create a brand new package.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-3">
          {filtered.map((pkg, idx) => (
            <div
              key={pkg.id}
              className="bg-white rounded-2xl border border-[#EADFC7] p-4 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-4"
            >
              <div className="flex items-start sm:items-center gap-3.5 min-w-0">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={pkg.heroImage}
                  alt={pkg.title}
                  className="w-20 h-16 sm:w-24 sm:h-18 rounded-xl object-cover object-center bg-[#EFE6D2] shrink-0 border border-[#EADFC7]"
                />
                <div className="min-w-0 space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-serif text-base sm:text-lg font-bold text-[#2B2410] truncate">
                      {pkg.title}
                    </h3>
                    {pkg.isPopular && (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#FFF3C4] text-[#2B2410] text-[10px] font-extrabold border border-[#F5B700]/40">
                        <Star className="w-2.5 h-2.5 fill-[#F5B700] text-[#D99B00]" />
                        Popular
                      </span>
                    )}
                    {!pkg.isPublished && (
                      <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-stone-200 text-stone-700 text-[10px] font-bold">
                        Draft
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-[#5C5238]">
                    {pkg.destination} · {pkg.theme} · {pkg.durationDays}D/{pkg.durationNights}N ·{" "}
                    <span className="font-bold text-[#2B2410]">
                      ₹{pkg.price.toLocaleString("en-IN")}
                    </span>
                  </p>
                </div>
              </div>

              {/* Action buttons */}
              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => toggleFlag(pkg, "isPopular")}
                  className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-bold border transition-colors ${
                    pkg.isPopular
                      ? "bg-[#FFF3C4] border-[#F5B700] text-[#2B2410]"
                      : "bg-[#FAF7F0] border-[#EADFC7] text-[#5C5238]"
                  }`}
                >
                  <Star className={`w-3.5 h-3.5 ${pkg.isPopular ? "fill-[#F5B700] text-[#D99B00]" : ""}`} />
                  <span>{pkg.isPopular ? "Popular" : "Mark Popular"}</span>
                </button>

                <button
                  type="button"
                  onClick={() => toggleFlag(pkg, "isPublished")}
                  className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-bold border transition-colors ${
                    pkg.isPublished
                      ? "bg-emerald-50 border-emerald-200 text-emerald-800"
                      : "bg-stone-100 border-stone-300 text-stone-700"
                  }`}
                >
                  {pkg.isPublished ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                  <span>{pkg.isPublished ? "Live" : "Hidden"}</span>
                </button>

                <div className="flex items-center border border-[#EADFC7] rounded-full overflow-hidden">
                  <button
                    type="button"
                    onClick={() => moveOrder(idx, -1)}
                    disabled={idx === 0}
                    title="Move priority up"
                    className="p-2 hover:bg-[#FAF7F0] text-[#2B2410] disabled:opacity-40"
                  >
                    <ArrowUp className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => moveOrder(idx, 1)}
                    disabled={idx === filtered.length - 1}
                    title="Move priority down"
                    className="p-2 hover:bg-[#FAF7F0] text-[#2B2410] border-l border-[#EADFC7] disabled:opacity-40"
                  >
                    <ArrowDown className="w-3.5 h-3.5" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => openEdit(pkg)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#2B2410] hover:bg-[#3A3015] text-[#F5B700] text-xs font-bold"
                >
                  <Pencil className="w-3.5 h-3.5" />
                  <span>Edit</span>
                </button>

                <button
                  type="button"
                  onClick={() => setDeleteTarget(pkg)}
                  className="p-2 rounded-full border border-rose-200 bg-rose-50 text-rose-700 hover:bg-rose-100"
                  title="Delete package"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Create / Edit Package Modal */}
      {editing && (
        <div
          className="fixed inset-0 z-[70] bg-[#1A1509]/70 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
          role="dialog"
          aria-modal="true"
        >
          <div className="bg-white rounded-3xl border border-[#EADFC7] shadow-2xl w-full max-w-4xl max-h-[92dvh] flex flex-col overflow-hidden">
            <div className="px-6 py-4 bg-[#FAF7F0] border-b border-[#EADFC7] flex items-center justify-between">
              <h2 className="font-serif text-xl sm:text-2xl font-black text-[#2B2410]">
                {editing.id ? `Edit: ${editing.title}` : "Create New Tour Package"}
              </h2>
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="p-2 rounded-full hover:bg-[#EADFC7]/50 text-[#2B2410]"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form
              onSubmit={handleSavePackage}
              className="flex-1 overflow-y-auto p-6 space-y-6"
            >
              {/* Basic details grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#2B2410] mb-1">
                    Package Title *
                  </label>
                  <input
                    type="text"
                    required
                    value={editing.title}
                    onChange={(e) => {
                      const title = e.target.value;
                      setEditing({
                        ...editing,
                        title,
                        slug: !editing.id && !slugLocked ? slugify(title) : editing.slug,
                      });
                    }}
                    placeholder="e.g. Sabarimala Pilgrimage Retreat"
                    className="w-full h-10 rounded-xl border border-[#EADFC7] bg-[#FAF7F0] px-3 text-sm text-[#2B2410]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#2B2410] mb-1">
                    URL Slug *
                  </label>
                  <input
                    type="text"
                    required
                    value={editing.slug}
                    onChange={(e) => {
                      setSlugLocked(true);
                      setEditing({ ...editing, slug: slugify(e.target.value) });
                    }}
                    placeholder="sabarimala-pilgrimage"
                    className="w-full h-10 rounded-xl border border-[#EADFC7] bg-[#FAF7F0] px-3 text-sm font-mono text-[#2B2410]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#2B2410] mb-1">
                    Destination *
                  </label>
                  <input
                    type="text"
                    required
                    value={editing.destination}
                    onChange={(e) =>
                      setEditing({ ...editing, destination: e.target.value })
                    }
                    placeholder="e.g. Kashmir / Sabarimala"
                    className="w-full h-10 rounded-xl border border-[#EADFC7] bg-[#FAF7F0] px-3 text-sm text-[#2B2410]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#2B2410] mb-1">
                    State / Region
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="text"
                      value={editing.state}
                      onChange={(e) =>
                        setEditing({ ...editing, state: e.target.value })
                      }
                      placeholder="State (e.g. Kerala)"
                      className="h-10 rounded-xl border border-[#EADFC7] bg-[#FAF7F0] px-3 text-sm text-[#2B2410]"
                    />
                    <select
                      value={editing.region}
                      onChange={(e) =>
                        setEditing({ ...editing, region: e.target.value })
                      }
                      className="h-10 rounded-xl border border-[#EADFC7] bg-[#FAF7F0] px-3 text-sm text-[#2B2410]"
                    >
                      {REGION_OPTIONS.map((r) => (
                        <option key={r} value={r}>
                          {r}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#2B2410] mb-1">
                    Category / Theme *
                  </label>
                  <select
                    value={editing.theme}
                    onChange={(e) =>
                      setEditing({ ...editing, theme: e.target.value })
                    }
                    className="w-full h-10 rounded-xl border border-[#EADFC7] bg-[#FAF7F0] px-3 text-sm text-[#2B2410]"
                  >
                    {THEME_OPTIONS.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-3 gap-2">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#2B2410] mb-1">
                      Days
                    </label>
                    <input
                      type="number"
                      min={1}
                      max={60}
                      required
                      value={editing.durationDays}
                      onChange={(e) =>
                        setEditing({
                          ...editing,
                          durationDays: Number(e.target.value),
                        })
                      }
                      className="w-full h-10 rounded-xl border border-[#EADFC7] bg-[#FAF7F0] px-3 text-sm text-[#2B2410]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#2B2410] mb-1">
                      Nights
                    </label>
                    <input
                      type="number"
                      min={0}
                      max={60}
                      required
                      value={editing.durationNights}
                      onChange={(e) =>
                        setEditing({
                          ...editing,
                          durationNights: Number(e.target.value),
                        })
                      }
                      className="w-full h-10 rounded-xl border border-[#EADFC7] bg-[#FAF7F0] px-3 text-sm text-[#2B2410]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#2B2410] mb-1">
                      Price (₹ INR)
                    </label>
                    <input
                      type="number"
                      min={500}
                      required
                      value={editing.price}
                      onChange={(e) =>
                        setEditing({ ...editing, price: Number(e.target.value) })
                      }
                      className="w-full h-10 rounded-xl border border-[#EADFC7] bg-[#FAF7F0] px-3 text-sm font-bold text-[#2B2410]"
                    />
                  </div>
                </div>
              </div>

              {/* Toggles */}
              <div className="flex flex-wrap items-center gap-6 p-4 rounded-2xl bg-[#FFFDF5] border border-[#EADFC7]">
                <label className="inline-flex items-center gap-2 cursor-pointer text-sm font-bold text-[#2B2410]">
                  <input
                    type="checkbox"
                    checked={editing.isPopular}
                    onChange={(e) =>
                      setEditing({ ...editing, isPopular: e.target.checked })
                    }
                    className="w-4 h-4 accent-[#F5B700]"
                  />
                  <span>Show in Popular Packages</span>
                </label>

                <label className="inline-flex items-center gap-2 cursor-pointer text-sm font-bold text-[#2B2410]">
                  <input
                    type="checkbox"
                    checked={editing.isPublished}
                    onChange={(e) =>
                      setEditing({ ...editing, isPublished: e.target.checked })
                    }
                    className="w-4 h-4 accent-emerald-600"
                  />
                  <span>Published on Website</span>
                </label>
              </div>

              {/* Summaries */}
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#2B2410] mb-1">
                    Short Summary (10-600 chars) *
                  </label>
                  <textarea
                    rows={2}
                    required
                    minLength={10}
                    value={editing.summary}
                    onChange={(e) =>
                      setEditing({ ...editing, summary: e.target.value })
                    }
                    className="w-full rounded-xl border border-[#EADFC7] bg-[#FAF7F0] p-3 text-sm text-[#2B2410]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#2B2410] mb-1">
                    Full Package Overview *
                  </label>
                  <textarea
                    rows={4}
                    required
                    minLength={10}
                    value={editing.description}
                    onChange={(e) =>
                      setEditing({ ...editing, description: e.target.value })
                    }
                    className="w-full rounded-xl border border-[#EADFC7] bg-[#FAF7F0] p-3 text-sm text-[#2B2410]"
                  />
                </div>
              </div>

              {/* Image Manager */}
              <PackageImageManager
                heroImage={editing.heroImage}
                gallery={editing.images}
                packageId={editing.id || undefined}
                onChange={(nextHero, nextGallery) =>
                  setEditing({
                    ...editing,
                    heroImage: nextHero,
                    thumbnail: nextHero,
                    images: nextGallery,
                  })
                }
              />

              {/* Day-by-Day Itinerary Builder */}
              <div className="rounded-2xl border border-[#EADFC7] bg-[#FAF7F0] p-4 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <h4 className="font-serif text-base font-bold text-[#2B2410]">
                    Day-by-Day Itinerary ({editing.itinerary.length} Days)
                  </h4>
                  <button
                    type="button"
                    onClick={() =>
                      setEditing({
                        ...editing,
                        itinerary: [
                          ...editing.itinerary,
                          {
                            day: editing.itinerary.length + 1,
                            title: `Day ${editing.itinerary.length + 1} Sightseeing`,
                            description: "",
                            meals: "Breakfast & Dinner",
                            hotel: "",
                          },
                        ],
                      })
                    }
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#2B2410] text-[#F5B700] text-xs font-bold"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add Day</span>
                  </button>
                </div>

                <div className="space-y-3">
                  {editing.itinerary.map((day, idx) => (
                    <div
                      key={idx}
                      className="rounded-xl bg-white border border-[#EADFC7] p-3 space-y-2"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-extrabold uppercase text-[#D99B00]">
                          Day {idx + 1}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            setEditing({
                              ...editing,
                              itinerary: editing.itinerary.filter((_, i) => i !== idx),
                            })
                          }
                          className="text-xs font-bold text-rose-600 hover:underline"
                        >
                          Remove Day
                        </button>
                      </div>
                      <input
                        type="text"
                        required
                        value={day.title}
                        onChange={(e) =>
                          updateItineraryDay(idx, { title: e.target.value })
                        }
                        placeholder="Day heading"
                        className="w-full h-9 rounded-lg border border-[#EADFC7] bg-[#FAF7F0] px-3 text-xs font-semibold text-[#2B2410]"
                      />
                      <textarea
                        rows={2}
                        required
                        value={day.description}
                        onChange={(e) =>
                          updateItineraryDay(idx, { description: e.target.value })
                        }
                        placeholder="Activities, darshan/sightseeing notes, transfers..."
                        className="w-full rounded-lg border border-[#EADFC7] bg-[#FAF7F0] p-2.5 text-xs text-[#2B2410]"
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* Inclusions & Exclusions */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="rounded-2xl border border-[#EADFC7] bg-[#FAF7F0] p-4 space-y-2.5">
                  <h4 className="font-serif text-sm font-bold text-[#2B2410]">
                    Inclusions
                  </h4>
                  <div className="flex gap-1.5">
                    <input
                      type="text"
                      value={newInclusion}
                      onChange={(e) => setNewInclusion(e.target.value)}
                      placeholder="Add inclusion..."
                      className="flex-1 h-9 rounded-lg border border-[#EADFC7] bg-white px-2.5 text-xs"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        const val = newInclusion.trim();
                        if (!val) return;
                        setEditing({
                          ...editing,
                          inclusions: [...editing.inclusions, val],
                        });
                        setNewInclusion("");
                      }}
                      className="px-3 h-9 rounded-lg bg-[#2B2410] text-[#F5B700] text-xs font-bold"
                    >
                      Add
                    </button>
                  </div>
                  <ul className="space-y-1.5">
                    {editing.inclusions.map((inc, idx) => (
                      <li
                        key={idx}
                        className="flex items-center justify-between gap-2 text-xs bg-white px-2.5 py-1.5 rounded-lg border border-[#EADFC7]"
                      >
                        <span className="truncate">{inc}</span>
                        <button
                          type="button"
                          onClick={() =>
                            setEditing({
                              ...editing,
                              inclusions: editing.inclusions.filter((_, i) => i !== idx),
                            })
                          }
                          className="text-rose-600 font-bold"
                        >
                          ×
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-2xl border border-[#EADFC7] bg-[#FAF7F0] p-4 space-y-2.5">
                  <h4 className="font-serif text-sm font-bold text-[#2B2410]">
                    Exclusions
                  </h4>
                  <div className="flex gap-1.5">
                    <input
                      type="text"
                      value={newExclusion}
                      onChange={(e) => setNewExclusion(e.target.value)}
                      placeholder="Add exclusion..."
                      className="flex-1 h-9 rounded-lg border border-[#EADFC7] bg-white px-2.5 text-xs"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        const val = newExclusion.trim();
                        if (!val) return;
                        setEditing({
                          ...editing,
                          exclusions: [...editing.exclusions, val],
                        });
                        setNewExclusion("");
                      }}
                      className="px-3 h-9 rounded-lg bg-[#2B2410] text-[#F5B700] text-xs font-bold"
                    >
                      Add
                    </button>
                  </div>
                  <ul className="space-y-1.5">
                    {editing.exclusions.map((exc, idx) => (
                      <li
                        key={idx}
                        className="flex items-center justify-between gap-2 text-xs bg-white px-2.5 py-1.5 rounded-lg border border-[#EADFC7]"
                      >
                        <span className="truncate">{exc}</span>
                        <button
                          type="button"
                          onClick={() =>
                            setEditing({
                              ...editing,
                              exclusions: editing.exclusions.filter((_, i) => i !== idx),
                            })
                          }
                          className="text-rose-600 font-bold"
                        >
                          ×
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="sticky bottom-0 bg-white pt-3 pb-1 border-t border-[#EADFC7] flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setEditing(null)}
                  className="px-5 py-2.5 rounded-full border border-[#EADFC7] text-xs font-bold text-[#5C5238]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#2B2410] hover:bg-[#3A3015] text-[#F5B700] text-xs sm:text-sm font-extrabold shadow-md disabled:opacity-60"
                >
                  {saving ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Saving Package...</span>
                    </>
                  ) : (
                    <>
                      <Save className="w-4 h-4" />
                      <span>Save Package</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteTarget && (
        <div
          className="fixed inset-0 z-[80] bg-[#1A1509]/70 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="bg-white rounded-3xl border border-[#EADFC7] shadow-2xl max-w-md w-full p-6 space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-rose-100 text-rose-700 flex items-center justify-center">
              <AlertTriangle className="w-6 h-6" />
            </div>
            <div className="space-y-1">
              <h3 className="font-serif text-xl font-black text-[#2B2410]">
                Delete &ldquo;{deleteTarget.title}&rdquo;?
              </h3>
              <p className="text-xs text-[#5C5238]">
                This permanently removes the package from the database and storefront. Any uploaded images not used by other packages will also be cleaned up.
              </p>
            </div>
            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setDeleteTarget(null)}
                className="px-4 py-2 rounded-full border border-[#EADFC7] text-xs font-bold text-[#5C5238]"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={deleting}
                onClick={confirmDelete}
                className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold disabled:opacity-60"
              >
                {deleting && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                <span>Delete Permanently</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
