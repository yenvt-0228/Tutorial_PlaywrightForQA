/**
 * Site configuration interface for multi-site testing framework
 */
export interface SiteConfig {
  name: string;
  baseURL: string;
  loginURL: string;
  authFields: AuthField[];
  timeout?: number;
  retries?: number;
}

export interface AuthField {
  name: string;
  envVar: string;
  example: string;
  type?: 'text' | 'password' | 'email';
}

export interface MultiSiteConfig {
  sites: Record<string, SiteConfig>;
  global: GlobalConfig;
}

export interface GlobalConfig {
  timeout: number;
  retries: number;
  headless: boolean;
  workers: number;
  baseScreenshotPath: string;
  baseReportPath: string;
}