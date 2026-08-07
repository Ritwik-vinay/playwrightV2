import { test, expect } from "@playwright/test";

test("Dropdown Option Select ", async ({ page }) => {
    await page.goto("https://the-internet.herokuapp.com/dropdown");
    await page.locator('#dropdown').selectOption("Option 2");
    await page.screenshot({ path: 'screenshot.png', fullPage: true });
    await expect(page).toHaveScreenshot('dropdown.png');

})