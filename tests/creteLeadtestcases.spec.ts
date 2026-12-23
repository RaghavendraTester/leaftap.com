import {test} from "../helpers/CustomFixture"
import {expect} from "@playwright/test"
import dotenv from "dotenv"
import credentils from "../constants/login.json"
dotenv.config({path:`constants/qa.env`})


test("CLP001:Verify create Lead successfully", async ({createleadfix,loginFix,homefix }) => {
 await loginFix.loadApp(process.env.BaseUrlOfTheApplication as string)
 await loginFix.loginToTheApplication(credentils.username,credentils.password,`Button`)
 await homefix.homePageLink()
 const isValid=await createleadfix.verifyCreateALead()
 expect(await isValid).toBe(true)

})