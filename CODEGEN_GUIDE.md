# 🎬 Hướng dẫn sử dụng Playwright Codegen

## 📚 Codegen là gì?

**Codegen** (Code Generator) là công cụ của Playwright giúp **tự động sinh code test** bằng cách **record** các thao tác của bạn trên browser.

## 🚀 Cách sử dụng Codegen

### 1️⃣ Mở Codegen

```bash
# Cú pháp cơ bản
npx playwright codegen [URL]

# Ví dụ
npx playwright codegen https://demo.playwright.dev/todomvc
```

### 2️⃣ Record các thao tác

Khi Codegen mở, bạn sẽ thấy:
- **Browser window**: Nơi bạn thao tác
- **Inspector window**: Hiển thị code được generate

**Thao tác trên browser:**
1. Click vào elements
2. Điền form
3. Navigate giữa các trang
4. Hover, drag & drop, etc.

→ **Code tự động xuất hiện** trong Inspector!

### 3️⃣ Copy code

- Click nút **"Copy"** trong Inspector
- Hoặc select và copy trực tiếp

### 4️⃣ Paste vào file test

```typescript
import { test, expect } from '@playwright/test';

test('test from codegen', async ({ page }) => {
  // Paste code từ Codegen vào đây
  await page.goto('https://demo.playwright.dev/todomvc');
  await page.locator('.new-todo').fill('My Task');
  await page.locator('.new-todo').press('Enter');
});
```

### 5️⃣ Bổ sung expects

Codegen chỉ generate **actions**, bạn cần thêm **assertions**:

```typescript
test('test with expects', async ({ page }) => {
  await page.goto('https://demo.playwright.dev/todomvc');
  await page.locator('.new-todo').fill('My Task');
  await page.locator('.new-todo').press('Enter');
  
  // ✅ Thêm expects
  await expect(page.locator('.todo-list li')).toHaveCount(1);
  await expect(page.locator('.todo-list li')).toContainText('My Task');
});
```

## 🎯 Options hữu ích

```bash
# Chỉ định browser
npx playwright codegen --browser=chromium https://example.com
npx playwright codegen --browser=firefox https://example.com

# Chỉ định device (mobile)
npx playwright codegen --device="iPhone 13" https://example.com

# Chỉ định viewport size
npx playwright codegen --viewport-size=800,600 https://example.com

# Save output to file
npx playwright codegen --target=typescript -o tests/my-test.spec.ts https://example.com

# Load existing storage state (auth)
npx playwright codegen --load-storage=auth.json https://example.com
```

## 💡 Tips & Best Practices

### ✅ DO:
- Sử dụng Codegen để **khởi đầu nhanh**
- Record các flows phức tạp
- Dùng để tìm **locators tốt**
- Refactor code sau khi generate

### ❌ DON'T:
- Copy 100% code từ Codegen mà không review
- Quên thêm expects/assertions
- Dùng Codegen cho mọi test (học cách viết manual)

### 🔧 Refactor sau khi Codegen:

**Code từ Codegen:**
```typescript
await page.locator('input[placeholder="Username"]').fill('admin');
await page.locator('input[placeholder="Password"]').fill('pass123');
await page.locator('button:has-text("Login")').click();
```

**Sau khi refactor:**
```typescript
// Tạo Page Object hoặc Helper function
async function login(page, username, password) {
  await page.getByPlaceholder('Username').fill(username);
  await page.getByPlaceholder('Password').fill(password);
  await page.getByRole('button', { name: 'Login' }).click();
}
```

## 📝 Ví dụ thực tế: TodoMVC

### Bước 1: Record với Codegen
```bash
npx playwright codegen https://demo.playwright.dev/todomvc
```

### Bước 2: Thao tác trên browser
1. Thêm task mới
2. Đánh dấu completed
3. Xóa task

### Bước 3: Code được generate
```typescript
await page.goto('https://demo.playwright.dev/todomvc');
await page.locator('.new-todo').fill('Học Playwright');
await page.locator('.new-todo').press('Enter');
await page.locator('.toggle').check();
await page.locator('.todo-list li').hover();
await page.locator('.destroy').click();
```

### Bước 4: Thêm expects
```typescript
test('TodoMVC test', async ({ page }) => {
  await page.goto('https://demo.playwright.dev/todomvc');
  
  // Thêm task
  await page.locator('.new-todo').fill('Học Playwright');
  await page.locator('.new-todo').press('Enter');
  await expect(page.locator('.todo-list li')).toHaveCount(1); // ✅
  
  // Complete task
  await page.locator('.toggle').check();
  await expect(page.locator('.todo-list li')).toHaveClass(/completed/); // ✅
  
  // Xóa task
  await page.locator('.todo-list li').hover();
  await page.locator('.destroy').click();
  await expect(page.locator('.todo-list li')).toHaveCount(0); // ✅
});
```

## 🎓 Khi nào dùng Codegen?

| Tình huống | Dùng Codegen? |
|---|---|
| Mới học Playwright | ✅ Tốt để học |
| Flow phức tạp, nhiều bước | ✅ Tiết kiệm thời gian |
| Tìm locators khó | ✅ Rất hữu ích |
| Debug issues | ✅ Xem Playwright interact |
| Viết test production | ⚠️ Nên refactor |
| Test đơn giản | ❌ Viết manual tốt hơn |

## 🔗 Resources

- [Playwright Codegen Docs](https://playwright.dev/docs/codegen)
- [Best Practices](https://playwright.dev/docs/best-practices)
- [Locators Guide](https://playwright.dev/docs/locators)

## 📦 File test đã tạo

File `tests/todo.spec.ts` đã bao gồm:
- ✅ Test cơ bản: Thêm, complete, xóa task
- ✅ Test với nhiều tasks
- ✅ Test filters (All, Active, Completed)
- ✅ Test clear completed
- ✅ Test edit task
- ✅ Test toggle all

**Chạy tests:**
```bash
npm run test:todo              # Chạy tất cả todo tests
npm run test:todo --headed     # Với browser hiển thị
npm run test:todo --ui         # UI mode
npm run test:todo --debug      # Debug mode
```

**Xem report:**
```bash
npm run report
```
