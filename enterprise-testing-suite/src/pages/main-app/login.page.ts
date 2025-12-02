import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from '../shared/base.page';
import { getSiteCredentials } from '../../config/sites.config';

/**
 * Main App Login Page - handles email/password authentication
 */
export class MainAppLoginPage extends BasePage {
  // Locators for main app login form
  private readonly emailInput: Locator;
  private readonly passwordInput: Locator;
  private readonly loginButton: Locator;
  private readonly errorMessage: Locator;
  private readonly forgotPasswordLink: Locator;
  private readonly rememberMeCheckbox: Locator;

  constructor(page: Page) {
    super(page, 'main-app', 'https://app.example.com/login');
    
    // Initialize locators - adapt these to your actual selectors
    this.emailInput = page.locator('[data-testid="email"], #email, input[type="email"]');
    this.passwordInput = page.locator('[data-testid="password"], #password, input[type="password"]');
    this.loginButton = page.locator('[data-testid="login-button"], button[type="submit"], .login-btn');
    this.errorMessage = page.locator('[data-testid="error-message"], .error, .alert-danger');
    this.forgotPasswordLink = page.locator('[data-testid="forgot-password"], a[href*="forgot"]');
    this.rememberMeCheckbox = page.locator('[data-testid="remember-me"], input[type="checkbox"]');
  }

  async login(email?: string, password?: string): Promise<void> {
    // Use provided credentials or get from environment
    const credentials = getSiteCredentials('main-app');
    const loginEmail = email || credentials.email;
    const loginPassword = password || credentials.password;

    await this.fillInput(this.emailInput, loginEmail);
    await this.fillInput(this.passwordInput, loginPassword);
    await this.clickElement(this.loginButton);
    
    // Wait for login to complete
    await this.waitForLoginComplete();
  }

  async loginWithCredentials(credentials: { email: string; password: string }): Promise<void> {
    await this.login(credentials.email, credentials.password);
  }

  async fillEmail(email: string): Promise<void> {
    await this.fillInput(this.emailInput, email);
  }

  async fillPassword(password: string): Promise<void> {
    await this.fillInput(this.passwordInput, password);
  }

  async clickLogin(): Promise<void> {
    await this.clickElement(this.loginButton);
  }

  async clickForgotPassword(): Promise<void> {
    await this.clickElement(this.forgotPasswordLink);
  }

  async toggleRememberMe(): Promise<void> {
    await this.clickElement(this.rememberMeCheckbox);
  }

  async getErrorMessage(): Promise<string> {
    return await this.getText(this.errorMessage);
  }

  async hasErrorMessage(): Promise<boolean> {
    return await this.isElementVisible(this.errorMessage);
  }

  async isLoginButtonEnabled(): Promise<boolean> {
    return await this.loginButton.isEnabled();
  }

  async clearForm(): Promise<void> {
    await this.emailInput.clear();
    await this.passwordInput.clear();
  }

  async isEmailFieldVisible(): Promise<boolean> {
    return await this.isElementVisible(this.emailInput);
  }

  async isPasswordFieldVisible(): Promise<boolean> {
    return await this.isElementVisible(this.passwordInput);
  }

  private async waitForLoginComplete(): Promise<void> {
    // Wait for redirect away from login page or dashboard to load
    await this.page.waitForFunction(
      () => {
        const url = window.location.href;
        return !url.includes('/login') || 
               document.querySelector('[data-testid="dashboard"], .dashboard, main')?.textContent;
      },
      { timeout: 15000 }
    );
  }

  async verifyLoginSuccess(): Promise<void> {
    // Verify we're no longer on login page
    const currentUrl = await this.getCurrentUrl();
    expect(currentUrl).not.toContain('/login');
  }

  async verifyLoginFailure(): Promise<void> {
    // Verify we're still on login page and error is shown
    const currentUrl = await this.getCurrentUrl();
    expect(currentUrl).toContain('/login');
    expect(await this.hasErrorMessage()).toBe(true);
  }
}