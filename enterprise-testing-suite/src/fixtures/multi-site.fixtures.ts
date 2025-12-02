import { test as base } from '@playwright/test';
import type { TestOptions } from '../types/test.types';
import { MainAppLoginPage, AdminPortalLoginPage, CrossSiteNavigator } from '../pages';

// Extend base test with multi-site fixtures
export const test = base.extend<TestOptions>({
  // Main App page fixtures
  mainAppLoginPage: async ({ page }, use) => {
    const loginPage = new MainAppLoginPage(page);
    await use(loginPage);
  },

  // Admin Portal page fixtures
  adminPortalLoginPage: async ({ page }, use) => {
    const loginPage = new AdminPortalLoginPage(page);
    await use(loginPage);
  },

  // Cross-site navigation fixture
  crossSiteNavigator: async ({ page }, use) => {
    const navigator = new CrossSiteNavigator(page);
    await use(navigator);
  },

  // Authentication fixtures - pre-authenticated pages
  authenticatedMainApp: async ({ page, mainAppLoginPage }, use) => {
    await mainAppLoginPage.goto();
    await mainAppLoginPage.login();
    await use(page);
  },

  authenticatedAdminPortal: async ({ page, adminPortalLoginPage }, use) => {
    await adminPortalLoginPage.goto();
    await adminPortalLoginPage.signin();
    await use(page);
  },

  // Configuration and test data
  siteConfig: async ({}, use) => {
    // This will be populated with actual config
    await use({});
  },

  testData: async ({}, use) => {
    const data = {
      sites: {
        'main-app': {
          email: process.env.MAIN_APP_EMAIL || 'user@example.com',
          password: process.env.MAIN_APP_PASSWORD || 'password123'
        },
        'admin-portal': {
          username: process.env.ADMIN_USERNAME || 'admin',
          password: process.env.ADMIN_PASSWORD || 'adminpass'
        }
      },
      crossSite: {
        commonEmails: ['test@example.com', 'user@example.com'],
        invalidCredentials: [
          { username: 'invalid', password: 'wrong' },
          { email: 'invalid@test.com', password: 'wrong' }
        ]
      }
    };
    await use(data);
  },

  // Dashboard fixtures (placeholders for now)
  mainAppDashboard: async ({ page }, use) => {
    await use(null);
  },

  adminPortalDashboard: async ({ page }, use) => {
    await use(null);
  }
});

export { expect } from '@playwright/test';