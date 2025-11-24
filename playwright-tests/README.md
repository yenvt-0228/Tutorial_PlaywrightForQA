# 🎭 Playwright Tests - W3Schools Search Functionality

Dự án test automation sử dụng Playwright để kiểm tra chức năng tìm kiếm trên trang W3Schools.

## 📋 Mục lục
- [Cài đặt](#-cài-đặt)
- [Cấu trúc dự án](#-cấu-trúc-dự-án)
- [Các test cases](#-các-test-cases)
- [Cách chạy tests](#-cách-chạy-tests)
- [Xem kết quả](#-xem-kết-quả)
- [Cấu hình](#-cấu-hình)

## 🚀 Cài đặt

### Bước 1: Clone hoặc tải dự án
```bash
# Nếu clone từ git
git clone [repository-url]
cd playwright-tests

# Hoặc nếu đã có folder
cd playwright-tests
```

### Bước 2: Cài đặt dependencies
```bash
npm install
```

### Bước 3: Cài đặt browsers cho Playwright
```bash
npx playwright install
```

## 📁 Cấu trúc dự án

```
playwright-tests/
├── package.json              # Dependencies và scripts
├── playwright.config.ts      # Cấu hình Playwright
├── README.md                 # Hướng dẫn (file này)
├── tests/                    # Thư mục chứa test files
│   ├── example.spec.ts       # Test mẫu
│   ├── w3schools-search.spec.ts   # Test chính về search
│   └── w3schools-final.spec.ts    # Test khác
├── test-results/             # Screenshots và artifacts
└── playwright-report/        # HTML report
```

## 🧪 Các test cases

### W3Schools Search Functionality Tests

1. **TC001: Search for JavaScript** 
   - Tìm kiếm từ khóa "JavaScript"
   - Verify URL và title chứa "javascript"

2. **TC002: Search for HTML Tutorial**
   - Test tìm kiếm HTML
   - Verify kết quả redirect

3. **TC003: Search for CSS Tutorial**
   - Test tìm kiếm CSS
   - Verify page title

4. **TC004: Verify search input attributes**
   - Kiểm tra thuộc tính của search input
   - Verify ID, type, placeholder

## 🎯 Cách chạy tests

### Chạy tất cả tests (Headless mode)
```bash
npm test
# Hoặc
npx playwright test
```

### Chạy tests với UI hiển thị trình duyệt
```bash
npm run test:headed
# Hoặc
npx playwright test --headed
```

### Chạy tests với UI mode (interactive)
```bash
npm run test:ui
# Hoặc
npx playwright test --ui
```

### Chạy tests trên browser cụ thể
```bash
# Chỉ chạy trên Chrome
npx playwright test --project=chromium

# Chỉ chạy trên Firefox
npx playwright test --project=firefox

# Chỉ chạy trên Safari
npx playwright test --project=webkit
```

### Chạy file test cụ thể
```bash
# Chạy chỉ file w3schools-search.spec.ts
npx playwright test tests/w3schools-search.spec.ts

# Chạy test case cụ thể
npx playwright test -g "TC001"
```

### Debug mode
```bash
npm run test:debug
# Hoặc
npx playwright test --debug
```

## 📊 Xem kết quả

### Xem HTML Report
```bash
npm run report
# Hoặc
npx playwright show-report
```

### Screenshots
- Screenshots được lưu tự động trong thư mục `test-results/`
- Mỗi test sẽ tạo screenshots tại các bước quan trọng

### Trace files
- Nếu test fail, trace files sẽ được tạo để debug
- Mở trace bằng: `npx playwright show-trace trace.zip`

## ⚙️ Cấu hình

### Playwright Config (`playwright.config.ts`)
- **Browsers**: Chrome, Firefox, Safari
- **Base URL**: https://www.w3schools.com/
- **Screenshots**: Chỉ khi test fail
- **Video**: Chỉ khi test fail
- **Trace**: Chỉ khi test fail

### Thời gian timeout
- **Test timeout**: 30 giây
- **Action timeout**: 10 giây
- **Navigation timeout**: 30 giây

## 🔧 Customize

### Thêm test mới
1. Tạo file `.spec.ts` mới trong thư mục `tests/`
2. Import `{ test, expect }` từ `@playwright/test`
3. Sử dụng `test.describe()` để nhóm tests
4. Viết test cases với `test()`

### Thay đổi cấu hình
- Sửa file `playwright.config.ts`
- Thay đổi browsers, timeouts, screenshots settings

## 📝 Lưu ý

### Best Practices
- Sử dụng `page.locator()` thay vì `page.$()` 
- Luôn có `await` cho async operations
- Sử dụng `expect()` cho assertions
- Thêm `console.log()` để theo dõi tiến trình

### Troubleshooting
- Nếu test fail, check screenshots trong `test-results/`
- Sử dụng `--debug` mode để debug từng bước
- Check network tab nếu có vấn đề loading page
- Đảm bảo internet connection ổn định

## 🤝 Contributing

1. Fork dự án
2. Tạo feature branch
3. Commit changes
4. Push to branch  
5. Tạo Pull Request

## 📞 Liên hệ

Nếu có vấn đề hoặc câu hỏi, hãy tạo issue trong repository.

---
**Happy Testing! 🧪✨**
