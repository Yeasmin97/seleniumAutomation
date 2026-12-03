import {Builder, Browser, By} from 'selenium-webdriver';

class Base{
    constructor(){
        this.driver = new Builder().forBrowser(Browser.CHROME).build();

        // locator
      this.registerLink = By.xpath("//a[@href = '/register']")
      this.Gender = By.name("Gender");
      this.FirstName = By.id("FirstName");
      this.LastName = By.xpath("//input[@data-val-required = 'Last name is required.']");
      this.Email = By.id("Email");
      this.Password = By.id("Password");
      this.ConfirmPassword = By.id("ConfirmPassword");
      this.registerButton = By.id("register-button");

    }

    async browserOpen(){
        await this.driver.get('https://demowebshop.tricentis.com');
    }

    async registerShop(){
       await this.driver.findElement(this.registerLink).click()
    }

    async gender(){
        await this.driver.findElement(this.Gender).click();
    }

    async firstName(){
        await this.driver.findElement(this.FirstName).sendKeys("Abu");
    }

    async lastName(){
        await this.driver.findElement(this.LastName).sendKeys("karim");
    }
    async email(){
        await this.driver.findElement(this.Email).sendKeys("ostat@gmail.com");
    }
    async password(){
        await this.driver.findElement(this.Password).sendKeys("ostat22");
    }
    async confirmPassword(){
        await this.driver.findElement(this.ConfirmPassword).sendKeys("ostat22");
    }

    async enterRegisterButton(){
       await this.driver.findElement(this.registerButton).click();
    }

    async browserClosed(){
        await this.driver.quit();
    }
}

const result = new Base();
await result.browserOpen();
await result.registerShop();
await result.gender();
await result.firstName();
await result.lastName();
await result. email();
await result.password();
await result.confirmPassword();
await result.enterRegisterButton();
await result.browserClosed();