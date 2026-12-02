import { NextResponse } from "next/server";
import { z } from "zod";
import { assertSameOrigin, getServerSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

const wishlistActionSchema = z.object({
  action: z.enum(["toggle", "add", "remove", "sync"]),
  packageId: z.string().trim().max(120).optional(),
  packageIds: z.array(z.string().trim().max(120)).max(100).optional(),
});

export async function GET() {
  const session = await getServerSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const rows = await prisma.wishlist.findMany({
    where: { userId: session.id },
    select: { packageId: true },
    orderBy: { createdAt: "desc" },
  });

  return NextResponse.json({
    packageIds: rows.map((r) => r.packageId),
  });
}

export async function POST(req: Request) {
  if (!assertSameOrigin(req)) {
    return NextResponse.json({ error: "Invalid request origin" }, { status: 403 });
  }

  const session = await getServerSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }

  const parsed = wishlistActionSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid wishlist request" },
      { status: 400 }
    );
  }

  const { action, packageId, packageIds } = parsed.data;

  if (action === "sync" && Array.isArray(packageIds)) {
    const validPackages = await prisma.package.findMany({
      where: { id: { in: packageIds }, isPublished: true },
      select: { id: true },
    });
    for (const pkg of validPackages) {
      await prisma.wishlist.upsert({
        where: {
          userId_packageId: {
            userId: session.id,
            packageId: pkg.id,
          },
        },
        create: {
          userId: session.id,
          packageId: pkg.id,
        },
        update: {},
      });
    }
  } else if (packageId) {
    const pkg = await prisma.package.findFirst({
      where: { id: packageId, isPublished: true },
      select: { id: true },
    });
    if (!pkg) {
      return NextResponse.json({ error: "Package not found" }, { status: 404 });
    }

    const existing = await prisma.wishlist.findUnique({
      where: {
        userId_packageId: {
          userId: session.id,
          packageId: pkg.id,
        },
      },
    });

    if (action === "remove" || (action === "toggle" && existing)) {
      if (existing) {
        await prisma.wishlist.delete({ where: { id: existing.id } });
      }
    } else if (action === "add" || (action === "toggle" && !existing)) {
      await prisma.wishlist.upsert({
        where: {
          userId_packageId: {
            userId: session.id,
            packageId: pkg.id,
          },
        },
        create: {
          userId: session.id,
          packageId: pkg.id,
        },
        update: {},
      });
    }
  }

  const updated = await prisma.wishlist.findMany({
    where: { userId: session.id },
    select: { packageId: true },
    orderBy: { createdAt: "desc" },
  });

  return NextResponse.json({
    ok: true,
    packageIds: updated.map((r) => r.packageId),
  });
}
