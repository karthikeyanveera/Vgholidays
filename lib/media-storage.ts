import crypto from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";

export const MAX_IMAGE_BYTES = 5 * 1024 * 1024; // 5 MB

const ALLOWED_MIME_TYPES = new Set([
  "image/jpeg",
  "image/jpg",
  "image/png",
  "image/webp",
]);

export type DetectedImageExt = "jpg" | "png" | "webp";

export function detectImageExtensionByMagicBytes(
  buf: Buffer
): DetectedImageExt | null {
  if (buf.length < 12) return null;

  // JPEG: FF D8 FF
  if (buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) {
    return "jpg";
  }

  // PNG: 89 50 4E 47 0D 0A 1A 0A
  if (
    buf[0] === 0x89 &&
    buf[1] === 0x50 &&
    buf[2] === 0x4e &&
    buf[3] === 0x47 &&
    buf[4] === 0x0d &&
    buf[5] === 0x0a &&
    buf[6] === 0x1a &&
    buf[7] === 0x0a
  ) {
    return "png";
  }

  // WebP: "RIFF" .... "WEBP"
  if (
    buf.toString("ascii", 0, 4) === "RIFF" &&
    buf.toString("ascii", 8, 12) === "WEBP"
  ) {
    return "webp";
  }

  return null;
}

export function isCloudinaryConfigured(): boolean {
  return Boolean(
    process.env.CLOUDINARY_CLOUD_NAME?.trim() &&
      process.env.CLOUDINARY_API_KEY?.trim() &&
      process.env.CLOUDINARY_API_SECRET?.trim()
  );
}

export function getImageStorageStatus(): {
  provider: "cloudinary" | "local";
  cloudNameMasked: string;
} {
  const cloudName = process.env.CLOUDINARY_CLOUD_NAME?.trim() || "";
  if (isCloudinaryConfigured()) {
    return {
      provider: "cloudinary",
      cloudNameMasked: cloudName,
    };
  }
  return {
    provider: "local",
    cloudNameMasked: "Not configured (dev local public/uploads/)",
  };
}

export async function storeValidatedImageBuffer(params: {
  buffer: Buffer;
  mimeType: string;
  originalName: string;
  folder?: "packages" | "site" | "media";
}): Promise<{
  url: string;
  thumbnailUrl: string;
  publicId: string | null;
  mimeType: string;
  sizeBytes: number;
}> {
  const mime = params.mimeType.toLowerCase();
  if (!ALLOWED_MIME_TYPES.has(mime)) {
    throw new Error("Only JPG, PNG, and WebP images are supported.");
  }

  if (params.buffer.byteLength === 0 || params.buffer.byteLength > MAX_IMAGE_BYTES) {
    throw new Error("Image must be between 1 byte and 5 MB.");
  }

  const ext = detectImageExtensionByMagicBytes(params.buffer);
  if (!ext) {
    throw new Error(
      "File content does not match a valid JPG, PNG, or WebP image signature."
    );
  }

  const normalizedMime =
    ext === "jpg" ? "image/jpeg" : ext === "png" ? "image/png" : "image/webp";

  if (isCloudinaryConfigured()) {
    const cloudName = process.env.CLOUDINARY_CLOUD_NAME!.trim();
    const apiKey = process.env.CLOUDINARY_API_KEY!.trim();
    const apiSecret = process.env.CLOUDINARY_API_SECRET!.trim();
    const timestamp = Math.floor(Date.now() / 1000);
    const folder = "vg-holidays";

    const signaturePayload = `folder=${folder}&timestamp=${timestamp}${apiSecret}`;
    const signature = crypto
      .createHash("sha1")
      .update(signaturePayload)
      .digest("hex");

    const form = new FormData();
    form.append(
      "file",
      new Blob([new Uint8Array(params.buffer)], { type: normalizedMime }),
      params.originalName || `upload.${ext}`
    );
    form.append("api_key", apiKey);
    form.append("timestamp", String(timestamp));
    form.append("folder", folder);
    form.append("signature", signature);

    const res = await fetch(
      `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`,
      {
        method: "POST",
        body: form,
      }
    );

    if (!res.ok) {
      const errText = await res.text().catch(() => "");
      throw new Error(`Cloudinary upload failed (${res.status}): ${errText}`);
    }

    const json = (await res.json()) as {
      secure_url: string;
      public_id: string;
      bytes?: number;
    };

    const thumbUrl = json.secure_url.includes("/upload/")
      ? json.secure_url.replace("/upload/", "/upload/w_600,q_auto,f_auto/")
      : json.secure_url;

    return {
      url: json.secure_url,
      thumbnailUrl: thumbUrl,
      publicId: json.public_id,
      mimeType: normalizedMime,
      sizeBytes: json.bytes ?? params.buffer.byteLength,
    };
  }

  if (process.env.VERCEL === "1") {
    throw new Error(
      "Cloudinary environment variables are required for uploads in serverless production."
    );
  }

  const subfolder =
    params.folder === "site"
      ? "site"
      : params.folder === "media"
      ? "media"
      : "packages";
  const uploadsDir = path.join(process.cwd(), "public", "uploads", subfolder);
  await fs.mkdir(uploadsDir, { recursive: true });
  const uniqueName = `${Date.now()}-${crypto.randomBytes(6).toString("hex")}.${ext}`;
  const fullPath = path.join(uploadsDir, uniqueName);
  await fs.writeFile(fullPath, params.buffer);

  const localUrl = `/uploads/${subfolder}/${uniqueName}`;
  return {
    url: localUrl,
    thumbnailUrl: localUrl,
    publicId: `local:${subfolder}/${uniqueName}`,
    mimeType: normalizedMime,
    sizeBytes: params.buffer.byteLength,
  };
}

export async function deleteStoredAsset(
  publicId: string | null | undefined,
  url?: string
): Promise<void> {
  if (publicId?.startsWith("local:") || url?.startsWith("/uploads/")) {
    const uploadsRoot = path.resolve(process.cwd(), "public", "uploads");
    const rel = publicId?.startsWith("local:")
      ? publicId.slice("local:".length)
      : (url || "").replace(/^\/uploads\//, "");
    const resolved = path.resolve(uploadsRoot, rel);
    // Strict boundary check so traversal outside public/uploads/ is impossible
    if (resolved.startsWith(uploadsRoot + path.sep)) {
      await fs.unlink(resolved).catch(() => {});
    }
    return;
  }

  if (publicId && isCloudinaryConfigured()) {
    const cloudName = process.env.CLOUDINARY_CLOUD_NAME!.trim();
    const apiKey = process.env.CLOUDINARY_API_KEY!.trim();
    const apiSecret = process.env.CLOUDINARY_API_SECRET!.trim();
    const timestamp = Math.floor(Date.now() / 1000);
    const sigPayload = `public_id=${publicId}&timestamp=${timestamp}${apiSecret}`;
    const signature = crypto
      .createHash("sha1")
      .update(sigPayload)
      .digest("hex");

    const form = new FormData();
    form.append("public_id", publicId);
    form.append("api_key", apiKey);
    form.append("timestamp", String(timestamp));
    form.append("signature", signature);

    await fetch(`https://api.cloudinary.com/v1_1/${cloudName}/image/destroy`, {
      method: "POST",
      body: form,
    }).catch(() => {});
  }
}
