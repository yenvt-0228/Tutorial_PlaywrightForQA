import type { Page } from '@playwright/test';

/**
 * Multi-site test options and types
 */

export type SiteName = 'main-app' | 'admin-portal';

export interface TestOptions {
  // Site-specific page fixtures
  mainAppLoginPage: any; // Will be typed properly when page classes are created
  adminPortalLoginPage: any;
  mainAppDashboard: any;
  adminPortalDashboard: any;
  
  // Authentication fixtures
  authenticatedMainApp: Page;
  authenticatedAdminPortal: Page;
  
  // Cross-site fixtures
  crossSiteNavigator: any;
  
  // Configuration fixtures
  siteConfig: any;
  testData: TestData;
}

export interface AuthCredentials {
  [key: string]: string; // Flexible to support different field names
}

export interface SiteCredentials {
  'main-app': {
    email: string;
    password: string;
  };
  'admin-portal': {
    username: string;
    password: string;
  };
}

export interface TestData {
  sites: SiteCredentials;
  crossSite: {
    commonEmails: string[];
    invalidCredentials: AuthCredentials[];
  };
}

export interface PageObject {
  page: Page;
  site: SiteName;
  url: string;
  goto(): Promise<void>;
  isLoaded(): Promise<boolean>;
}

export interface CrossSiteScenario {
  startSite: SiteName;
  targetSite: SiteName;
  action: string;
  expectedBehavior: string;
}