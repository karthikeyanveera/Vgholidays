import { prisma } from "./prisma";
import {
  generateResetToken,
  hashResetToken,
  sendPasswordResetEmail,
} from "./email";

export const OTP_RESEND_COOLDOWN_MS = 60 * 1000; // 60 seconds
export const OTP_MAX_PER_HOUR = 5;

export const PASSWORD_RESET_EXPIRY_MS = 15 * 60 * 1000; // 15 minutes
export const LOGIN_MAX_ATTEMPTS = 5;
export const LOGIN_LOCKOUT_MS = 15 * 60 * 1000; // 15 minutes

export function getClientIp(req: Request): string {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0].trim() || "unknown";
  }
  return req.headers.get("x-real-ip")?.trim() || "unknown";
}

export function formatWaitDuration(ms: number): string {
  const totalSeconds = Math.max(1, Math.ceil(ms / 1000));
  if (totalSeconds < 60) {
    return `${totalSeconds} second${totalSeconds === 1 ? "" : "s"}`;
  }
  const minutes = Math.ceil(totalSeconds / 60);
  return `${minutes} minute${minutes === 1 ? "" : "s"}`;
}

export async function checkLockout(
  key: string
): Promise<{ locked: boolean; retryAfterMs: number }> {
  const row = await prisma.rateLimit.findUnique({ where: { key } });
  if (!row || !row.lockedUntil) {
    return { locked: false, retryAfterMs: 0 };
  }
  const remaining = row.lockedUntil.getTime() - Date.now();
  if (remaining > 0) {
    return { locked: true, retryAfterMs: remaining };
  }
  return { locked: false, retryAfterMs: 0 };
}

export async function recordFailure(
  key: string,
  maxAttempts = LOGIN_MAX_ATTEMPTS,
  windowMs = LOGIN_LOCKOUT_MS,
  lockoutMs = LOGIN_LOCKOUT_MS
): Promise<{ locked: boolean; retryAfterMs: number; remainingAttempts: number }> {
  const now = new Date();
  const existing = await prisma.rateLimit.findUnique({ where: { key } });

  if (existing?.lockedUntil && existing.lockedUntil.getTime() > now.getTime()) {
    return {
      locked: true,
      retryAfterMs: existing.lockedUntil.getTime() - now.getTime(),
      remainingAttempts: 0,
    };
  }

  const windowExpired =
    !existing || now.getTime() - existing.windowStart.getTime() > windowMs;

  const nextCount = windowExpired ? 1 : existing.count + 1;
  const shouldLock = nextCount >= maxAttempts;
  const lockedUntil = shouldLock ? new Date(now.getTime() + lockoutMs) : null;

  await prisma.rateLimit.upsert({
    where: { key },
    create: {
      key,
      count: nextCount,
      windowStart: now,
      lockedUntil,
    },
    update: {
      count: nextCount,
      windowStart: windowExpired ? now : existing.windowStart,
      lockedUntil,
    },
  });

  return {
    locked: shouldLock,
    retryAfterMs: shouldLock ? lockoutMs : 0,
    remainingAttempts: Math.max(0, maxAttempts - nextCount),
  };
}

export async function clearRateLimit(key: string): Promise<void> {
  await prisma.rateLimit.deleteMany({ where: { key } });
}

export interface IssueResetResult {
  ok: boolean;
  error?: string;
  status?: number;
  retryAfterSeconds?: number;
}

/**
 * Generates and emails a 15-minute single-use password reset link for customers.
 */
export async function issuePasswordResetLink(params: {
  userId: string;
  email: string;
  scope: "CUSTOMER" | "ADMIN";
  baseUrl: string;
}): Promise<IssueResetResult> {
  const now = new Date();
  const oneHourAgo = new Date(now.getTime() - 60 * 60 * 1000);

  const recentTokens = await prisma.passwordResetToken.findMany({
    where: {
      userId: params.userId,
      scope: params.scope,
      createdAt: { gte: oneHourAgo },
    },
    orderBy: { createdAt: "desc" },
  });

  if (recentTokens.length > 0) {
    const elapsedMs = now.getTime() - recentTokens[0].createdAt.getTime();
    if (elapsedMs < OTP_RESEND_COOLDOWN_MS) {
      const waitSec = Math.ceil((OTP_RESEND_COOLDOWN_MS - elapsedMs) / 1000);
      return {
        ok: false,
        status: 429,
        retryAfterSeconds: waitSec,
        error: `Please wait ${waitSec}s before requesting another reset link.`,
      };
    }
  }

  if (recentTokens.length >= OTP_MAX_PER_HOUR) {
    return {
      ok: false,
      status: 429,
      retryAfterSeconds: 3600,
      error: "Too many reset link requests. Please try again later.",
    };
  }

  await prisma.passwordResetToken.updateMany({
    where: {
      userId: params.userId,
      scope: params.scope,
      consumedAt: null,
    },
    data: { consumedAt: now },
  });

  const rawToken = generateResetToken();
  const tokenHash = hashResetToken(rawToken);
  const expiresAt = new Date(now.getTime() + PASSWORD_RESET_EXPIRY_MS);

  await prisma.passwordResetToken.create({
    data: {
      userId: params.userId,
      tokenHash,
      scope: params.scope,
      expiresAt,
    },
  });

  const resetUrl = `${params.baseUrl}/reset-password?token=${encodeURIComponent(rawToken)}`;

  await sendPasswordResetEmail(params.email, resetUrl, false);

  return { ok: true };
}

/**
 * Verifies a password reset token and updates password + increments sessionVersion in one transaction.
 */
export async function resetPasswordWithToken(params: {
  rawToken: string;
  scope: "CUSTOMER" | "ADMIN";
  newPasswordHash: string;
}): Promise<{ ok: boolean; userId?: string; email?: string | null; error?: string; status?: number }> {
  const tokenHash = hashResetToken(params.rawToken);
  const now = new Date();

  const row = await prisma.passwordResetToken.findUnique({
    where: { tokenHash },
    include: {
      user: {
        select: { id: true, email: true, role: true },
      },
    },
  });

  if (!row || row.scope !== params.scope) {
    return {
      ok: false,
      status: 400,
      error: "This password reset link is invalid.",
    };
  }

  if (row.consumedAt) {
    return {
      ok: false,
      status: 400,
      error: "This password reset link has already been used.",
    };
  }

  if (row.expiresAt.getTime() < now.getTime()) {
    return {
      ok: false,
      status: 400,
      error: "This password reset link has expired (15-minute limit). Request a new one.",
    };
  }

  const txResult = await prisma.$transaction(async (tx) => {
    const consumed = await tx.passwordResetToken.updateMany({
      where: {
        id: row.id,
        consumedAt: null,
      },
      data: { consumedAt: now },
    });

    if (consumed.count === 0) {
      return { ok: false as const };
    }

    await tx.user.update({
      where: { id: row.userId },
      data: {
        passwordHash: params.newPasswordHash,
        sessionVersion: { increment: 1 },
      },
    });

    return { ok: true as const };
  });

  if (!txResult.ok) {
    return {
      ok: false,
      status: 400,
      error: "This password reset link has already been used.",
    };
  }

  return {
    ok: true,
    userId: row.userId,
    email: row.user.email,
  };
}
