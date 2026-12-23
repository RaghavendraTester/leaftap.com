# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: homepagetestcases.spec.ts >> HP04: Verify main Navigation bars
- Location: tests\homepagetestcases.spec.ts:24:5

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: true
Received: false
```

# Test source

```ts
  1  | import { expect } from "@playwright/test"
  2  | import {test} from "../helpers/CustomFixture"
  3  | import credentials from "../constants/login.json"
  4  | 
  5  | 
  6  | test("HP01: Verify Homepage loads after login",async ({loginFix,homefix}) => {
  7  | await loginFix.loadApp("https://leaftaps.com/opentaps/control/main")
  8  | await loginFix.loginToTheApplication(credentials.username,credentials.password,`button`)
  9  | await homefix.homePageLink()
  10 | expect.soft(await homefix.verifyMyHomeHeading()).toBe(true)
  11 | })
  12 | test("HP02: Verify TestLeaf Logo visibility on Homepage",async ({loginFix,homefix}) => {
  13 |    await loginFix.loadApp("https://leaftaps.com/opentaps/control/main")
  14 | await loginFix.loginToTheApplication(`democsr2`,`crmsfa`,`button`)
  15 | await homefix.homePageLink()
  16 | await homefix.verifyTestLeafLogo()
  17 | })
  18 | test("HP03: Verify Username on Homepage",async ({loginFix,homefix}) => {
  19 | await loginFix.loadApp("https://leaftaps.com/opentaps/control/main")
  20 | await loginFix.loginToTheApplication(`democsr2`,`crmsfa`,`button`)
  21 | await homefix.homePageLink()
  22 | expect(await homefix.verifyUsernameOnHomePage()).toBe(true)
  23 | })
  24 | test("HP04: Verify main Navigation bars",async ({loginFix,homefix}) => {
  25 | await loginFix.loadApp("https://leaftaps.com/opentaps/control/main")
  26 | await loginFix.loginToTheApplication(`democsr2`,`crmsfa`,`button`)
  27 | await homefix.homePageLink()
> 28 | expect(await homefix.verifyMainNavigationTabs()).toBe(true)
     |                                                  ^ Error: expect(received).toBe(expected) // Object.is equality
  29 |     
  30 | })
  31 | test("HP05: Verify My home selected state",async ({loginFix,homefix}) => {
  32 | await loginFix.loadApp("https://leaftaps.com/opentaps/control/main")
  33 | await loginFix.loginToTheApplication(`democsr2`,`crmsfa`,`button`)
  34 | await homefix.homePageLink()
  35 | await homefix.MyHomeSelectedState();
  36 | })
  37 | 
  38 | test("HP06: Verify date on the table",async ({loginFix,homefix}) => {
  39 | await loginFix.loadApp("https://leaftaps.com/opentaps/control/main")
  40 | await loginFix.loginToTheApplication(`democsr2`,`crmsfa`,`button`)
  41 | await homefix.homePageLink();
  42 | expect(await homefix.verifyCalenderDate()).toBe(`Wednesday October 14, 2026`)
  43 | })
  44 | test("HP07: Verify Seach functionaity",async ({loginFix,homefix}) => {
  45 | await loginFix.loadApp("https://leaftaps.com/opentaps/control/main")
  46 | await loginFix.loginToTheApplication(`democsr2`,`crmsfa`,`button`)
  47 | await homefix.homePageLink();
  48 | await homefix.checkForSeachFunctionality()
  49 | })
  50 | test("HP08: Verify Logout functionaity",async ({loginFix,homefix}) => {
  51 | await loginFix.loadApp("https://leaftaps.com/opentaps/control/main")
  52 | await loginFix.loginToTheApplication(`democsr2`,`crmsfa`,`button`)
  53 | await homefix.homePageLink();
  54 | await homefix.checkLogoutFunctionality()
  55 | })
  56 | 
  57 | 
  58 | 
```