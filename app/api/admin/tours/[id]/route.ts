import { revalidateEntireSite } from "@/lib/revalidate-site";
import { NextResponse } from "next/server";
import {
  requireAdminApi,
  revalidateAllStorefront,
  slugifyText,
  toInputJson,
} from "@/lib/admin-api";
import { recordAdminActivity } from "@/lib/admin-log";
import { prisma } from "@/lib/prisma";
import { tourPayloadSchema } from "@/lib/admin-schemas";

export async function PATCH(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requireAdminApi(req, true);
  if (!auth.ok) return auth.response;

  const { id } = await context.params;
  const existing = await prisma.tour.findUnique({ where: { id } });
  if (!existing) {
    return NextResponse.json({ error: "Tour not found" }, { status: 404 });
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }

  const parsed = tourPayloadSchema.partial().safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Invalid tour update" },
      { status: 400 }
    );
  }

  const d = parsed.data;
  const nextSlug = d.slug ? slugifyText(d.slug) : existing.slug;

  const updated = await prisma.tour.update({
    where: { id },
    data: {
      slug: nextSlug,
      ...(d.title !== undefined ? { title: d.title } : {}),
      ...(d.destinationId !== undefined
        ? { destinationId: d.destinationId || null }
        : {}),
      ...(d.destinationName !== undefined
        ? { destinationName: d.destinationName }
        : {}),
      ...(d.state !== undefined ? { state: d.state } : {}),
      ...(d.durationDays !== undefined ? { durationDays: d.durationDays } : {}),
      ...(d.durationNights !== undefined ? { durationNights: d.durationNights } : {}),
      ...(d.price !== undefined ? { price: d.price } : {}),
      ...(d.childPrice !== undefined ? { childPrice: d.childPrice } : {}),
      ...(d.groupPrice !== undefined ? { groupPrice: d.groupPrice } : {}),
      ...(d.summary !== undefined ? { summary: d.summary } : {}),
      ...(d.description !== undefined ? { description: d.description } : {}),
      ...(d.heroImage !== undefined ? { heroImage: d.heroImage } : {}),
      ...(d.images !== undefined ? { images: d.images } : {}),
      ...(d.itinerary !== undefined ? { itinerary: toInputJson(d.itinerary) } : {}),
      ...(d.availabilityStatus !== undefined
        ? { availabilityStatus: d.availabilityStatus }
        : {}),
      ...(d.availableDates !== undefined
        ? { availableDates: d.availableDates }
        : {}),
      ...(d.maxGroupSize !== undefined ? { maxGroupSize: d.maxGroupSize } : {}),
      ...(d.isFeatured !== undefined ? { isFeatured: d.isFeatured } : {}),
      ...(d.isPublished !== undefined ? { isPublished: d.isPublished } : {}),
    },
  });
    revalidateEntireSite();

  await recordAdminActivity({
    adminId: auth.admin.id,
    adminEmail: auth.admin.email || "",
    action: "UPDATE_TOUR",
    entityType: "Tour",
    entityId: updated.id,
    summary: `Updated tour "${updated.title}"`,
    req,
  });

  revalidateAllStorefront();
  return NextResponse.json({ ok: true, item: updated });
}

export async function DELETE(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requireAdminApi(req, true);
  if (!auth.ok) return auth.response;

  const { id } = await context.params;
  const existing = await prisma.tour.findUnique({ where: { id } });
  if (!existing) {
    return NextResponse.json({ error: "Tour not found" }, { status: 404 });
  }

  await prisma.tour.delete({ where: { id } });
    revalidateEntireSite();

  await recordAdminActivity({
    adminId: auth.admin.id,
    adminEmail: auth.admin.email || "",
    action: "DELETE_TOUR",
    entityType: "Tour",
    entityId: id,
    summary: `Deleted tour "${existing.title}"`,
    req,
  });

  revalidateAllStorefront();
  return NextResponse.json({ ok: true });
}
