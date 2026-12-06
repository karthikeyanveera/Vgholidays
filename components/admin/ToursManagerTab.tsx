"use client";

import React, { useCallback, useEffect, useState } from "react";
import { Plus, Pencil, Trash2, Upload, Save, X, Loader2, Compass, Search } from "lucide-react";
import { useAuth } from "@/context/AuthContext";

interface TourItem {
  id: string;
  slug: string;
  title: string;
  destinationName: string;
  state: string;
  durationDays: number;
  durationNights: number;
  price: number;
  groupPrice?: number | null;
  summary: string;
  description: string;
  heroImage: string;
  availabilityStatus: "AVAILABLE" | "LIMITED" | "SEASONAL" | "SOLD_OUT";
  availableDates: string[];
  maxGroupSize?: number | null;
  isFeatured: boolean;
  isPublished: boolean;
}

const EMPTY_TOUR: Omit<TourItem, "id" | "slug"> = {
  title: "",
  destinationName: "",
  state: "",
  durationDays: 4,
  durationNights: 3,
  price: 14999,
  groupPrice: 12999,
  summary: "",
  description: "",
  heroImage: "/images/sabarimala-forest.jpg",
  availabilityStatus: "AVAILABLE",
  availableDates: [],
  maxGroupSize: 20,
  isFeatured: true,
  isPublished: true,
};

