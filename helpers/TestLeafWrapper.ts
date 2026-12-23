import{expect, test} from "@playwright/test"
import {BrowserContext, Page} from "@playwright/test"
export abstract class TestLeafWrapper{

    readonly page:Page
  //  readonly context:BrowserContext

    constructor(Lpage:Page){
        this.page=Lpage;
       // this.context=context;
    }

    async type(locator:string,name:string,data:string){
        await test.step(`Textbox ${name} filled with data: ${data}`,async()=>{
          await this.page.locator(locator).clear()
          await this.page.locator(locator).fill(data)
        })
    }

    async fillAndEnter(locator:string,name:string,data:string){
        test.step(`Tetbox ${name} filled with data : ${data}`,async()=>{
          await this.page.locator(locator).clear()
          await this.page.fill(locator,data,{force:true})
          //Find the element using locator and enter data into it, even if Playwright thinks the element is not normally 
          // interactable.
          await this.page.keyboard.press("Enter")

        })
    }
    async keyboardType(locator:string,name:string,data:string){
       await test.step(`Textbox ${name} filled with data: ${data}`,async()=>{
        await this.page.locator(locator).clear()
        await this.page.focus(locator)
        //Find the element using locator and move the keyboard focus to that element.
        await this.page.keyboard.type(data,{delay:100})
       //Type the given data using the keyboard, with a 100-millisecond delay between each character.
       })
    }
    async typeAndEnter(locator:string,name:string,data:string){
        test.step(`Textbox ${name} filled with data: ${data}`,async()=>{
            await this.page.locator(locator).clear()
            await this.page.keyboard.type(data,{delay:200})
            await this.page.keyboard.press("Enter")
        })
    }

   async click(locator:string,name:string,type:string){
    await test.step(`The ${name}${type} clicked`,async()=>{
        await this.page.waitForSelector(locator,{state:"visible"})
        //Wait until the element identified by locator becomes visible on the page.
        await this.page.locator(locator).click();
    })

   }

   async forceClick(locator:string,name:string,type:string){
    await test.step(`The ${name}${type} clicked`,async () => {
        await this.page.waitForSelector(locator,{state:"visible"})
        await this.page.locator(locator).click({force:true})
        //Find the element using locator and click it forcefully, bypassing some of Playwright's normal actionability checks.
    })
   }

   async storeState(path:string):Promise<void>{
    try{
        await this.context.storageState({path})
        console.log(`Storagestate saved to :${path}`);
    }catch(error){
        console.error(`Failed to save storagestate to:${path}`,error);
        
    }
   }

   public async loadApp(url:string){
    try{
        await this.page.goto(url)
        console.log(`Url loaded successfully ${url}`);
        
    }
    catch(error){
        console.log(`Error loading the page at ${url}`);
        new Error(`failed to load the page at ${url}`)
        
    }
   }

   async getInnerText(locator:string):Promise<string>{
      await this.page.waitForLoadState("load")
      return await this.page.locator(locator).innerText()
   }

   async getTextContet(locator:string):Promise<string |null | any>{
    return await this.page.locator(locator).textContent();
   }
   
   async getTitle():Promise<string>{
    await this.page.waitForLoadState('load')
    return await this.page.title();
   }
   //waits for specific elements to be attached to the DOM
   async waitSelector(locator:string,name?: string |"Element"){
    await test.step(`waitimg for ${name} visible`,async () => {
        await this.page.waitForSelector(locator,{timeout:3000,state:"attached"})
    })
   }
   //Fetch specified attribute value from an element
   async fetchattribute(locator:string,attName:string){
    const eleValue=await this.page.$(locator)
    return eleValue?.evaluate(node=>node.getAttribute(attName))
   }
   //Retrieve the number of open browser windows(pages) in the current context
   async multipleWindowCount():Promise<number>{
    const windowslength=this.page.context().pages().length;
    return windowslength
   }
   //Focuses on a window that opens after clicking an element & retrieve it's title
   async focusWindow(locator:string):Promise<any>{
    const newPage=this.context.waitForEvent('page')
    await this.page.locator(locator).click()
    const newWindow=await newPage;
    await newWindow.waitForLoadState('load')
    return await newWindow.title();
   }

   async wait(waitType:'minwait' | 'mediumwait' | 'maximumwait'){
    try{
    switch(waitType){
       
              case 'minwait':
              await this.page.waitForTimeout(3000)
              break;

              case 'mediumwait':
              await this.page.waitForTimeout(5000)
              break

              case 'maximumwait':
              await this.page.waitForTimeout(10000)
              break

              default:
              console.log("No suitable wait mentioned");
              break;
            }
            
    }
    catch(error){
                console.log('Error message is:',error);
                
            }
   }

   ///////////////////////////////////

   //No of frames in a webpage

   async noOfFrames():Promise<number>{
   const count=this.page.frames()
   return count.length
}

async titleOfTheFrame():Promise<string>{
     const count=this.page.frames()
     const title=await count[0].title()
 return title
}








   
}