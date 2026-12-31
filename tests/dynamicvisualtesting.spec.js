import {test,expect} from '@playwright/test'
test('dynamic visual testing',async({page})=>{
    await page.goto('https://selenium.qabible.in/ ')
    await page.waitForLoadState('networkidle')
    await page.locator('.carousel').evaluate((Element)=>{
        Element.style.display='none'
      

    })
await expect(page).toHaveScreenshot('obsqura.png',{
        threshold:0.2 
})
})
