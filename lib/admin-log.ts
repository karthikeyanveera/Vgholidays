import { prisma } from "./prisma";
import { getClientIp } from "./rate-limit";
import type { Prisma } from "@prisma/client";

export async function recordAdminActivity(params: {
  adminId?: string | null;
  adminEmail: string;
  action: string;
  entityType: string;
  entityId?: string | null;
  summary: string;
  metadata?: Record<string, unknown>;
  req?: Request;
}): Promise<void> {
  try {
    await prisma.adminActivityLog.create({
      data: {
        adminId: params.adminId ?? null,
        adminEmail: params.adminEmail,
        action: params.action,
        entityType: params.entityType,
        entityId: params.entityId ?? null,
        summary: params.summary,
        metadata: params.metadata
          ? (JSON.parse(JSON.stringify(params.metadata)) as Prisma.InputJsonValue)
          : undefined,
        ipAddress: params.req ? getClientIp(params.req) : null,
      },
    });
  } catch (err) {
    console.error("Failed to record admin activity log:", err);
  }
}
