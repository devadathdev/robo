import { expect, test } from "@playwright/test";

test.describe("RoboBuddy Website v2.0 E2E Journeys", () => {
  test("Journey A: Product Discovery & Enquiry Form Validation", async ({
    page,
  }) => {
    await page.goto("/");
    await expect(
      page.getByRole("heading", {
        name: /One intelligent companion\. Multiple possibilities\./i,
      })
    ).toBeVisible();

    await page.getByRole("link", { name: /Explore RoboBuddy/i }).click();
    await expect(page).toHaveURL(/\/products/);

    await expect(page.getByText("RoboBuddy Personal")).toBeVisible();
    await expect(page.getByText("RoboBuddy Kids")).toBeVisible();
    await expect(page.getByText("RoboBuddy Work")).toBeVisible();
    await expect(page.getByText("RoboBuddy Edu")).toBeVisible();

    await page.goto("/products/personal");
    await expect(
      page.getByRole("heading", { name: "RoboBuddy Personal" })
    ).toBeVisible();

    await page.getByRole("link", { name: /Enquire/i }).first().click();
    await expect(page).toHaveURL(/\/contact\?product=personal/);
  });

  test("Protected Admin Routes redirect unauthenticated visitors", async ({
    page,
  }) => {
    await page.goto("/admin/dashboard");
    await expect(page).toHaveURL(/\/admin\/login/);
    await expect(
      page.getByRole("heading", { name: /RoboBuddy Admin Portal/i })
    ).toBeVisible();
  });

  test("SEO sitemap and robots endpoints respond", async ({ request }) => {
    const sitemap = await request.get("/sitemap.xml");
    expect(sitemap.status()).toBe(200);
    const body = await sitemap.text();
    expect(body).toContain("/products/personal");

    const robots = await request.get("/robots.txt");
    expect(robots.status()).toBe(200);
  });
});
