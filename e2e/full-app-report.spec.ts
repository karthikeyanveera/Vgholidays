import { test, expect } from "@playwright/test";

const TEST_USER_PHONE = `98765${Math.floor(10000 + Math.random() * 89999)}`;
const TEST_USER_EMAIL = `e2e.${TEST_USER_PHONE}@vgholidays.in`;
const TEST_USER_PASS = "TestUser@2026";
const ADMIN_PHONE = process.env.ADMIN_PHONE || "8870382989";
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "";

const report: Array<{ area: string; check: string; status: string; detail: string }> = [];
function logCheck(area: string, check: string, status: "PASS" | "FAIL" | "SKIP", detail: string) {
  report.push({ area, check, status, detail });
}

test.afterAll(async () => {
  console.log("\n=========================================================================");
  console.log("                 VG HOLIDAYS — FULL APPLICATION AUDIT REPORT             ");
  console.log("=========================================================================");
  for (const r of report) {
    console.log(`[${r.status.padEnd(4)}] ${r.area.padEnd(16)} | ${r.check.padEnd(36)} | ${r.detail}`);
  }
  console.log("=========================================================================\n");
});

test.describe.serial("VG Holidays Full End-to-End Verification", () => {
  test("1. Guest public pages, Dal Lake hero, and login wall", async ({ page }) => {
    for (const route of ["/", "/destinations", "/group-tours", "/about", "/contact", "/login", "/signup"]) {
      const res = await page.goto(route, { waitUntil: "networkidle" });
      expect(res?.status()).toBeLessThan(400);
    }

    await page.goto("/", { waitUntil: "networkidle" });
    await expect(page.locator("img[alt*='Dal Lake']").first()).toBeVisible();
    logCheck("Guest & Media", "7 public routes & Dal Lake hero", "PASS", "All 200 OK; Dal Lake loaded");

    await page.goto("/packages/sabarimala-pilgrimage", { waitUntil: "networkidle" });
    await expect(page).toHaveURL(/\/login/);
    logCheck("Access Control", "Guest package login wall", "PASS", "Redirected guest to /login");

    const adminRes = await page.goto("/admin", { waitUntil: "networkidle" });
    const blocked = adminRes?.status() === 404 || page.url().includes("/login") || page.url().includes("/not-found");
    expect(blocked).toBeTruthy();
    logCheck("Access Control", "Guest /admin protection", "PASS", `Blocked (${adminRes?.status()} / ${new URL(page.url()).pathname})`);
  });

  test("2. Customer signup, login, package view, wishlist API, and /admin 404 block", async ({ page }) => {
    const csrfRes = await page.request.post("/api/auth/signup", {
      data: { name: "CSRF Probe", phone: "9876500001", email: "csrf@vgholidays.in", password: TEST_USER_PASS, confirmPassword: TEST_USER_PASS },
    });
    expect(csrfRes.status()).toBe(403);
    logCheck("Security (CSRF)", "Cross-origin POST protection", "PASS", "Blocked unverified POST with 403");

    const signupRes = await page.request.post("/api/auth/signup", {
      headers: { Origin: "http://localhost:3000" },
      data: { name: "E2E Customer", phone: TEST_USER_PHONE, email: TEST_USER_EMAIL, password: TEST_USER_PASS, confirmPassword: TEST_USER_PASS },
    });
    const signupBody = await signupRes.text();
    expect(signupRes.status(), `Signup failed (${signupRes.status()}): ${signupBody}`).toBeLessThan(300);
    logCheck("Customer Auth", "POST /api/auth/signup", "PASS", `Created ${TEST_USER_PHONE} (${signupRes.status()})`);

    await page.context().clearCookies();
    await page.goto("/login", { waitUntil: "networkidle" });
    await page.locator("#login-phone").fill(TEST_USER_PHONE);
    await page.locator("#login-password").fill(TEST_USER_PASS);
    await page.locator("form button[type='submit']").first().click();
    await page.waitForURL((url) => !url.pathname.includes("/login"), { timeout: 15000 });
    logCheck("Customer Auth", "Phone + password login UI", "PASS", `Signed in via /login as ${TEST_USER_PHONE}`);

    await page.goto("/packages/sabarimala-pilgrimage", { waitUntil: "networkidle" });
    await expect(page.getByRole("heading", { level: 1 })).toContainText(/Sabarimala/i);
    logCheck("Customer Access", "Sabarimala package page", "PASS", "Opened protected package");

    const wishRes = await page.request.get("/api/wishlist");
    expect(wishRes.status()).toBe(200);
    logCheck("Customer API", "GET /api/wishlist", "PASS", "200 OK");

    const nonAdminRes = await page.goto("/admin", { waitUntil: "networkidle" });
    expect(nonAdminRes?.status()).toBe(404);
    logCheck("Security", "Non-admin /admin 404 block", "PASS", "Returned HTTP 404");
  });

  test("3. Admin (8870382989) login, dashboard tabs, and admin APIs", async ({ page }) => {
    if (!ADMIN_PASSWORD || ADMIN_PASSWORD === "YOUR_ADMIN_PASSWORD") {
      logCheck("Admin CMS", "Admin login & APIs", "SKIP", "Pass $env:ADMIN_PASSWORD to test live admin login");
      return;
    }

    await page.goto("/login", { waitUntil: "networkidle" });
    await page.locator("#login-phone").fill(ADMIN_PHONE);
    await page.locator("#login-password").fill(ADMIN_PASSWORD);
    await page.locator("form button[type='submit']").first().click();
    await page.waitForURL(/\/admin/, { timeout: 15000 });

    for (const apiPath of ["/api/admin/overview", "/api/admin/packages", "/api/admin/destinations", "/api/admin/enquiries", "/api/admin/customers"]) {
      const apiRes = await page.request.get(apiPath);
      expect(apiRes.status(), `${apiPath} failed`).toBe(200);
    }
    logCheck("Admin APIs", "5 core admin endpoints", "PASS", "All returned 200 OK");
  });

  test("4. iPhone & Android mobile responsiveness (Portrait, Landscape, Safari 16px inputs)", async ({ page }) => {
    test.setTimeout(120000);
    const viewports = [
      { name: "Android 360x800", width: 360, height: 800 },
      { name: "iPhone SE 375x667", width: 375, height: 667 },
      { name: "iPhone 14 390x844", width: 390, height: 844 },
      { name: "iPhone Landscape 844x390", width: 844, height: 390 },
    ];

    for (const vp of viewports) {
      await page.setViewportSize({ width: vp.width, height: vp.height });
      for (const route of ["/", "/destinations", "/group-tours", "/about", "/contact", "/login"]) {
        await page.goto(route, { waitUntil: "domcontentloaded" });
        await page.waitForTimeout(350);
        const audit = await page.evaluate(() => {
          const overflow = document.documentElement.scrollWidth - document.documentElement.clientWidth;
          const brokenImgs = Array.from(document.querySelectorAll("img")).filter(
            (img) => img.complete && img.getBoundingClientRect().width > 0 && img.naturalWidth === 0
          ).length;
          const smallInputs = Array.from(document.querySelectorAll("input, select, textarea")).filter((el) => {
            const r = el.getBoundingClientRect();
            return r.width > 0 && r.height > 0 && parseFloat(getComputedStyle(el).fontSize || "16") < 16;
          }).length;
          return { overflow, brokenImgs, smallInputs };
        });
        expect(audit.overflow, `Overflow on ${route} (${vp.name})`).toBeLessThanOrEqual(1);
        expect(audit.brokenImgs, `Broken images on ${route} (${vp.name})`).toBe(0);
        expect(audit.smallInputs, `Inputs < 16px on ${route} (${vp.name})`).toBe(0);
      }
    }
    logCheck("Mobile UI/UX", "Android + iPhone Portrait/Landscape", "PASS", "0 overflow, 0 broken images, 0 Safari zoom");
  });
});