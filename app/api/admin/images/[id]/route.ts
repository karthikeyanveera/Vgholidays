import { revalidateEntireSite } from "@/lib/revalidate-site";
import { NextResponse } from "next/server";
import { z } from "zod";
import { requireAdminApi, revalidateAllStorefront } from "@/lib/admin-api";
import { recordAdminActivity } from "@/lib/admin-log";
import { deleteStoredAsset, storeValidatedImageBuffer } from "@/lib/media-storage";
import { prisma } from "@/lib/prisma";

const updateImageSchema = z.object({
  title: z.string().trim().max(160).optional(),
  altText: z.string().trim().max(240).optional(),
  caption: z.string().trim().max(500).optional(),
  category: z.string().trim().max(40).optional(),
  sortOrder: z.number().int().min(0).optional(),
  isFeatured: z.boolean().optional(),
  packageId: z.string().trim().nullable().optional(),
  destinationId: z.string().trim().nullable().optional(),
});

export async function PATCH(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requireAdminApi(req, true);
  if (!auth.ok) return auth.response;

  const { id } = await context.params;
  const existing = await prisma.mediaImage.findUnique({ where: { id } });
  if (!existing) {
    return NextResponse.json({ error: "Image not found" }, { status: 404 });
  }

  const contentType = req.headers.get("content-type") || "";

  // Support multipart replacement of file + metadata
  if (contentType.includes("multipart/form-data")) {
    const formData = await req.formData();
    const file = formData.get("file");
    if (!(file instanceof File)) {
      return NextResponse.json({ error: "Replacement file required" }, { status: 400 });
    }

    try {
      const buffer = Buffer.from(await file.arrayBuffer());
      const stored = await storeValidatedImageBuffer({
        buffer,
        mimeType: file.type,
        originalName: file.name,
      });

      const oldUrl = existing.url;
      const oldPublicId = existing.publicId;

      const updated = await prisma.mediaImage.update({
        where: { id },
        data: {
          url: stored.url,
          thumbnailUrl: stored.thumbnailUrl,
          publicId: stored.publicId,
          mimeType: stored.mimeType,
          sizeBytes: stored.sizeBytes,
          title: String(formData.get("title") || existing.title),
          altText: String(formData.get("altText") || existing.altText),
          caption: String(formData.get("caption") || existing.caption),
        },
      });
    revalidateEntireSite();

      // Automatically replace references to oldUrl across packages/destinations/tours/offers
      await Promise.all([
        prisma.package.updateMany({
          where: { heroImage: oldUrl },
          data: { heroImage: stored.url, thumbnail: stored.thumbnailUrl },
        }),
        prisma.destination.updateMany({
          where: { image: oldUrl },
          data: { image: stored.url },
        }),
        prisma.tour.updateMany({
          where: { heroImage: oldUrl },
          data: { heroImage: stored.url },
        }),
        prisma.offer.updateMany({
          where: { image: oldUrl },
          data: { image: stored.url },
        }),
      ]);

      await deleteStoredAsset(oldPublicId, oldUrl);

      await recordAdminActivity({
        adminId: auth.admin.id,
        adminEmail: auth.admin.email || "",
        action: "REPLACE_IMAGE",
        entityType: "MediaImage",
        entityId: id,
        summary: `Replaced image asset "${updated.title || id}"`,
        req,
      });

      revalidateAllStorefront();
      return NextResponse.json({ ok: true, image: updated });
    } catch (err) {
      return NextResponse.json(
        { error: err instanceof Error ? err.message : "Invalid replacement image" },
        { status: 400 }
      );
    }
  }

  // JSON metadata / assignment update
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }

  const parsed = updateImageSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Invalid image metadata" },
      { status: 400 }
    );
  }

  const data = parsed.data;
  const updated = await prisma.mediaImage.update({
    where: { id },
    data: {
      ...(data.title !== undefined ? { title: data.title } : {}),
      ...(data.altText !== undefined ? { altText: data.altText } : {}),
      ...(data.caption !== undefined ? { caption: data.caption } : {}),
      ...(data.category !== undefined ? { category: data.category.toUpperCase() } : {}),
      ...(data.sortOrder !== undefined ? { sortOrder: data.sortOrder } : {}),
      ...(data.isFeatured !== undefined ? { isFeatured: data.isFeatured } : {}),
      ...(data.packageId !== undefined ? { packageId: data.packageId || null } : {}),
      ...(data.destinationId !== undefined
        ? { destinationId: data.destinationId || null }
        : {}),
    },
  });
    revalidateEntireSite();

  await recordAdminActivity({
    adminId: auth.admin.id,
    adminEmail: auth.admin.email || "",
    action: "UPDATE_IMAGE",
    entityType: "MediaImage",
    entityId: id,
    summary: `Updated image details "${updated.title || id}"`,
    req,
  });

  revalidateAllStorefront();
  return NextResponse.json({ ok: true, image: updated });
}

export async function DELETE(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requireAdminApi(req, true);
  if (!auth.ok) return auth.response;

  const { id } = await context.params;
  const existing = await prisma.mediaImage.findUnique({ where: { id } });
  if (!existing) {
    return NextResponse.json({ error: "Image not found" }, { status: 404 });
  }

  await prisma.mediaImage.delete({ where: { id } });
    revalidateEntireSite();
  await deleteStoredAsset(existing.publicId, existing.url);

  await recordAdminActivity({
    adminId: auth.admin.id,
    adminEmail: auth.admin.email || "",
    action: "DELETE_IMAGE",
    entityType: "MediaImage",
    entityId: id,
    summary: `Deleted image "${existing.title || existing.url}"`,
    req,
  });

  revalidateAllStorefront();
  return NextResponse.json({ ok: true });
}
