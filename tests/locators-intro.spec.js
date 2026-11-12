
import{test} from "@playwright/test";

test("", async({page}) => {
    // test codes

   await page.goto("https://www.yandex.com");
   await page.waitForTimeout(3000);

   let searchBox = page.locator("input#text[name='text']");
   //await searchBox.type("CYDEO");  
   searchBox.fill("CYDEO");
   await page.waitForTimeout(3000);
   //searchBox.press("Enter");
   searchBox = page.locator("button[type='submit']");
   searchBox.click();
   await page.waitForTimeout(3000);
});



/*<input class="search3__input mini-suggest__input" autocomplete="off"
 autocorrect="off" autocapitalize="off" spellcheck="false" 
 aria-autocomplete="list" aria-label="Request" id="text" 
 maxlength="400" autofocus="" placeholder="Search with Yandex AI" 
 accesskey="s" name="text" role="combobox" aria-expanded="false" 
 aria-controls="suggest-list-70693072"> */

 //input[@id='text']