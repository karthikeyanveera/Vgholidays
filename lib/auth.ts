import bcrypt from "bcryptjs";
import { cookies } from "next/headers";
import type { NextResponse } from "next/server";
import { prisma } from "./prisma";
import { normalizeIndianPhone } from "./phone";
import {
  SESSION_COOKIE_NAME,
  SESSION_DURATION_SECONDS,
  signEdgeJwt,
  verifyEdgeJwt,
  type SessionJwtPayload,
} from "./auth-edge";

const BCRYPT_ROUNDS = 12;

// Precomputed dummy hash for timing-safe login failure when user doesn't exist
const DUMMY_BCRYPT_HASH =
  "$2b$12$C6UzMDM.H6dfI/f/IKcEe.1R3rD1p0vH3X/x9dH3hF9gW6e4yT1W.";

export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, BCRYPT_ROUNDS);
}

export async function verifyPassword(
  password: string,
  hash: string | null | undefined
): Promise<boolean> {
  if (!hash) {
    await bcrypt.compare(password, DUMMY_BCRYPT_HASH);
    return false;
  }
  return bcrypt.compare(password, hash);
}

export function getAdminPhone(): string {
  const raw = process.env.ADMIN_PHONE?.trim() || "8870382989";
  const normalized = normalizeIndianPhone(raw);
  if (!normalized) {
    throw new Error("Invalid ADMIN_PHONE configuration");
  }
  return normalized;
}

/**
 * Server-side role assignment: ONLY ADMIN_PHONE is granted ADMIN role.
 */
export function resolveRoleForPhone(phone10: string): "USER" | "ADMIN" {
  return phone10 === getAdminPhone() ? "ADMIN" : "USER";
}

export function isAuthorizedAdminUser(user: { phone: string }): boolean {
  return resolveRoleForPhone(user.phone) === "ADMIN";
}

export function resolveEffectiveRole(user: {
  phone: string;
}): "USER" | "ADMIN" {
  return resolveRoleForPhone(user.phone);
}

export interface AuthUser {
  id: string;
  phone: string;
  email?: string | null;
  name: string;
  role: "USER" | "ADMIN";
  sessionVersion: number;
}

export async function createSessionToken(user: AuthUser): Promise<string> {
  const role = resolveRoleForPhone(user.phone);
  return signEdgeJwt({
    sub: user.id,
    phone: user.phone,
    email: user.email ?? null,
    name: user.name,
    role,
    sv: user.sessionVersion,
  });
}

export function attachSessionCookie(res: NextResponse, token: string): void {
  res.cookies.set(SESSION_COOKIE_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_DURATION_SECONDS,
  });
}

export function clearSessionCookie(res: NextResponse): void {
  res.cookies.set(SESSION_COOKIE_NAME, "", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 0,
  });
}

/**
 * Verifies the session JWT AND validates `sessionVersion` + `status` against the database.
 */
export async function getServerSession(): Promise<AuthUser | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  const payload: SessionJwtPayload | null = await verifyEdgeJwt(token);
  if (!payload) return null;

  const user = await prisma.user.findUnique({
    where: { id: payload.sub },
    select: {
      id: true,
      phone: true,
      email: true,
      name: true,
      role: true,
      status: true,
      sessionVersion: true,
    },
  });

  if (!user) return null;
  if (user.status !== "ACTIVE") return null;
  if (user.sessionVersion !== payload.sv) return null;

  const serverRole = resolveRoleForPhone(user.phone);
  return {
    id: user.id,
    phone: user.phone,
    email: user.email,
    name: user.name,
    role: serverRole,
    sessionVersion: user.sessionVersion,
  };
}

export async function requireServerSession(): Promise<AuthUser | null> {
  return getServerSession();
}

export async function requireAdminSession(): Promise<AuthUser | null> {
  const session = await getServerSession();
  if (!session || session.role !== "ADMIN") return null;
  return session;
}

/**
 * CSRF protection: validates Origin (or Referer) matches the request host.
 */
export function assertSameOrigin(req: Request): boolean {
  const originHeader = req.headers.get("origin");
  const refererHeader = req.headers.get("referer");
  const hostHeader =
    req.headers.get("x-forwarded-host") || req.headers.get("host");

  if (!hostHeader) return false;

  if (originHeader) {
    try {
      const originUrl = new URL(originHeader);
      return originUrl.host === hostHeader;
    } catch {
      return false;
    }
  }

  if (refererHeader) {
    try {
      const refUrl = new URL(refererHeader);
      return refUrl.host === hostHeader;
    } catch {
      return false;
    }
  }

  if (process.env.NODE_ENV === "production") {
    return false;
  }
  return true;
}
