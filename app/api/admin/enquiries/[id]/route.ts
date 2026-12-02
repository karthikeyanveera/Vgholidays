import { NextResponse } from "next/server";
import { z } from "zod";
import { requireAdminApi } from "@/lib/admin-api";
import { recordAdminActivity } from "@/lib/admin-log";
import { prisma } from "@/lib/prisma";

const patchEnquirySchema = z.object({
  status: z.enum(["NEW", "CONTACTED", "CLOSED"]),
});

export async function PATCH(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requireAdminApi(req, true);
  if (!auth.ok) return auth.response;

  const { id } = await context.params;
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload" }, { status: 400 });
  }

  const parsed = patchEnquirySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid enquiry status" }, { status: 400 });
  }

  const updated = await prisma.enquiry.update({
    where: { id },
    data: { status: parsed.data.status },
  });

  await recordAdminActivity({
    adminId: auth.admin.id,
    adminEmail: auth.admin.email || "",
    action: "UPDATE_ENQUIRY_STATUS",
    entityType: "Enquiry",
    entityId: id,
    summary: `Marked enquiry from ${updated.name} as ${updated.status}`,
    req,
  });

  return NextResponse.json({ ok: true, item: updated });
}
