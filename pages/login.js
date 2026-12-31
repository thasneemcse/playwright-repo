export class LoginPage{
    constructor(page){
        this.page=page
        this. usernamefield=page.locator("//input[@id='user-name']")
        this. passwordfield=page.locator("//input[@id='password']")
        this.loginbutton=page.locator("//input[@id='login-button']")
    }
    async navigateToApplication(){
        await this.page.goto('https://www.saucedemo.com/')
    }
    async applicationLogin(username,password){
        await this.usernamefield.fill(username)
        await this.passwordfield.fill(password)
        await this.loginbutton.click()
    }
}



/*
page class functions: 
1. locating elements
2. actions of elements

->"page" : this keyword is used to identifyour tool it is a page by page testing thats why we ment
->"this" : keyword is used to refer the current page (to identify playwright tool)
*/