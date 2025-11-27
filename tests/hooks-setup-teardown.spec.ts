import { test, expect, Page } from '@playwright/test';

test.describe('Hooks - Setup và Teardown', () => {
  // Before Each - Chạy trước mỗi test
  test.beforeEach(async ({ page }: { page: Page }) => {
    console.log('Setup: Đang thực hiện login...');
    
    // Mở trang https://www.saucedemo.com/
    await page.goto('https://www.saucedemo.com/');
    
    // Login bằng standard_user / secret_sauce
    await page.fill('#user-name', 'standard_user');
    await page.fill('#password', 'secret_sauce');
    await page.click('#login-button');
    
    // Đợi trang inventory load
    await page.waitForURL('**/inventory.html');
    
    console.log('Setup hoàn tất: Đã login thành công');
  });

  // After Each - Chạy sau mỗi test
  test.afterEach(async ({ page }, testInfo) => {
    console.log(`Teardown: Test "${testInfo.title}" - Status: ${testInfo.status}`);
    
    // Chụp screenshot nếu test fail
    if (testInfo.status === 'failed') {
      console.log('Test failed - Đang chụp screenshot...');
      
      const screenshotPath = `screenshots/failed-${testInfo.title.replace(/\s+/g, '-')}-${Date.now()}.png`;
      await page.screenshot({ 
        path: screenshotPath,
        fullPage: true 
      });
      
      // Attach screenshot vào test report
      await testInfo.attach('screenshot-on-failure', {
        body: await page.screenshot({ fullPage: true }),
        contentType: 'image/png'
      });
      
      console.log(`Screenshot đã lưu: ${screenshotPath}`);
    }
    
    // Logout
    try {
      // Kiểm tra nếu đang ở trang có menu
      const menuButton = page.locator('#react-burger-menu-btn');
      if (await menuButton.isVisible()) {
        await menuButton.click();
        
        // Đợi menu hiển thị
        await page.waitForSelector('.bm-menu', { state: 'visible' });
        
        // Click logout
        await page.click('#logout_sidebar_link');
        
        // Kiểm tra đã logout
        await page.waitForURL('https://www.saucedemo.com/');
        console.log('Đã logout thành công');
      }
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Unknown error';
      console.log('Không thể logout:', errorMessage);
    }
  });

  // Test 1: Kiểm tra URL sau khi login chứa /inventory
  test('Kiểm tra URL sau khi login chứa /inventory', async ({ page }) => {
    // Kiểm tra URL chứa /inventory
    await expect(page).toHaveURL(/.*inventory\.html/);
    
    // Kiểm tra URL đầy đủ
    const currentURL = page.url();
    expect(currentURL).toContain('/inventory.html');
    
    console.log('URL hiện tại:', currentURL);
  });

  // Test 2: Kiểm tra sản phẩm đầu tiên hiển thị đúng tên
  test('Kiểm tra sản phẩm đầu tiên hiển thị đúng tên', async ({ page }) => {
    // Lấy sản phẩm đầu tiên
    const firstProduct = page.locator('.inventory_item').first();
    
    // Kiểm tra sản phẩm hiển thị
    await expect(firstProduct).toBeVisible();
    
    // Lấy tên sản phẩm đầu tiên
    const productName = firstProduct.locator('.inventory_item_name');
    await expect(productName).toBeVisible();
    
    // Kiểm tra tên sản phẩm
    const productText = await productName.textContent();
    console.log('Sản phẩm đầu tiên:', productText);
    
    // Verify tên sản phẩm không rỗng
    expect(productText).toBeTruthy();
    expect(productText?.length).toBeGreaterThan(0);
  });

  // Test 3: Kiểm tra số lượng sản phẩm hiển thị
  test('Kiểm tra số lượng sản phẩm trên trang', async ({ page }) => {
    // Đếm số lượng sản phẩm
    const products = page.locator('.inventory_item');
    const productCount = await products.count();
    
    console.log('Số lượng sản phẩm:', productCount);
    
    // Kiểm tra có ít nhất 1 sản phẩm
    expect(productCount).toBeGreaterThan(0);
    
    // Kiểm tra có đúng 6 sản phẩm (theo demo site)
    expect(productCount).toBe(6);
  });

  // Test 4: Kiểm tra giỏ hàng có sẵn
  test('Kiểm tra biểu tượng giỏ hàng hiển thị', async ({ page }) => {
    // Kiểm tra shopping cart icon hiển thị
    const shoppingCart = page.locator('.shopping_cart_link');
    await expect(shoppingCart).toBeVisible();
    
    // Kiểm tra badge không hiển thị khi giỏ rỗng
    const cartBadge = page.locator('.shopping_cart_badge');
    await expect(cartBadge).not.toBeVisible();
    
    console.log('Giỏ hàng đang rỗng');
  });

  // Test 5: Test có chủ đích fail để kiểm tra screenshot
  test.skip('Test fail để kiểm tra screenshot (bỏ qua)', async ({ page }) => {
    // Test này sẽ fail để kiểm tra screenshot
    // Xóa .skip để chạy test này
    await expect(page.locator('.non-existent-element')).toBeVisible({ timeout: 2000 });
  });
});

// Test suite riêng để demo hooks với multiple describes
test.describe('Hooks - Advanced Example', () => {
  // beforeAll - Chạy 1 lần trước tất cả tests trong describe
  test.beforeAll(async () => {
    console.log('beforeAll: Setup cho toàn bộ test suite');
  });

  // afterAll - Chạy 1 lần sau tất cả tests trong describe  
  test.afterAll(async () => {
    console.log('afterAll: Cleanup cho toàn bộ test suite');
  });

  test.beforeEach(async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');
    await page.fill('#user-name', 'standard_user');
    await page.fill('#password', 'secret_sauce');
    await page.click('#login-button');
    await page.waitForURL('**/inventory.html');
  });

  test.afterEach(async ({ page }, testInfo) => {
    if (testInfo.status === 'failed') {
      await testInfo.attach('screenshot', {
        body: await page.screenshot(),
        contentType: 'image/png'
      });
    }
  });

  test('Test với beforeAll và afterAll', async ({ page }) => {
    await expect(page).toHaveURL(/.*inventory/);
  });

  test('Test thứ hai trong suite', async ({ page }) => {
    const title = await page.title();
    expect(title).toBeTruthy();
  });
});
