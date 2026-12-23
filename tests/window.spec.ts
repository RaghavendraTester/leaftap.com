import test, { chromium } from "@playwright/test"
test("count number of windows on application",async ({page,context}) => {
    
    //Focuses on a new window that opens after clicking an element and retrieves its title.
    await page.goto(`https://www.nykaa.com/`)
    await page.setViewportSize({width:1536,height:864})
    await page.getByPlaceholder(`Search on Nykaa`,{exact:true}).first().click()
    await page.getByPlaceholder(`Search on Nykaa`,{exact:true}).fill(`red hat`)
    await page.keyboard.press("Enter")
    await page.waitForTimeout(5000)

    const pageTitle=await page.title();

 console.log(pageTitle);

    const [childPage]=await Promise.all([context.waitForEvent("page"),page.locator(`//h2[text()="Salty Amigo Red Cap"]`).first().click()]);
    await childPage.waitForLoadState("load")
    const titleOfTheChildPage= await childPage.title();
    console.log(titleOfTheChildPage);

    await page.waitForTimeout(5000)

    const count=childPage.context().pages().length;
    console.log(count);

    await page.bringToFront();
    await page.locator(`#header-bag-icon`).click();

    await page.waitForTimeout(5000)
    
    


    
})