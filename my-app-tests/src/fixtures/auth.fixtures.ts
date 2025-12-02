import { test as base, Page } from '@playwright/test';
import type { TestOptions, TestData, AppConfig } from '../types/test-options';
import { LoginPage, DashboardPage } from '../pages';

// Extend base test with custom fixtures
export const test = base.extend<TestOptions>({
  // Page fixtures
  loginPage: async ({ page }: { page: Page }, use) => {
    const loginPage = new LoginPage(page);
    await use(loginPage);
  },

  dashboardPage: async ({ page }: { page: Page }, use) => {
    const dashboardPage = new DashboardPage(page);
    await use(dashboardPage);
  },

  // Authentication fixture for admin role
  authenticatedAdmin: async ({ page, loginPage }: { page: Page; loginPage: LoginPage }, use) => {
    await page.goto('/login');
    await loginPage.loginAsAdmin();
    await use(page);
  },

  // Authentication fixture for regular user role
  authenticatedUser: async ({ page, loginPage }: { page: Page; loginPage: LoginPage }, use) => {
    await page.goto('/login');
    await loginPage.loginAsUser();
    await use(page);
  },

  // Test data fixture
  testData: async ({}, use: (testData: TestData) => Promise<void>) => {
    const data: TestData = {
      users: {
        admin: {
          email: process.env.ADMIN_EMAIL || 'admin@example.com',
          password: process.env.ADMIN_PASSWORD || 'admin123'
        },
        user: {
          email: process.env.USER_EMAIL || 'user@example.com',
          password: process.env.USER_PASSWORD || 'password123'
        },
        public: {
          email: '',
          password: ''
        }
      },
      testData: {
        validEmails: ['admin@example.com', 'user@example.com'],
        invalidEmails: ['invalid@example.com', 'test@invalid'],
        passwords: {
          valid: ['admin123', 'password123'],
          invalid: ['wrongpassword', '123']
        }
      }
    };
    await use(data);
  },

  // App config fixture
  appConfig: async ({}, use: (appConfig: AppConfig) => Promise<void>) => {
    const config: AppConfig = {
      baseURL: process.env.BASE_URL || 'http://localhost:3000',
      loginURL: '/login',
      roles: {
        admin: {
          name: 'admin',
          credentials: {
            email: process.env.ADMIN_EMAIL || 'admin@example.com',
            password: process.env.ADMIN_PASSWORD || 'admin123'
          },
          permissions: ['read', 'write', 'delete', 'admin'],
          storageState: '.auth/admin.json'
        },
        user: {
          name: 'user',
          credentials: {
            email: process.env.USER_EMAIL || 'user@example.com',
            password: process.env.USER_PASSWORD || 'password123'
          },
          permissions: ['read', 'write'],
          storageState: '.auth/user.json'
        },
        public: {
          name: 'public',
          credentials: { email: '', password: '' },
          permissions: ['read']
        }
      },
      timeouts: {
        default: 30000,
        navigation: 30000,
        element: 10000
      }
    };
    await use(config);
  }
});

export { expect } from '@playwright/test';