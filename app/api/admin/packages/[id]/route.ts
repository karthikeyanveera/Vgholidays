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
import { packagePayloadSchema } from "@/lib/admin-schemas";
import { cleanupUnreferencedUploads } from "@/lib/upload-cleanup";

export async function GET(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requireAdminApi(req);
  if (!auth.ok) return auth.response;

  const { id } = await context.params;
  const item = await prisma.package.findUnique({ where: { id } });
  if (!item) {
    return NextResponse.json({ error: "Package not found" }, { status: 404 });
  }
  return NextResponse.json({ ok: true, item });
}

export async function PATCH(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requireAdminApi(req, true);
  if (!auth.ok) return auth.response;

  const { id } = await context.params;
  const existing = await prisma.package.findUnique({ where: { id } });
  if (!existing) {
    return NextResponse.json({ error: "Package not found" }, { status: 404 });
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }

  const parsed = packagePayloadSchema.partial().safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: parsed.error.issues[0]?.message || "Invalid package updates",
        fieldErrors: parsed.error.flatten().fieldErrors,
      },
      { status: 400 }
    );
  }

  const d = parsed.data;
  let nextSlug = existing.slug;
  if (d.slug && slugifyText(d.slug) !== existing.slug) {
    const candidate = slugifyText(d.slug);
    const conflict = await prisma.package.findUnique({
      where: { slug: candidate },
      select: { id: true },
    });
    if (conflict && conflict.id !== id) {
      return NextResponse.json(
        { error: "Another package already uses this slug." },
        { status: 409 }
      );
    }
    nextSlug = candidate;
  }

  const updated = await prisma.package.update({
    where: { id },
    data: {
      slug: nextSlug,
      ...(d.title !== undefined ? { title: d.title } : {}),
      ...(d.destination !== undefined ? { destination: d.destination } : {}),
      ...(d.destinationId !== undefined ? { destinationId: d.destinationId } : {}),
      ...(d.state !== undefined ? { state: d.state } : {}),
      ...(d.region !== undefined ? { region: d.region } : {}),
      ...(d.theme !== undefined ? { theme: d.theme } : {}),
      ...(d.durationDays !== undefined ? { durationDays: d.durationDays } : {}),
      ...(d.durationNights !== undefined ? { durationNights: d.durationNights } : {}),
      ...(d.price !== undefined ? { price: d.price } : {}),
      ...(d.originalPrice !== undefined ? { originalPrice: d.originalPrice } : {}),
      ...(d.adultPrice !== undefined ? { adultPrice: d.adultPrice } : {}),
      ...(d.childPrice !== undefined ? { childPrice: d.childPrice } : {}),
      ...(d.groupPrice !== undefined ? { groupPrice: d.groupPrice } : {}),
      ...(d.specialPrice !== undefined ? { specialPrice: d.specialPrice } : {}),
      ...(d.specialPriceLabel !== undefined
        ? { specialPriceLabel: d.specialPriceLabel }
        : {}),
      ...(d.seasonalPrices !== undefined
        ? { seasonalPrices: toInputJson(d.seasonalPrices) }
        : {}),
      ...(d.summary !== undefined ? { summary: d.summary } : {}),
      ...(d.description !== undefined ? { description: d.description } : {}),
      ...(d.heroImage !== undefined ? { heroImage: d.heroImage } : {}),
      ...(d.thumbnail !== undefined
        ? { thumbnail: d.thumbnail || d.heroImage || existing.thumbnail }
        : d.heroImage
        ? { thumbnail: d.heroImage }
        : {}),
      ...(d.images !== undefined ? { images: d.images } : {}),
      ...(d.itinerary !== undefined ? { itinerary: toInputJson(d.itinerary) } : {}),
      ...(d.inclusions !== undefined ? { inclusions: d.inclusions } : {}),
      ...(d.exclusions !== undefined ? { exclusions: d.exclusions } : {}),
      ...(d.activities !== undefined ? { activities: d.activities } : {}),
      ...(d.travelType !== undefined ? { travelType: d.travelType } : {}),
      ...(d.accommodation !== undefined ? { accommodation: d.accommodation } : {}),
      ...(d.transportation !== undefined ? { transportation: d.transportation } : {}),
      ...(d.meals !== undefined ? { meals: d.meals } : {}),
      ...(d.bestTimeToVisit !== undefined
        ? { bestTimeToVisit: d.bestTimeToVisit }
        : {}),
      ...(d.preferenceTags !== undefined
        ? { preferenceTags: d.preferenceTags }
        : {}),
      ...(d.unverifiedTags !== undefined
        ? { unverifiedTags: d.unverifiedTags }
        : {}),
      ...(d.fitnessLevel !== undefined ? { fitnessLevel: d.fitnessLevel } : {}),
      ...(d.faqs !== undefined ? { faqs: toInputJson(d.faqs) } : {}),
      ...(d.route !== undefined ? { route: toInputJson(d.route) } : {}),
      ...(d.addons !== undefined ? { addons: toInputJson(d.addons) } : {}),
      ...(d.isPopular !== undefined ? { isPopular: d.isPopular } : {}),
      ...(d.popularOrder !== undefined ? { popularOrder: d.popularOrder } : {}),
      ...(d.isPublished !== undefined ? { isPublished: d.isPublished } : {}),
    },
  });
    revalidateEntireSite();

  await recordAdminActivity({
    adminId: auth.admin.id,
    adminEmail: auth.admin.email || "",
    action: "UPDATE_PACKAGE",
    entityType: "Package",
    entityId: updated.id,
    summary: `Updated package "${updated.title}" (published=${updated.isPublished}, price=₹${updated.price})`,
    req,
  });

  const previousUrls: string[] = [
    existing.heroImage,
    existing.thumbnail || "",
    ...(Array.isArray(existing.images) ? (existing.images as string[]) : []),
  ].filter(Boolean);

  await cleanupUnreferencedUploads(previousUrls).catch(() => {});

  revalidateAllStorefront([
    `/packages/${existing.slug}`,
    `/packages/${updated.slug}`,
  ]);

  return NextResponse.json({ ok: true, item: updated });
}

export async function DELETE(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requireAdminApi(req, true);
  if (!auth.ok) return auth.response;

  const { id } = await context.params;
  const existing = await prisma.package.findUnique({ where: { id } });
  if (!existing) {
    return NextResponse.json({ error: "Package not found" }, { status: 404 });
  }

  const candidateUrls: string[] = [
    existing.heroImage,
    existing.thumbnail || "",
    ...(Array.isArray(existing.images) ? (existing.images as string[]) : []),
  ].filter(Boolean);

  await prisma.package.delete({ where: { id } });
    revalidateEntireSite();
  await cleanupUnreferencedUploads(candidateUrls).catch(() => {});

  await recordAdminActivity({
    adminId: auth.admin.id,
    adminEmail: auth.admin.email || "",
    action: "DELETE_PACKAGE",
    entityType: "Package",
    entityId: id,
    summary: `Deleted package "${existing.title}" (${existing.slug})`,
    req,
  });

  revalidateAllStorefront([`/packages/${existing.slug}`]);
  return NextResponse.json({ ok: true });
}
