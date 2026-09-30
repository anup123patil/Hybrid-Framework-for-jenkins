// to provide all reusable methods
 import { Global } from "./Global";
 export class General extends Global {
    // user defind *** Reusable methods

async openapplication(){

   await this.page.goto(this.url)
   console.log("Application opened")
}
async login(){
   await this.page.locator(this.textbox_loginname).fill(this.username);
    await this.page.locator(this.textbox_password).fill(this.password);
    await this.page.locator(this.button_login).click();
    console.log("Login completed")
}

async logout(){
   await this.page.locator(this.link_logout).click();
   console.log("Logout completed")
}

async addNewEmployee() {
    const frame = this.page.frameLocator(this.frame_empInfo);
    await frame.locator(this.button_add).click();
    await frame.locator(this.textbox_firstname).fill(this.employeeFirstName);
    await frame.locator(this.textbox_lastname).fill(this.employeeLastName);
    await frame.locator(this.button_save).click();
    console.log("New Employee Added");
}

 }