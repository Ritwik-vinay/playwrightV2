import { test, expect } from "@playwright/test";


test("Test_Await /Async functionality in Playwright", async ({ page }) => {
    await page.goto("https://rahulshettyacademy.com/client/");
    await expect(page).toHaveURL('https://rahulshettyacademy.com/client/#/auth/login');
    //console.log(page.url());

    await page.locator("input[id='userEmail']").fill("Testrv@gmail.com");
    await page.locator("input[id='userPassword']").fill("test@123");
    await page.getByText('login').click();
    console.log(await page.title());


});
