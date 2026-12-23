import { BrowserContext, expect, Page } from "@playwright/test";
import { TestLeafWrapper } from "../helpers/TestLeafWrapper";

export class LoginPage extends TestLeafWrapper {

    locators = {
        Username: "#username",
        Password: "#password",
        LoginButton: ".decorativeSubmit",
        errorMessage: `//div[@id="errorDiv"]/p[2]`
    }




    async loginToTheApplication(user: string, password: string, login: string) {
        await this.type(this.locators.Username, `Username`, user)
        await this.type(this.locators.Password, `Password`, password)
        await this.click(this.locators.LoginButton, `Login `, login)
    }
      async loginUsingTheEnterKey(user: string, password: string) {
        await this.type(this.locators.Username, `Username`, user)
        await this.type(this.locators.Password, `Password`, password)
        await this.page.keyboard.press("Enter")

    }
      async loginWithInvalidUser(user: string, pass: string) {
        await this.type(this.locators.Username, `Username`, user)
        await this.type(this.locators.Password, `Password`, pass)
        await this.click(this.locators.LoginButton, `Login`, "button")


    }
    

    async loginWithInvalidPassword(user: string, pass: string) {
        await this.type(this.locators.Username, `Username`, user)
        await this.type(this.locators.Password, `Password`, pass)
        await this.click(this.locators.LoginButton, `Login`, "button")


    }
    async titleOfThePage(): Promise<string> {
    return await this.getTitle();
    }

    async verifyTheTitleOfThePage(actualTitle: string) {
    expect.soft(await this.titleOfThePage()).toBe(actualTitle)
    }

  
    async isPasswordMasked(): Promise<boolean> {
    const inputType = await this.page.getAttribute(this.locators.Password, 'type')
    return inputType === 'password'

    }

  
    async getErrorMessage(): Promise<string> {    
    return await this.page.locator(this.locators.errorMessage).innerText();
    }
    async loginWithUsernameOnly(data:string){
        await this.type(this.locators.Username,`Username`,data)
        await this.page.locator(this.locators.LoginButton).click()

    }


}