"use client";

import React, { useCallback, useEffect, useState } from "react";
import { Plus, Pencil, Trash2, Upload, Save, X, Loader2, MapPin, Search } from "lucide-react";
import { useAuth } from "@/context/AuthContext";

interface DestinationItem {
  id: string;
  slug: string;
  name: string;
  state: string;
  region: string;
  description: string;
  bestTimeToVisit: string;
  startingPrice: number;
  rating: number;
  image: string;
  highlights: string[];
  isPopular: boolean;
  popularOrder: number;
  isPublished: boolean;
}

const EMPTY_DEST: Omit<DestinationItem, "id" | "slug"> = {
  name: "",
  state: "",
  region: "South India",
  description: "",
  bestTimeToVisit: "October to March",
  startingPrice: 12000,
  rating: 4.8,
  image: "/images/kashmir-dal-lake.jpg",
  highlights: [],
  isPopular: true,
  popularOrder: 0,
  isPublished: true,
};

export default function DestinationsManagerTab({ onStatsChanged }: { onStatsChanged?: () => void }) {
  const { showToast } = useAuth();
  const [items, setItems] = useState<DestinationItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");
  const [editingId, setEditingId] = useState<string | "NEW" | null>(null);
  const [form, setForm] = useState(EMPTY_DEST);
  const [highlightsText, setHighlightsText] = useState("");
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch(`/api/admin/destinations?limit=100&q=${encodeURIComponent(query)}`);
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
    setForm(EMPTY_DEST);
    setHighlightsText("");
  };

  const startEdit = (d: DestinationItem) => {
    setEditingId(d.id);
    setForm({
      name: d.name,
      state: d.state,
      region: d.region,
      description: d.description,
      bestTimeToVisit: d.bestTimeToVisit || "October to March",
      startingPrice: d.startingPrice,
      rating: d.rating,
      image: d.image,
      highlights: d.highlights || [],
      isPopular: d.isPopular,
      popularOrder: d.popularOrder,
      isPublished: d.isPublished,
    });
    setHighlightsText((d.highlights || []).join(", "));
  };

  const handleUpload = async (files: FileList | null) => {
    if (!files?.[0]) return;
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append("file", files[0]);
      fd.append("category", "DESTINATION");
      const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
      const data = await res.json();
      const url = data.image?.url || data.images?.[0]?.url;
      if (res.ok && url) {
        setForm((f) => ({ ...f, image: url }));
        showToast("Destination image uploaded", "success");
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
        startingPrice: Number(form.startingPrice) || 0,
        rating: Number(form.rating) || 4.8,
        popularOrder: Number(form.popularOrder) || 0,
        highlights: highlightsText.split(",").map((s) => s.trim()).filter(Boolean),
      };
      const url = editingId === "NEW" ? "/api/admin/destinations" : `/api/admin/destinations/${editingId}`;
      const method = editingId === "NEW" ? "POST" : "PATCH";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) {
        showToast(data.error || "Could not save destination", "error");
        return;
      }
      showToast(editingId === "NEW" ? "Destination added!" : "Destination updated!", "success");
      setEditingId(null);
      await load();
      onStatsChanged?.();
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string, name: string) => {
    if (!confirm(`Delete destination "${name}"?`)) return;
    const res = await fetch(`/api/admin/destinations/${id}`, { method: "DELETE" });
    if (res.ok) {
      showToast("Destination deleted", "success");
      await load();
      onStatsChanged?.();
    } else {
      showToast("Failed to delete destination", "error");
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
            placeholder="Search destinations or states..."
            className="w-full h-10 pl-9 pr-3 rounded-xl border border-[#EADFC7] bg-[#FAF7F0] text-xs"
          />
        </div>
        <button
          type="button"
          onClick={startNew}
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#2B2410] text-[#F5B700] text-xs font-extrabold"
        >
          <Plus className="w-4 h-4" />
          <span>Add Destination</span>
        </button>
      </div>

      {editingId && (
        <form onSubmit={handleSave} className="bg-white p-5 rounded-3xl border-2 border-[#F5B700] space-y-4 shadow-md">
          <div className="flex items-center justify-between">
            <h3 className="font-serif text-lg font-black">{editingId === "NEW" ? "New Destination" : "Edit Destination"}</h3>
            <button type="button" onClick={() => setEditingId(null)} className="p-1.5 rounded-lg hover:bg-[#FAF7F0]"><X className="w-4 h-4" /></button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <input required placeholder="Destination Name (e.g. Munnar)" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="h-10 rounded-xl border border-[#EADFC7] bg-[#FAF7F0] px-3 text-xs font-bold" />
            <input required placeholder="State (e.g. Kerala)" value={form.state} onChange={(e) => setForm({ ...form, state: e.target.value })} className="h-10 rounded-xl border border-[#EADFC7] bg-[#FAF7F0] px-3 text-xs" />
            <select value={form.region} onChange={(e) => setForm({ ...form, region: e.target.value })} className="h-10 rounded-xl border border-[#EADFC7] bg-[#FAF7F0] px-3 text-xs">
              <option>South India</option>
              <option>North India</option>
              <option>Himalayas</option>
              <option>West India</option>
              <option>East &amp; Northeast</option>
              <option>Islands</option>
            </select>
            <input type="number" placeholder="Starting Price (INR)" value={form.startingPrice} onChange={(e) => setForm({ ...form, startingPrice: Number(e.target.value) })} className="h-10 rounded-xl border border-[#EADFC7] bg-[#FAF7F0] px-3 text-xs" />
            <input placeholder="Best Time (e.g. Oct - Mar)" value={form.bestTimeToVisit} onChange={(e) => setForm({ ...form, bestTimeToVisit: e.target.value })} className="h-10 rounded-xl border border-[#EADFC7] bg-[#FAF7F0] px-3 text-xs" />
            <input type="number" placeholder="Display Order (0, 1, 2...)" value={form.popularOrder} onChange={(e) => setForm({ ...form, popularOrder: Number(e.target.value) })} className="h-10 rounded-xl border border-[#EADFC7] bg-[#FAF7F0] px-3 text-xs" />
          </div>
          <textarea required rows={3} placeholder="Destination overview (min 10 chars)..." value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="w-full rounded-xl border border-[#EADFC7] bg-[#FAF7F0] p-3 text-xs" />
          <input placeholder="Highlights (comma-separated: Tea Gardens, Eravikulam Park, Waterfalls)" value={highlightsText} onChange={(e) => setHighlightsText(e.target.value)} className="w-full h-10 rounded-xl border border-[#EADFC7] bg-[#FAF7F0] px-3 text-xs" />
          <div className="flex flex-col sm:flex-row items-center gap-3">
            <input required placeholder="Cover Image URL" value={form.image} onChange={(e) => setForm({ ...form, image: e.target.value })} className="flex-1 w-full h-10 rounded-xl border border-[#EADFC7] bg-[#FAF7F0] px-3 text-xs" />
            <label className="inline-flex items-center gap-2 px-4 h-10 rounded-full bg-[#FFF3C4] text-xs font-bold cursor-pointer">
              {uploading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Upload className="w-4 h-4" />}
              <span>Upload Photo</span>
              <input type="file" accept="image/*" className="hidden" onChange={(e) => handleUpload(e.target.files)} />
            </label>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <div className="flex items-center gap-4 text-xs font-bold">
              <label className="inline-flex items-center gap-1.5"><input type="checkbox" checked={form.isPopular} onChange={(e) => setForm({ ...form, isPopular: e.target.checked })} /> Popular</label>
              <label className="inline-flex items-center gap-1.5"><input type="checkbox" checked={form.isPublished} onChange={(e) => setForm({ ...form, isPublished: e.target.checked })} /> Published</label>
            </div>
            <button type="submit" disabled={saving} className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#2B2410] text-[#F5B700] text-xs font-extrabold">
              {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
              <span>Save Destination</span>
            </button>
          </div>
        </form>
      )}

      {loading ? (
        <div className="py-12 text-center text-xs text-[#5C5238]">Loading destinations...</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {items.map((d) => (
            <div key={d.id} className="bg-white rounded-2xl border border-[#EADFC7] overflow-hidden shadow-sm flex flex-col">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={d.image} alt={d.name} className="w-full h-40 object-cover bg-[#EFE6D2]" />
              <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="font-serif font-bold text-base">{d.name}</h4>
                    <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-[#FFF3C4]">{d.region}</span>
                  </div>
                  <p className="text-xs text-[#6E6243] flex items-center gap-1 mt-0.5"><MapPin className="w-3 h-3" /> {d.state} • From ₹{d.startingPrice.toLocaleString("en-IN")}</p>
                  <p className="text-xs text-[#5C5238] line-clamp-2 mt-2">{d.description}</p>
                </div>
                <div className="flex items-center justify-end gap-2 pt-2 border-t border-[#EADFC7]">
                  <button type="button" onClick={() => startEdit(d)} className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#FAF7F0] border border-[#EADFC7] text-xs font-bold"><Pencil className="w-3.5 h-3.5" /> Edit</button>
                  <button type="button" onClick={() => handleDelete(d.id, d.name)} className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-rose-50 border border-rose-200 text-rose-700 text-xs font-bold"><Trash2 className="w-3.5 h-3.5" /> Delete</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}