import { NextResponse } from "next/server";
import { z } from "zod";
import { requireAdminApi } from "@/lib/admin-api";
import { recordAdminActivity } from "@/lib/admin-log";
import { hashPassword, isAuthorizedAdminUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { generateRecoveryCode, hashRecoveryCode } from "@/lib/recovery-code";
import { passwordRuleSchema } from "@/lib/validation";

const adminCustomerResetSchema = z.discriminatedUnion("mode", [
  z.object({
    mode: z.literal("recovery_code"),
  }),
  z.object({
    mode: z.literal("temp_password"),
    tempPassword: passwordRuleSchema,
  }),
]);

export async function POST(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requireAdminApi(req, true);
  if (!auth.ok) return auth.response;

  const { id } = await context.params;
  const target = await prisma.user.findUnique({
    where: { id },
    select: {
      id: true,
      name: true,
      phone: true,
      role: true,
    },
  });

  if (!target || target.role === "ADMIN" || isAuthorizedAdminUser(target)) {
    return NextResponse.json(
      { error: "Customer account not found" },
      { status: 404 }
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload" }, { status: 400 });
  }

  const parsed = adminCustomerResetSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Invalid reset request" },
      { status: 400 }
    );
  }

  if (parsed.data.mode === "recovery_code") {
    const recoveryCode = generateRecoveryCode();
    const recoveryCodeHash = hashRecoveryCode(target.phone, recoveryCode);

    await prisma.user.update({
      where: { id: target.id },
      data: { recoveryCodeHash },
    });

    await recordAdminActivity({
      adminId: auth.admin.id,
      adminEmail: auth.admin.email || "",
      action: "ISSUE_RECOVERY_CODE",
      entityType: "User",
      entityId: target.id,
      summary: `Generated a new one-time recovery code for customer ${target.name} (${target.phone})`,
      req,
    });

    return NextResponse.json({
      ok: true,
      mode: "recovery_code",
      recoveryCode,
      message: `One-time recovery code generated for ${target.name}. Share it privately so they can reset their password on /forgot-password.`,
    });
  }

  const passwordHash = await hashPassword(parsed.data.tempPassword);
  await prisma.user.update({
    where: { id: target.id },
    data: {
      passwordHash,
      sessionVersion: { increment: 1 },
    },
  });

  await recordAdminActivity({
    adminId: auth.admin.id,
    adminEmail: auth.admin.email || "",
    action: "SET_TEMP_PASSWORD",
    entityType: "User",
    entityId: target.id,
    summary: `Set a temporary password for customer ${target.name} (${target.phone})`,
    req,
  });

  return NextResponse.json({
    ok: true,
    mode: "temp_password",
    message: `Temporary password saved for ${target.name}. Existing sessions have been signed out.`,
  });
}
