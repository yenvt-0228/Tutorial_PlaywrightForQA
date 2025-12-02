import { Page, Locator } from '@playwright/test';
import { BasePage } from '../shared/base.page';
import { getAllSiteUrls } from '../../config/sites.config';
import type { SiteName } from '../../types';

/**
 * Cross-site navigator for handling navigation between different sites
 */
export class CrossSiteNavigator {
  private page: Page;
  private currentSite?: string;

  constructor(page: Page) {
    this.page = page;
  }

  async navigateToSite(siteName: SiteName, path: string = ''): Promise<void> {
    const sites = getAllSiteUrls();
    const targetSite = sites.find(site => site.name === siteName);
    
    if (!targetSite) {
      throw new Error(`Site not found: ${siteName}`);
    }

    const url = targetSite.baseURL + path;
    await this.page.goto(url);
    this.currentSite = siteName;
  }

  async navigateToMainApp(path: string = ''): Promise<void> {
    await this.navigateToSite('main-app', path);
  }

  async navigateToAdminPortal(path: string = ''): Promise<void> {
    await this.navigateToSite('admin-portal', path);
  }

  async openInNewTab(siteName: SiteName, path: string = ''): Promise<Page> {
    const sites = getAllSiteUrls();
    const targetSite = sites.find(site => site.name === siteName);
    
    if (!targetSite) {
      throw new Error(`Site not found: ${siteName}`);
    }

    const context = this.page.context();
    const newPage = await context.newPage();
    const url = targetSite.baseURL + path;
    await newPage.goto(url);
    
    return newPage;
  }

  async getCurrentSite(): Promise<string | undefined> {
    if (!this.currentSite) {
      const currentUrl = this.page.url();
      const sites = getAllSiteUrls();
      
      for (const site of sites) {
        if (currentUrl.includes(site.baseURL)) {
          this.currentSite = site.name;
          break;
        }
      }
    }
    
    return this.currentSite;
  }

  async verifySiteSwitch(expectedSite: SiteName): Promise<boolean> {
    const currentUrl = this.page.url();
    const sites = getAllSiteUrls();
    const expectedSiteConfig = sites.find(site => site.name === expectedSite);
    
    if (!expectedSiteConfig) {
      return false;
    }

    return currentUrl.includes(expectedSiteConfig.baseURL);
  }

  async handleCrossSiteRedirect(): Promise<void> {
    // Handle any cross-site redirects or SSO flows
    await this.page.waitForLoadState('networkidle');
    
    // Update current site based on URL
    this.currentSite = undefined;
    await this.getCurrentSite();
  }

  async getCrossSiteLinks(): Promise<Array<{ text: string; href: string; site?: string }>> {
    const links = await this.page.locator('a[href*="://"]').all();
    const crossSiteLinks = [];
    const sites = getAllSiteUrls();

    for (const link of links) {
      const href = await link.getAttribute('href');
      const text = await link.textContent();
      
      if (href && text) {
        const targetSite = sites.find(site => href.includes(site.baseURL));
        if (targetSite && targetSite.name !== this.currentSite) {
          crossSiteLinks.push({
            text: text.trim(),
            href,
            site: targetSite.name
          });
        }
      }
    }

    return crossSiteLinks;
  }
}