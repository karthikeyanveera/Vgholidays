import { NextResponse } from "next/server";
import { getServerSession } from "@/lib/auth";

export async function GET() {
  const session = await getServerSession();
  if (!session) {
    return NextResponse.json({ user: null });
  }
  return NextResponse.json({
    user: {
      id: session.id,
      name: session.name,
      phone: session.phone,
      email: session.email ?? null,
      role: session.role,
    },
  });
}
