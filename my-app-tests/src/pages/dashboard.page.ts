import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './base.page';
import { appConfig } from '../config';

export class DashboardPage extends BasePage {
  // Locators
  private readonly welcomeMessage: Locator;
  private readonly userProfile: Locator;
  private readonly logoutButton: Locator;
  private readonly navigationMenu: Locator;
  private readonly searchBox: Locator;
  private readonly notificationBell: Locator;
  private readonly settingsLink: Locator;

  constructor(page: Page) {
    super(page, `${appConfig.baseURL}/dashboard`);
    
    // Initialize locators
    this.welcomeMessage = page.locator('[data-testid="welcome-message"], .welcome-text, h1');
    this.userProfile = page.locator('[data-testid="user-profile"], .user-avatar, .profile-dropdown');
    this.logoutButton = page.locator('[data-testid="logout-button"], #logout, a[href*="logout"]');
    this.navigationMenu = page.locator('[data-testid="nav-menu"], .navbar, nav');
    this.searchBox = page.locator('[data-testid="search-box"], #search, input[placeholder*="search"]');
    this.notificationBell = page.locator('[data-testid="notifications"], .notification-bell, .fa-bell');
    this.settingsLink = page.locator('[data-testid="settings-link"], a[href*="settings"]');
  }

  async isLoaded(): Promise<boolean> {
    try {
      await expect(this.welcomeMessage).toBeVisible({ timeout: 10000 });
      await expect(this.navigationMenu).toBeVisible();
      return true;
    } catch {
      return false;
    }
  }

  async getWelcomeMessage(): Promise<string> {
    return await this.getText(this.welcomeMessage);
  }

  async logout(): Promise<void> {
    // Click user profile to open dropdown if needed
    if (await this.isElementVisible(this.userProfile)) {
      await this.clickElement(this.userProfile);
    }
    
    await this.clickElement(this.logoutButton);
    
    // Wait for redirect to login page
    await this.page.waitForURL(url => url.toString().includes('/login'), { timeout: 10000 });
  }

  async search(query: string): Promise<void> {
    await this.fillInput(this.searchBox, query);
    await this.searchBox.press('Enter');
  }

  async openSettings(): Promise<void> {
    await this.clickElement(this.settingsLink);
  }

  async getNotificationCount(): Promise<number> {
    const badge = this.page.locator('.notification-count, .badge');
    if (await this.isElementVisible(badge)) {
      const count = await this.getText(badge);
      return parseInt(count, 10) || 0;
    }
    return 0;
  }

  async verifyUserRole(expectedRole: string): Promise<void> {
    // This could check for role-specific elements or text
    const roleIndicator = this.page.locator(`[data-role="${expectedRole}"], .role-${expectedRole}`);
    await expect(roleIndicator).toBeVisible();
  }

  async hasAdminElements(): Promise<boolean> {
    const adminElements = this.page.locator('[data-role="admin"], .admin-only, [data-admin-only]');
    return await this.isElementVisible(adminElements);
  }

  async getCurrentURL(): Promise<string> {
    return this.page.url();
  }

  async waitForURL(pattern: RegExp): Promise<void> {
    await this.page.waitForURL(pattern);
  }
}