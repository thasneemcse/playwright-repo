import {test} from '@playwright/test'
test('handling multiple windows in  playwright', async({page,context})=>{
    await page.goto('https://demo.guru99.com/popup.php')
    const popup=context.waitForEvent('page')
    await page.locator("//a[text()='Click Here']").click()
    const newpopup=await popup
    await newpopup.waitForLoadState()  //completly load avan
    await newpopup.locator("//input[@name='emailid']").fill('thasneemshafi123@gmail.com')
    await newpopup.locator("//input[@name='btnLogin']").click()


})