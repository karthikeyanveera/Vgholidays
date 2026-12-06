import { revalidateEntireSite } from "@/lib/revalidate-site";
import { NextResponse } from "next/server";
import { tourPayloadSchema } from "@/lib/admin-schemas";
import {
  requireAdminApi,
  revalidateAllStorefront,
  slugifyText,
  toInputJson,
} from "@/lib/admin-api";
import { recordAdminActivity } from "@/lib/admin-log";
import { prisma } from "@/lib/prisma";

export async function GET(req: Request) {
  const auth = await requireAdminApi(req);
  if (!auth.ok) return auth.response;

  const { searchParams } = new URL(req.url);
  const q = searchParams.get("q")?.trim() || "";
  const status = searchParams.get("status")?.trim() || "ALL";
  const page = Math.max(1, Number(searchParams.get("page") || 1));
  const limit = Math.min(100, Math.max(1, Number(searchParams.get("limit") || 20)));

  const where = {
    ...(status === "PUBLISHED" ? { isPublished: true } : {}),
    ...(status === "DRAFT" ? { isPublished: false } : {}),
    ...(q
      ? {
          OR: [
            { title: { contains: q } },
            { destinationName: { contains: q } },
            { state: { contains: q } },
          ],
        }
      : {}),
  };

  const [items, total] = await Promise.all([
    prisma.tour.findMany({
      where,
      orderBy: [{ isFeatured: "desc" }, { updatedAt: "desc" }],
      skip: (page - 1) * limit,
      take: limit,
    }),
    prisma.tour.count({ where }),
  ]);

  return NextResponse.json({
    ok: true,
    items,
    total,
    page,
    totalPages: Math.max(1, Math.ceil(total / limit)),
  });
}

export async function POST(req: Request) {
  const auth = await requireAdminApi(req, true);
  if (!auth.ok) return auth.response;

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }

  const parsed = tourPayloadSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Invalid tour data" },
      { status: 400 }
    );
  }

  const d = parsed.data;
  const baseSlug = slugifyText(d.slug || d.title);
  let slug = baseSlug;
  if (await prisma.tour.findUnique({ where: { slug } })) {
    slug = `${baseSlug}-${Date.now().toString().slice(-4)}`;
  }

  const destRow = d.destinationId
    ? await prisma.destination.findUnique({
        where: { id: d.destinationId },
        select: { id: true },
      })
    : null;

  const tour = await prisma.tour.create({
    data: {
      slug,
      title: d.title,
      destinationId: destRow ? destRow.id : null,
      destinationName: d.destinationName,
      state: d.state,
      durationDays: d.durationDays,
      durationNights: d.durationNights,
      price: d.price,
      childPrice: d.childPrice ?? null,
      groupPrice: d.groupPrice ?? null,
      summary: d.summary,
      description: d.description,
      heroImage: d.heroImage,
      images: d.images.length > 0 ? d.images : [d.heroImage],
      itinerary: toInputJson(d.itinerary),
      availabilityStatus: d.availabilityStatus,
      availableDates: d.availableDates,
      maxGroupSize: d.maxGroupSize ?? null,
      isFeatured: d.isFeatured,
      isPublished: d.isPublished,
    },
  });
    revalidateEntireSite();

  await recordAdminActivity({
    adminId: auth.admin.id,
    adminEmail: auth.admin.email || "",
    action: "CREATE_TOUR",
    entityType: "Tour",
    entityId: tour.id,
    summary: `Created tour "${tour.title}"`,
    req,
  });

  revalidateAllStorefront();
  return NextResponse.json({ ok: true, item: tour }, { status: 201 });
}
