import { TestLeafWrapper } from "../helpers/TestLeafWrapper";
import {faker} from "@faker-js/faker"

export class CreateLeadPage extends TestLeafWrapper{
    createLead={
        lead:`//a[text()="Leads"]`,
        createLeadButton1:`//a[text()="Create Lead"]`,
        company_name:`#createLeadForm_companyName`,
        first_Name:`#createLeadForm_firstName`,
        last_Name:`#createLeadForm_lastName`,
        PhoneNumber:`#createLeadForm_primaryPhoneNumber`,
        salutation:`#createLeadForm_personalTitle`,
        annual_revenue:`#createLeadForm_annualRevenue`,
        department:`#createLeadForm_departmentName`,
        country:`#createLeadForm_generalCountryGeoId`,
        createLeadButton2:`//input[@class="smallSubmit"]`
}
    async verifyCreateALead():Promise<boolean>{
        await this.click(this.createLead.lead,'Lead','Button')
        await this.click(this.createLead.createLeadButton1,'CreatLead','Button')
        await this.type(this.createLead.company_name,`COMPANY NAME`,'Qapitol QA')
        await this.type(this.createLead.first_Name,`First Name`,faker.person.firstName())
        await this.type(this.createLead.last_Name,'Last Name',faker.person.lastName())
        await this.type(this.createLead.salutation,'Salutation',faker.person.prefix('male'))
        await this.type(this.createLead.PhoneNumber,'Phone number',faker.phone.number())
        await this.type(this.createLead.annual_revenue,'Annual Revenue',faker.finance.amount(5,10,5))
        await this.type(this.createLead.department,'Departmental name','Delivery Head')
        //await this.type(this.createLead.country,'Country nname',faker.location.country())
        await this.click(this.createLead.createLeadButton2,'Create Lead','Button')
        const leadText = await this.getInnerText(`#viewLead_companyName_sp`)
        const expectedCompany = "Qapitol QA";
        const pattern = new RegExp(`^${expectedCompany.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\s*\\((\\d+)\\)$`);
        return pattern.test(leadText.trim());

    }
    
}