import { test, expect } from '../../src/fixtures/multi-site.fixtures';

test.describe('Cross-Site Navigation Tests', () => {
  test('should navigate between main app and admin portal', async ({ 
    page, 
    crossSiteNavigator,
    mainAppLoginPage,
    adminPortalLoginPage 
  }) => {
    // Start at main app
    await crossSiteNavigator.navigateToMainApp();
    expect(await crossSiteNavigator.getCurrentSite()).toBe('main-app');
    
    // Navigate to admin portal
    await crossSiteNavigator.navigateToAdminPortal();
    expect(await crossSiteNavigator.getCurrentSite()).toBe('admin-portal');
    
    // Verify site switch
    expect(await crossSiteNavigator.verifySiteSwitch('admin-portal')).toBe(true);
  });

  test('should open sites in new tabs', async ({ 
    page,
    crossSiteNavigator 
  }) => {
    // Navigate to main app first
    await crossSiteNavigator.navigateToMainApp();
    
    // Open admin portal in new tab
    const adminPage = await crossSiteNavigator.openInNewTab('admin-portal');
    
    // Verify both pages are accessible
    expect(page.url()).toContain('app.example.com');
    expect(adminPage.url()).toContain('admin.example.com');
    
    await adminPage.close();
  });

  test('should handle cross-site authentication flow', async ({
    crossSiteNavigator,
    mainAppLoginPage,
    adminPortalLoginPage,
    testData
  }) => {
    // Login to main app
    await crossSiteNavigator.navigateToMainApp('/login');
    await mainAppLoginPage.loginWithCredentials(testData.sites['main-app']);
    
    // Navigate to admin portal (should require separate auth)
    await crossSiteNavigator.navigateToAdminPortal('/signin');
    await adminPortalLoginPage.signinWithCredentials(testData.sites['admin-portal']);
    
    // Verify both authentications worked
    await crossSiteNavigator.navigateToMainApp();
    expect(await crossSiteNavigator.getCurrentSite()).toBe('main-app');
    
    await crossSiteNavigator.navigateToAdminPortal();
    expect(await crossSiteNavigator.getCurrentSite()).toBe('admin-portal');
  });

  test('should identify cross-site links', async ({
    crossSiteNavigator,
    page
  }) => {
    // Navigate to main app
    await crossSiteNavigator.navigateToMainApp();
    
    // Find cross-site links
    const crossSiteLinks = await crossSiteNavigator.getCrossSiteLinks();
    
    // Should find links pointing to other sites
    console.log('Cross-site links found:', crossSiteLinks.length);
    
    // Verify link structure
    for (const link of crossSiteLinks) {
      expect(link).toHaveProperty('text');
      expect(link).toHaveProperty('href');
      expect(link).toHaveProperty('site');
    }
  });
});

test.describe('Cross-Site Security Tests', () => {
  test('should not share authentication between sites', async ({
    crossSiteNavigator,
    mainAppLoginPage,
    adminPortalLoginPage,
    testData
  }) => {
    // Login to main app
    await crossSiteNavigator.navigateToMainApp('/login');
    await mainAppLoginPage.loginWithCredentials(testData.sites['main-app']);
    
    // Navigate to admin portal - should still require login
    await crossSiteNavigator.navigateToAdminPortal();
    
    // Should be redirected to signin page or show login form
    const currentUrl = await crossSiteNavigator.page.url();
    expect(
      currentUrl.includes('/signin') || 
      currentUrl.includes('/login') ||
      await adminPortalLoginPage.isUsernameFieldVisible()
    ).toBe(true);
  });

  test('should handle redirect loops gracefully', async ({
    crossSiteNavigator,
    page
  }) => {
    // Try to access protected resource directly
    await crossSiteNavigator.navigateToMainApp('/dashboard');
    
    // Should handle redirects without infinite loops
    await page.waitForLoadState('networkidle', { timeout: 10000 });
    
    // Should end up at a stable page (login or error)
    const finalUrl = page.url();
    expect(finalUrl).toBeTruthy();
  });
});