import { test, expect } from "@playwright/test";

test.describe("Testing the Rahul Shetty Academy - Automation Practice", () => {
    test.beforeEach(async ({ page }) => {
        await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
        await expect(page).toHaveURL(/AutomationPractice/);
    });

    test("Tc 01 : Locator & Basic Interaction", async ({ page }) => {
        const pageTitle = await page.getByText("Practice Page").textContent();
        console.log(pageTitle);

        await page.getByText("Radio2").click();

        const autoSuggestion = page.getByPlaceholder("Type to Select Countries");
        await autoSuggestion.fill("ind");
        await autoSuggestion.selectText("India");
        await page.waitForTimeout(2000);
    });
});