export default function ToursManagerTab({ onStatsChanged }: { onStatsChanged?: () => void }) {
  const { showToast } = useAuth();
  const [items, setItems] = useState<TourItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");
  const [editingId, setEditingId] = useState<string | "NEW" | null>(null);
  const [form, setForm] = useState(EMPTY_TOUR);
  const [datesText, setDatesText] = useState("");
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch(`/api/admin/tours?limit=100&q=${encodeURIComponent(query)}`);
      const data = await res.json();
      if (res.ok) setItems(data.items || []);
    } finally {
      setLoading(false);
    }
  }, [query]);

  useEffect(() => {
    load();
  }, [load]);

  const startNew = () => {
    setEditingId("NEW");
    setForm(EMPTY_TOUR);
    setDatesText("");
  };

  const startEdit = (t: TourItem) => {
    setEditingId(t.id);
    setForm({
      title: t.title,
      destinationName: t.destinationName,
      state: t.state || "",
      durationDays: t.durationDays,
      durationNights: t.durationNights,
      price: t.price,
      groupPrice: t.groupPrice ?? null,
      summary: t.summary,
      description: t.description,
      heroImage: t.heroImage,
      availabilityStatus: t.availabilityStatus,
      availableDates: t.availableDates || [],
      maxGroupSize: t.maxGroupSize ?? 20,
      isFeatured: t.isFeatured,
      isPublished: t.isPublished,
    });
    setDatesText((t.availableDates || []).join(", "));
  };

  const handleUpload = async (files: FileList | null) => {
    if (!files?.[0]) return;
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append("file", files[0]);
      fd.append("category", "TOUR");
      const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
      const data = await res.json();
      const url = data.image?.url || data.images?.[0]?.url;
      if (res.ok && url) {
        setForm((f) => ({ ...f, heroImage: url }));
        showToast("Tour photo uploaded", "success");
      } else {
        showToast(data.error || "Upload failed", "error");
      }
    } finally {
      setUploading(false);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = {
        ...form,
        durationDays: Number(form.durationDays) || 1,
        durationNights: Number(form.durationNights) || 0,
        price: Number(form.price) || 5000,
        groupPrice: form.groupPrice ? Number(form.groupPrice) : null,
        maxGroupSize: form.maxGroupSize ? Number(form.maxGroupSize) : null,
        availableDates: datesText.split(",").map((s) => s.trim()).filter(Boolean),
      };
      const url = editingId === "NEW" ? "/api/admin/tours" : `/api/admin/tours/${editingId}`;
      const method = editingId === "NEW" ? "POST" : "PATCH";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) {
        showToast(data.error || "Could not save group tour", "error");
        return;
      }
      showToast(editingId === "NEW" ? "Group tour added!" : "Group tour updated!", "success");
      setEditingId(null);
      await load();
      onStatsChanged?.();
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string, title: string) => {
    if (!confirm(`Delete group tour "${title}"?`)) return;
    const res = await fetch(`/api/admin/tours/${id}`, { method: "DELETE" });
    if (res.ok) {
      showToast("Group tour deleted", "success");
      await load();
      onStatsChanged?.();
    } else {
      showToast("Failed to delete group tour", "error");
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-4 rounded-2xl border border-[#EADFC7]">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-[#6E6243] absolute left-3 top-3" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search group tours..."
            className="w-full h-10 pl-9 pr-3 rounded-xl border border-[#EADFC7] bg-[#FAF7F0] text-xs"
          />
        </div>
        <button
          type="button"
          onClick={startNew}
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#2B2410] text-[#F5B700] text-xs font-extrabold"
        >
          <Plus className="w-4 h-4" />
          <span>Add Group Tour</span>
        </button>
      </div>

      {editingId && (
        <form onSubmit={handleSave} className="bg-white p-5 rounded-3xl border-2 border-[#F5B700] space-y-4 shadow-md">
          <div className="flex items-center justify-between">
            <h3 className="font-serif text-lg font-black">{editingId === "NEW" ? "New Group Tour" : "Edit Group Tour"}</h3>
            <button type="button" onClick={() => setEditingId(null)} className="p-1.5 rounded-lg hover:bg-[#FAF7F0]"><X className="w-4 h-4" /></button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <input required placeholder="Tour Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="h-10 rounded-xl border border-[#EADFC7] bg-[#FAF7F0] px-3 text-xs font-bold" />
            <input required placeholder="Destination Name" value={form.destinationName} onChange={(e) => setForm({ ...form, destinationName: e.target.value })} className="h-10 rounded-xl border border-[#EADFC7] bg-[#FAF7F0] px-3 text-xs" />
            <input placeholder="State" value={form.state} onChange={(e) => setForm({ ...form, state: e.target.value })} className="h-10 rounded-xl border border-[#EADFC7] bg-[#FAF7F0] px-3 text-xs" />
            <input type="number" required placeholder="Days" value={form.durationDays} onChange={(e) => setForm({ ...form, durationDays: Number(e.target.value) })} className="h-10 rounded-xl border border-[#EADFC7] bg-[#FAF7F0] px-3 text-xs" />
            <input type="number" required placeholder="Nights" value={form.durationNights} onChange={(e) => setForm({ ...form, durationNights: Number(e.target.value) })} className="h-10 rounded-xl border border-[#EADFC7] bg-[#FAF7F0] px-3 text-xs" />
            <input type="number" required placeholder="Per-Person Price (INR)" value={form.price} onChange={(e) => setForm({ ...form, price: Number(e.target.value) })} className="h-10 rounded-xl border border-[#EADFC7] bg-[#FAF7F0] px-3 text-xs font-bold" />
            <input type="number" placeholder="Group Price (INR)" value={form.groupPrice ?? ""} onChange={(e) => setForm({ ...form, groupPrice: e.target.value ? Number(e.target.value) : null })} className="h-10 rounded-xl border border-[#EADFC7] bg-[#FAF7F0] px-3 text-xs" />
            <input type="number" placeholder="Max Group Size" value={form.maxGroupSize ?? ""} onChange={(e) => setForm({ ...form, maxGroupSize: e.target.value ? Number(e.target.value) : null })} className="h-10 rounded-xl border border-[#EADFC7] bg-[#FAF7F0] px-3 text-xs" />
            <select value={form.availabilityStatus} onChange={(e) => setForm({ ...form, availabilityStatus: e.target.value as TourItem["availabilityStatus"] })} className="h-10 rounded-xl border border-[#EADFC7] bg-[#FAF7F0] px-3 text-xs">
              <option value="AVAILABLE">AVAILABLE</option>
              <option value="LIMITED">LIMITED SEATS</option>
              <option value="SEASONAL">SEASONAL</option>
              <option value="SOLD_OUT">SOLD OUT</option>
            </select>
          </div>
          <input required placeholder="Short Summary (min 10 chars)" value={form.summary} onChange={(e) => setForm({ ...form, summary: e.target.value })} className="w-full h-10 rounded-xl border border-[#EADFC7] bg-[#FAF7F0] px-3 text-xs" />
          <textarea required rows={3} placeholder="Detailed Description (min 10 chars)..." value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="w-full rounded-xl border border-[#EADFC7] bg-[#FAF7F0] p-3 text-xs" />
          <input placeholder="Departure Dates (comma-separated: 15 Dec 2026, 24 Dec 2026)" value={datesText} onChange={(e) => setDatesText(e.target.value)} className="w-full h-10 rounded-xl border border-[#EADFC7] bg-[#FAF7F0] px-3 text-xs" />
          <div className="flex flex-col sm:flex-row items-center gap-3">
            <input required placeholder="Hero Image URL" value={form.heroImage} onChange={(e) => setForm({ ...form, heroImage: e.target.value })} className="flex-1 w-full h-10 rounded-xl border border-[#EADFC7] bg-[#FAF7F0] px-3 text-xs" />
            <label className="inline-flex items-center gap-2 px-4 h-10 rounded-full bg-[#FFF3C4] text-xs font-bold cursor-pointer">
              {uploading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Upload className="w-4 h-4" />}
              <span>Upload Photo</span>
              <input type="file" accept="image/*" className="hidden" onChange={(e) => handleUpload(e.target.files)} />
            </label>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <div className="flex items-center gap-4 text-xs font-bold">
              <label className="inline-flex items-center gap-1.5"><input type="checkbox" checked={form.isFeatured} onChange={(e) => setForm({ ...form, isFeatured: e.target.checked })} /> Featured</label>
              <label className="inline-flex items-center gap-1.5"><input type="checkbox" checked={form.isPublished} onChange={(e) => setForm({ ...form, isPublished: e.target.checked })} /> Published</label>
            </div>
            <button type="submit" disabled={saving} className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#2B2410] text-[#F5B700] text-xs font-extrabold">
              {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
              <span>Save Group Tour</span>
            </button>
          </div>
        </form>
      )}

      {loading ? (
        <div className="py-12 text-center text-xs text-[#5C5238]">Loading group tours...</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {items.map((t) => (
            <div key={t.id} className="bg-white rounded-2xl border border-[#EADFC7] overflow-hidden shadow-sm flex flex-col">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={t.heroImage} alt={t.title} className="w-full h-40 object-cover bg-[#EFE6D2]" />
              <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="font-serif font-bold text-base">{t.title}</h4>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#FFF3C4]">{t.availabilityStatus}</span>
                  </div>
                  <p className="text-xs text-[#6E6243] flex items-center gap-1 mt-0.5"><Compass className="w-3 h-3" /> {t.destinationName} • {t.durationDays}D/{t.durationNights}N • ₹{t.price.toLocaleString("en-IN")}</p>
                  <p className="text-xs text-[#5C5238] line-clamp-2 mt-2">{t.summary}</p>
                </div>
                <div className="flex items-center justify-end gap-2 pt-2 border-t border-[#EADFC7]">
                  <button type="button" onClick={() => startEdit(t)} className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#FAF7F0] border border-[#EADFC7] text-xs font-bold"><Pencil className="w-3.5 h-3.5" /> Edit</button>
                  <button type="button" onClick={() => handleDelete(t.id, t.title)} className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-rose-50 border border-rose-200 text-rose-700 text-xs font-bold"><Trash2 className="w-3.5 h-3.5" /> Delete</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}