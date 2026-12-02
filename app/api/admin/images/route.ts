import { NextResponse } from "next/server";
import { z } from "zod";
import { requireAdminApi, revalidateAllStorefront } from "@/lib/admin-api";
import { recordAdminActivity } from "@/lib/admin-log";
import { prisma } from "@/lib/prisma";

const reorderSchema = z.object({
  orderedIds: z.array(z.string().trim().min(1).max(120)).min(1).max(500),
});

export async function GET(req: Request) {
  const auth = await requireAdminApi(req);
  if (!auth.ok) return auth.response;

  const { searchParams } = new URL(req.url);
  const category = searchParams.get("category")?.trim() || "";
  const search = searchParams.get("q")?.trim() || "";
  const packageId = searchParams.get("packageId")?.trim() || "";
  const destinationId = searchParams.get("destinationId")?.trim() || "";
  const page = Math.max(1, Number(searchParams.get("page") || 1));
  const limit = Math.min(100, Math.max(1, Number(searchParams.get("limit") || 24)));

  const where = {
    ...(category && category !== "ALL" ? { category } : {}),
    ...(packageId ? { packageId } : {}),
    ...(destinationId ? { destinationId } : {}),
    ...(search
      ? {
          OR: [
            { title: { contains: search } },
            { altText: { contains: search } },
            { caption: { contains: search } },
          ],
        }
      : {}),
  };

  const [items, total] = await Promise.all([
    prisma.mediaImage.findMany({
      where,
      include: {
        package: { select: { id: true, title: true, slug: true } },
        destination: { select: { id: true, name: true, slug: true } },
      },
      orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }],
      skip: (page - 1) * limit,
      take: limit,
    }),
    prisma.mediaImage.count({ where }),
  ]);

  return NextResponse.json({
    ok: true,
    items,
    total,
    page,
    totalPages: Math.max(1, Math.ceil(total / limit)),
  });
}

export async function PATCH(req: Request) {
  const auth = await requireAdminApi(req, true);
  if (!auth.ok) return auth.response;

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }

  const parsed = reorderSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "orderedIds array is required" },
      { status: 400 }
    );
  }

  await prisma.$transaction(
    parsed.data.orderedIds.map((id, idx) =>
      prisma.mediaImage.update({
        where: { id },
        data: { sortOrder: idx + 1 },
      })
    )
  );

  await recordAdminActivity({
    adminId: auth.admin.id,
    adminEmail: auth.admin.email || "",
    action: "REORDER_IMAGES",
    entityType: "MediaImage",
    summary: `Reordered ${parsed.data.orderedIds.length} media images`,
    req,
  });

  revalidateAllStorefront();
  return NextResponse.json({ ok: true });
}
