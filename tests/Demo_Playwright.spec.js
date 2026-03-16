import { test, expect } from "@playwright/test";
import { demoObjects } from "../demoObjects/demoObjects.js";
import testdata from "../prodUtils/testdata.json";

//----------TC1 - SIGNUP---------------------------

test('TC1 Signup-Success',async({page})=>{
    const demoobj= new demoObjects(page);
const signupObject=demoobj.getSignupPage();

await signupObject.landingPage();
await signupObject.signupValidation();

console.log("Signup successful, TC1 passed");

await page.pause();

})

//-------------TC2 - SIGNUP AND CLOSE------------------------

test('TC2 Signup-Close',async({page})=>{
        const demoobj= new demoObjects(page);
        const signupObject=demoobj.getSignupPage();

        await signupObject.landingPage();

    await signupObject.signupAndClose();

    console.log("Signup and close successful, TC2 passed");
})


// ---------------- TC3 - VALID LOGIN ----------------
for (const data of testdata.loginData.valid) {
  test(`TC3 Login-Valid Credentials - ${data.userName}`, async ({ page }) => {
    const demoobj = new demoObjects(page);
    const signupObject = demoobj.getSignupPage();
    const loginCases = demoobj.getLoginCases();

    await signupObject.landingPage();
    await loginCases.successLogin(data.userName, data.passWord);
    await loginCases.validateLoggedInUser(data.userName);

    console.log("Login is successful, TC3 passed");
  });
}

// ---------------- TC4 - INVALID USERNAME ----------------
for (const data of testdata.loginData.invalid1) {
  test(`TC4 Login-Invalid Username - ${data.invaliduserName}`, async ({ page }) => {
    const demoobj = new demoObjects(page);
    const signupObject = demoobj.getSignupPage();
    const loginCases = demoobj.getLoginCases();

    await signupObject.landingPage();
    await loginCases.invalidLoginUsername(data.invaliduserName, data.passWord);

    await loginCases.invalidloginAlert1();

    console.log("Invalid login1, TC4 passed")


    
  });
}

// ---------------- TC5 - INVALID PASSWORD ----------------
for (const data of testdata.loginData.invalid2) {
  test(`TC5 Login-Invalid Password - ${data.validusername1}`, async ({ page }) => {
    const demoobj = new demoObjects(page);
    const signupObject = demoobj.getSignupPage();
    const loginCases = demoobj.getLoginCases();

    await signupObject.landingPage();
    await loginCases.invalidLoginUsername(data.validusername1, data.invalidpassword);

    await loginCases.invalidloginAlert2();

    console.log("Invalid login2, TC5 passed")

    
  });
}

// ---------------- TC6 - INVALID BOTH ----------------
for (const data of testdata.loginData.invalid3) {
  test(`TC6 Login-Invalid Both - ${data.invaliduserName}`, async ({ page }) => {
    const demoobj = new demoObjects(page);
    const signupObject = demoobj.getSignupPage();
    const loginCases = demoobj.getLoginCases();

    await signupObject.landingPage();
    await loginCases.invalidLoginUsername(data.invaliduserName, data.invalidpassword);

    await loginCases.invalidloginAlert2();

    console.log("Invalid login3, TC6 passed")
  });
}
//-----------------TC7 - ADDTOCART AND OK-------------------------------

test('TC7 Add to Cart', async ({ page }) => {
    const demoobj = new demoObjects(page);
    const signupObject=demoobj.getSignupPage();
    const loginCases = demoobj.getLoginCases();
    const cartPage=demoobj.getCartPage();


    const validUser = testdata.loginData.valid[0].userName;
    const validPass = testdata.loginData.valid[0].passWord;

    await signupObject.landingPage();
    await loginCases.successLogin(validUser,validPass);
    await loginCases.validateLoggedInUser(validUser);
    await cartPage.addtocartPhone();
    await cartPage.atcSuccess();

    console.log("Add to cart sucessful , TC7 passed")

   


})

//-----------------TC8 -PHONE- ADDTOCART AND PURCHASE-------------------------------

test('TC8 Add to Cart - Phones', async ({ page }) => {
      const demoobj = new demoObjects(page);
    const signupObject=demoobj.getSignupPage();
    const loginCases = demoobj.getLoginCases();
    const cartPage=demoobj.getCartPage();
     const productName = "Samsung galaxy s6"; 
     const placeOrder=demoobj.getplaceOrder();


    const validUser = testdata.loginData.valid1[0].userName;
    const validPass = testdata.loginData.valid1[0].passWord;

    await signupObject.landingPage();
    await loginCases.successLogin(validUser,validPass);
    await loginCases.validateLoggedInUser(validUser);
    await cartPage.addtocartPhone();
    await cartPage.atcSuccess();
    await cartPage.cartValidationPhone(productName);
    await placeOrder.placeOrder(testdata.orderData); 
    await placeOrder.orderConfirmation();

    console.log("Phones-checkout successful , TC8 passed")
  

})


//-----------------TC9 -PHONE- ADDTOCART AND PURCHASE-------------------------------

test('Add to Cart and checkout  - Monitors', async ({ page }) => {
      const demoobj = new demoObjects(page);
    const signupObject=demoobj.getSignupPage();
    const loginCases = demoobj.getLoginCases();
    const cartPage=demoobj.getCartPage();
     const productName = "Apple monitor 24"; 
     const placeOrder=demoobj.getplaceOrder();


    const validUser = testdata.loginData.valid2[0].userName;
    const validPass = testdata.loginData.valid2[0].passWord;

    await signupObject.landingPage();
    await loginCases.successLogin(validUser,validPass);
    await loginCases.validateLoggedInUser(validUser);
    await cartPage.addtocartMonitor();
    await cartPage.atcSuccess();

    await cartPage.cartValidationMonitor(productName);
    await placeOrder.placeOrder(testdata.orderData); 
    await placeOrder.orderConfirmation();
    await signupObject.landingPage();

    console.log("Monitor-checkout successful , TC9 passed");
   
})
//-----------------TC10 -LOGIN AND LOGOUT-------------------------------


test('TC10 - Login and Logout', async ({ page }) => {
      const demoobj = new demoObjects(page);
    const signupObject=demoobj.getSignupPage();
    const loginCases = demoobj.getLoginCases();

    const validUser = testdata.loginData.valid[0].userName;
    const validPass = testdata.loginData.valid[0].passWord;
    await signupObject.landingPage();
    await loginCases.successLogin(validUser,validPass);
    await loginCases.validateLoggedInUser(validUser);
    await loginCases.logOut();

   console.log("Login and logout successful , TC10 passed");



})