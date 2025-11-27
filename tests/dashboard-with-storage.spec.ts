import { expect } from '@playwright/test';
import { test } from './fixtures/login-storage.fixture';

test.describe('Dashboard Tests - Sử dụng Storage State', () => {
  
  // Test 1: Kiểm tra dashboard hiển thị đúng
  test('Kiểm tra dashboard hiển thị đúng', async ({ loggedInPage }) => {
    console.log('Test 1: Kiểm tra dashboard...');
    
    // Verify trang title
    await expect(loggedInPage.getByText('Swag Labs')).toBeVisible();
    console.log('Trang title "Swag Labs" hiển thị');
    
    // Verify Products header
    await expect(loggedInPage.getByText('Products')).toBeVisible();
    console.log('Header "Products" hiển thị');
    
    console.log('Test 1 hoàn tất!');
  });

  // Test 2: Verify sauce inventory products
  test('Verify tất cả sản phẩm hiển thị đúng', async ({ loggedInPage }) => {
    console.log('Test 2: Verify inventory products...');
    
    // Verify we're on inventory page
    await expect(loggedInPage.getByText('Products')).toBeVisible();
    console.log('Đang ở trang Products');

    // Verify all 6 products are displayed
    const inventoryItems = loggedInPage.locator('[data-test="inventory-item"]');
    await expect(inventoryItems).toHaveCount(6);
    console.log('Có đúng 6 sản phẩm');

    // Verify specific products exist
    await expect(loggedInPage.getByText('Sauce Labs Backpack')).toBeVisible();
    await expect(loggedInPage.getByText('Sauce Labs Bike Light')).toBeVisible();
    await expect(loggedInPage.getByText('Sauce Labs Fleece Jacket')).toBeVisible();
    await expect(loggedInPage.getByText('Sauce Labs Onesie')).toBeVisible();
    await expect(loggedInPage.getByText('Test.allTheThings() T-Shirt (Red)')).toBeVisible();
    console.log('Tất cả sản phẩm hiển thị đúng');
    
    console.log('Test 2 hoàn tất!');
  });

  // Test 3: Thêm sản phẩm vào giỏ hàng
  test('Thêm một sản phẩm vào giỏ hàng', async ({ loggedInPage }) => {
    console.log('Test 3: Thêm sản phẩm vào giỏ...');
    
    // Lấy sản phẩm đầu tiên
    const firstProduct = loggedInPage.locator('[data-test="inventory-item"]').first();
    const productName = await firstProduct.locator('[data-test="inventory-item-name"]').textContent();
    console.log(`Sản phẩm được chọn: ${productName}`);
    
    // Click nút "Add to cart"
    const addToCartBtn = firstProduct.locator('button[id^="add-to-cart"]');
    await addToCartBtn.click();
    console.log('Đã click "Add to cart"');
    
    // Verify badge giỏ hàng hiển thị số 1
    const cartBadge = loggedInPage.locator('[data-test="shopping-cart-badge"]');
    await expect(cartBadge).toBeVisible();
    await expect(cartBadge).toHaveText('1');
    console.log('Badge giỏ hàng hiển thị "1"');
    
    // Verify button đổi thành "Remove"
    const removeBtn = firstProduct.locator('button[id^="remove"]');
    await expect(removeBtn).toBeVisible();
    console.log('Button đã đổi thành "Remove"');
    
    console.log('Test 3 hoàn tất!');
  });

  // Test 4: Hiển thị màn hình giỏ hàng với sản phẩm vừa thêm
  test('Hiển thị màn hình giỏ hàng có sản phẩm vừa thêm', async ({ loggedInPage }) => {
    console.log('Test 4: Kiểm tra giỏ hàng...');
    
    // Bước 1: Thêm sản phẩm vào giỏ
    const firstProduct = loggedInPage.locator('[data-test="inventory-item"]').first();
    const productName = await firstProduct.locator('[data-test="inventory-item-name"]').textContent();
    console.log(`Thêm sản phẩm: ${productName}`);
    
    await firstProduct.locator('button[id^="add-to-cart"]').click();
    console.log('Đã thêm sản phẩm vào giỏ');
    
    // Bước 2: Click vào icon giỏ hàng
    await loggedInPage.locator('[data-test="shopping-cart-link"]').click();
    await loggedInPage.waitForURL('**/cart.html');
    console.log('Đã mở trang giỏ hàng');
    
    // Bước 3: Verify sản phẩm trong giỏ hàng
    const cartItems = loggedInPage.locator('[data-test="inventory-item"]');
    await expect(cartItems).toHaveCount(1);
    console.log('Giỏ hàng có 1 sản phẩm');
    
    // Verify tên sản phẩm trong giỏ
    const cartProductName = await cartItems.locator('[data-test="inventory-item-name"]').textContent();
    expect(cartProductName).toBe(productName);
    console.log(`Sản phẩm trong giỏ: ${cartProductName}`);
    
    // Verify có nút Remove
    await expect(cartItems.locator('button[id^="remove"]')).toBeVisible();
    console.log('Có nút "Remove" trong giỏ hàng');
    
    // Verify có nút Continue Shopping và Checkout
    await expect(loggedInPage.getByRole('button', { name: 'Continue Shopping' })).toBeVisible();
    await expect(loggedInPage.getByRole('button', { name: 'Checkout' })).toBeVisible();
    console.log('Có nút "Continue Shopping" và "Checkout"');
    
    console.log('Test 4 hoàn tất!');
  });

  // Test 5: Thêm nhiều sản phẩm vào giỏ
  test('Thêm nhiều sản phẩm vào giỏ hàng', async ({ loggedInPage }) => {
    console.log('Test 5: Thêm nhiều sản phẩm...');
    
    const products = loggedInPage.locator('[data-test="inventory-item"]');
    
    // Thêm 3 sản phẩm đầu tiên
    for (let i = 0; i < 3; i++) {
      const product = products.nth(i);
      const name = await product.locator('[data-test="inventory-item-name"]').textContent();
      await product.locator('button[id^="add-to-cart"]').click();
      console.log(`Đã thêm: ${name}`);
    }
    
    // Verify badge hiển thị 3
    const cartBadge = loggedInPage.locator('[data-test="shopping-cart-badge"]');
    await expect(cartBadge).toHaveText('3');
    console.log('Badge giỏ hàng hiển thị "3"');
    
    // Mở giỏ hàng
    await loggedInPage.locator('[data-test="shopping-cart-link"]').click();
    await loggedInPage.waitForURL('**/cart.html');
    
    // Verify có 3 sản phẩm trong giỏ
    const cartItems = loggedInPage.locator('[data-test="inventory-item"]');
    await expect(cartItems).toHaveCount(3);
    console.log('Giỏ hàng có 3 sản phẩm');
    
    console.log('Test 5 hoàn tất!');
  });

  // Test 6: Remove sản phẩm khỏi giỏ hàng
  test('Remove sản phẩm khỏi giỏ hàng', async ({ loggedInPage }) => {
    console.log('Test 6: Remove sản phẩm...');
    
    // Thêm sản phẩm
    const firstProduct = loggedInPage.locator('[data-test="inventory-item"]').first();
    await firstProduct.locator('button[id^="add-to-cart"]').click();
    console.log('Đã thêm sản phẩm');
    
    // Verify badge = 1
    await expect(loggedInPage.locator('[data-test="shopping-cart-badge"]')).toHaveText('1');
    
    // Click Remove
    await firstProduct.locator('button[id^="remove"]').click();
    console.log('Đã click Remove');
    
    // Verify badge không hiển thị
    await expect(loggedInPage.locator('[data-test="shopping-cart-badge"]')).not.toBeVisible();
    console.log('Badge đã biến mất');
    
    console.log('Test 6 hoàn tất!');
  });
});
