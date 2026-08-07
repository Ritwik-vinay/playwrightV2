import { test, expect } from "@playwright/test";


test.describe("test basic form functionality", () => {
    test("test 1: Valid credential", async ({ page }) => {
        await page.goto("https://rahulshettyacademy.com/client");
        await page.getByPlaceholder("email@example.com").fill('Testrv@gmail.com');
        await page.getByPlaceholder("enter your passsword").fill('test@123');
        await page.getByRole('button', { name: 'Login' }).click();
        await expect(page.locator(".blink_me")).toBeVisible();
        
    })
})