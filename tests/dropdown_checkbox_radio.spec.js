import {test} from'@playwright/test'
test('handling dropdown in playwright',async({page})=>{
    await page.goto('https://webdriveruniversity.com/Dropdown-Checkboxes-RadioButtons/index.html')
    const dropDown=page.locator('#dropdown-menu-1')
   // await dropDown.selectOption({index:1})
   await dropDown.selectOption({value:'python'})
  // await dropDown.selectOption({label:'SQL'})
})





/*
dropdowm can  be selected by index, value and label
*/



//check box

import {test} from '@playwright/test'
test('handling checkbox in playwright', async({page})=>{
    await page.goto('https://webdriveruniversity.com/Dropdown-Checkboxes-RadioButtons/index.html')
    const checkbox1=page.locator("//input[@value='option-2']")
    await checkbox1.check()
    //or await checkbox1.click()
    await checkbox1.uncheck()

})




//radio
import {test} from '@playwright/test'
test('handling radiobutton in playwright', async({page})=>{
    await page.goto('https://webdriveruniversity.com/Dropdown-Checkboxes-RadioButtons/index.html')
    const radiobutton1=page.locator("//input[@value='green']")
    await radiobutton1.click()
})