import { NextResponse } from "next/server";
import { assertSameOrigin, isAuthorizedAdminUser } from "@/lib/auth";
import { getPublicAppUrl } from "@/lib/email";
import { prisma } from "@/lib/prisma";
import {
  checkLockout,
  formatWaitDuration,
  getClientIp,
  issuePasswordResetLink,
  recordFailure,
} from "@/lib/rate-limit";
import { emailForgotSchema } from "@/lib/validation";

export async function POST(req: Request) {
  if (!assertSameOrigin(req)) {
    return NextResponse.json({ error: "Invalid request origin" }, { status: 403 });
  }

  const ip = getClientIp(req);
  const ipLockKey = `cust-forgot:ip:${ip}`;
  const ipLock = await checkLockout(ipLockKey);
  if (ipLock.locked) {
    return NextResponse.json(
      {
        error: `Too many requests. Please wait ${formatWaitDuration(ipLock.retryAfterMs)}.`,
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

  const parsed = emailForgotSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Enter a valid email address" },
      { status: 400 }
    );
  }

  await recordFailure(ipLockKey, 15, 15 * 60 * 1000, 15 * 60 * 1000);

  const { email } = parsed.data;
  const user = await prisma.user.findUnique({
    where: { email },
    select: { id: true, phone: true, email: true, role: true },
  });

  if (user && user.email && !isAuthorizedAdminUser(user) && user.role !== "ADMIN") {
    const result = await issuePasswordResetLink({
      userId: user.id,
      email: user.email,
      scope: "CUSTOMER",
      baseUrl: getPublicAppUrl(req),
    });

    if (!result.ok) {
      return NextResponse.json(
        {
          error: result.error,
          retryAfterSeconds: result.retryAfterSeconds,
        },
        { status: result.status || 429 }
      );
    }
  }

  return NextResponse.json({
    ok: true,
    message:
      "If an account matches that email address, a single-use password reset link (valid for 15 minutes) has been sent.",
  });
}
