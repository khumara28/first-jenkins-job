import {test, expect} from '@playwright/test';
//test.describe('Test group', () => {});
test('@env-test Testing variables', async ({page}) =>{
    console.log( "PRACTICE_USERNAME: " + process.env.PRACTICE_USERNAME); 
    console.log( "PRACTICE_PASSWORD: " + process.env.PRACTICE_PASSWORD); //PRACTICE_PASSWORD, not PASSWORD.
    console.log(`Username is ${process.env.PRACTICE_USERNAME} and password is ${process.env.PRACTICE_PASSWORD}`);  
}); 

test('Bypass authentication by encoding the credentials in base64 format', async ({ page }) => {
    let encodedCredentials = Buffer.from(`${process.env.PRACTICE_USERNAME}:${process.env.PRACTICE_PASSWORD}`).toString("base64");
    //need an extra https:
    await page.setExtraHTTPHeaders({'Authorization': `Basic ${encodedCredentials}`});
    await page.goto("https://the-internet-5chk.onrender.com/basic_auth");
    await page.waitForTimeout(2000);

}); //next time, when credentials are used, use environment variables.