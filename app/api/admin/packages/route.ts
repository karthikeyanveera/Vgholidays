import { NextResponse } from "next/server";
import { packagePayloadSchema } from "@/lib/admin-schemas";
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
  const region = searchParams.get("region")?.trim() || "ALL";
  const page = Math.max(1, Number(searchParams.get("page") || 1));
  const limit = Math.min(100, Math.max(1, Number(searchParams.get("limit") || 20)));

  const where = {
    ...(status === "PUBLISHED" ? { isPublished: true } : {}),
    ...(status === "DRAFT" ? { isPublished: false } : {}),
    ...(status === "FEATURED" ? { isPopular: true } : {}),
    ...(region && region !== "ALL" ? { region } : {}),
    ...(q
      ? {
          OR: [
            { title: { contains: q } },
            { destination: { contains: q } },
            { slug: { contains: q } },
            { state: { contains: q } },
          ],
        }
      : {}),
  };

  const [items, total] = await Promise.all([
    prisma.package.findMany({
      where,
      orderBy: [{ popularOrder: "asc" }, { updatedAt: "desc" }],
      skip: (page - 1) * limit,
      take: limit,
    }),
    prisma.package.count({ where }),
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
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const parsed = packagePayloadSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: parsed.error.issues[0]?.message || "Invalid package data",
        fieldErrors: parsed.error.flatten().fieldErrors,
      },
      { status: 400 }
    );
  }

  const d = parsed.data;
  const baseSlug = slugifyText(d.slug || d.title);
  if (!baseSlug) {
    return NextResponse.json({ error: "Valid slug or title required" }, { status: 400 });
  }

  let slug = baseSlug;
  const existingSlug = await prisma.package.findUnique({ where: { slug } });
  if (existingSlug) {
    slug = `${baseSlug}-${Date.now().toString().slice(-4)}`;
  }

  const maxOrder = await prisma.package.aggregate({ _max: { popularOrder: true } });
  const popularOrder =
    d.popularOrder > 0 ? d.popularOrder : (maxOrder._max.popularOrder ?? 0) + 1;

  const pkg = await prisma.package.create({
    data: {
      slug,
      title: d.title,
      destination: d.destination,
      destinationId: d.destinationId || slugifyText(d.destination),
      state: d.state,
      region: d.region,
      theme: d.theme,
      durationDays: d.durationDays,
      durationNights: d.durationNights,
      price: d.price,
      originalPrice: d.originalPrice ?? null,
      adultPrice: d.adultPrice ?? d.price,
      childPrice: d.childPrice ?? null,
      groupPrice: d.groupPrice ?? null,
      specialPrice: d.specialPrice ?? null,
      specialPriceLabel: d.specialPriceLabel ?? null,
      seasonalPrices: toInputJson(d.seasonalPrices),
      summary: d.summary,
      description: d.description,
      heroImage: d.heroImage,
      thumbnail: d.thumbnail || d.heroImage,
      images: toInputJson(d.images.length > 0 ? d.images : [d.heroImage]),
      itinerary: toInputJson(d.itinerary),
      inclusions: toInputJson(d.inclusions),
      exclusions: toInputJson(d.exclusions),
      activities: toInputJson(d.activities),
      travelType: toInputJson(d.travelType),
      accommodation: d.accommodation,
      transportation: d.transportation,
      meals: d.meals,
      bestTimeToVisit: d.bestTimeToVisit,
      preferenceTags: toInputJson(d.preferenceTags),
      unverifiedTags: toInputJson(d.unverifiedTags),
      fitnessLevel: d.fitnessLevel,
      faqs: toInputJson(d.faqs),
      route: d.route ? toInputJson(d.route) : undefined,
      addons: d.addons ? toInputJson(d.addons) : undefined,
      isPopular: d.isPopular,
      popularOrder,
      isPublished: d.isPublished,
    },
  });

  await recordAdminActivity({
    adminId: auth.admin.id,
    adminEmail: auth.admin.email || "",
    action: "CREATE_PACKAGE",
    entityType: "Package",
    entityId: pkg.id,
    summary: `Created package "${pkg.title}" (₹${pkg.price})`,
    req,
  });

  revalidateAllStorefront([`/packages/${pkg.slug}`]);
  return NextResponse.json({ ok: true, item: pkg }, { status: 201 });
}

export async function PATCH(req: Request) {
  const auth = await requireAdminApi(req, true);
  if (!auth.ok) return auth.response;

  let body: { orderedIds?: string[] };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }

  if (!Array.isArray(body.orderedIds) || body.orderedIds.length === 0) {
    return NextResponse.json({ error: "orderedIds required" }, { status: 400 });
  }

  await prisma.$transaction(
    body.orderedIds.map((id, idx) =>
      prisma.package.update({
        where: { id },
        data: { popularOrder: idx + 1 },
      })
    )
  );

  await recordAdminActivity({
    adminId: auth.admin.id,
    adminEmail: auth.admin.email || "",
    action: "REORDER_PACKAGES",
    entityType: "Package",
    summary: `Reordered ${body.orderedIds.length} packages`,
    req,
  });

  revalidateAllStorefront();
  return NextResponse.json({ ok: true });
}
