import { test, expect } from "@playwright/test";

test("Google", async ({ page }) => {

    await page.goto("https://google.com");

    await page.fill("textarea","Playwright");

    await page.press("textarea","Enter");

});