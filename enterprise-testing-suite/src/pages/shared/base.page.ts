import { Page, Locator } from '@playwright/test';

/**
 * Base page class for all page objects across sites
 * Provides common functionality for multi-site testing
 */
export abstract class BasePage {
  protected page: Page;
  protected site: string;
  protected url: string;

  constructor(page: Page, site: string, url: string) {
    this.page = page;
    this.site = site;
    this.url = url;
  }

  async goto(): Promise<void> {
    await this.page.goto(this.url);
  }

  async isLoaded(): Promise<boolean> {
    try {
      await this.page.waitForLoadState('networkidle');
      return this.page.url().includes(this.getBaseDomain());
    } catch {
      return false;
    }
  }

  protected async waitForElement(locator: Locator, timeout: number = 10000): Promise<void> {
    await locator.waitFor({ state: 'visible', timeout });
  }

  protected async clickElement(locator: Locator): Promise<void> {
    await this.waitForElement(locator);
    await locator.click();
  }

  protected async fillInput(locator: Locator, value: string): Promise<void> {
    await this.waitForElement(locator);
    await locator.clear();
    await locator.fill(value);
  }

  protected async getText(locator: Locator): Promise<string> {
    await this.waitForElement(locator);
    return await locator.textContent() || '';
  }

  protected async isElementVisible(locator: Locator): Promise<boolean> {
    try {
      await locator.waitFor({ state: 'visible', timeout: 5000 });
      return true;
    } catch {
      return false;
    }
  }

  protected async takeScreenshot(name: string): Promise<void> {
    const siteName = this.site.replace('-', '_');
    await this.page.screenshot({ 
      path: `screenshots/${siteName}_${name}_${Date.now()}.png`,
      fullPage: true 
    });
  }

  protected getBaseDomain(): string {
    const url = new URL(this.url);
    return url.hostname;
  }

  async getCurrentUrl(): Promise<string> {
    return this.page.url();
  }

  async getTitle(): Promise<string> {
    return await this.page.title();
  }

  async navigateBack(): Promise<void> {
    await this.page.goBack();
  }

  async navigateForward(): Promise<void> {
    await this.page.goForward();
  }

  async refresh(): Promise<void> {
    await this.page.reload();
  }

  async waitForNavigation(timeout: number = 30000): Promise<void> {
    await this.page.waitForLoadState('networkidle', { timeout });
  }
}