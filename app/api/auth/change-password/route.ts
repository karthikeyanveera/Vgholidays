import { NextResponse } from "next/server";
import {
  assertSameOrigin,
  attachSessionCookie,
  createSessionToken,
  getServerSession,
  hashPassword,
  resolveEffectiveRole,
  verifyPassword,
} from "@/lib/auth";
import { recordAdminActivity } from "@/lib/admin-log";
import { sendMail } from "@/lib/email";
import { prisma } from "@/lib/prisma";
import {
  checkLockout,
  clearRateLimit,
  formatWaitDuration,
  recordFailure,
} from "@/lib/rate-limit";
import { changePasswordSchema } from "@/lib/validation";

export async function POST(req: Request) {
  if (!assertSameOrigin(req)) {
    return NextResponse.json({ error: "Invalid request origin" }, { status: 403 });
  }

  const session = await getServerSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const lockKey = `pwchange:user:${session.id}`;
  const lock = await checkLockout(lockKey);
  if (lock.locked) {
    return NextResponse.json(
      {
        error: `Too many incorrect current password attempts. Please wait ${formatWaitDuration(lock.retryAfterMs)}.`,
      },
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }

  const parsed = changePasswordSchema.safeParse(body);
  if (!parsed.success) {
    const firstIssue = parsed.error.issues[0];
    return NextResponse.json(
      {
        error: firstIssue?.message || "Invalid password input",
        fieldErrors: parsed.error.flatten().fieldErrors,
      },
      { status: 400 }
    );
  }

  const { currentPassword, newPassword } = parsed.data;

  const user = await prisma.user.findUnique({
    where: { id: session.id },
    select: {
      id: true,
      phone: true,
      email: true,
      name: true,
      role: true,
      passwordHash: true,
      sessionVersion: true,
    },
  });

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const matches = await verifyPassword(currentPassword, user.passwordHash);
  if (!matches) {
    const fail = await recordFailure(lockKey);
    if (fail.locked) {
      return NextResponse.json(
        {
          error: `Too many incorrect attempts. Please wait ${formatWaitDuration(fail.retryAfterMs)}.`,
        },
        { status: 429 }
      );
    }
    return NextResponse.json(
      {
        error: `Current password is incorrect. ${fail.remainingAttempts} attempt${fail.remainingAttempts === 1 ? "" : "s"} left.`,
      },
      { status: 400 }
    );
  }

  await clearRateLimit(lockKey);

  const nextPasswordHash = await hashPassword(newPassword);
  const updated = await prisma.user.update({
    where: { id: user.id },
    data: {
      passwordHash: nextPasswordHash,
      sessionVersion: { increment: 1 },
    },
    select: {
      id: true,
      phone: true,
      email: true,
      name: true,
      role: true,
      sessionVersion: true,
    },
  });

  const effectiveRole = resolveEffectiveRole(updated);
  const newToken = await createSessionToken({
    id: updated.id,
    phone: updated.phone,
    email: updated.email,
    name: updated.name,
    role: effectiveRole,
    sessionVersion: updated.sessionVersion,
  });

  if (effectiveRole === "ADMIN" && updated.email) {
    await recordAdminActivity({
      adminId: updated.id,
      adminEmail: updated.email,
      action: "ADMIN_PASSWORD_CHANGE",
      entityType: "AdminAuth",
      entityId: updated.id,
      summary: "Super Admin changed account password and rotated session version",
      req,
    });
  }

  if (updated.email) {
    try {
      await sendMail({
        to: updated.email,
        subject: "VG Holidays Password Changed",
        text: "Your VG Holidays account password was just updated. Other signed-in devices have been logged out.",
        html: "<p>Your <strong>VG Holidays</strong> account password was just updated. Other signed-in devices have been logged out.</p>",
      });
    } catch (err) {
      console.error("Failed to send password change email notice:", err);
    }
  }

  const res = NextResponse.json({
    ok: true,
    message: "Password updated. Other logged-in devices have been signed out.",
  });
  attachSessionCookie(res, newToken);
  return res;
}
