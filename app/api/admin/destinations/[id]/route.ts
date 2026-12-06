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
import { destinationPayloadSchema } from "@/lib/admin-schemas";

export async function PATCH(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requireAdminApi(req, true);
  if (!auth.ok) return auth.response;

  const { id } = await context.params;
  const existing = await prisma.destination.findUnique({ where: { id } });
  if (!existing) {
    return NextResponse.json({ error: "Destination not found" }, { status: 404 });
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }

  const parsed = destinationPayloadSchema.partial().safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Invalid destination data" },
      { status: 400 }
    );
  }

  const d = parsed.data;
  const updated = await prisma.destination.update({
    where: { id },
    data: {
      ...(d.slug ? { slug: slugifyText(d.slug) } : {}),
      ...(d.name !== undefined ? { name: d.name } : {}),
      ...(d.state !== undefined ? { state: d.state } : {}),
      ...(d.region !== undefined ? { region: d.region } : {}),
      ...(d.description !== undefined ? { description: d.description } : {}),
      ...(d.bestTimeToVisit !== undefined
        ? { bestTimeToVisit: d.bestTimeToVisit }
        : {}),
      ...(d.startingPrice !== undefined ? { startingPrice: d.startingPrice } : {}),
      ...(d.rating !== undefined ? { rating: d.rating } : {}),
      ...(d.image !== undefined ? { image: d.image } : {}),
      ...(d.highlights !== undefined ? { highlights: d.highlights } : {}),
      ...(d.howToReach !== undefined ? { howToReach: toInputJson(d.howToReach) } : {}),
      ...(d.isPopular !== undefined ? { isPopular: d.isPopular } : {}),
      ...(d.popularOrder !== undefined ? { popularOrder: d.popularOrder } : {}),
      ...(d.isPublished !== undefined ? { isPublished: d.isPublished } : {}),
    },
  });
    revalidateEntireSite();

  await recordAdminActivity({
    adminId: auth.admin.id,
    adminEmail: auth.admin.email || "",
    action: "UPDATE_DESTINATION",
    entityType: "Destination",
    entityId: updated.id,
    summary: `Updated destination "${updated.name}"`,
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
  const existing = await prisma.destination.findUnique({ where: { id } });
  if (!existing) {
    return NextResponse.json({ error: "Destination not found" }, { status: 404 });
  }

  await prisma.destination.delete({ where: { id } });
    revalidateEntireSite();

  await recordAdminActivity({
    adminId: auth.admin.id,
    adminEmail: auth.admin.email || "",
    action: "DELETE_DESTINATION",
    entityType: "Destination",
    entityId: id,
    summary: `Deleted destination "${existing.name}"`,
    req,
  });

  revalidateAllStorefront();
  return NextResponse.json({ ok: true });
}
