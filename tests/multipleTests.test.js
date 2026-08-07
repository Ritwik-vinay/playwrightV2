import { test, expect } from "@playwright/test";

test.beforeEach(async ({ page }) => {
    await page.goto('https://rahulshettyacademy.com/client/');
});

test.describe("Login Page Actions", () => {
    test("Login User details actions", async ({ page }) => {
        await page.getByPlaceholder('email@example.com').fill('Testrv@gmail.com');
        await page.locator("input[id='userPassword']").fill("test@123");
        await page.locator("input[id='login']").click();
        await page.waitForTimeout(2000);
        const title = await page.title();
        console.log(title);
        
    })
})