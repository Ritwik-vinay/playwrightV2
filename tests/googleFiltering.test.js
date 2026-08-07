import {test,expect  } from "@playwright/test";


test("Go to google Page and perform action", async ({page}) => {
    await page.goto("https://www.google.com/");
    await page.getByRole('combobox', { name: 'Search' }).click();
  await page.getByRole('combobox', { name: 'Search' }).fill('abc');
    
})