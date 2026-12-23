import {test as basetest} from "@playwright/test"
import { LoginPage } from "../pages/LoginPage"
import { HomePage } from "../pages/HomePage"
import { LeadPage } from "../pages/LeadPage"
import { CreateLeadPage } from "../pages/CreatLeadPage"
import { ViewLeadPage } from "../pages/ViewLeadPage"

// type myfixture={
//     loginFix:LoginPage
// }

type myfixture={
    loginFix: LoginPage,
    homefix: HomePage,
    leadfix:LeadPage,
    createleadfix:CreateLeadPage,
    viewleadFix:ViewLeadPage
}


export const test=basetest.extend<myfixture>({
loginFix : async ({page},use) => {

    const loginpage=new LoginPage(page)
    await use(loginpage)
},

homefix : async ({page},use) => {
    const hp=new HomePage(page)
    await use(hp)
},
leadfix:async ({page},use) => {

    const lep=new LeadPage(page)
    await use(lep)
    
},
createleadfix:async ({page},use) => {

    const clp= new CreateLeadPage(page)
    await use(clp)
},
viewleadFix:async({page},use)=>{
    const vlp= new ViewLeadPage(page)
    await use(vlp)
}


})
