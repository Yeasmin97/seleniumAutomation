import {Builder, Browser,until} from 'selenium-webdriver';

class Base{
    constructor(){
        this.driver = new Builder().forBrowser(Browser.CHROME).build();

    }

    async slow(time){
        await new Promise((rt)=>{
            setTimeout(rt,time);
        })
    }

    async waitForElement(locator){
        await this. driver.wait(until.elementLocated(locator),10000);
    }

    async browserOpen(){
        await this.driver.get('https://demowebshop.tricentis.com');
    }

    async browserClosed(){
        await this.driver.quit();
    }
}

export {Base};