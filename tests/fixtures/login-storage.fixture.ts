import { test as base, expect, Page } from '@playwright/test';
import path from 'path';

// Path to the auth file
const authFile = path.join(__dirname, '../.auth/user.json');

// Define interface cho custom fixtures
interface SauceDemoFixtures {
  loggedInPage: Page;
}

// Extend base test với custom fixture sử dụng storageState
export const test = base.extend<SauceDemoFixtures>({
  // Override context để sử dụng storageState
  context: async ({ browser }, use) => {
    const context = await browser.newContext({
      storageState: authFile,
    });
    await use(context);
    await context.close();
  },

  loggedInPage: async ({ page }, use) => {
    console.log('[Fixture] Setup: Đang load trang với auth state...');
    
    // Navigate to inventory page (đã có auth state)
    await page.goto('https://www.saucedemo.com/inventory.html');
    
    // Verify đã login
    await page.waitForSelector('[data-test="inventory-list"]', { timeout: 5000 });
    console.log('[Fixture] Đã load trang với auth state thành công!');

    // Pass page đã login cho test
    await use(page);

    // Teardown (optional)
    console.log('[Fixture] Teardown hoàn tất');
  },
});

export { expect };
