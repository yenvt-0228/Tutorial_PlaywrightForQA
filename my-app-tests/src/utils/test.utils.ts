/**
 * Test utility functions for common operations
 */

export class TestUtils {
  /**
   * Generate a random email for testing
   */
  static generateRandomEmail(): string {
    const timestamp = Date.now();
    const randomId = Math.random().toString(36).substring(2, 8);
    return `test-${timestamp}-${randomId}@example.com`;
  }

  /**
   * Generate random password
   */
  static generateRandomPassword(length: number = 12): string {
    const chars = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*';
    let password = '';
    for (let i = 0; i < length; i++) {
      password += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return password;
  }

  /**
   * Wait for a specific amount of time
   */
  static async wait(milliseconds: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, milliseconds));
  }

  /**
   * Format current date as string for screenshots/reports
   */
  static getCurrentDateString(): string {
    return new Date().toISOString().replace(/[:.]/g, '-').slice(0, -5);
  }

  /**
   * Generate unique test data identifier
   */
  static generateTestId(): string {
    return `test-${Date.now()}-${Math.random().toString(36).substring(2, 8)}`;
  }

  /**
   * Clean string for use in file names
   */
  static cleanForFileName(text: string): string {
    return text
      .toLowerCase()
      .replace(/[^a-z0-9]/g, '-')
      .replace(/-+/g, '-')
      .replace(/^-|-$/g, '');
  }

  /**
   * Retry an async operation
   */
  static async retry<T>(
    operation: () => Promise<T>,
    maxAttempts: number = 3,
    delayMs: number = 1000
  ): Promise<T> {
    for (let attempt = 1; attempt <= maxAttempts; attempt++) {
      try {
        return await operation();
      } catch (error) {
        if (attempt === maxAttempts) {
          throw error;
        }
        console.log(`Attempt ${attempt} failed, retrying in ${delayMs}ms...`);
        await this.wait(delayMs);
      }
    }
    throw new Error('All retry attempts failed');
  }

  /**
   * Validate email format
   */
  static isValidEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  /**
   * Get environment variable with fallback
   */
  static getEnvVar(name: string, fallback: string = ''): string {
    return process.env[name] || fallback;
  }

  /**
   * Create screenshot filename with timestamp
   */
  static createScreenshotName(testName: string, suffix: string = ''): string {
    const cleanName = this.cleanForFileName(testName);
    const timestamp = this.getCurrentDateString();
    const suffixPart = suffix ? `-${this.cleanForFileName(suffix)}` : '';
    return `${cleanName}${suffixPart}-${timestamp}.png`;
  }
}