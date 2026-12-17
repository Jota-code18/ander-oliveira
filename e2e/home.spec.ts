import { expect, test } from "@playwright/test";

test("a Home abre com um único h1", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("h1")).toHaveCount(1);
});
