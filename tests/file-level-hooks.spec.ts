import { test, expect, Page } from '@playwright/test';

// beforeEach() ở file-level - Chạy trước MỖI test trong file này
test.beforeEach(async ({ page }: { page: Page }) => {
  console.log('[beforeEach] Bắt đầu setup...');
  
  // Mở trang https://www.saucedemo.com/
  await page.goto('https://www.saucedemo.com/');
  console.log('Đã mở trang saucedemo.com');
  
  // Login bằng standard_user / secret_sauce
  await page.fill('#user-name', 'standard_user');
  await page.fill('#password', 'secret_sauce');
  await page.click('#login-button');
  console.log('Đã nhập thông tin và click Login');
  
  // Đợi trang inventory load
  await page.waitForURL('**/inventory.html');
  console.log('[beforeEach] Setup hoàn tất - Đã login thành công!\n');
});

// afterEach() ở file-level - Chạy sau MỖI test trong file này
test.afterEach(async ({ page }, testInfo) => {
  console.log(`\n [afterEach] Bắt đầu teardown cho test: "${testInfo.title}"`);
  console.log(`Trạng thái test: ${testInfo.status}`);
  
  // Chụp screenshot nếu test fail
  if (testInfo.status === 'failed') {
    console.log('Test FAILED - Đang chụp screenshot...');
    
    // Tạo tên file screenshot
    const screenshotName = `failed-${testInfo.title.replace(/\s+/g, '-')}-${Date.now()}.png`;
    const screenshotPath = `screenshots/${screenshotName}`;
    
    // Chụp và lưu screenshot
    await page.screenshot({ 
      path: screenshotPath,
      fullPage: true 
    });
    console.log(`Screenshot đã lưu tại: ${screenshotPath}`);
    
    // Attach screenshot vào HTML report
    await testInfo.attach('screenshot-on-failure', {
      body: await page.screenshot({ fullPage: true }),
      contentType: 'image/png'
    });
    console.log('Screenshot đã được attach vào report');
  } else {
    console.log('Test PASSED - Không cần chụp screenshot');
  }
  
  // Logout
  console.log('Đang thực hiện logout...');
  try {
    const menuButton = page.locator('#react-burger-menu-btn');
    
    // Kiểm tra nếu menu button tồn tại
    if (await menuButton.isVisible({ timeout: 3000 })) {
      // Mở menu
      await menuButton.click();
      console.log('Đã mở menu sidebar');
      
      // Đợi menu hiển thị
      await page.waitForSelector('.bm-menu', { state: 'visible', timeout: 3000 });
      
      // Click Logout
      await page.click('#logout_sidebar_link');
      console.log('Đã click nút Logout');
      
      // Kiểm tra đã về trang login
      await page.waitForURL('https://www.saucedemo.com/', { timeout: 3000 });
      console.log('[afterEach] Logout thành công!\n');
    } else {
      console.log('Menu button không tìm thấy - Skip logout');
    }
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    console.log(`Không thể logout: ${errorMessage}`);
  }
  
  console.log('='.repeat(80));
});

// ============================================================================
// CÁC TEST CASES
// ============================================================================

// Test 1: Kiểm tra URL sau khi login chứa /inventory
test('Test 1: Kiểm tra URL sau khi login chứa /inventory', async ({ page }) => {
  console.log('Đang chạy Test 1...');
  
  // Lấy URL hiện tại
  const currentURL = page.url();
  console.log(`URL hiện tại: ${currentURL}`);
  
  // Kiểm tra URL chứa /inventory.html bằng regex
  await expect(page).toHaveURL(/.*inventory\.html/);
  console.log('URL chứa pattern /inventory.html');
  
  // Kiểm tra URL chứa text "/inventory"
  expect(currentURL).toContain('/inventory');
  console.log('URL chứa text "/inventory"');
  
  console.log('Test 1 hoàn tất!');
});

// Test 2: Kiểm tra sản phẩm đầu tiên hiển thị đúng tên
test('Test 2: Kiểm tra sản phẩm đầu tiên hiển thị đúng tên', async ({ page }) => {
  console.log('Đang chạy Test 2...');
  
  // Lấy danh sách sản phẩm
  const products = page.locator('.inventory_item');
  const productCount = await products.count();
  console.log(`Tổng số sản phẩm trên trang: ${productCount}`);
  
  // Lấy sản phẩm đầu tiên
  const firstProduct = products.first();
  await expect(firstProduct).toBeVisible();
  console.log('Sản phẩm đầu tiên đã hiển thị');
  
  // Lấy tên sản phẩm đầu tiên
  const productName = firstProduct.locator('.inventory_item_name');
  await expect(productName).toBeVisible();
  
  const productText = await productName.textContent();
  console.log(`Tên sản phẩm đầu tiên: "${productText}"`);
  
  // Kiểm tra tên sản phẩm không rỗng
  expect(productText).toBeTruthy();
  expect(productText?.trim().length).toBeGreaterThan(0);
  console.log('Tên sản phẩm hợp lệ (không rỗng)');
  
  // Kiểm tra tên sản phẩm cụ thể (có thể thay đổi tùy theo data)
  expect(productText).toContain('Sauce');
  console.log('Tên sản phẩm chứa từ khóa "Sauce"');
  
  console.log('Test 2 hoàn tất!');
});

// Test 3 (Bonus): Kiểm tra có thể thêm sản phẩm vào giỏ hàng
test('Test 3 (Bonus): Kiểm tra thêm sản phẩm vào giỏ hàng', async ({ page }) => {
  console.log('Đang chạy Test 3 (Bonus)...');
  
  // Lấy sản phẩm đầu tiên
  const firstProduct = page.locator('.inventory_item').first();
  const addToCartButton = firstProduct.locator('button[id^="add-to-cart"]');
  
  // Click nút "Add to cart"
  await addToCartButton.click();
  console.log('Đã click nút "Add to cart"');
  
  // Kiểm tra badge giỏ hàng hiển thị số 1
  const cartBadge = page.locator('.shopping_cart_badge');
  await expect(cartBadge).toBeVisible();
  await expect(cartBadge).toHaveText('1');
  console.log('Badge giỏ hàng hiển thị số "1"');
  
  console.log('Test 3 hoàn tất!');
});

// Test 4 (Bonus): Test chủ đích fail để xem screenshot
test.skip('Test 4 (Skip): Test fail để kiểm tra screenshot', async ({ page }) => {
  console.log('Đang chạy Test 4 (sẽ fail)...');
  
  // Test này sẽ fail vì element không tồn tại
  // Bỏ .skip ở trên để chạy test này và xem screenshot
  await expect(page.locator('.element-khong-ton-tai')).toBeVisible({ timeout: 2000 });
});
