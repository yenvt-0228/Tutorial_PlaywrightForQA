import { test, expect } from '@playwright/test';

test.describe('W3Schools Search Functionality Tests', () => {

  test('TC001: Search for JavaScript on W3Schools', async ({ page }) => {
    // Step 1: Truy cập trang W3Schools
    console.log('🌐 Navigating to W3Schools homepage...');
    await page.goto('https://www.w3schools.com/');
    
    // Step 2: Đợi trang load và chụp screenshot
    await page.waitForLoadState('networkidle');
    await page.screenshot({ path: 'test-results/01-homepage.png' });
    
    // Step 3: Tìm search input với ID đã cho
    console.log('🔍 Looking for search input with ID: tnb-google-search-input');
    const searchInput = page.locator('#tnb-google-search-input');
    
    // Step 4: Kiểm tra search input có hiển thị
    await expect(searchInput).toBeVisible({ timeout: 10000 });
    console.log('✅ Search input found and visible');
    
    // Step 5: Nhập từ khóa "JavaScript" vào ô tìm kiếm
    const searchTerm = 'JavaScript';
    await searchInput.fill(searchTerm);
    console.log(`⌨️ Entered search term: "${searchTerm}"`);
    
    // Step 6: Chụp screenshot sau khi nhập
    await page.screenshot({ path: 'test-results/02-search-entered.png' });
    
    // Step 7: Nhấn Enter để thực hiện tìm kiếm
    await searchInput.press('Enter');
    console.log('⏎ Pressed Enter to search');
    
    // Step 8: Đợi trang kết quả load
    await page.waitForLoadState('networkidle');
    await page.screenshot({ path: 'test-results/03-search-results.png' });
    
    // Step 9: Verify kết quả tìm kiếm
    const currentUrl = page.url();
    const pageTitle = await page.title();
    
    console.log(`📄 Current URL: ${currentUrl}`);
    console.log(`📝 Page Title: ${pageTitle}`);
    
    // Assertions
    expect(currentUrl).not.toBe('https://www.w3schools.com/');
    expect(currentUrl.toLowerCase()).toContain('javascript');
    expect(pageTitle.toLowerCase()).toContain('javascript');
    
    console.log('✅ Test TC001 completed successfully!');
  });

  test('TC002: Search for HTML Tutorial', async ({ page }) => {
    console.log('🌐 Testing HTML search...');
    
    await page.goto('https://www.w3schools.com/');
    await page.waitForLoadState('networkidle');
    
    const searchInput = page.locator('#tnb-google-search-input');
    await expect(searchInput).toBeVisible();
    
    // Search for HTML
    await searchInput.fill('HTML');
    await searchInput.press('Enter');
    
    await page.waitForLoadState('networkidle');
    await page.screenshot({ path: 'test-results/html-search-results.png' });
    
    // Verify results
    const currentUrl = page.url();
    expect(currentUrl).not.toBe('https://www.w3schools.com/');
    
    console.log(`✅ HTML search completed - URL: ${currentUrl}`);
  });

  test('TC003: Search for CSS Tutorial', async ({ page }) => {
    console.log('🌐 Testing CSS search...');
    
    await page.goto('https://www.w3schools.com/');
    await page.waitForLoadState('networkidle');
    
    const searchInput = page.locator('#tnb-google-search-input');
    await expect(searchInput).toBeVisible();
    
    // Search for CSS
    await searchInput.fill('CSS');
    await searchInput.press('Enter');
    
    await page.waitForLoadState('networkidle');
    await page.screenshot({ path: 'test-results/css-search-results.png' });
    
    // Verify results
    const pageTitle = await page.title();
    console.log(`📝 Page Title: ${pageTitle}`);
    
    expect(pageTitle.toLowerCase()).toContain('css');
    
    console.log('✅ CSS search test completed successfully!');
  });

  test('TC004: Verify search input placeholder and attributes', async ({ page }) => {
    console.log('🔍 Testing search input attributes...');
    
    await page.goto('https://www.w3schools.com/');
    await page.waitForLoadState('networkidle');
    
    const searchInput = page.locator('#tnb-google-search-input');
    await expect(searchInput).toBeVisible();
    
    // Check input attributes
    const inputId = await searchInput.getAttribute('id');
    const inputType = await searchInput.getAttribute('type');
    const placeholder = await searchInput.getAttribute('placeholder');
    
    console.log(`🏷️ Input ID: ${inputId}`);
    console.log(`🔤 Input Type: ${inputType}`);
    console.log(`💬 Placeholder: ${placeholder}`);
    
    // Verify the ID matches what was specified
    expect(inputId).toBe('tnb-google-search-input');
    
    console.log('✅ Search input attributes verified!');
  });

});
