import {test, expect} from '@playwright/test';
function getBaseURL() {
    return 'https://playwright.dev/';
}
const getbaseValueURL=()=>'https://playwright.dev/';
const buildPathURL =(path)=> 'https://myapp.com/${path}';
test("test function Playwright ", async ({page}) => {
    await page.goto(buildPathURL('login'));
    console.log(page.title());
})