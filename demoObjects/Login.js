import { demoObjects } from "./demoObjects.js";
import { expect } from "@playwright/test";
export class Login{


constructor(page){


this.page=page;

 this.LoginOption=this.page.getByRole('link', {name: 'Log in' });
   this.loginName=this.page.locator("//input[@id='loginusername']");
    this.loginPassword=this.page.locator("//input[@id='loginpassword']");
    this.loginButton=this.page.getByRole('button',{name:'Log in'});
this.loggedInUser =this. page.locator('#nameofuser');
this.logoutOption=this.page.getByRole('link', { name: 'Log out' });

}

async successLogin(userName,passWord){

 await this.LoginOption.click();
    await this.loginName.fill(userName);
    await this.loginPassword.fill(passWord);
    await this.loginButton.click();



}
async invalidLoginUsername(invaliduserName,passWord1){

 await this.LoginOption.click();
    await this.loginName.fill(invaliduserName);
    await this.loginPassword.fill(passWord1);
    await this.loginButton.click();

}

async invalidloginAlert1(){

    this.page.on('dialog', async dialog => {
    expect(dialog.message()).toBe('User does not exist.');
    await dialog.accept();
  })

}

async invalidloginAlert2(){

     this.page.on('dialog', async dialog => {
    expect(dialog.message()).toBe('Wrong password.');
    await dialog.accept();
  })

}

async validateLoggedInUser(expectedUserName) {
  await this.loggedInUser.waitFor({state:'visible'});
  await expect(this.loggedInUser).toHaveText(`Welcome ${expectedUserName}`,{timeout:1000});


}

async logOut(){


await this.logoutOption.click();
}


}