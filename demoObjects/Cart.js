import { expect } from "@playwright/test";
export class Cart{


constructor(page){


this.page=page;


this.item = this.page.locator("(//a[normalize-space()='Samsung galaxy s6'])[1]");
this.additem=this.page.getByRole('link', { name: 'Add to cart' });
this.cartIcon=this.page.getByRole('link', { name: 'Cart', exact: true });
this.cartItem=this.page.locator("//tbody[@id='tbodyid']//td[contains(text(),'Samsung galaxy')]");
this.monitorTab=this.page.getByRole('link', { name: 'Monitors' });
this.monitorItm=this.page.locator('//a[contains(text(),"Apple monitor 24")]');
this.monitorCartitem=this.page.locator("//tbody[@id='tbodyid']//td[contains(text(),'Apple monitor')]");


 

}

async addtocartPhone(){

await this.item.click();
await this.additem.click();

}

async atcSuccess(){


    this.page.on('dialog', async dialog => {
        expect(dialog.message()).toBe('Product added.');
        await dialog.accept();

})
}
async cartValidationPhone(productName){

    await this.cartIcon.click();

await this.cartItem.first().waitFor();
await this.cartItem.getByText(productName).isVisible();
await expect(this.cartItem).toHaveText(productName);
console.log("Product name is matching in cart "+""+productName)

}

async addtocartMonitor(){

await this.monitorTab.click();
await this.monitorItm.click();
await this.additem.click();


}

async cartValidationMonitor(productName){

    await this.cartIcon.click();

await this.monitorCartitem.first().waitFor();
await this.monitorCartitem.getByText(productName).isVisible();
await expect(this.monitorCartitem).toHaveText(productName);
console.log("Product name is matching in cart "+""+productName)

}

}