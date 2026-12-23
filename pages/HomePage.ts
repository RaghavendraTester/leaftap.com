import { expect } from "@playwright/test";
import { TestLeafWrapper } from "../helpers/TestLeafWrapper";

export class HomePage extends TestLeafWrapper {

    homepage = {
        myHometext: `//div[text()="My Home"]`,
        testLeaflogo: `//img[@src="/opentaps_images/opentaps_logo.png"]`,
        username: `//div[@class="insideHeaderText"]/b`,
        myHome: `//li[@class="sectionTabButtonSelected"]`,
        date: `//div[@id="myHomeCalendar"]//td[@class="monthheadertext"]`,
        searchField: `//input[@name="query"]`,
        nameOFAccountHolder: `(//a[text()="Nagarajan"])[2]`,
        myHometab: `//a[text()="My Home"]`
    }

    async homePageLink() {
        await this.page.locator(`//a[contains(text(),"CRM")]`).click()
    }

    async verifyMyHomeHeading(): Promise<boolean> {
        await this.page.waitForLoadState("domcontentloaded")
        return await this.page.locator(this.homepage.myHometext).isVisible();
    }
    async verifyTestLeafLogo() {
        await expect(this.page.locator(this.homepage.testLeaflogo)).toBeVisible()
    }
    async verifyUsernameOnHomePage(): Promise<boolean> {
        const username = await this.getInnerText(this.homepage.username)
        return username.trim() === `democsr2`
    }

    async verifyMainNavigationTabs(): Promise<boolean> {

        const tabs = [
            "My Home",
            "Leads",
            "Contacts",
            "Accounts",
            "Cases",
            "Activities",
            "Orders"
        ];

        for (const tab of tabs) {
            const locator = await this.page.getByText(tab, { exact: true });

            if (!(await locator.isVisible())) {
                return false;
            }
        }

        return true;
    }
    async MyHomeSelectedState(): Promise<void> {
        const tab = await this.getInnerText(this.homepage.myHometab)
        return expect(tab).toBe("My Home")
    }

    async verifyCalenderDate(): Promise<string> {
        const dateOnThetable = await this.getInnerText(this.homepage.date)
        return dateOnThetable;
    }

    async checkForSeachFunctionality() {
        await this.click(`//a[text()="Accounts"]`, "Accounts", "Button")
        const searchName = await this.typeAndEnter(this.homepage.searchField, `Search box`, `10907`)
        const searchedName = await this.getInnerText(this.homepage.nameOFAccountHolder)
        expect(searchedName).toBe("Nagarajan")

    }
    async checkLogoutFunctionality() {
        await this.click(`//a[text()="Logout"]`, `Logout`, `Button`)
        const check = await this.page.locator(`//input[@name="USERNAME"]`).first().isEditable()
        expect(check).toBe(true)
    }

}