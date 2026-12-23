import { expect } from "@playwright/test"
import {test} from "../helpers/CustomFixture"
import credentials from "../constants/login.json"


test("HP01: Verify Homepage loads after login",async ({loginFix,homefix}) => {
await loginFix.loadApp("https://leaftaps.com/opentaps/control/main")
await loginFix.loginToTheApplication(credentials.username,credentials.password,`button`)
await homefix.homePageLink()
expect.soft(await homefix.verifyMyHomeHeading()).toBe(true)
})
test("HP02: Verify TestLeaf Logo visibility on Homepage",async ({loginFix,homefix}) => {
   await loginFix.loadApp("https://leaftaps.com/opentaps/control/main")
await loginFix.loginToTheApplication(`democsr2`,`crmsfa`,`button`)
await homefix.homePageLink()
await homefix.verifyTestLeafLogo()
})
test("HP03: Verify Username on Homepage",async ({loginFix,homefix}) => {
await loginFix.loadApp("https://leaftaps.com/opentaps/control/main")
await loginFix.loginToTheApplication(`democsr2`,`crmsfa`,`button`)
await homefix.homePageLink()
expect(await homefix.verifyUsernameOnHomePage()).toBe(true)
})
test("HP04: Verify main Navigation bars",async ({loginFix,homefix}) => {
await loginFix.loadApp("https://leaftaps.com/opentaps/control/main")
await loginFix.loginToTheApplication(`democsr2`,`crmsfa`,`button`)
await homefix.homePageLink()
expect(await homefix.verifyMainNavigationTabs()).toBe(true)
    
})
test("HP05: Verify My home selected state",async ({loginFix,homefix}) => {
await loginFix.loadApp("https://leaftaps.com/opentaps/control/main")
await loginFix.loginToTheApplication(`democsr2`,`crmsfa`,`button`)
await homefix.homePageLink()
await homefix.MyHomeSelectedState();
})

test("HP06: Verify date on the table",async ({loginFix,homefix}) => {
await loginFix.loadApp("https://leaftaps.com/opentaps/control/main")
await loginFix.loginToTheApplication(`democsr2`,`crmsfa`,`button`)
await homefix.homePageLink();
expect(await homefix.verifyCalenderDate()).toBe(`Wednesday October 14, 2026`)
})
test("HP07: Verify Seach functionaity",async ({loginFix,homefix}) => {
await loginFix.loadApp("https://leaftaps.com/opentaps/control/main")
await loginFix.loginToTheApplication(`democsr2`,`crmsfa`,`button`)
await homefix.homePageLink();
await homefix.checkForSeachFunctionality()
})
test("HP08: Verify Logout functionaity",async ({loginFix,homefix}) => {
await loginFix.loadApp("https://leaftaps.com/opentaps/control/main")
await loginFix.loginToTheApplication(`democsr2`,`crmsfa`,`button`)
await homefix.homePageLink();
await homefix.checkLogoutFunctionality()
})


