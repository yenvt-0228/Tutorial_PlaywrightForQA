import { test as setup, expect } from '@playwright/test';
import path from 'path';

const authFile = path.join(__dirname, '../.auth/user.json');

setup('authenticate', async ({ page }) => {
  console.log('[Setup] Đang thực hiện authentication...');
  
  // Navigate to login page
  await page.goto('https://www.saucedemo.com/');
  
  // Perform login
  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.getByRole('button', { name: 'Login' }).click();
  
  // Wait until the page receives the cookies
  await page.waitForURL('**/inventory.html');
  console.log(' Login thành công');
  
  // Verify login was successful
  await expect(page.getByText('Products')).toBeVisible();
  console.log('Đã verify login state');
  
  // Save signed-in state to 'auth.json'
  await page.context().storageState({ path: authFile });
  console.log(`[Setup] Đã lưu auth state vào: ${authFile}`);
});
