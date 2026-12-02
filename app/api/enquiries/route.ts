import { NextResponse } from "next/server";
import { z } from "zod";
import { assertSameOrigin, getServerSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { phoneSchema } from "@/lib/validation";
import type { Prisma } from "@prisma/client";

const createEnquirySchema = z.object({
  packageId: z.string().trim().max(120).optional().nullable(),
  packageSlug: z.string().trim().max(180).optional().nullable(),
  name: z.string().trim().min(2, "Name is required").max(100),
  phone: phoneSchema.optional(),
  email: z.string().trim().email().max(160).optional().or(z.literal("")),
  destination: z.string().trim().max(150).optional(),
  travelDate: z.string().trim().max(100).optional(),
  travellers: z.string().trim().min(1, "Number of travellers is required").max(80),
  travelType: z.string().trim().max(80).optional(),
  budget: z.string().trim().max(100).optional(),
  source: z
    .enum(["PACKAGE", "CUSTOMIZER", "GROUP_TOUR", "GENERAL", "SHARE_EXPERIENCE"])
    .default("GENERAL"),
  addons: z
    .array(
      z.object({
        id: z.string().trim().max(100),
        name: z.string().trim().max(160),
        price: z.number().min(0).max(5000000),
        unit: z.string().trim().max(80).optional(),
      })
    )
    .max(30)
    .optional(),
  message: z.string().trim().min(1, "Message is required").max(3000),
});

export async function POST(req: Request) {
  if (!assertSameOrigin(req)) {
    return NextResponse.json({ error: "Invalid request origin" }, { status: 403 });
  }

  const session = await getServerSession();
  if (!session) {
    return NextResponse.json(
      { error: "Please log in to submit an enquiry." },
      { status: 401 }
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }

  const parsed = createEnquirySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: parsed.error.issues[0]?.message || "Invalid enquiry details",
        fieldErrors: parsed.error.flatten().fieldErrors,
      },
      { status: 400 }
    );
  }

  const data = parsed.data;
  let resolvedPackageId: string | null = null;

  if (data.packageId) {
    const pkg = await prisma.package.findUnique({
      where: { id: data.packageId },
      select: { id: true },
    });
    if (pkg) resolvedPackageId = pkg.id;
  } else if (data.packageSlug) {
    const pkg = await prisma.package.findUnique({
      where: { slug: data.packageSlug },
      select: { id: true },
    });
    if (pkg) resolvedPackageId = pkg.id;
  }

  const enquiry = await prisma.enquiry.create({
    data: {
      userId: session.id,
      packageId: resolvedPackageId,
      name: data.name || session.name,
      phone: data.phone || session.phone,
      email: data.email || null,
      destination: data.destination || null,
      travelDate: data.travelDate || null,
      travellers: data.travellers,
      travelType: data.travelType || null,
      budget: data.budget || null,
      source: data.source,
      addons: data.addons
        ? (JSON.parse(JSON.stringify(data.addons)) as Prisma.InputJsonValue)
        : undefined,
      message: data.message,
      status: "NEW",
    },
    select: {
      id: true,
      packageId: true,
      name: true,
      phone: true,
      destination: true,
      travelDate: true,
      travellers: true,
      status: true,
      createdAt: true,
    },
  });

  return NextResponse.json({ ok: true, enquiry }, { status: 201 });
}
