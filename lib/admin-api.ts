import { NextResponse } from "next/server";
import { revalidatePath, revalidateTag } from "next/cache";
import type { Prisma } from "@prisma/client";
import { assertSameOrigin, requireAdminSession, type AuthUser } from "./auth";

export type AdminApiAuthResult =
  | { ok: true; admin: AuthUser }
  | { ok: false; response: NextResponse };

export async function requireAdminApi(
  req?: Request,
  checkOrigin = false
): Promise<AdminApiAuthResult> {
  if (checkOrigin && req && !assertSameOrigin(req)) {
    return {
      ok: false,
      response: NextResponse.json(
        { error: "Invalid request origin" },
        { status: 403 }
      ),
    };
  }

  const admin = await requireAdminSession();
  if (!admin) {
    return {
      ok: false,
      response: NextResponse.json(
        { error: "Unauthorized: Super Admin authentication required." },
        { status: 403 }
      ),
    };
  }

  return { ok: true, admin };
}

export function revalidateAllStorefront(extraPaths: string[] = []): void {
  const tags = ["packages", "tours", "destinations", "offers", "site-settings"];
  for (const tag of tags) {
    revalidateTag(tag);
  }

  const paths = [
    "/",
    "/packages",
    "/destinations",
    "/tours",
    "/about",
    "/contact",
    "/privacy",
    "/terms",
    "/sitemap.xml",
    ...extraPaths,
  ];
  for (const p of paths) {
    revalidatePath(p);
  }
  revalidatePath("/", "layout");
}

export function toInputJson(val: unknown): Prisma.InputJsonValue {
  return JSON.parse(JSON.stringify(val ?? [])) as Prisma.InputJsonValue;
}

export function slugifyText(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}
