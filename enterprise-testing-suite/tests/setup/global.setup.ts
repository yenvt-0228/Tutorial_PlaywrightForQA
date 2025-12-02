import { chromium, FullConfig } from '@playwright/test';
import path from 'path';
import fs from 'fs';

/**
 * Global setup for multi-site authentication
 * Creates authentication states for both main-app and admin-portal
 */
async function globalSetup(config: FullConfig) {
  console.log('🚀 Starting multi-site global setup...');

  // Ensure auth directory exists
  const authDir = path.join(__dirname, '..', '..', '.auth');
  if (!fs.existsSync(authDir)) {
    fs.mkdirSync(authDir, { recursive: true });
  }

  const browser = await chromium.launch();
  
  try {
    // Setup Main App Authentication
    console.log('🔐 Setting up main-app authentication...');
    await setupMainAppAuth(browser, authDir);
    
    // Setup Admin Portal Authentication
    console.log('🔐 Setting up admin-portal authentication...');
    await setupAdminPortalAuth(browser, authDir);
    
  } catch (error) {
    console.error('❌ Global setup failed:', error);
    throw error;
  } finally {
    await browser.close();
  }

  console.log('✅ Multi-site global setup completed successfully');
}

async function setupMainAppAuth(browser: any, authDir: string) {
  const context = await browser.newContext();
  const page = await context.newPage();
  
  try {
    // Navigate to main app login
    await page.goto('https://app.example.com/login');
    
    // Fill login form
    await page.fill('[data-testid="email"], #email, input[type="email"]', 
                   process.env.MAIN_APP_EMAIL || 'user@example.com');
    await page.fill('[data-testid="password"], #password, input[type="password"]', 
                   process.env.MAIN_APP_PASSWORD || 'password123');
    
    // Submit login
    await page.click('[data-testid="login-button"], button[type="submit"], .login-btn');
    
    // Wait for successful login
    await page.waitForURL(url => !url.includes('/login'), { timeout: 15000 });
    
    // Save authentication state
    await context.storageState({ path: path.join(authDir, 'main-app.json') });
    console.log('✅ Main-app authentication saved');
    
  } finally {
    await context.close();
  }
}

async function setupAdminPortalAuth(browser: any, authDir: string) {
  const context = await browser.newContext();
  const page = await context.newPage();
  
  try {
    // Navigate to admin portal signin
    await page.goto('https://admin.example.com/signin');
    
    // Fill signin form
    await page.fill('[data-testid="username"], #username, input[name="username"]',
                   process.env.ADMIN_USERNAME || 'admin');
    await page.fill('[data-testid="password"], #password, input[type="password"]',
                   process.env.ADMIN_PASSWORD || 'adminpass');
    
    // Submit signin
    await page.click('[data-testid="signin-button"], button[type="submit"], .signin-btn');
    
    // Wait for successful signin
    await page.waitForURL(url => !url.includes('/signin'), { timeout: 15000 });
    
    // Save authentication state
    await context.storageState({ path: path.join(authDir, 'admin-portal.json') });
    console.log('✅ Admin-portal authentication saved');
    
  } finally {
    await context.close();
  }
}

export default globalSetup;