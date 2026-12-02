import { NextResponse } from "next/server";
import {
  assertSameOrigin,
  hashPassword,
  isAuthorizedAdminUser,
} from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import {
  checkLockout,
  clearRateLimit,
  formatWaitDuration,
  getClientIp,
  recordFailure,
} from "@/lib/rate-limit";
import {
  generateRecoveryCode,
  hashRecoveryCode,
  verifyRecoveryCode,
} from "@/lib/recovery-code";
import { recoveryResetSchema } from "@/lib/validation";

export async function POST(req: Request) {
  if (!assertSameOrigin(req)) {
    return NextResponse.json({ error: "Invalid request origin" }, { status: 403 });
  }

  const ip = getClientIp(req);
  const ipLockKey = `recovery-reset:ip:${ip}`;
  const ipLock = await checkLockout(ipLockKey);
  if (ipLock.locked) {
    return NextResponse.json(
      {
        error: `Too many recovery attempts. Please wait ${formatWaitDuration(ipLock.retryAfterMs)}.`,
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

  const parsed = recoveryResetSchema.safeParse(body);
  if (!parsed.success) {
    const firstIssue = parsed.error.issues[0];
    return NextResponse.json(
      {
        error: firstIssue?.message || "Please check your details",
        fieldErrors: parsed.error.flatten().fieldErrors,
      },
      { status: 400 }
    );
  }

  const { phone, recoveryCode, newPassword } = parsed.data;
  const phoneLockKey = `recovery-reset:phone:${phone}`;
  const phoneLock = await checkLockout(phoneLockKey);
  if (phoneLock.locked) {
    return NextResponse.json(
      {
        error: `Too many failed attempts for this number. Please wait ${formatWaitDuration(phoneLock.retryAfterMs)}.`,
      },
      { status: 429 }
    );
  }

  const user = await prisma.user.findUnique({
    where: { phone },
    select: {
      id: true,
      phone: true,
      role: true,
      status: true,
      recoveryCodeHash: true,
    },
  });

  if (!user || isAuthorizedAdminUser(user) || user.role === "ADMIN") {
    await Promise.all([recordFailure(ipLockKey), recordFailure(phoneLockKey)]);
    return NextResponse.json(
      { error: "Invalid mobile number or one-time recovery code." },
      { status: 401 }
    );
  }

  if (user.status !== "ACTIVE") {
    return NextResponse.json(
      { error: "This account is currently suspended. Contact VG Holidays support." },
      { status: 403 }
    );
  }

  const isValidCode = verifyRecoveryCode(phone, recoveryCode, user.recoveryCodeHash);
  if (!isValidCode) {
    const [phoneRes] = await Promise.all([
      recordFailure(phoneLockKey),
      recordFailure(ipLockKey),
    ]);
    if (phoneRes.locked) {
      return NextResponse.json(
        {
          error: `Too many invalid recovery attempts. Please wait ${formatWaitDuration(phoneRes.retryAfterMs)}.`,
        },
        { status: 429 }
      );
    }
    return NextResponse.json(
      { error: "Invalid mobile number or one-time recovery code." },
      { status: 401 }
    );
  }

  const passwordHash = await hashPassword(newPassword);
  const nextRecoveryCode = generateRecoveryCode();
  const nextRecoveryHash = hashRecoveryCode(phone, nextRecoveryCode);

  await prisma.user.update({
    where: { id: user.id },
    data: {
      passwordHash,
      recoveryCodeHash: nextRecoveryHash,
      sessionVersion: { increment: 1 },
    },
  });

  await clearRateLimit(phoneLockKey);

  return NextResponse.json({
    ok: true,
    message:
      "Password reset successfully! Save your new one-time recovery code below before signing in.",
    nextRecoveryCode,
  });
}
