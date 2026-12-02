import { test, expect } from "@playwright/test";

test.describe("VG Holidays E2E Verification", () => {
  test("homepage renders Dal Lake hero, Sabarimala ticker, and clean navbar", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("heading", { level: 1 })).toContainText(/Discover\s*every\s*shade\s*of\s*India/i);
    await expect(page.locator("img[alt*='Dal Lake']").first()).toBeVisible();
    await expect(page.getByText("Sabarimala").first()).toBeVisible();
  });

  test("non-admin visitor cannot access /admin", async ({ page }) => {
    const res = await page.goto("/admin");
    expect([404, 307, 302]).toContain(res?.status() ?? 404);
  });

  test("unauthenticated visitor visiting Sabarimala package is redirected to sign in", async ({ page }) => {
    await page.goto("/packages/sabarimala-pilgrimage");
    await expect(page).toHaveURL(/\/login/);
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Sign in");
  });

  test("login page uses phone + password only (no email OTP)", async ({ page }) => {
    await page.goto("/login");
    await expect(page.locator("#login-phone")).toBeVisible();
    await expect(page.locator("#login-password")).toBeVisible();
    await expect(page.getByText(/email otp/i)).toHaveCount(0);
  });
});
