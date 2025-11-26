const { test, expect } = require('@playwright/test');

test.describe('GlobalSQA Demo Site - Đăng ký và Đăng nhập', () => {
  const baseURL = 'https://www.globalsqa.com/angularJs-protractor/registration-login-example/#';
  
  // Tạo thông tin user ngẫu nhiên để tránh trùng lặp
  const generateRandomUser = () => {
    const timestamp = Date.now();
    return {
      firstName: `Test${timestamp}`,
      lastName: `User${timestamp}`,
      username: `testuser${timestamp}`,
      password: 'Test@123456'
    };
  };

  test.beforeEach(async ({ page }) => {
    await page.goto(`${baseURL}/register`);
  });

  test('Kiểm tra tiêu đề page và các ô input hiển thị', async ({ page }) => {
    // Kiểm tra tiêu đề page hiển thị đúng là "Register"
    const pageTitle = page.locator('h2');
    await expect(pageTitle).toBeVisible();
    await expect(pageTitle).toHaveText('Register');

    // Kiểm tra các ô input có hiển thị
    await expect(page.locator('input[name="firstName"]')).toBeVisible();
    await expect(page.locator('input[name="lastName"]')).toBeVisible();
    await expect(page.locator('input[name="username"]')).toBeVisible();
    await expect(page.locator('input[name="password"]')).toBeVisible();
    
    // Kiểm tra nút Register hiển thị
    await expect(page.locator('button.btn-primary')).toBeVisible();
    await expect(page.locator('button.btn-primary')).toHaveText('Register');
    
    // Kiểm tra link Cancel hiển thị
    await expect(page.locator('a.btn-link')).toBeVisible();
    await expect(page.locator('a.btn-link')).toHaveText('Cancel');
  });

  test('Đăng ký tài khoản thành công', async ({ page }) => {
    const user = generateRandomUser();

    // Điền thông tin vào các ô input
    await page.fill('input[name="firstName"]', user.firstName);
    await page.fill('input[name="lastName"]', user.lastName);
    await page.fill('input[name="username"]', user.username);
    await page.fill('input[name="password"]', user.password);

    // Nhấn nút Register
    await page.click('button.btn-primary');

    // Kiểm tra thông báo đăng ký thành công
    const successMessage = page.locator('.alert-success');
    await expect(successMessage).toBeVisible();
    await expect(successMessage).toContainText('Registration successful');

    // Kiểm tra chuyển hướng về trang login
    await expect(page).toHaveURL(/.*login/);
  });

  test('Đăng ký và đăng nhập thành công với tài khoản vừa tạo', async ({ page }) => {
    const user = generateRandomUser();

    // Bước 1: Đăng ký tài khoản mới
    await page.fill('input[name="firstName"]', user.firstName);
    await page.fill('input[name="lastName"]', user.lastName);
    await page.fill('input[name="username"]', user.username);
    await page.fill('input[name="password"]', user.password);
    await page.click('button.btn-primary');

    // Kiểm tra đăng ký thành công
    await expect(page.locator('.alert-success')).toBeVisible();
    await expect(page).toHaveURL(/.*login/);

    // Bước 2: Đăng nhập bằng tài khoản vừa đăng ký
    await page.fill('input[name="username"]', user.username);
    await page.fill('input[name="password"]', user.password);
    await page.click('button.btn-primary');

    // Kiểm tra đăng nhập thành công
    // Kiểm tra chuyển sang trang home và hiển thị thông tin user
    await expect(page).toHaveURL(/.*\/$/);
    await expect(page.locator('h1')).toContainText(`Hi ${user.firstName}`);
    
    // Kiểm tra nút Logout hiển thị
    await expect(page.locator('a.ng-binding')).toContainText('Logout');
  });

  test('Kiểm tra validation - không để trống các trường bắt buộc', async ({ page }) => {
    // Nhấn Register mà không điền gì
    await page.click('button.btn-primary');

    // Kiểm tra các trường required
    await expect(page.locator('input[name="firstName"]')).toHaveAttribute('required', '');
    await expect(page.locator('input[name="lastName"]')).toHaveAttribute('required', '');
    await expect(page.locator('input[name="username"]')).toHaveAttribute('required', '');
    await expect(page.locator('input[name="password"]')).toHaveAttribute('required', '');
  });

  test('Kiểm tra đăng ký với username đã tồn tại', async ({ page }) => {
    const user = generateRandomUser();

    // Đăng ký lần 1
    await page.fill('input[name="firstName"]', user.firstName);
    await page.fill('input[name="lastName"]', user.lastName);
    await page.fill('input[name="username"]', user.username);
    await page.fill('input[name="password"]', user.password);
    await page.click('button.btn-primary');
    
    await expect(page.locator('.alert-success')).toBeVisible();

    // Quay lại trang register
    await page.goto(`${baseURL}/register`);

    // Thử đăng ký lại với cùng username
    await page.fill('input[name="firstName"]', 'Another');
    await page.fill('input[name="lastName"]', 'User');
    await page.fill('input[name="username"]', user.username);
    await page.fill('input[name="password"]', 'Password123');
    await page.click('button.btn-primary');

    // Kiểm tra thông báo lỗi username đã tồn tại
    const errorMessage = page.locator('.alert-danger');
    await expect(errorMessage).toBeVisible();
    await expect(errorMessage).toContainText('Username is already taken');
  });

  test('Kiểm tra nút Cancel quay về trang login', async ({ page }) => {
    // Click nút Cancel
    await page.click('a.btn-link');

    // Kiểm tra chuyển về trang login
    await expect(page).toHaveURL(/.*login/);
    await expect(page.locator('h2')).toHaveText('Login');
  });

  test('Kiểm tra placeholder text của các input', async ({ page }) => {
    // Kiểm tra placeholder text
    await expect(page.locator('input[name="firstName"]')).toHaveAttribute('placeholder', /first/i);
    await expect(page.locator('input[name="lastName"]')).toHaveAttribute('placeholder', /last/i);
    await expect(page.locator('input[name="username"]')).toHaveAttribute('placeholder', /username/i);
    await expect(page.locator('input[name="password"]')).toHaveAttribute('placeholder', /password/i);
  });
});
