import { NextResponse } from "next/server";
import {
  assertSameOrigin,
  clearSessionCookie,
  getServerSession,
} from "@/lib/auth";
import { recordAdminActivity } from "@/lib/admin-log";

export async function POST(req: Request) {
  if (!assertSameOrigin(req)) {
    return NextResponse.json({ error: "Invalid request origin" }, { status: 403 });
  }

  const session = await getServerSession();
  if (session?.role === "ADMIN") {
    await recordAdminActivity({
      adminId: session.id,
      adminEmail: session.email || session.phone,
      action: "ADMIN_LOGOUT",
      entityType: "AdminAuth",
      entityId: session.id,
      summary: `Admin signed out (${session.phone})`,
      req,
    });
  }

  const res = NextResponse.json({ ok: true });
  clearSessionCookie(res);
  return res;
}
