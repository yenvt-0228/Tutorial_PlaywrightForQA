import type { MultiSiteConfig } from '../types/config.types';

/**
 * Multi-site configuration for enterprise testing suite
 */
export const multiSiteConfig: MultiSiteConfig = {
  sites: {
    'main-app': {
      name: 'main-app',
      baseURL: 'https://app.example.com',
      loginURL: 'https://app.example.com/login',
      authFields: [
        {
          name: 'email',
          envVar: 'MAIN_APP_EMAIL',
          example: 'user@example.com',
          type: 'email'
        },
        {
          name: 'password',
          envVar: 'MAIN_APP_PASSWORD',
          example: 'password123',
          type: 'password'
        }
      ],
      timeout: 30000,
      retries: 2
    },
    'admin-portal': {
      name: 'admin-portal',
      baseURL: 'https://admin.example.com',
      loginURL: 'https://admin.example.com/signin',
      authFields: [
        {
          name: 'username',
          envVar: 'ADMIN_USERNAME',
          example: 'admin',
          type: 'text'
        },
        {
          name: 'password',
          envVar: 'ADMIN_PASSWORD',
          example: 'adminpass',
          type: 'password'
        }
      ],
      timeout: 30000,
      retries: 2
    }
  },
  global: {
    timeout: 30000,
    retries: 2,
    headless: true,
    workers: 2,
    baseScreenshotPath: './screenshots',
    baseReportPath: './playwright-report'
  }
};

/**
 * Get configuration for a specific site
 */
export function getSiteConfig(siteName: string) {
  const config = multiSiteConfig.sites[siteName];
  if (!config) {
    throw new Error(`Site configuration not found for: ${siteName}`);
  }
  return config;
}

/**
 * Get environment variable with fallback
 */
export function getEnvVar(name: string, fallback: string = ''): string {
  if (typeof process !== 'undefined' && process.env) {
    return process.env[name] || fallback;
  }
  return fallback;
}

/**
 * Get site credentials from environment variables
 */
export function getSiteCredentials(siteName: string) {
  const config = getSiteConfig(siteName);
  const credentials: Record<string, string> = {};
  
  config.authFields.forEach(field => {
    credentials[field.name] = getEnvVar(field.envVar, field.example);
  });
  
  return credentials;
}

/**
 * Get all site URLs for cross-site testing
 */
export function getAllSiteUrls() {
  return Object.values(multiSiteConfig.sites).map(site => ({
    name: site.name,
    baseURL: site.baseURL,
    loginURL: site.loginURL
  }));
}