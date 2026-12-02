import { NextResponse } from "next/server";
import { assertSameOrigin, clearSessionCookie, hashPassword } from "@/lib/auth";
import { resetPasswordWithToken } from "@/lib/rate-limit";
import { resetPasswordByTokenSchema } from "@/lib/validation";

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

  const parsed = resetPasswordByTokenSchema.safeParse(body);
  if (!parsed.success) {
    const firstIssue = parsed.error.issues[0];
    return NextResponse.json(
      {
        error: firstIssue?.message || "Invalid reset request",
        fieldErrors: parsed.error.flatten().fieldErrors,
      },
      { status: 400 }
    );
  }

  const { token, newPassword } = parsed.data;
  const newPasswordHash = await hashPassword(newPassword);

  const result = await resetPasswordWithToken({
    rawToken: token,
    scope: "CUSTOMER",
    newPasswordHash,
  });

  if (!result.ok) {
    return NextResponse.json(
      { error: result.error || "Unable to reset password" },
      { status: result.status || 400 }
    );
  }

  const res = NextResponse.json({
    ok: true,
    message:
      "Password updated successfully. Please sign in with your mobile number and new password.",
  });
  clearSessionCookie(res);
  return res;
}
