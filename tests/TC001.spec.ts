import {test} from '@playwright/test'
// import { Global } from '../lib/Global'
import { General } from '../lib/General';

 test('TC001_Login_Logout', async({page})=>{

    const obj = new General(page)
    await obj.openapplication();
    await obj.login();
    await obj.logout();

 })
 test('TC002_AddNewEmployee', async ({ page }) => {
    const obj = new General(page);
    await obj.openapplication();
    await obj.login();
    await obj.addNewEmployee();
    await obj.logout();
});