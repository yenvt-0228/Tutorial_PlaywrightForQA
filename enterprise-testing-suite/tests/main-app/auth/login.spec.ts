import { test, expect } from '../../../src/fixtures/multi-site.fixtures';

test.describe('Main App Authentication Tests', () => {
  test('should login to main app successfully', async ({ mainAppLoginPage, testData }) => {
    await mainAppLoginPage.goto();
    
    // Login with test credentials
    const credentials = testData.sites['main-app'];
    await mainAppLoginPage.loginWithCredentials(credentials);
    
    // Verify successful login
    await mainAppLoginPage.verifyLoginSuccess();
    
    // Take screenshot for verification
    await mainAppLoginPage.takeScreenshot('login-success');
  });

  test('should handle invalid credentials', async ({ mainAppLoginPage }) => {
    await mainAppLoginPage.goto();
    
    // Try login with invalid credentials
    await mainAppLoginPage.login('invalid@example.com', 'wrongpassword');
    
    // Verify login failure
    await mainAppLoginPage.verifyLoginFailure();
    expect(await mainAppLoginPage.hasErrorMessage()).toBe(true);
  });

  test('should display login form correctly', async ({ mainAppLoginPage }) => {
    await mainAppLoginPage.goto();
    
    // Verify form elements are visible
    expect(await mainAppLoginPage.isEmailFieldVisible()).toBe(true);
    expect(await mainAppLoginPage.isPasswordFieldVisible()).toBe(true);
    expect(await mainAppLoginPage.isLoginButtonEnabled()).toBe(true);
  });

  test('should validate form fields', async ({ mainAppLoginPage }) => {
    await mainAppLoginPage.goto();
    
    // Try to submit empty form
    await mainAppLoginPage.clickLogin();
    
    // Should show validation errors
    expect(await mainAppLoginPage.hasErrorMessage()).toBe(true);
  });
});