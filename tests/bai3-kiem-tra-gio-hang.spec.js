const { test, expect } = require('@playwright/test');

test.describe('Bài 3 - Kiểm tra trạng thái giỏ hàng', () => {
  test.beforeEach(async ({ page }) => {
    // Mở trang web và đăng nhập
    await page.goto('/');
    await page.fill('#user-name', 'standard_user');
    await page.fill('#password', 'secret_sauce');
    await page.click('#login-button');
    
    // Đợi trang inventory hiển thị
    await expect(page.locator('.inventory_list')).toBeVisible();
  });

  test('Kiểm tra số lượng giỏ hàng sau khi thêm sản phẩm', async ({ page }) => {
    // Thêm sản phẩm đầu tiên vào giỏ hàng
    const firstProduct = page.locator('.inventory_item').first();
    const firstAddToCartButton = firstProduct.locator('button[id^="add-to-cart"]');
    await firstAddToCartButton.click();

    // Kiểm tra badge giỏ hàng hiển thị số 1
    const cartBadge = page.locator('.shopping_cart_badge');
    await expect(cartBadge).toBeVisible();
    await expect(cartBadge).toHaveText('1');

    // Thêm sản phẩm thứ hai vào giỏ hàng
    const secondProduct = page.locator('.inventory_item').nth(1);
    const secondAddToCartButton = secondProduct.locator('button[id^="add-to-cart"]');
    await secondAddToCartButton.click();

    // Kiểm tra badge giỏ hàng hiển thị số 2
    await expect(cartBadge).toHaveText('2');
  });

  test('Kiểm tra giỏ hàng khi thêm nhiều sản phẩm', async ({ page }) => {
    const cartBadge = page.locator('.shopping_cart_badge');

    // Thêm 3 sản phẩm vào giỏ hàng
    const products = page.locator('.inventory_item');
    
    for (let i = 0; i < 3; i++) {
      const addButton = products.nth(i).locator('button[id^="add-to-cart"]');
      await addButton.click();
      
      // Kiểm tra số lượng sau mỗi lần thêm
      await expect(cartBadge).toHaveText(`${i + 1}`);
    }

    // Xác nhận số lượng cuối cùng là 3
    await expect(cartBadge).toHaveText('3');
  });

  test('Kiểm tra giỏ hàng khi xóa sản phẩm', async ({ page }) => {
    const cartBadge = page.locator('.shopping_cart_badge');

    // Thêm 2 sản phẩm vào giỏ hàng
    await page.locator('.inventory_item').first().locator('button[id^="add-to-cart"]').click();
    await page.locator('.inventory_item').nth(1).locator('button[id^="add-to-cart"]').click();
    
    // Kiểm tra badge hiển thị 2
    await expect(cartBadge).toHaveText('2');

    // Xóa 1 sản phẩm
    await page.locator('.inventory_item').first().locator('button[id^="remove"]').click();

    // Kiểm tra badge hiển thị 1
    await expect(cartBadge).toHaveText('1');

    // Xóa sản phẩm còn lại
    await page.locator('.inventory_item').nth(1).locator('button[id^="remove"]').click();

    // Kiểm tra badge không còn hiển thị
    await expect(cartBadge).not.toBeVisible();
  });
});
