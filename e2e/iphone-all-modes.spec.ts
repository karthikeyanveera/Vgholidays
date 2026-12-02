import fs from "node:fs";
import path from "node:path";
import { test, expect } from "@playwright/test";
import { PrismaClient } from "@prisma/client";
import { SESSION_COOKIE_NAME, signEdgeJwt } from "../lib/auth-edge";

function loadEnvLocal() {
  const envPath = path.join(process.cwd(), ".env.local");
  if (!fs.existsSync(envPath)) return;
  for (const line of fs.readFileSync(envPath, "utf8").split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
    if (m && !process.env[m[1]]) process.env[m[1]] = m[2].replace(/^["']|["']$/g, "");
  }
}
loadEnvLocal();

const IPHONE_MODES = [
  { name: "iPhone SE Portrait (375x667)", viewport: { width: 375, height: 667 }, colorScheme: "light" as const },
  { name: "iPhone Mini Portrait (375x812)", viewport: { width: 375, height: 812 }, colorScheme: "light" as const },
  { name: "iPhone 14/15/16 Portrait (390x844)", viewport: { width: 390, height: 844 }, colorScheme: "light" as const },
  { name: "iPhone 15 Pro Max Portrait (430x932)", viewport: { width: 430, height: 932 }, colorScheme: "light" as const },
  { name: "iPhone 14 Dark Mode (390x844)", viewport: { width: 390, height: 844 }, colorScheme: "dark" as const },
  { name: "iPhone 14 Landscape (844x390)", viewport: { width: 844, height: 390 }, colorScheme: "light" as const },
  { name: "iPhone SE Landscape (667x375)", viewport: { width: 667, height: 375 }, colorScheme: "light" as const },
];

const ALL_ROUTES = ["/", "/destinations", "/group-tours", "/about", "/contact", "/login", "/admin", "/packages/sabarimala-pilgrimage"];

let cachedAdminToken = "";

test.beforeAll(async () => {
  const prisma = new PrismaClient();
  try {
    const adminPhone = process.env.ADMIN_PHONE || "8870382989";
    const admin = await prisma.user.findFirst({
      where: { phone: { endsWith: adminPhone.slice(-10) } },
    });
    if (!admin) throw new Error(`Admin user ${adminPhone} not found`);

    cachedAdminToken = await signEdgeJwt({
      sub: admin.id,
      phone: admin.phone,
      email: admin.email,
      name: admin.name || "Admin",
      role: "ADMIN",
      sv: admin.sessionVersion ?? 0,
    });
  } finally {
    await prisma.$disconnect();
  }
});

for (const mode of IPHONE_MODES) {
  test.describe(`iPhone Full Mode Audit — ${mode.name}`, () => {
    test.use({
      viewport: mode.viewport,
      colorScheme: mode.colorScheme,
      isMobile: true,
      hasTouch: true,
    });

    test("all public + admin routes fit cleanly with no overflow, broken images, or Safari zoom issues", async ({ context, page }) => {
      await context.addCookies([
        { name: SESSION_COOKIE_NAME, value: cachedAdminToken, domain: "localhost", path: "/", httpOnly: true, sameSite: "Lax" },
      ]);

      for (const route of ALL_ROUTES) {
        await page.goto(route, { waitUntil: "networkidle" });

        const check = await page.evaluate(() => {
          const docW = document.documentElement.clientWidth;
          const overflow = document.documentElement.scrollWidth - docW; const offenders = overflow > 1 ? Array.from(document.querySelectorAll("*")).filter(el => el.getBoundingClientRect().right > docW + 1 && el.getBoundingClientRect().width > 0).slice(0, 5).map(el => `${el.tagName.toLowerCase()}#${el.id || "anon"}.${String(el.className).slice(0, 45)} (right=${Math.round(el.getBoundingClientRect().right)}px)`) : [];

          const brokenImgs = Array.from(document.querySelectorAll("img"))
            .filter((img) => img.complete && img.getBoundingClientRect().width > 0 && img.naturalWidth === 0)
            .map((img) => img.getAttribute("src") || img.alt);

          const smallInputs = Array.from(document.querySelectorAll("input, textarea, select"))
            .filter((el) => {
              const r = el.getBoundingClientRect();
              if (r.width === 0 || r.height === 0) return false;
              const fontSize = parseFloat(window.getComputedStyle(el).fontSize || "16");
              return fontSize < 16;
            })
            .map((el) => `${el.tagName.toLowerCase()}#${el.id || el.getAttribute("name") || "anon"} (${window.getComputedStyle(el).fontSize})`);

          return { overflow, offenders, brokenImgs, smallInputs };
        });

        expect(check.overflow, `Horizontal overflow on ${route} in ${mode.name}: ${check.overflow}px -> ${check.offenders.join(" | ")}`).toBeLessThanOrEqual(1);
        expect(check.brokenImgs, `Broken images on ${route} in ${mode.name}: ${check.brokenImgs.join(", ")}`).toEqual([]);
        expect(check.smallInputs, `Inputs < 16px (causes iOS Safari auto-zoom) on ${route}: ${check.smallInputs.join(", ")}`).toEqual([]);
      }
    });
  });
}

