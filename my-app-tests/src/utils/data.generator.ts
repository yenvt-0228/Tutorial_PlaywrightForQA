/**
 * Data generation utilities for test scenarios
 */

import type { AuthCredentials, UserRole } from '../types/test-options';

export class DataGenerator {
  /**
   * Generate valid user credentials for testing
   */
  static generateUserCredentials(role: UserRole = 'user'): AuthCredentials {
    const timestamp = Date.now();
    const randomId = Math.random().toString(36).substring(2, 6);
    
    return {
      email: `${role}-${timestamp}-${randomId}@testdomain.com`,
      password: this.generateSecurePassword()
    };
  }

  /**
   * Generate secure password meeting common requirements
   */
  static generateSecurePassword(): string {
    const lowercase = 'abcdefghijklmnopqrstuvwxyz';
    const uppercase = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const numbers = '0123456789';
    const symbols = '!@#$%^&*';
    
    // Ensure at least one character from each category
    let password = '';
    password += this.getRandomChar(lowercase);
    password += this.getRandomChar(uppercase);
    password += this.getRandomChar(numbers);
    password += this.getRandomChar(symbols);
    
    // Fill remaining length with random characters
    const allChars = lowercase + uppercase + numbers + symbols;
    for (let i = password.length; i < 12; i++) {
      password += this.getRandomChar(allChars);
    }
    
    // Shuffle the password
    return password.split('').sort(() => Math.random() - 0.5).join('');
  }

  /**
   * Generate invalid credentials for negative testing
   */
  static generateInvalidCredentials(): AuthCredentials[] {
    return [
      { email: 'invalid-email', password: 'validPass123!' },
      { email: 'test@invalid', password: 'validPass123!' },
      { email: 'valid@email.com', password: '123' }, // Too short
      { email: 'valid@email.com', password: 'nouppercaseornumbers' },
      { email: '', password: 'validPass123!' },
      { email: 'valid@email.com', password: '' },
      { email: 'test@example.com', password: 'password' } // Common password
    ];
  }

  /**
   * Generate test search queries
   */
  static generateSearchQueries(): string[] {
    return [
      'test query',
      'product search',
      'user management',
      '123456',
      'special-chars!@#',
      'very long search query that might exceed normal limits and test system boundaries',
      '', // Empty search
      '   ', // Whitespace only
      'Case SENSITIVE Search',
      'unicode-测试-😀'
    ];
  }

  /**
   * Generate form test data
   */
  static generateFormData() {
    return {
      validInputs: {
        shortText: 'Valid',
        mediumText: 'This is a valid medium length text input',
        longText: 'This is a very long text input that tests the maximum length validation and ensures that the system can handle longer text entries appropriately',
        email: 'test@example.com',
        phone: '+1-555-123-4567',
        url: 'https://www.example.com',
        number: 42,
        date: '2024-01-01'
      },
      invalidInputs: {
        tooLong: 'x'.repeat(1000),
        specialChars: '<script>alert("xss")</script>',
        sqlInjection: "'; DROP TABLE users; --",
        invalidEmail: 'not-an-email',
        invalidUrl: 'not-a-url',
        negativeNumber: -999,
        futureDate: '2099-12-31'
      }
    };
  }

  private static getRandomChar(chars: string): string {
    return chars.charAt(Math.floor(Math.random() * chars.length));
  }
}