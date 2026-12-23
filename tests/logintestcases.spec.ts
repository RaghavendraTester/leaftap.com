import { expect } from "@playwright/test"
import{test} from "../helpers/CustomFixture"
import dotenv from "dotenv";
import path from "path"
dotenv.config({path:`constants/qa.env`})

test("Login functionality",async({loginFix})=>{

   await loginFix.loadApp(process.env.BaseUrlOfTheApplication as string)
   await loginFix.loginToTheApplication(process.env.TLUsername as string,process.env.TLPassword as string,`Button`)
   await loginFix.verifyTheTitleOfThePage(`Leaftaps - TestLeaf Automation Platform`)

})
test("Login to the application by pressing enter from the keyboard",async ({loginFix}) => {
   await loginFix.loadApp(process.env.BaseUrlOfTheApplication as string)
   await loginFix.loginUsingTheEnterKey(process.env.TLUsername as string,process.env.TLPassword as string)
   await loginFix.wait("mediumwait")
   await loginFix.verifyTheTitleOfThePage("Leaftaps - TestLeaf Automation Platform")
})
test("check whether password is masked or not",async ({loginFix}) => {
   await loginFix.loadApp(process.env.BaseUrlOfTheApplication as string)
   const isMasked = await loginFix.isPasswordMasked();
   expect(isMasked).toBe(true)
   
})
test("Validate login feature by entering invalid username, and valid passord",async ({loginFix}) => {
   await loginFix.loadApp(process.env.BaseUrlOfTheApplication as string)
   await loginFix.loginWithInvalidUser('asfr',process.env.TLPassword as string)
   const errorMessage=await loginFix.getErrorMessage()
   expect.soft(errorMessage).toBe("following error occurred during login: User not found.")
   
})
test("Validate login feature by entering valid username, and invalid password",async ({loginFix}) => {
   await loginFix.loadApp(process.env.BaseUrlOfTheApplication as string)
   await loginFix.loginWithInvalidPassword(process.env.TLUsername as string,'xyz@12345')
   const errorMessage=await loginFix.getErrorMessage()
   expect.soft(errorMessage).toBe("following error occurred during login: User not found.")
   
})
test.skip("Validate Login Functionality by only entering Username",async({loginFix})=>{
    await loginFix.loadApp(process.env.BaseUrlOfTheApplication as string)
    await loginFix.loginWithUsernameOnly(process.env.TLUsername as string)
     const errorMessage=await loginFix.getErrorMessage()
   expect.soft(errorMessage).toBe("password was empty reenter")
   



})
