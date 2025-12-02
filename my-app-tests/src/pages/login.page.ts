import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './base.page';
import type { AuthCredentials } from '../types/test-options';
import { appConfig } from '../config';

export class LoginPage extends BasePage {
  // Locators
  private readonly emailInput: Locator;
  private readonly passwordInput: Locator;
  private readonly loginButton: Locator;
  private readonly errorMessage: Locator;
  private readonly forgotPasswordLink: Locator;
  private readonly rememberMeCheckbox: Locator;
  private readonly signUpLink: Locator;

  constructor(page: Page) {
    super(page, appConfig.loginURL);
    
    // Initialize locators
    this.emailInput = page.locator('[data-testid="email-input"], #email, input[type="email"]');
    this.passwordInput = page.locator('[data-testid="password-input"], #password, input[type="password"]');
    this.loginButton = page.locator('[data-testid="login-button"], #login-btn, button[type="submit"]');
    this.errorMessage = page.locator('[data-testid="error-message"], .error-message, .alert-danger');
    this.forgotPasswordLink = page.locator('[data-testid="forgot-password"], a[href*="forgot"]');
    this.rememberMeCheckbox = page.locator('[data-testid="remember-me"], #remember-me');
    this.signUpLink = page.locator('[data-testid="signup-link"], a[href*="register"], a[href*="signup"]');
  }

  async isLoaded(): Promise<boolean> {
    try {
      await expect(this.emailInput).toBeVisible({ timeout: 10000 });
      await expect(this.passwordInput).toBeVisible();
      await expect(this.loginButton).toBeVisible();
      return true;
    } catch {
      return false;
    }
  }

  async login(credentials: AuthCredentials): Promise<void> {
    await this.fillInput(this.emailInput, credentials.email);
    await this.fillInput(this.passwordInput, credentials.password);
    await this.clickElement(this.loginButton);
  }

  async loginAsAdmin(): Promise<void> {
    await this.login(appConfig.roles.admin.credentials);
  }

  async loginAsUser(): Promise<void> {
    await this.login(appConfig.roles.user.credentials);
  }

  async getErrorMessage(): Promise<string> {
    if (await this.isElementVisible(this.errorMessage)) {
      return await this.getText(this.errorMessage);
    }
    return '';
  }

  async clickForgotPassword(): Promise<void> {
    await this.clickElement(this.forgotPasswordLink);
  }

  async toggleRememberMe(): Promise<void> {
    await this.clickElement(this.rememberMeCheckbox);
  }

  async isRememberMeChecked(): Promise<boolean> {
    return await this.rememberMeCheckbox.isChecked();
  }

  async clickSignUp(): Promise<void> {
    await this.clickElement(this.signUpLink);
  }

  async clearForm(): Promise<void> {
    await this.emailInput.clear();
    await this.passwordInput.clear();
  }

  async isLoginButtonEnabled(): Promise<boolean> {
    return await this.loginButton.isEnabled();
  }

  // Alias methods for better test readability
  async fillEmail(email: string): Promise<void> {
    await this.fillInput(this.emailInput, email);
  }

  async fillPassword(password: string): Promise<void> {
    await this.fillInput(this.passwordInput, password);
  }

  async clickLoginButton(): Promise<void> {
    await this.clickElement(this.loginButton);
  }

  async isEmailFieldVisible(): Promise<boolean> {
    return await this.isElementVisible(this.emailInput);
  }

  async isPasswordFieldVisible(): Promise<boolean> {
    return await this.isElementVisible(this.passwordInput);
  }

  async isLoginButtonVisible(): Promise<boolean> {
    return await this.isElementVisible(this.loginButton);
  }

  async waitForLoginToComplete(): Promise<void> {
    // Wait for redirect after successful login
    await this.page.waitForURL(url => !url.toString().includes('/login'), { timeout: 10000 });
  }
}