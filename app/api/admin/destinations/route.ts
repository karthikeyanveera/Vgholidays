import { revalidateEntireSite } from "@/lib/revalidate-site";
import { NextResponse } from "next/server";
import { destinationPayloadSchema } from "@/lib/admin-schemas";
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
  const region = searchParams.get("region")?.trim() || "ALL";
  const page = Math.max(1, Number(searchParams.get("page") || 1));
  const limit = Math.min(100, Math.max(1, Number(searchParams.get("limit") || 30)));

  const where = {
    ...(region && region !== "ALL" ? { region } : {}),
    ...(q
      ? {
          OR: [
            { name: { contains: q } },
            { state: { contains: q } },
            { region: { contains: q } },
          ],
        }
      : {}),
  };

  const [items, total, packages] = await Promise.all([
    prisma.destination.findMany({
      where,
      include: { _count: { select: { tours: true, mediaImages: true } } },
      orderBy: [{ popularOrder: "asc" }, { name: "asc" }],
      skip: (page - 1) * limit,
      take: limit,
    }),
    prisma.destination.count({ where }),
    prisma.package.findMany({
      select: { id: true, title: true, slug: true, destinationId: true, destination: true },
    }),
  ]);

  const enriched = items.map((d) => ({
    ...d,
    connectedPackages: packages.filter(
      (p) =>
        p.destinationId === d.slug ||
        p.destination.toLowerCase() === d.name.toLowerCase()
    ),
  }));

  return NextResponse.json({
    ok: true,
    items: enriched,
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

  const parsed = destinationPayloadSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Invalid destination data" },
      { status: 400 }
    );
  }

  const d = parsed.data;
  const slug = slugifyText(d.slug || d.name);
  if (await prisma.destination.findUnique({ where: { slug } })) {
    return NextResponse.json(
      { error: "A destination with this slug already exists." },
      { status: 409 }
    );
  }

  const created = await prisma.destination.create({
    data: {
      id: slug,
      slug,
      name: d.name,
      state: d.state,
      region: d.region,
      description: d.description,
      bestTimeToVisit: d.bestTimeToVisit,
      startingPrice: d.startingPrice,
      rating: d.rating,
      image: d.image,
      highlights: d.highlights,
      howToReach: d.howToReach ? toInputJson(d.howToReach) : undefined,
      isPopular: d.isPopular,
      popularOrder: d.popularOrder,
      isPublished: d.isPublished,
    },
  });
    revalidateEntireSite();

  await recordAdminActivity({
    adminId: auth.admin.id,
    adminEmail: auth.admin.email || "",
    action: "CREATE_DESTINATION",
    entityType: "Destination",
    entityId: created.id,
    summary: `Created destination "${created.name}, ${created.state}"`,
    req,
  });

  revalidateAllStorefront();
  return NextResponse.json({ ok: true, item: created }, { status: 201 });
}
