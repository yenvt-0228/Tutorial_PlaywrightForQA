import { defineConfig, devices } from '@playwright/test';
import path from 'path';

/**
 * Multi-site Playwright configuration for enterprise testing
 * Supports main-app and admin-portal sites with different authentication flows
 */
export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: [
    ['html', { outputFolder: 'playwright-report' }],
    ['json', { outputFile: 'test-results/results.json' }],
    ['junit', { outputFile: 'test-results/junit.xml' }]
  ],
  globalSetup: './tests/setup/global.setup.ts',
  use: {
    baseURL: process.env.BASE_URL,
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    actionTimeout: 10000,
    navigationTimeout: 30000
  },

  projects: [
    // Setup projects for authentication
    {
      name: 'setup-main-app',
      testMatch: /.*\.setup\.ts/,
      teardown: 'cleanup'
    },
    {
      name: 'cleanup',
      testMatch: /.*\.teardown\.ts/
    },

    // Main App Testing - Chrome
    {
      name: 'main-app-chrome',
      use: { 
        ...devices['Desktop Chrome'],
        storageState: '.auth/main-app.json'
      },
      dependencies: ['setup-main-app'],
      testMatch: /tests\/main-app\/.*\.spec\.ts/
    },

    // Main App Testing - Firefox
    {
      name: 'main-app-firefox',
      use: { 
        ...devices['Desktop Firefox'],
        storageState: '.auth/main-app.json'
      },
      dependencies: ['setup-main-app'],
      testMatch: /tests\/main-app\/.*\.spec\.ts/
    },

    // Admin Portal Testing - Chrome
    {
      name: 'admin-portal-chrome',
      use: { 
        ...devices['Desktop Chrome'],
        storageState: '.auth/admin-portal.json'
      },
      dependencies: ['setup-main-app'],
      testMatch: /tests\/admin-portal\/.*\.spec\.ts/
    },

    // Admin Portal Testing - Firefox
    {
      name: 'admin-portal-firefox',
      use: { 
        ...devices['Desktop Firefox'],
        storageState: '.auth/admin-portal.json'
      },
      dependencies: ['setup-main-app'],
      testMatch: /tests\/admin-portal\/.*\.spec\.ts/
    },

    // Cross-site Testing - No authentication required
    {
      name: 'cross-site-chrome',
      use: { ...devices['Desktop Chrome'] },
      testMatch: /tests\/cross-site\/.*\.spec\.ts/
    },

    // Mobile Testing
    {
      name: 'main-app-mobile',
      use: { 
        ...devices['Pixel 5'],
        storageState: '.auth/main-app.json'
      },
      dependencies: ['setup-main-app'],
      testMatch: /tests\/main-app\/.*\.mobile\.spec\.ts/
    },

    // API Testing (if needed)
    {
      name: 'api-tests',
      use: {
        baseURL: process.env.API_BASE_URL || 'https://api.example.com'
      },
      testMatch: /tests\/shared\/api\/.*\.spec\.ts/
    }
  ],

  webServer: process.env.CI ? undefined : [
    {
      command: 'npm run start:main-app',
      url: 'https://app.example.com',
      reuseExistingServer: !process.env.CI,
      timeout: 120 * 1000
    },
    {
      command: 'npm run start:admin-portal', 
      url: 'https://admin.example.com',
      reuseExistingServer: !process.env.CI,
      timeout: 120 * 1000
    }
  ]
});