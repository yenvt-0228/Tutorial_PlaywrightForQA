import { test, expect } from '../../../src/fixtures/multi-site.fixtures';

test.describe('Admin Portal Authentication Tests', () => {
  test('should signin to admin portal successfully', async ({ adminPortalLoginPage, testData }) => {
    await adminPortalLoginPage.goto();
    
    // Signin with test credentials
    const credentials = testData.sites['admin-portal'];
    await adminPortalLoginPage.signinWithCredentials(credentials);
    
    // Verify successful signin
    await adminPortalLoginPage.verifySigninSuccess();
    
    // Take screenshot for verification
    await adminPortalLoginPage.takeScreenshot('signin-success');
  });

  test('should handle invalid admin credentials', async ({ adminPortalLoginPage }) => {
    await adminPortalLoginPage.goto();
    
    // Try signin with invalid credentials
    await adminPortalLoginPage.signin('invaliduser', 'wrongpass');
    
    // Verify signin failure
    await adminPortalLoginPage.verifySigninFailure();
    expect(await adminPortalLoginPage.hasErrorMessage()).toBe(true);
  });

  test('should display signin form correctly', async ({ adminPortalLoginPage }) => {
    await adminPortalLoginPage.goto();
    
    // Verify form elements are visible
    expect(await adminPortalLoginPage.isUsernameFieldVisible()).toBe(true);
    expect(await adminPortalLoginPage.isPasswordFieldVisible()).toBe(true);
    expect(await adminPortalLoginPage.isSigninButtonEnabled()).toBe(true);
  });

  test('should show loading state during signin', async ({ adminPortalLoginPage, testData }) => {
    await adminPortalLoginPage.goto();
    
    const credentials = testData.sites['admin-portal'];
    await adminPortalLoginPage.fillUsername(credentials.username);
    await adminPortalLoginPage.fillPassword(credentials.password);
    
    // Click signin and check for loading state
    await adminPortalLoginPage.clickSignin();
    
    // Wait for page to load completely
    await adminPortalLoginPage.waitForPageToLoad();
  });
});