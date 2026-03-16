
import { expect } from "@playwright/test";
export class Signup{

    constructor(page){

        this.page=page;

        this.registerBtn=this.page.getByRole('link', { name: 'Sign up' });
       this.userName= this.page.getByLabel('Username:');
    this.passWord=this.page.getByLabel('Password:');
this.signupBtn=this.page.getByRole('button', { name: 'Sign up' });
this.closeBtn=this.page.locator('//div[@id="signInModal"]//div[@class="modal-footer"]//button[contains(text(),"Close")]');

    }


    async landingPage(){

        await this.page.goto('https://www.demoblaze.com/');
        console.log("Page Title is "+""+ await this.page.title());
        await expect(this.page).toHaveTitle('STORE');


    }

    async signupValidation(){

await this.registerBtn.click();
await this.userName.fill('testsamplejan082026');
await this.passWord.fill('testing')
await this.signupBtn.click();


// Validate the signup alert for success message
  this.page.on('dialog', async dialog => {
    expect(dialog.message()).toBe('Sign up successful.');
    await dialog.accept();

  })

}


async signupAndClose(){
    await this.registerBtn.click();
await this.userName.fill('anishanair40');
await this.passWord.fill('testing')

await this.closeBtn.click();




}




}