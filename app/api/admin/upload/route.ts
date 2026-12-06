import { revalidateEntireSite } from "@/lib/revalidate-site";
import { NextResponse } from "next/server";
import { requireAdminApi, revalidateAllStorefront } from "@/lib/admin-api";
import { recordAdminActivity } from "@/lib/admin-log";
import { storeValidatedImageBuffer } from "@/lib/media-storage";
import { cleanupUnreferencedUploads } from "@/lib/upload-cleanup";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  const auth = await requireAdminApi(req, true);
  if (!auth.ok) return auth.response;

  let formData: FormData;
  try {
    formData = await req.formData();
  } catch {
    return NextResponse.json(
      { error: "Expected multipart/form-data upload payload." },
      { status: 400 }
    );
  }

  const rawFiles = [
    ...formData.getAll("files"),
    ...formData.getAll("file"),
  ].filter((item): item is File => item instanceof File);

  if (rawFiles.length === 0) {
    return NextResponse.json(
      { error: "Please attach at least one JPG, PNG, or WebP image (max 5 MB each)." },
      { status: 400 }
    );
  }

  if (rawFiles.length > 10) {
    return NextResponse.json(
      { error: "Upload at most 10 images per request." },
      { status: 400 }
    );
  }

  const category = String(formData.get("category") || "GENERAL").trim().toUpperCase();
  const titlePrefix = String(formData.get("title") || "").trim();
  const altPrefix = String(formData.get("altText") || "").trim();
  const caption = String(formData.get("caption") || "").trim();
  const packageId = String(formData.get("packageId") || "").trim() || null;
  const destinationId = String(formData.get("destinationId") || "").trim() || null;
  const isFeatured = String(formData.get("isFeatured") || "") === "true";

  const createdImages = [];

  try {
    const maxSortRow = await prisma.mediaImage.aggregate({
      _max: { sortOrder: true },
    });
    let nextSort = (maxSortRow._max.sortOrder ?? 0) + 1;

    const folder =
      category === "BANNER" || category === "HERO" || category === "SITE"
        ? "site"
        : "packages";

    for (let i = 0; i < rawFiles.length; i++) {
      const file = rawFiles[i];
      const buffer = Buffer.from(await file.arrayBuffer());
      const stored = await storeValidatedImageBuffer({
        buffer,
        mimeType: file.type,
        originalName: file.name,
        folder,
      });

      const baseTitle =
        titlePrefix || file.name.replace(/\.[^/.]+$/, "").replace(/[-_]+/g, " ");

      const row = await prisma.mediaImage.create({
        data: {
          url: stored.url,
          thumbnailUrl: stored.thumbnailUrl,
          publicId: stored.publicId,
          title:
            rawFiles.length > 1 && titlePrefix
              ? `${titlePrefix} (${i + 1})`
              : baseTitle,
          altText: altPrefix || baseTitle,
          caption,
          category,
          mimeType: stored.mimeType,
          sizeBytes: stored.sizeBytes,
          sortOrder: nextSort++,
          isFeatured: isFeatured && i === 0,
          packageId,
          destinationId,
        },
      });
    revalidateEntireSite();
      createdImages.push(row);
    }

    await recordAdminActivity({
      adminId: auth.admin.id,
      adminEmail: auth.admin.email || "",
      action: "UPLOAD_IMAGE",
      entityType: "MediaImage",
      entityId: createdImages[0]?.id ?? null,
      summary: `Uploaded ${createdImages.length} image(s) to ${category}`,
      metadata: {
        count: createdImages.length,
        urls: createdImages.map((img) => img.url),
      },
      req,
    });

    revalidateAllStorefront();

    return NextResponse.json(
      {
        ok: true,
        images: createdImages,
        image: createdImages[0],
      },
      { status: 201 }
    );
  } catch (err) {
    const msg =
      err instanceof Error ? err.message : "Image upload failed validation.";
    return NextResponse.json({ error: msg }, { status: 400 });
  }
}

export async function DELETE(req: Request) {
  const auth = await requireAdminApi(req, true);
  if (!auth.ok) return auth.response;

  const { searchParams } = new URL(req.url);
  let targetUrl = searchParams.get("url")?.trim() || "";

  if (!targetUrl) {
    try {
      const body = (await req.json()) as { url?: string };
      targetUrl = body?.url?.trim() || "";
    } catch {
      // ignore empty body
    }
  }

  if (!targetUrl.startsWith("/uploads/")) {
    return NextResponse.json({ ok: true, removed: [] });
  }

  const removed = await cleanupUnreferencedUploads([targetUrl]);
  return NextResponse.json({ ok: true, removed });
}
