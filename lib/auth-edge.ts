import { jwtVerify } from "jose/jwt/verify";
import { SignJWT } from "jose/jwt/sign";

export const SESSION_COOKIE_NAME = "vg_session";
export const SESSION_DURATION_SECONDS = 60 * 60 * 24 * 7; // 7 days

export interface SessionJwtPayload {
  sub: string;
  phone: string;
  email?: string | null;
  name: string;
  role: "USER" | "ADMIN";
  sv: number;
}

function getJwtSecretBytes(): Uint8Array {
  const secret = process.env.AUTH_SECRET?.trim();
  if (!secret || secret.length < 16) {
    if (process.env.NODE_ENV === "production") {
      throw new Error(
        "Missing or weak AUTH_SECRET environment variable (minimum 16 characters)."
      );
    }
    return new TextEncoder().encode("vg-holidays-local-dev-fallback-secret-2026");
  }
  return new TextEncoder().encode(secret);
}

export async function signEdgeJwt(payload: SessionJwtPayload): Promise<string> {
  return new SignJWT({
    phone: payload.phone,
    email: payload.email ?? undefined,
    name: payload.name,
    role: payload.role,
    sv: payload.sv,
  })
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(payload.sub)
    .setIssuedAt()
    .setExpirationTime(`${SESSION_DURATION_SECONDS}s`)
    .sign(getJwtSecretBytes());
}

export async function verifyEdgeJwt(
  token: string | undefined | null
): Promise<SessionJwtPayload | null> {
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, getJwtSecretBytes(), {
      algorithms: ["HS256"],
    });
    if (
      typeof payload.sub !== "string" ||
      typeof payload.phone !== "string" ||
      typeof payload.name !== "string" ||
      (payload.role !== "USER" && payload.role !== "ADMIN") ||
      typeof payload.sv !== "number"
    ) {
      return null;
    }
    return {
      sub: payload.sub,
      phone: payload.phone,
      email: typeof payload.email === "string" ? payload.email : null,
      name: payload.name,
      role: payload.role,
      sv: payload.sv,
    };
  } catch {
    return null;
  }
}
