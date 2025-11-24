# Playwright Registration Tests

Dự án test automation cho trang đăng ký sử dụng TypeScript và Playwright.

## 📋 Mục lục

- [Tổng quan](#tổng-quan)
- [Yêu cầu hệ thống](#yêu-cầu-hệ-thống)
- [Cài đặt](#cài-đặt)
- [Cấu trúc dự án](#cấu-trúc-dự-án)
- [Chạy tests](#chạy-tests)
- [Test Cases](#test-cases)
- [Page Object Model](#page-object-model)
- [Kết quả và báo cáo](#kết-quả-và-báo-cáo)
- [Gỡ lỗi](#gỡ-lỗi)
- [Mở rộng](#mở-rộng)

## 🎯 Tổng quan

Dự án này bao gồm các test cases tự động để kiểm tra chức năng đăng ký người dùng tại:
**URL:** https://material.playwrightvn.com/01-xpath-register-page.html

### Các tính năng được test:

✅ **Nhập dữ liệu vào các trường:**
- Username
- Email
- Gender (Radio buttons)
- Hobbies (Checkboxes)
- Interests (Dropdown)
- Country (Dropdown)
- Date of Birth

✅ **Kiểm tra trạng thái:**
- Radio button selection
- Checkbox selection states
- Form validation

✅ **Xác minh kết quả:**
- User hiển thị trong bảng sau khi đăng ký thành công
- Dữ liệu hiển thị chính xác

## 🖥️ Yêu cầu hệ thống

- **Node.js** >= 16.x
- **npm** hoặc **yarn**
- **macOS** (dự án được tối ưu cho macOS)

## ⚡ Cài đặt

### 1. Clone repository

\`\`\`bash
git clone https://github.com/yenvt-0228/Tutorial_PlaywrightForQA.git
cd Tutorial_PlaywrightForQA/playwright-register-tests
\`\`\`

### 2. Cài đặt dependencies

\`\`\`bash
npm install
\`\`\`

### 3. Cài đặt browsers

\`\`\`bash
npx playwright install
# Hoặc chỉ cài Chromium
npx playwright install chromium
\`\`\`

## 📁 Cấu trúc dự án

\`\`\`
playwright-register-tests/
├── pages/                  # Page Object Model
│   └── RegisterPage.ts     # Class xử lý trang đăng ký
├── tests/                  # Test files
│   ├── register.spec.ts    # Main test cases
│   └── debug.spec.ts       # Debug utilities
├── screenshots/            # Screenshots (tự động tạo)
├── test-results/          # Test outputs (tự động tạo)
├── playwright.config.ts   # Cấu hình Playwright
├── tsconfig.json         # TypeScript config
├── package.json
└── README.md
\`\`\`

## 🚀 Chạy tests

### Chạy tất cả tests

\`\`\`bash
npm test
\`\`\`

### Chạy tests với giao diện (headed mode)

\`\`\`bash
npm run test:headed
\`\`\`

### Chạy test cụ thể

\`\`\`bash
# Chạy test đăng ký
npx playwright test tests/register.spec.ts

# Chạy test debug
npx playwright test tests/debug.spec.ts
\`\`\`

### Chạy với debug mode

\`\`\`bash
npm run test:debug
\`\`\`

### Xem báo cáo

\`\`\`bash
npm run report
\`\`\`

## 🧪 Test Cases

### TC001: Complete user registration with all fields
**Mô tả:** Test đăng ký người dùng nam với đầy đủ thông tin

**Test Data:**
\`\`\`javascript
{
  username: 'testuser123',
  email: 'testuser123@example.com', 
  gender: 'male',
  hobbies: ['reading', 'music'],
  interest: 'Technology',
  country: 'Vietnam',
  dateOfBirth: '1990-01-15'
}
\`\`\`

**Steps:**
1. Truy cập trang đăng ký
2. Nhập username
3. Nhập email
4. Chọn gender (male)
5. Chọn hobbies (reading, music)
6. Chọn interest (Technology)
7. Chọn country (Vietnam)
8. Nhập date of birth
9. Click Register
10. Verify user xuất hiện trong table

### TC002: Register female user with different hobbies
**Mô tả:** Test đăng ký người dùng nữ với hobbies khác

**Test Data:**
\`\`\`javascript
{
  username: 'jane_doe',
  email: 'jane.doe@test.com',
  gender: 'female', 
  hobbies: ['music', 'sports'],
  interest: 'Sports',
  country: 'USA',
  dateOfBirth: '1995-06-20'
}
\`\`\`

### TC003: Register user with all hobbies selected
**Mô tả:** Test đăng ký với tất cả hobbies được chọn

### TC004: Verify radio button and checkbox states
**Mô tả:** Kiểm tra trạng thái của radio buttons và checkboxes

**Kiểm tra:**
- Trạng thái ban đầu (không có gì được chọn)
- Radio buttons hoạt động độc quyền
- Checkboxes có thể chọn nhiều
- Uncheck hoạt động đúng

## 🏗️ Page Object Model

### RegisterPage Class

**File:** \`pages/RegisterPage.ts\`

**Chức năng chính:**

\`\`\`typescript
// Navigation
await registerPage.navigate()

// Fill form
await registerPage.fillUsername('testuser')
await registerPage.fillEmail('test@example.com')
await registerPage.selectGender('male')
await registerPage.selectHobbies(['reading', 'music'])
await registerPage.selectInterested('Technology')
await registerPage.selectCountry('Vietnam')
await registerPage.fillDateOfBirth('1990-01-15')

// Submit
await registerPage.clickRegister()

// Verification
await registerPage.verifyGenderSelection('male')
await registerPage.verifyHobbiesSelection(['reading', 'music'])
await registerPage.verifyUserInTable(userData)
\`\`\`

**Selectors được sử dụng:**
- Username: \`//input[@id="username"]\`
- Email: \`//input[@id="email"]\`
- Gender: \`//input[@name="gender" and @value="male|female"]\`
- Hobbies: \`//input[@name="hobbies" and @value="reading|music|sports"]\`
- Interests: \`//select[@id="interests"]\`
- Country: \`//select[@id="country"]\`
- DOB: \`//input[@id="dob"]\`
- Register Button: \`//button[@id="registerBtn"]\`
- User Table: \`//table[@id="userTable"]\`

## 📊 Kết quả và báo cáo

### Screenshots
Tự động chụp screenshots tại các thời điểm:
- \`01-registration-page.png\` - Trang đăng ký ban đầu
- \`02-filled-form.png\` - Form đã điền đầy đủ
- \`03-registration-success.png\` - Sau khi đăng ký thành công

### Videos
- Video được record khi test fail
- Lưu trong thư mục \`test-results/\`

### HTML Report
- Truy cập qua \`npm run report\`
- Hiển thị chi tiết kết quả test
- Screenshots và videos được embed

### Trace Files
- Playwright trace để debug chi tiết
- Sử dụng: \`npx playwright show-trace <trace-file>\`

## 🐛 Gỡ lỗi

### 1. Chạy Debug Test

\`\`\`bash
npx playwright test tests/debug.spec.ts --headed
\`\`\`

Debug test sẽ:
- Kiểm tra tất cả selectors
- In thông tin elements
- Chụp screenshot để phân tích

### 2. Các vấn đề thường gặp

**Problem:** Test timeout
\`\`\`bash
Error: Test timeout of 60000ms exceeded
\`\`\`

**Solution:** 
- Kiểm tra network connection
- Tăng timeout trong config
- Sử dụng \`--headed\` để xem browser

**Problem:** Element not found
\`\`\`bash
Error: locator.isVisible: Target closed
\`\`\`

**Solution:**
- Chạy debug test để xác minh selectors
- Kiểm tra page load state
- Thêm \`waitFor\` nếu cần

**Problem:** TypeScript errors
\`\`\`bash
ECMAScript imports and exports cannot be written
\`\`\`

**Solution:**
- Đảm bảo \`"type": "module"\` trong package.json
- Kiểm tra tsconfig.json

### 3. Debug Commands

\`\`\`bash
# Chạy với debug mode
npx playwright test --debug

# Chạy với headed mode để xem browser
npx playwright test --headed

# Chạy một test cụ thể
npx playwright test -g "TC001"

# Chạy với trace
npx playwright test --trace on
\`\`\`

## 🔧 Cấu hình

### playwright.config.ts

\`\`\`typescript
export default defineConfig({
  testDir: './tests',
  timeout: 60000,           // Test timeout
  expect: { timeout: 10000 }, // Assertion timeout
  retries: 1,               // Retry failed tests
  workers: 1,               // Parallel workers
  use: {
    headless: false,        // Show browser
    viewport: { width: 1280, height: 720 },
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure'
  }
})
\`\`\`

### tsconfig.json

\`\`\`json
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "ESNext", 
    "moduleResolution": "bundler",
    "allowImportingTsExtensions": true,
    "strict": true,
    "skipLibCheck": true
  }
}
\`\`\`

## 📈 Mở rộng

### Thêm test cases mới

1. Tạo file test mới trong \`tests/\`
2. Import RegisterPage
3. Viết test cases theo pattern có sẵn

\`\`\`typescript
import { test, expect } from '@playwright/test';
import { RegisterPage } from '../pages/RegisterPage.js';

test('New test case', async ({ page }) => {
  const registerPage = new RegisterPage(page);
  await registerPage.navigate();
  // Your test logic here
});
\`\`\`

### Thêm pages mới

1. Tạo class mới trong \`pages/\`
2. Follow pattern của RegisterPage
3. Export class để sử dụng trong tests

### Thêm utilities

1. Tạo \`utils/\` folder
2. Thêm helper functions
3. Import và sử dụng trong tests

## 📞 Hỗ trợ

Nếu gặp vấn đề:
1. Kiểm tra [Playwright Documentation](https://playwright.dev/)
2. Chạy debug test để xác minh selectors
3. Xem HTML report để phân tích lỗi
4. Kiểm tra screenshots và videos

## 🎉 Kết luận

Dự án này cung cấp:
- ✅ Test automation hoàn chỉnh cho registration form
- ✅ Page Object Model pattern
- ✅ TypeScript support  
- ✅ Detailed reporting với screenshots/videos
- ✅ Debug utilities
- ✅ CI/CD ready

**Happy Testing!** 🚀
