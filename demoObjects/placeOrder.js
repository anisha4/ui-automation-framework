import { expect } from "@playwright/test";
export class placeOrder{


constructor(page){


this.page=page;

this.placeOrderIcon=this.page.getByRole('button', { name: 'Place Order' });
this.nameField=this.page.locator('#name');
this.countryField=this.page.getByLabel('Country:');
this.cityField=this.page.getByLabel('City:');
this.creditCard=this.page.getByLabel('Credit card:');
this.monthField=this.page.getByLabel('Month:');
this.yearField=this.page.getByLabel('Year:');
this.purchaseButton=this.page.getByRole('button', { name: 'Purchase' });
this.conMsg=this.page.locator("//h2[text()='Thank you for your purchase!']");
this.okButton=this.page.getByRole('button', { name: 'OK' });


}


async placeOrder({ Name, Country, City, CreditCard, Month, Year}){

await this.placeOrderIcon.click();
await this.nameField.fill(Name);
await this.countryField.fill(Country);
await this.cityField.fill(City);
await this.creditCard.fill(CreditCard);
await this.monthField.fill(Month);
await this.yearField.fill(Year);
await this.purchaseButton.click();
await this.okButton.click();


}

async orderConfirmation(){
      const text=await this.conMsg.textContent();
      expect (text.trim()).toBe("Thank you for your purchase!");


}

}