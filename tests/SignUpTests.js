import {SignUp} from '../pages/SignUp.js';

const register = new SignUp();
await register.browserOpen();
await register.registerShop();
// await register.slow(3000);
await register.gender();
await register.firstName();
await register.lastName();
await register.email();
await register.password();
// await register.slow(4000);
await register.confirmPassword();
// await register.slow(2000);
await register.enterRegisterButton();
await register.browserClosed();