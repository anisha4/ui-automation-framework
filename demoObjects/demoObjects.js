import { Signup } from "./SignUp.js";
import { Login } from "./Login.js";
import { Cart } from "./Cart.js";
import { placeOrder } from "./placeOrder.js";

export class demoObjects{

constructor(page){



    this.Signup=new Signup(page);
    this.Login=new Login(page);
    this.Cart=new Cart(page);
    this.placeOrder=new placeOrder(page);
}

getSignupPage(page){

return this.Signup;


}


getLoginCases(page){


    return this.Login;
}


getCartPage(page){
    return this.Cart;

}

getplaceOrder(){

    return this.placeOrder;
}

}