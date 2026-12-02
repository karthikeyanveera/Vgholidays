import { test, expect, devices } from "@playwright/test";

const MOBILE_VIEWPORTS = [
  { name: "iPhone 14 (390x844)", viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true },
  { name: "Compact Android (360x800)", viewport: { width: 360, height: 800 }, isMobile: true, hasTouch: true },
];

const PUBLIC_ROUTES = ["/", "/destinations", "/group-tours", "/about", "/contact", "/login"];

for (const device of MOBILE_VIEWPORTS) {
  test.describe(`Mobile UI/UX Audit — ${device.name}`, () => {
    test.use({
      viewport: device.viewport,
      isMobile: device.isMobile,
      hasTouch: device.hasTouch,
    });

    test("zero horizontal overflow & clean navbar across all public pages", async ({ page }) => {
      for (const route of PUBLIC_ROUTES) {
        await page.goto(route, { waitUntil: "networkidle" });

        // 1. Check horizontal overflow
        const overflow = await page.evaluate(() => {
          return document.documentElement.scrollWidth - document.documentElement.clientWidth;
        });
        expect(overflow, `Horizontal overflow detected on ${route} (${overflow}px)`).toBeLessThanOrEqual(1);

        // 2. Check navbar stays inside viewport width
        const header = page.locator("header, nav").first();
        await expect(header).toBeVisible();
        const box = await header.boundingBox();
        expect(box, `Missing header bounding box on ${route}`).not.toBeNull();
        expect(box!.width).toBeLessThanOrEqual(device.viewport.width + 1);
      }
    });

    test("mobile navigation menu opens and displays links cleanly", async ({ page }) => {
      await page.goto("/", { waitUntil: "networkidle" });

      const menuBtn = page.locator("header button, nav button").filter({ has: page.locator("svg") }).last();
      await expect(menuBtn).toBeVisible();
      await menuBtn.click();

      await expect(page.getByRole("link", { name: /Packages/i }).last()).toBeVisible();
      await expect(page.getByRole("link", { name: /Destinations/i }).last()).toBeVisible();
      await expect(page.getByRole("link", { name: /Contact/i }).last()).toBeVisible();
    });

    test("Dal Lake hero and visible images load without broken URLs", async ({ page }) => {
      await page.goto("/", { waitUntil: "networkidle" });

      const dalLake = page.locator("img[alt*='Dal Lake']").first();
      await expect(dalLake).toBeVisible();

      const brokenImages = await page.evaluate(() => {
        const imgs = Array.from(document.querySelectorAll("img"));
        return imgs
          .filter((img) => img.complete && img.getBoundingClientRect().width > 0 && img.naturalWidth === 0)
          .map((img) => img.getAttribute("src") || img.alt);
      });
      expect(brokenImages, `Broken images found: ${brokenImages.join(", ")}`).toEqual([]);
    });

    test("login inputs and primary buttons are mobile touch-friendly", async ({ page }) => {
      await page.goto("/login", { waitUntil: "networkidle" });

      const phoneInput = page.locator("#login-phone");
      const passInput = page.locator("#login-password");
      await expect(phoneInput).toBeVisible();
      await expect(passInput).toBeVisible();

      const phoneBox = await phoneInput.boundingBox();
      const passBox = await passInput.boundingBox();
      expect(phoneBox!.height).toBeGreaterThanOrEqual(40);
      expect(passBox!.height).toBeGreaterThanOrEqual(40);
      expect(phoneBox!.width).toBeLessThanOrEqual(device.viewport.width - 24);
    });
  });
}
