import { test as base, expect, Page } from '@playwright/test';

// Define interface cho custom fixtures
interface SauceDemoFixtures {
  loggedInPage: Page;
}

// Extend base test với custom fixture
export const test = base.extend<SauceDemoFixtures>({
  loggedInPage: async ({ page }, use) => {
    console.log('[Fixture] Setup: Đang login...');
    
    // Navigate và login
    await page.goto('https://www.saucedemo.com/');
    await page.getByPlaceholder('Username').fill('standard_user');
    await page.getByPlaceholder('Password').fill('secret_sauce');
    await page.getByRole('button', { name: 'Login' }).click();

    // Đợi login thành công
    await page.waitForURL('**/inventory.html');
    console.log('[Fixture] Login thành công!');

    // Pass page đã login cho test
    await use(page);

    // Teardown: Logout sau khi test hoàn thành
    console.log('[Fixture] Teardown: Đang logout...');
    try {
      await page.locator('#react-burger-menu-btn').click();
      await page.waitForSelector('.bm-menu', { state: 'visible', timeout: 3000 });
      await page.locator('#logout_sidebar_link').click();
      await page.waitForURL('https://www.saucedemo.com/', { timeout: 3000 });
      console.log('[Fixture] Logout thành công!');
    } catch (error) {
      console.log('[Fixture] Không thể logout');
    }
  },
});

export { expect };
