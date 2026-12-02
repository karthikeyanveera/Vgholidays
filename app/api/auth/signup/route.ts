import { NextResponse } from "next/server";
import {
  assertSameOrigin,
  attachSessionCookie,
  createSessionToken,
  getAdminPhone,
  hashPassword,
} from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { generateRecoveryCode, hashRecoveryCode } from "@/lib/recovery-code";
import { signupSchema } from "@/lib/validation";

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

  const parsed = signupSchema.safeParse(body);
  if (!parsed.success) {
    const firstIssue = parsed.error.issues[0];
    return NextResponse.json(
      {
        error: firstIssue?.message || "Please check your registration details",
        fieldErrors: parsed.error.flatten().fieldErrors,
      },
      { status: 400 }
    );
  }

  const { name, phone, email, password } = parsed.data;

  // Never allow public registration to claim ADMIN_PHONE
  if (phone === getAdminPhone()) {
    return NextResponse.json(
      { error: "This mobile number is reserved." },
      { status: 403 }
    );
  }

  const [existingPhone, existingEmail] = await Promise.all([
    prisma.user.findUnique({ where: { phone }, select: { id: true } }),
    prisma.user.findUnique({ where: { email }, select: { id: true } }),
  ]);

  if (existingPhone) {
    return NextResponse.json(
      {
        error: "This mobile number is already registered. Please log in instead.",
        code: "PHONE_EXISTS",
      },
      { status: 409 }
    );
  }

  if (existingEmail) {
    return NextResponse.json(
      {
        error: "This email address is already registered. Please log in or reset your password.",
        code: "EMAIL_EXISTS",
      },
      { status: 409 }
    );
  }

  const passwordHash = await hashPassword(password);
  const recoveryCode = generateRecoveryCode();
  const recoveryCodeHash = hashRecoveryCode(phone, recoveryCode);

  const user = await prisma.user.create({
    data: {
      name,
      phone,
      email,
      passwordHash,
      recoveryCodeHash,
      role: "USER",
      status: "ACTIVE",
      sessionVersion: 1,
    },
    select: {
      id: true,
      name: true,
      phone: true,
      email: true,
      role: true,
      sessionVersion: true,
    },
  });

  const token = await createSessionToken({
    id: user.id,
    name: user.name,
    phone: user.phone,
    email: user.email,
    role: "USER",
    sessionVersion: user.sessionVersion,
  });

  const res = NextResponse.json(
    {
      ok: true,
      recoveryCode,
      user: {
        id: user.id,
        name: user.name,
        phone: user.phone,
        email: user.email,
        role: "USER" as const,
      },
    },
    { status: 201 }
  );
  attachSessionCookie(res, token);
  return res;
}
