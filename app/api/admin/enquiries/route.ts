import { NextResponse } from "next/server";
import type { EnquiryStatus } from "@prisma/client";
import { requireAdminApi } from "@/lib/admin-api";
import { prisma } from "@/lib/prisma";

const VALID_STATUSES: ReadonlyArray<EnquiryStatus> = ["NEW", "CONTACTED", "CLOSED"];

export async function GET(req: Request) {
  const auth = await requireAdminApi(req);
  if (!auth.ok) return auth.response;

  const { searchParams } = new URL(req.url);
  const rawStatus = searchParams.get("status")?.trim();
  const statusFilter = VALID_STATUSES.find((s) => s === rawStatus);

  const items = await prisma.enquiry.findMany({
    where: statusFilter ? { status: statusFilter } : {},
    orderBy: { createdAt: "desc" },
    take: 100,
    include: {
      package: { select: { title: true, slug: true } },
    },
  });

  return NextResponse.json({ ok: true, items });
}
