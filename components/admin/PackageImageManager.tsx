"use client";

import React, { useRef, useState } from "react";
import {
  Upload,
  Plus,
  Star,
  Trash2,
  ArrowLeft,
  ArrowRight,
  Loader2,
  Image as ImageIcon,
  Link2,
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";

interface PackageImageManagerProps {
  heroImage: string;
  gallery: string[];
  packageId?: string;
  onChange: (nextHeroImage: string, nextGallery: string[]) => void;
}

export default function PackageImageManager({
  heroImage,
  gallery,
  packageId,
  onChange,
}: PackageImageManagerProps) {
  const { showToast } = useAuth();
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [urlInput, setUrlInput] = useState("");
  const [uploading, setUploading] = useState(false);
  const [deletingUrl, setDeletingUrl] = useState<string | null>(null);

  // Combine cover image and gallery uniquely while preserving order
  const combinedImages = Array.from(
    new Set([heroImage, ...gallery].filter((item) => Boolean(item && item.trim())))
  );

  const handleUploadFiles = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    setUploading(true);
    try {
      const formData = new FormData();
      Array.from(files).forEach((f) => formData.append("files", f));
      formData.append("category", "PACKAGE");
      if (packageId) formData.append("packageId", packageId);

      const res = await fetch("/api/admin/upload", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (!res.ok) {
        showToast(data.error || "Image upload failed", "error");
        return;
      }

      const uploadedUrls: string[] = Array.isArray(data.images)
        ? data.images.map((img: { url: string }) => img.url)
        : data.image?.url
        ? [data.image.url]
        : [];

      const merged = Array.from(new Set([...combinedImages, ...uploadedUrls]));
      const nextHero = heroImage || merged[0] || "";
      onChange(nextHero, merged);
      showToast(
        `Uploaded ${uploadedUrls.length} image${uploadedUrls.length === 1 ? "" : "s"}!`,
        "success"
      );
    } catch {
      showToast("Network error while uploading image(s)", "error");
    } finally {
      setUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  const handleAddUrl = () => {
    const clean = urlInput.trim();
    if (!clean) return;
    if (!clean.startsWith("/") && !clean.startsWith("http://") && !clean.startsWith("https://")) {
      showToast("Enter a valid image path (/images/...) or https:// URL", "error");
      return;
    }
    const merged = Array.from(new Set([...combinedImages, clean]));
    const nextHero = heroImage || merged[0] || "";
    onChange(nextHero, merged);
    setUrlInput("");
    showToast("Image added to package gallery.", "success");
  };

  const handleSetCover = (url: string) => {
    const rest = combinedImages.filter((item) => item !== url);
    onChange(url, [url, ...rest]);
    showToast("Cover image updated.", "info");
  };

  const handleMove = (index: number, delta: -1 | 1) => {
    const targetIdx = index + delta;
    if (targetIdx < 0 || targetIdx >= combinedImages.length) return;
    const next = [...combinedImages];
    const [item] = next.splice(index, 1);
    next.splice(targetIdx, 0, item);
    onChange(heroImage || next[0] || "", next);
  };

  const handleRemove = async (url: string) => {
    const next = combinedImages.filter((item) => item !== url);
    const nextHero = url === heroImage ? next[0] || "" : heroImage;
    onChange(nextHero, next);

    if (url.startsWith("/uploads/")) {
      setDeletingUrl(url);
      try {
        await fetch(`/api/admin/upload?url=${encodeURIComponent(url)}`, {
          method: "DELETE",
        });
      } catch {
        // cleanup also runs when package saves
      } finally {
        setDeletingUrl(null);
      }
    }
    showToast("Image removed from gallery.", "info");
  };

  return (
    <div className="rounded-2xl border border-[#EADFC7] bg-[#FAF7F0] p-4 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h4 className="font-serif text-base font-bold text-[#2B2410] flex items-center gap-2">
            <ImageIcon className="w-4 h-4 text-[#D99B00]" />
            <span>Package Image Manager</span>
          </h4>
          <p className="text-xs text-[#6E6243]">
            Upload local photos or paste URLs. The cover image appears first on cards and hero sections.
          </p>
        </div>

        <div>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            multiple
            className="hidden"
            onChange={(e) => handleUploadFiles(e.target.files)}
          />
          <button
            type="button"
            disabled={uploading}
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#2B2410] hover:bg-[#3A3015] text-[#F5B700] text-xs font-bold whitespace-nowrap shadow-sm disabled:opacity-60"
          >
            {uploading ? (
              <>
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                <span>Uploading...</span>
              </>
            ) : (
              <>
                <Upload className="w-3.5 h-3.5" />
                <span>Upload Photos</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Paste URL row */}
      <div className="flex flex-col sm:flex-row gap-2">
        <div className="relative flex-1">
          <Link2 className="w-4 h-4 text-[#8B7D5B] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={urlInput}
            onChange={(e) => setUrlInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                handleAddUrl();
              }
            }}
            placeholder="Paste image path (/images/...) or https:// URL"
            className="w-full h-10 rounded-xl border border-[#EADFC7] bg-white pl-9 pr-3 text-xs text-[#2B2410] focus:outline-none focus:ring-2 focus:ring-[#F5B700]"
          />
        </div>
        <button
          type="button"
          onClick={handleAddUrl}
          className="inline-flex items-center justify-center gap-1.5 px-4 h-10 rounded-xl bg-white border border-[#EADFC7] hover:border-[#F5B700] text-xs font-bold text-[#2B2410] whitespace-nowrap"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Add Image</span>
        </button>
      </div>

      {/* Thumbnail gallery */}
      {combinedImages.length === 0 ? (
        <div className="py-6 text-center text-xs text-[#6E6243] border border-dashed border-[#EADFC7] rounded-xl bg-white">
          No images added yet. Upload a photo or paste an image URL above.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {combinedImages.map((url, idx) => {
            const isCover = url === heroImage;
            return (
              <div
                key={url}
                className={`rounded-xl bg-white border overflow-hidden flex flex-col ${
                  isCover ? "border-[#F5B700] ring-2 ring-[#F5B700]/30" : "border-[#EADFC7]"
                }`}
              >
                <div className="relative h-32 bg-[#EFE6D2]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={url}
                    alt={`Package gallery item ${idx + 1}`}
                    className="w-full h-full object-cover object-center"
                  />
                  {isCover && (
                    <span className="absolute top-2 left-2 inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#2B2410] text-[#F5B700] text-[10px] font-bold">
                      <Star className="w-3 h-3 fill-[#F5B700]" />
                      Cover
                    </span>
                  )}
                </div>

                <div className="p-2.5 flex flex-col gap-2">
                  <p className="text-[11px] text-[#6E6243] truncate" title={url}>
                    {url}
                  </p>
                  <div className="flex items-center justify-between gap-1">
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => handleMove(idx, -1)}
                        disabled={idx === 0}
                        title="Move left"
                        className="p-1.5 rounded-lg border border-[#EADFC7] text-[#2B2410] hover:bg-[#FAF7F0] disabled:opacity-40"
                      >
                        <ArrowLeft className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleMove(idx, 1)}
                        disabled={idx === combinedImages.length - 1}
                        title="Move right"
                        className="p-1.5 rounded-lg border border-[#EADFC7] text-[#2B2410] hover:bg-[#FAF7F0] disabled:opacity-40"
                      >
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="flex items-center gap-1">
                      {!isCover && (
                        <button
                          type="button"
                          onClick={() => handleSetCover(url)}
                          className="px-2 py-1 rounded-lg bg-[#FFF3C4] hover:bg-[#F5B700] text-[#2B2410] text-[11px] font-bold whitespace-nowrap"
                        >
                          Set Cover
                        </button>
                      )}
                      <button
                        type="button"
                        disabled={deletingUrl === url}
                        onClick={() => handleRemove(url)}
                        title="Delete image"
                        className="p-1.5 rounded-lg border border-rose-200 bg-rose-50 text-rose-700 hover:bg-rose-100 disabled:opacity-50"
                      >
                        {deletingUrl === url ? (
                          <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        ) : (
                          <Trash2 className="w-3.5 h-3.5" />
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
