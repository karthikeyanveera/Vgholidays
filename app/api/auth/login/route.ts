import { NextResponse } from "next/server";
import {
  assertSameOrigin,
  attachSessionCookie,
  createSessionToken,
  resolveRoleForPhone,
  verifyPassword,
} from "@/lib/auth";
import { recordAdminActivity } from "@/lib/admin-log";
import { prisma } from "@/lib/prisma";
import {
  checkLockout,
  clearRateLimit,
  formatWaitDuration,
  getClientIp,
  recordFailure,
} from "@/lib/rate-limit";
import { loginSchema } from "@/lib/validation";

export async function POST(req: Request) {
  if (!assertSameOrigin(req)) {
    return NextResponse.json({ error: "Invalid request origin" }, { status: 403 });
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }

  const parsed = loginSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid phone or password" },
      { status: 400 }
    );
  }

  const { phone, password } = parsed.data;
  const ip = getClientIp(req);
  const phoneKey = `login:phone:${phone}`;
  const ipKey = `login:ip:${ip}`;

  const [phoneLock, ipLock] = await Promise.all([
    checkLockout(phoneKey),
    checkLockout(ipKey),
  ]);

  if (phoneLock.locked || ipLock.locked) {
    const waitMs = Math.max(phoneLock.retryAfterMs, ipLock.retryAfterMs);
    return NextResponse.json(
      {
        error: `Too many failed login attempts. Please wait ${formatWaitDuration(waitMs)} before trying again.`,
        retryAfterSeconds: Math.ceil(waitMs / 1000),
      },
      { status: 429 }
    );
  }

  const user = await prisma.user.findUnique({
    where: { phone },
    select: {
      id: true,
      name: true,
      phone: true,
      email: true,
      passwordHash: true,
      role: true,
      status: true,
      sessionVersion: true,
    },
  });

  const valid = await verifyPassword(password, user?.passwordHash);
  if (!user || !valid) {
    const [phoneFail, ipFail] = await Promise.all([
      recordFailure(phoneKey),
      recordFailure(ipKey),
    ]);

    if (phoneFail.locked || ipFail.locked) {
      const waitMs = Math.max(phoneFail.retryAfterMs, ipFail.retryAfterMs);
      return NextResponse.json(
        {
          error: `Too many failed login attempts. Please wait ${formatWaitDuration(waitMs)} before trying again.`,
          retryAfterSeconds: Math.ceil(waitMs / 1000),
        },
        { status: 429 }
      );
    }

    return NextResponse.json(
      { error: "Invalid phone or password" },
      { status: 401 }
    );
  }

  if (user.status !== "ACTIVE") {
    return NextResponse.json(
      { error: "Your account is currently suspended. Please contact support." },
      { status: 403 }
    );
  }

  await Promise.all([clearRateLimit(phoneKey), clearRateLimit(ipKey)]);

  // Role is resolved purely server-side from ADMIN_PHONE
  const effectiveRole = resolveRoleForPhone(user.phone);
  const token = await createSessionToken({
    id: user.id,
    name: user.name,
    phone: user.phone,
    email: user.email,
    role: effectiveRole,
    sessionVersion: user.sessionVersion,
  });

  if (effectiveRole === "ADMIN") {
    await recordAdminActivity({
      adminId: user.id,
      adminEmail: user.email || user.phone,
      action: "ADMIN_LOGIN",
      entityType: "AdminAuth",
      entityId: user.id,
      summary: `Admin signed in at /login with phone ${user.phone}`,
      req,
    });
  }

  const res = NextResponse.json({
    ok: true,
    user: {
      id: user.id,
      name: user.name,
      phone: user.phone,
      email: user.email,
      role: effectiveRole,
    },
  });
  attachSessionCookie(res, token);
  return res;
}
