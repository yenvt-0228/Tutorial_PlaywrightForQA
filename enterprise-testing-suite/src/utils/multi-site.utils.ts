/**
 * Multi-site utility functions for enterprise testing
 */

export class MultiSiteUtils {
  /**
   * Generate site-specific test data
   */
  static generateSiteTestData(siteName: string) {
    const timestamp = Date.now();
    const randomId = Math.random().toString(36).substring(2, 8);
    
    if (siteName === 'main-app') {
      return {
        email: `test-${timestamp}-${randomId}@example.com`,
        password: this.generateSecurePassword()
      };
    } else if (siteName === 'admin-portal') {
      return {
        username: `admin-${timestamp}-${randomId}`,
        password: this.generateSecurePassword()
      };
    }
    
    throw new Error(`Unknown site: ${siteName}`);
  }

  /**
   * Generate secure password for testing
   */
  static generateSecurePassword(length: number = 12): string {
    const chars = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*';
    let password = '';
    for (let i = 0; i < length; i++) {
      password += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return password;
  }

  /**
   * Extract domain from URL
   */
  static extractDomain(url: string): string {
    try {
      return new URL(url).hostname;
    } catch {
      return url;
    }
  }

  /**
   * Check if URL belongs to specific site
   */
  static isSiteUrl(url: string, siteName: string): boolean {
    const siteUrls = {
      'main-app': ['app.example.com'],
      'admin-portal': ['admin.example.com']
    };
    
    const domains = siteUrls[siteName as keyof typeof siteUrls] || [];
    return domains.some(domain => url.includes(domain));
  }

  /**
   * Create screenshot filename for multi-site tests
   */
  static createSiteScreenshotName(siteName: string, testName: string, suffix?: string): string {
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, -5);
    const cleanTestName = testName.toLowerCase().replace(/[^a-z0-9]/g, '-');
    const suffixPart = suffix ? `-${suffix}` : '';
    
    return `${siteName}-${cleanTestName}${suffixPart}-${timestamp}.png`;
  }

  /**
   * Wait with exponential backoff for multi-site operations
   */
  static async waitWithBackoff(
    operation: () => Promise<boolean>,
    maxAttempts: number = 5,
    initialDelay: number = 1000
  ): Promise<boolean> {
    for (let attempt = 1; attempt <= maxAttempts; attempt++) {
      try {
        if (await operation()) {
          return true;
        }
      } catch (error) {
        if (attempt === maxAttempts) {
          throw error;
        }
      }
      
      const delay = initialDelay * Math.pow(2, attempt - 1);
      await new Promise(resolve => setTimeout(resolve, delay));
    }
    
    return false;
  }

  /**
   * Validate cross-site navigation
   */
  static validateCrossSiteNavigation(fromUrl: string, toUrl: string): boolean {
    const fromDomain = this.extractDomain(fromUrl);
    const toDomain = this.extractDomain(toUrl);
    
    // Cross-site navigation should change domains
    return fromDomain !== toDomain;
  }

  /**
   * Get environment variable with site-specific fallback
   */
  static getEnvVar(name: string, siteName?: string, fallback: string = ''): string {
    const envValue = typeof process !== 'undefined' && process.env ? process.env[name] : undefined;
    
    if (envValue) {
      return envValue;
    }
    
    // Site-specific fallbacks
    if (siteName) {
      const siteDefaults = {
        'main-app': {
          'EMAIL': 'user@example.com',
          'PASSWORD': 'password123'
        },
        'admin-portal': {
          'USERNAME': 'admin',
          'PASSWORD': 'adminpass'
        }
      };
      
      const siteConfig = siteDefaults[siteName as keyof typeof siteDefaults];
      if (siteConfig) {
        const key = name.replace(/^(MAIN_APP_|ADMIN_)/, '');
        return siteConfig[key as keyof typeof siteConfig] || fallback;
      }
    }
    
    return fallback;
  }

  /**
   * Log cross-site operations
   */
  static logCrossSiteOperation(operation: string, fromSite: string, toSite: string): void {
    const timestamp = new Date().toISOString();
    console.log(`[${timestamp}] Cross-site ${operation}: ${fromSite} → ${toSite}`);
  }
}