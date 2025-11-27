import { test, expect, Page } from '@playwright/test';

test.describe('Thực hành thứ tự chạy Hooks', () => {
  // ============================================================================
  // BEFOREALL - Chạy 1 LẦN trước tất cả tests trong describe
  // ============================================================================
  test.beforeAll(async () => {
    console.log('\n' + '='.repeat(80));
    console.log('[BEFOREALL] Bắt đầu chạy nhóm test');
    console.log('Thời gian:', new Date().toLocaleTimeString());
    console.log('='.repeat(80) + '\n');
  });

  // ============================================================================
  // BEFOREEACH - Chạy TRƯỚC MỖI test
  // ============================================================================
  test.beforeEach(async ({ page }: { page: Page }, testInfo) => {
    console.log('-'.repeat(80));
    console.log(`[BEFOREEACH] Setup cho test: "${testInfo.title}"`);
    console.log('Test index:', testInfo.testId);
    
    // Login
    console.log('Đang thực hiện login...');
    await page.goto('https://www.saucedemo.com/');
    await page.fill('#user-name', 'standard_user');
    await page.fill('#password', 'secret_sauce');
    await page.click('#login-button');
    await page.waitForURL('**/inventory.html');
    
    console.log('[BEFOREEACH] Login thành công!');
    console.log('-'.repeat(80) + '\n');
  });

  // ============================================================================
  // AFTEREACH - Chạy SAU MỖI test
  // ============================================================================
  test.afterEach(async ({ page }, testInfo) => {
    console.log('\n' + '-'.repeat(80));
    console.log(`[AFTEREACH] Teardown cho test: "${testInfo.title}"`);
    console.log(`Status: ${testInfo.status}`);
    console.log(`Duration: ${testInfo.duration}ms`);
    
    // Chụp screenshot nếu test fail
    if (testInfo.status === 'failed') {
      console.log('TEST FAILED! Đang chụp screenshot...');
      
      const screenshotName = `failed-${testInfo.title.replace(/\s+/g, '-')}-${Date.now()}.png`;
      const screenshotPath = `screenshots/${screenshotName}`;
      
      // Chụp và lưu screenshot
      await page.screenshot({ 
        path: screenshotPath,
        fullPage: true 
      });
      
      console.log(`Screenshot đã lưu: ${screenshotPath}`);
      
      // Attach vào report
      await testInfo.attach('screenshot-on-failure', {
        body: await page.screenshot({ fullPage: true }),
        contentType: 'image/png'
      });
      
      console.log('Screenshot đã attach vào HTML report');
      
      // Log thông tin lỗi
      if (testInfo.errors.length > 0) {
        console.log('Error details:');
        testInfo.errors.forEach((error, index) => {
          console.log(`Error ${index + 1}:`, error.message?.substring(0, 100));
        });
      }
    } else if (testInfo.status === 'passed') {
      console.log('TEST PASSED! Không cần chụp screenshot');
    } else {
      console.log(`TEST STATUS: ${testInfo.status}`);
    }
    
    // Logout
    console.log('Đang logout...');
    try {
      const menuButton = page.locator('#react-burger-menu-btn');
      if (await menuButton.isVisible({ timeout: 2000 })) {
        await menuButton.click();
        await page.waitForSelector('.bm-menu', { state: 'visible', timeout: 2000 });
        await page.click('#logout_sidebar_link');
        await page.waitForURL('https://www.saucedemo.com/', { timeout: 2000 });
        console.log('Logout thành công');
      }
    } catch (error) {
      console.log('Skip logout (có thể test đã fail trước khi login)');
    }
    
    console.log('-'.repeat(80));
  });

  // ============================================================================
  // AFTERALL - Chạy 1 LẦN sau tất cả tests trong describe
  // ============================================================================
  test.afterAll(async () => {
    console.log('\n' + '='.repeat(80));
    console.log('[AFTERALL] Kết thúc nhóm test');
    console.log('Thời gian:', new Date().toLocaleTimeString());
    console.log('Tất cả tests đã hoàn thành!');
    console.log('='.repeat(80) + '\n');
  });

  // ============================================================================
  // TEST CASES
  // ============================================================================

  // Test 1: Test PASS - Kiểm tra URL
  test('Test 1 (PASS): Kiểm tra URL sau khi login', async ({ page }) => {
    console.log('[TEST 1] Bắt đầu test...');
    
    const currentURL = page.url();
    console.log('URL hiện tại:', currentURL);
    
    // Assert URL chứa /inventory.html
    await expect(page).toHaveURL(/.*inventory\.html/);
    console.log('URL hợp lệ');
    
    // Assert URL chứa text
    expect(currentURL).toContain('/inventory');
    console.log('URL chứa "/inventory"');
    
    console.log('[TEST 1] Test hoàn tất - PASS');
  });

  // Test 2: Test PASS - Kiểm tra sản phẩm
  test('Test 2 (PASS): Kiểm tra danh sách sản phẩm', async ({ page }) => {
    console.log('[TEST 2] Bắt đầu test...');
    
    // Đếm số lượng sản phẩm
    const products = page.locator('.inventory_item');
    const count = await products.count();
    console.log(`Số lượng sản phẩm: ${count}`);
    
    // Assert có 6 sản phẩm
    expect(count).toBe(6);
    console.log('Có đúng 6 sản phẩm');
    
    // Kiểm tra sản phẩm đầu tiên
    const firstProduct = products.first();
    await expect(firstProduct).toBeVisible();
    console.log('Sản phẩm đầu tiên hiển thị');
    
    console.log('[TEST 2] Test hoàn tất - PASS');
  });

  // Test 3: Test PASS - Kiểm tra giỏ hàng
  test('Test 3 (PASS): Thêm sản phẩm vào giỏ hàng', async ({ page }) => {
    console.log('[TEST 3] Bắt đầu test...');
    
    // Thêm sản phẩm đầu tiên vào giỏ
    const firstProduct = page.locator('.inventory_item').first();
    const productName = await firstProduct.locator('.inventory_item_name').textContent();
    console.log(`Thêm sản phẩm: ${productName}`);
    
    await firstProduct.locator('button[id^="add-to-cart"]').click();
    console.log('Đã click "Add to cart"');
    
    // Kiểm tra badge
    const cartBadge = page.locator('.shopping_cart_badge');
    await expect(cartBadge).toBeVisible();
    await expect(cartBadge).toHaveText('1');
    console.log('Badge giỏ hàng hiển thị "1"');
    
    console.log('[TEST 3] Test hoàn tất - PASS');
  });

  // Test 4: Test FAIL - Cố tình làm fail để xem afterEach
  test('Test 4 (FAIL): Test cố tình fail để xem afterEach hoạt động', async ({ page }) => {
    console.log('[TEST 4] Bắt đầu test...');
    console.log('Lưu ý: Test này sẽ FAIL để demo screenshot trong afterEach');
    
    // Kiểm tra URL trước
    const currentURL = page.url();
    console.log('URL hiện tại:', currentURL);
    console.log('Đã login thành công');
    
    // Test này sẽ FAIL vì element không tồn tại
    console.log('Đang tìm element không tồn tại...');
    console.log('Test sẽ FAIL ngay bây giờ!');
    
    // Assert fail
    await expect(page.locator('.element-khong-ton-tai-de-test-fail')).toBeVisible({ 
      timeout: 3000 
    });
    
    // Code này sẽ không chạy vì test đã fail ở trên
    console.log('Dòng này sẽ KHÔNG được in ra');
  });

  // Test 5: Test PASS - Test sau khi fail
  test('Test 5 (PASS): Test sau test fail để xem hooks vẫn chạy bình thường', async ({ page }) => {
    console.log('[TEST 5] Bắt đầu test...');
    console.log('Test này chạy sau test fail để verify hooks vẫn hoạt động');
    
    // Verify đã login (qua beforeEach)
    await expect(page).toHaveURL(/.*inventory\.html/);
    console.log('BeforeEach đã chạy và login thành công');
    
    // Kiểm tra Products header
    await expect(page.getByText('Products')).toBeVisible();
    console.log('Trang Products hiển thị bình thường');
    
    console.log('[TEST 5] Test hoàn tất - PASS');
    console.log('Kết luận: Hooks vẫn chạy bình thường cho test tiếp theo sau test fail');
  });
});

// ============================================================================
// TEST SUITE THỨ 2 - Demo multiple describes
// ============================================================================
test.describe('Demo: Multiple Test Suites', () => {
  test.beforeAll(async () => {
    console.log('\n [SUITE 2 - BEFOREALL] Bắt đầu test suite thứ 2');
  });

  test.afterAll(async () => {
    console.log('[SUITE 2 - AFTERALL] Kết thúc test suite thứ 2\n');
  });

  test.beforeEach(async ({ page }) => {
    console.log(' [SUITE 2 - BEFOREEACH] Setup test');
    await page.goto('https://www.saucedemo.com/');
  });

  test.afterEach(async ({ page }, testInfo) => {
    console.log(`[SUITE 2 - AFTEREACH] Test "${testInfo.title}" - Status: ${testInfo.status}`);
  });

  test('Test trong suite thứ 2', async ({ page }) => {
    console.log('[SUITE 2] Chạy test...');
    await expect(page).toHaveURL('https://www.saucedemo.com/');
    console.log('[SUITE 2] Test hoàn tất');
  });
});
