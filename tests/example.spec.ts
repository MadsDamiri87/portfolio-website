import { test, expect } from "@playwright/test";

test("forsiden viser den rigtige titel", async ({ page }) => {
  const response = await page.goto("http://localhost:5174/");

  expect(response?.ok()).toBeTruthy();
  await expect(page).toHaveTitle("Mads Damiri | Software Engineering Student");
});
