# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: TC001.spec.ts >> TC002_AddNewEmployee
- Location: tests\TC001.spec.ts:13:6

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.fill: Test timeout of 30000ms exceeded.
Call log:
  - waiting for locator('//input[@name=\'txtUserName\']')
    4 × waiting for "https://ctcorphyd.com/SureshIT/login.php" navigation to finish...
      - navigated to "https://ctcorphyd.com/SureshIT/login.php"

```

# Page snapshot

```yaml
- generic [ref=f4e3]:
  - img "Loader" [ref=f4e5]
  - generic [ref=f4e18]: Please wait while your request is being verified...
```

# Test source

```ts
  1  | // to provide all reusable methods
  2  |  import { Global } from "./Global";
  3  |  export class General extends Global {
  4  |     // user defind *** Reusable methods
  5  | 
  6  | async openapplication(){
  7  | 
  8  |    await this.page.goto(this.url)
  9  |    console.log("Application opened")
  10 | }
  11 | async login(){
> 12 |    await this.page.locator(this.textbox_loginname).fill(this.username);
     |                                                    ^ Error: locator.fill: Test timeout of 30000ms exceeded.
  13 |     await this.page.locator(this.textbox_password).fill(this.password);
  14 |     await this.page.locator(this.button_login).click();
  15 |     console.log("Login completed")
  16 | }
  17 | 
  18 | async logout(){
  19 |    await this.page.locator(this.link_logout).click();
  20 |    console.log("Logout completed")
  21 | }
  22 | 
  23 | async addNewEmployee() {
  24 |     const frame = this.page.frameLocator(this.frame_empInfo);
  25 |     await frame.locator(this.button_add).click();
  26 |     await frame.locator(this.textbox_firstname).fill(this.employeeFirstName);
  27 |     await frame.locator(this.textbox_lastname).fill(this.employeeLastName);
  28 |     await frame.locator(this.button_save).click();
  29 |     console.log("New Employee Added");
  30 | }
  31 | 
  32 |  }
```