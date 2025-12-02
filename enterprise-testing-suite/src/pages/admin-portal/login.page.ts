import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from '../shared/base.page';
import { getSiteCredentials } from '../../config/sites.config';

/**
 * Admin Portal Login Page - handles username/password authentication
 */
export class AdminPortalLoginPage extends BasePage {
  // Locators for admin portal login form
  private readonly usernameInput: Locator;
  private readonly passwordInput: Locator;
  private readonly signinButton: Locator;
  private readonly errorMessage: Locator;
  private readonly loadingSpinner: Locator;

  constructor(page: Page) {
    super(page, 'admin-portal', 'https://admin.example.com/signin');
    
    // Initialize locators - adapt these to your actual selectors
    this.usernameInput = page.locator('[data-testid="username"], #username, input[name="username"]');
    this.passwordInput = page.locator('[data-testid="password"], #password, input[type="password"]');
    this.signinButton = page.locator('[data-testid="signin-button"], button[type="submit"], .signin-btn');
    this.errorMessage = page.locator('[data-testid="error-message"], .error, .alert-danger');
    this.loadingSpinner = page.locator('[data-testid="loading"], .spinner, .loading');
  }

  async signin(username?: string, password?: string): Promise<void> {
    // Use provided credentials or get from environment
    const credentials = getSiteCredentials('admin-portal');
    const loginUsername = username || credentials.username;
    const loginPassword = password || credentials.password;

    await this.fillInput(this.usernameInput, loginUsername);
    await this.fillInput(this.passwordInput, loginPassword);
    await this.clickElement(this.signinButton);
    
    // Wait for signin to complete
    await this.waitForSigninComplete();
  }

  async signinWithCredentials(credentials: { username: string; password: string }): Promise<void> {
    await this.signin(credentials.username, credentials.password);
  }

  async fillUsername(username: string): Promise<void> {
    await this.fillInput(this.usernameInput, username);
  }

  async fillPassword(password: string): Promise<void> {
    await this.fillInput(this.passwordInput, password);
  }

  async clickSignin(): Promise<void> {
    await this.clickElement(this.signinButton);
  }

  async getErrorMessage(): Promise<string> {
    return await this.getText(this.errorMessage);
  }

  async hasErrorMessage(): Promise<boolean> {
    return await this.isElementVisible(this.errorMessage);
  }

  async isSigninButtonEnabled(): Promise<boolean> {
    return await this.signinButton.isEnabled();
  }

  async isLoadingVisible(): Promise<boolean> {
    return await this.isElementVisible(this.loadingSpinner);
  }

  async clearForm(): Promise<void> {
    await this.usernameInput.clear();
    await this.passwordInput.clear();
  }

  async isUsernameFieldVisible(): Promise<boolean> {
    return await this.isElementVisible(this.usernameInput);
  }

  async isPasswordFieldVisible(): Promise<boolean> {
    return await this.isElementVisible(this.passwordInput);
  }

  private async waitForSigninComplete(): Promise<void> {
    // Wait for redirect away from signin page or admin dashboard to load
    await this.page.waitForFunction(
      () => {
        const url = window.location.href;
        return !url.includes('/signin') || 
               document.querySelector('[data-testid="admin-dashboard"], .admin-panel, .dashboard')?.textContent;
      },
      { timeout: 15000 }
    );
  }

  async verifySigninSuccess(): Promise<void> {
    // Verify we're no longer on signin page
    const currentUrl = await this.getCurrentUrl();
    expect(currentUrl).not.toContain('/signin');
  }

  async verifySigninFailure(): Promise<void> {
    // Verify we're still on signin page and error is shown
    const currentUrl = await this.getCurrentUrl();
    expect(currentUrl).toContain('/signin');
    expect(await this.hasErrorMessage()).toBe(true);
  }

  async waitForPageToLoad(): Promise<void> {
    // Wait for loading spinner to disappear
    if (await this.isLoadingVisible()) {
      await this.loadingSpinner.waitFor({ state: 'hidden', timeout: 10000 });
    }
    await this.waitForNavigation();
  }
}