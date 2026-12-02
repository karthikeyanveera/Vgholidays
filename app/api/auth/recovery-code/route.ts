import { NextResponse } from "next/server";
import {
  assertSameOrigin,
  getServerSession,
  isAuthorizedAdminUser,
} from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { generateRecoveryCode, hashRecoveryCode } from "@/lib/recovery-code";

export async function GET() {
  const session = await getServerSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const user = await prisma.user.findUnique({
    where: { id: session.id },
    select: { recoveryCodeHash: true },
  });

  return NextResponse.json({
    ok: true,
    hasRecoveryCode: Boolean(user?.recoveryCodeHash),
  });
}

export async function POST(req: Request) {
  if (!assertSameOrigin(req)) {
    return NextResponse.json({ error: "Invalid request origin" }, { status: 403 });
  }

  const session = await getServerSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  if (isAuthorizedAdminUser(session) || session.role === "ADMIN") {
    return NextResponse.json(
      { error: "Admin accounts use CLI recovery via create-admin script." },
      { status: 403 }
    );
  }

  const recoveryCode = generateRecoveryCode();
  const recoveryCodeHash = hashRecoveryCode(session.phone, recoveryCode);

  await prisma.user.update({
    where: { id: session.id },
    data: { recoveryCodeHash },
  });

  return NextResponse.json({
    ok: true,
    recoveryCode,
    message:
      "A new one-time recovery code has been generated. Your previous recovery code is now invalid.",
  });
}
