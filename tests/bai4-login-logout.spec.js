const { test, expect } = require('@playwright/test');

test.describe('Bài 4 - Login và Logout', () => {
  test.beforeEach(async ({ page }) => {
    // Mở trang web
    await page.goto('/');
  });

  test('Đăng nhập và đăng xuất thành công', async ({ page }) => {
    // Đăng nhập hệ thống
    await page.fill('#user-name', 'standard_user');
    await page.fill('#password', 'secret_sauce');
    await page.click('#login-button');
    
    // Kiểm tra đăng nhập thành công - hiển thị trang inventory
    await expect(page.locator('.inventory_list')).toBeVisible();
    await expect(page).toHaveURL(/.*inventory.html/);

    // Mở menu bên trái
    await page.click('#react-burger-menu-btn');
    
    // Đợi menu hiển thị
    await expect(page.locator('.bm-menu')).toBeVisible();

    // Click Logout
    await page.click('#logout_sidebar_link');

    // Kiểm tra quay về màn hình login
    await expect(page).toHaveURL('https://www.saucedemo.com/');
    await expect(page.locator('#login-button')).toBeVisible();
  });

  test('Kiểm tra các menu items trong sidebar', async ({ page }) => {
    // Đăng nhập
    await page.fill('#user-name', 'standard_user');
    await page.fill('#password', 'secret_sauce');
    await page.click('#login-button');

    // Mở menu
    await page.click('#react-burger-menu-btn');
    await expect(page.locator('.bm-menu')).toBeVisible();

    // Kiểm tra các menu items có hiển thị
    await expect(page.locator('#inventory_sidebar_link')).toBeVisible();
    await expect(page.locator('#about_sidebar_link')).toBeVisible();
    await expect(page.locator('#logout_sidebar_link')).toBeVisible();
    await expect(page.locator('#reset_sidebar_link')).toBeVisible();
  });

  test('Đăng xuất và không thể truy cập trang inventory khi chưa đăng nhập', async ({ page }) => {
    // Đăng nhập
    await page.fill('#user-name', 'standard_user');
    await page.fill('#password', 'secret_sauce');
    await page.click('#login-button');
    await expect(page.locator('.inventory_list')).toBeVisible();

    // Đăng xuất
    await page.click('#react-burger-menu-btn');
    await page.click('#logout_sidebar_link');
    await expect(page).toHaveURL('https://www.saucedemo.com/');

    // Thử truy cập lại trang inventory khi đã logout
    await page.goto('/inventory.html');
    
    // Kiểm tra bị redirect về trang login hoặc hiển thị lỗi
    await expect(page).toHaveURL('https://www.saucedemo.com/');
    await expect(page.locator('#login-button')).toBeVisible();
  });

  test('Đóng menu sidebar bằng nút X', async ({ page }) => {
    // Đăng nhập
    await page.fill('#user-name', 'standard_user');
    await page.fill('#password', 'secret_sauce');
    await page.click('#login-button');

    // Mở menu
    await page.click('#react-burger-menu-btn');
    await expect(page.locator('.bm-menu')).toBeVisible();

    // Đóng menu bằng nút X
    await page.click('#react-burger-cross-btn');
    
    // Kiểm tra menu đã đóng
    await expect(page.locator('.bm-menu')).not.toBeVisible();
    
    // Kiểm tra vẫn ở trang inventory
    await expect(page).toHaveURL(/.*inventory.html/);
  });
});
