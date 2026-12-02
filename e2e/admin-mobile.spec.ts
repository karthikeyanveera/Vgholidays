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

const MOBILE_DEVICES = [
  { name: "Galaxy S24 / Narrow Android (360x800)", viewport: { width: 360, height: 800 } },
  { name: "iPhone SE (375x667)", viewport: { width: 375, height: 667 } },
  { name: "iPhone 14 (390x844)", viewport: { width: 390, height: 844 } },
  { name: "Pixel 7 / Standard Android (412x915)", viewport: { width: 412, height: 915 } },
  { name: "iPhone 15 Pro Max (430x932)", viewport: { width: 430, height: 932 } },
];

let cachedAdminToken = "";

test.beforeAll(async () => {
  const prisma = new PrismaClient();
  try {
    const adminPhone = process.env.ADMIN_PHONE || "8870382989";
    const admin = await prisma.user.findFirst({
      where: { phone: { endsWith: adminPhone.slice(-10) } },
    });
    if (!admin) throw new Error(`Admin user ${adminPhone} not found in database`);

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

for (const device of MOBILE_DEVICES) {
  test.describe(`Mobile Admin & UX Audit — ${device.name}`, () => {
    test.use({
      viewport: device.viewport,
      isMobile: true,
      hasTouch: true,
    });

    test("admin dashboard, tabs, images, and Sabarimala package fit cleanly", async ({ context, page }) => {
      await context.addCookies([
        { name: SESSION_COOKIE_NAME, value: cachedAdminToken, domain: "localhost", path: "/", httpOnly: true, sameSite: "Lax" },
      ]);

      await page.goto("/admin", { waitUntil: "networkidle" });
      await expect(page).toHaveURL(/\/admin/);

      const checkOverflow = async (label: string) => {
        const result = await page.evaluate(() => {
          const docWidth = document.documentElement.clientWidth;
          const overflow = document.documentElement.scrollWidth - docWidth;
          const offenders: string[] = [];
          if (overflow > 1) {
            for (const el of Array.from(document.querySelectorAll("*"))) {
              const r = el.getBoundingClientRect();
              if (r.right > docWidth + 1 && r.width > 0) {
                offenders.push(`${el.tagName.toLowerCase()}.${String(el.className).slice(0, 55)} (right=${Math.round(r.right)}px)`);
              }
            }
          }
          return { overflow, offenders: offenders.slice(0, 5) };
        });
        expect(result.overflow, `Overflow on ${label} (${device.name}): ${result.overflow}px -> ${result.offenders.join(" | ")}`).toBeLessThanOrEqual(1);
      };

      await checkOverflow("/admin (initial)");

      const tabButtons = page.locator("main button").filter({ hasText: /Overview|Packages|Destinations|Tours|Images|Enquiries|Customers|Settings|Site/i });
      const tabCount = await tabButtons.count();
      for (let i = 0; i < tabCount; i++) {
        const btn = tabButtons.nth(i);
        if (await btn.isVisible()) {
          await btn.click();
          await page.waitForTimeout(250);
          await checkOverflow(`/admin tab "${(await btn.innerText()).trim()}"`);
        }
      }

      const brokenImgs = await page.evaluate(() => {
        return Array.from(document.querySelectorAll("img"))
          .filter((img) => img.complete && img.getBoundingClientRect().width > 0 && img.naturalWidth === 0)
          .map((img) => img.getAttribute("src") || img.alt);
      });
      expect(brokenImgs, `Broken images on /admin: ${brokenImgs.join(", ")}`).toEqual([]);

      await page.goto("/packages/sabarimala-pilgrimage", { waitUntil: "networkidle" });
      await expect(page.getByRole("heading", { level: 1 })).toContainText(/Sabarimala/i);
      await checkOverflow("/packages/sabarimala-pilgrimage");
    });
  });
}
