import { NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/admin-api";
import { prisma } from "@/lib/prisma";

export async function GET(req: Request) {
  const auth = await requireAdminApi(req);
  if (!auth.ok) return auth.response;

  const { searchParams } = new URL(req.url);
  const query = searchParams.get("q")?.trim() || "";

  const users = await prisma.user.findMany({
    where: {
      role: "USER",
      ...(query
        ? {
            OR: [
              { name: { contains: query } },
              { phone: { contains: query } },
              { email: { contains: query } },
            ],
          }
        : {}),
    },
    orderBy: { createdAt: "desc" },
    take: 100,
    select: {
      id: true,
      name: true,
      phone: true,
      email: true,
      status: true,
      recoveryCodeHash: true,
      createdAt: true,
      _count: {
        select: {
          enquiries: true,
          wishlists: true,
        },
      },
    },
  });

  const items = users.map((u) => ({
    id: u.id,
    name: u.name,
    phone: u.phone,
    email: u.email,
    status: u.status,
    hasRecoveryCode: Boolean(u.recoveryCodeHash),
    createdAt: u.createdAt.toISOString(),
    enquiryCount: u._count.enquiries,
    wishlistCount: u._count.wishlists,
  }));

  return NextResponse.json({ ok: true, items });
}
