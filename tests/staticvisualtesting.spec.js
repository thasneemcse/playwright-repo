import {test,expect} from '@playwright/test'
//baseline screetshort
test('staticvisualtest',async({page})=>{
    await page.goto('https://www.saucedemo.com/')
    await page.waitForLoadState('networkidle')
    await expect(page).toHaveScreenshot('saucedemo.png',{
        threshold:0.2
    })
})
//assertion- its a validation used using a keyword 'expect'
/*
assertion methods-
1. toBeVisible- to check element is visible or not
2. toHaveTest- to check test
3. toContineText- to check the test partially
4. toBeEnabled- to check the button is enable
5. toHaveUrl-to check URL
6. toHaveTitle- to check thr title(name in the browser tab)https://www.saucedemo.com/


threshold-pixl colour difference tolerance,0.2 is 20%,ued in usal cases
to capture base line screenshot-npx playwright test tests/staticvisualtesting.spec.js --update-snapshots
*/