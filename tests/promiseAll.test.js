import { test } from "@playwright/test";

test('test promising all function', async ({ page }) => {
    await page.goto('https://rahulshettyacademy.com/client/');
    await page.getByPlaceholder('email@example.com').fill('trv@gmail.com');
    await page.locator("input[id='userPassword']").fill("st@123");
    await page.locator("input[id='login']").click();

    const [firstResult] = await Promise.all([
        await page.locator('div').
            filter({ hasText: 'Incorrect email or password.' })
            .nth(2).textContent(),
       await page.title(),
    ]);
   // await page.waitForLoadState('networkidle')


    console.log(firstResult);
});