import fs from "node:fs";
import path from "node:path";
import readline from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";
import { PrismaClient } from "@prisma/client";
import { getAdminPhone, hashPassword } from "../lib/auth";
import { adminPasswordRuleSchema, phoneSchema } from "../lib/validation";

const envLocalPath = path.resolve(process.cwd(), ".env.local");
if (
  fs.existsSync(envLocalPath) &&
  typeof process.loadEnvFile === "function"
) {
  process.loadEnvFile(envLocalPath);
}

const prisma = new PrismaClient();

async function main() {
  const configuredAdminPhone = getAdminPhone();

  console.log(`\nVG Holidays Admin Setup (ADMIN_PHONE: ${configuredAdminPhone})`);

  const rl = readline.createInterface({ input, output });
  try {
    const rawPhone =
      process.env.ADMIN_PHONE?.trim() ||
      (await rl.question(`Admin Phone (default: ${configuredAdminPhone}): `)).trim() ||
      configuredAdminPhone;

    const phoneParsed = phoneSchema.safeParse(rawPhone);
    if (!phoneParsed.success) {
      console.error("Invalid phone number:", phoneParsed.error.issues[0]?.message);
      process.exit(1);
    }

    const phone = phoneParsed.data;
    if (phone !== configuredAdminPhone) {
      console.error(
        `Error: Phone ${phone} does not match ADMIN_PHONE=${configuredAdminPhone}. Role ADMIN is only permitted for ADMIN_PHONE.`
      );
      process.exit(1);
    }

    const passwordInput =
      process.env.ADMIN_PASSWORD ||
      (await rl.question(
        "Admin Password (min 12 chars, at least 1 letter & 1 number): "
      ));

    const parsedPassword = adminPasswordRuleSchema.safeParse(passwordInput);
    if (!parsedPassword.success) {
      console.error(
        "Password validation failed:",
        parsedPassword.error.issues.map((i) => i.message).join(", ")
      );
      process.exit(1);
    }

    const passwordHash = await hashPassword(parsedPassword.data);

    // Ensure role ADMIN exists only for ADMIN_PHONE
    await prisma.user.updateMany({
      where: {
        role: "ADMIN",
        NOT: { phone },
      },
      data: { role: "USER", sessionVersion: { increment: 1 } },
    });

    const existing = await prisma.user.findUnique({
      where: { phone },
      select: { id: true, name: true },
    });

    if (existing) {
      await prisma.user.update({
        where: { id: existing.id },
        data: {
          passwordHash,
          role: "ADMIN",
          status: "ACTIVE",
          sessionVersion: { increment: 1 },
        },
      });
      console.log(`Updated admin credentials for phone ${phone}.`);
    } else {
      await prisma.user.create({
        data: {
          phone,
          name: "VG Holidays Admin",
          passwordHash,
          role: "ADMIN",
          status: "ACTIVE",
          sessionVersion: 1,
        },
      });
      console.log(`Created admin account for phone ${phone}.`);
    }
  } finally {
    rl.close();
    await prisma.$disconnect();
  }
}

main().catch((err) => {
  console.error("Failed to create admin:", err);
  process.exit(1);
});
