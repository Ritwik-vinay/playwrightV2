import { test, expect } from "@playwright/test";


test("has url", async ({ page }) => {
    const urls = ['https://rahulshettyacademy.com/dropdownsPractise/',
        'https://rahulshettyacademy.com/AutomationPractice/'];

        //for...of — cleanest for arrays in Playwright
    for (const url of urls) {
        await page.goto(url);
        console.log("visited " + url);
        if (page.url().includes('AutomationPractice')) {
            const titleOfPage = await page.title();
            console.log(titleOfPage);
        }else{
            console.log('No such wepPage found');
            
        }
    }
    //for each
    urls.forEach(url=>console.log(url));


    //Classic for loop
    for(let i=0; i<urls.length;i++){
        console.log(i, urls[i]);
        
    }

})