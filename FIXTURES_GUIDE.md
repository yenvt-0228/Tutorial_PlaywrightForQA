# Fixtures và Storage State - Hướng dẫn sử dụng

## Cấu trúc files

```
tests/
├── fixtures/
│   ├── login.fixture.ts              # Fixture cơ bản (login manual)
│   └── login-storage.fixture.ts      # Fixture với storageState
├── auth.setup.ts                     # Setup file tạo auth.json
├── dashboard.spec.ts                 # Tests sử dụng fixture cơ bản
└── dashboard-with-storage.spec.ts    # Tests sử dụng storage state
```

## Phương pháp 1: Custom Fixture (Login Manual)

### File: `tests/fixtures/login.fixture.ts`
- Tạo custom fixture `loggedInPage`
- Login thủ công mỗi lần chạy test
- Tự động logout sau test (teardown)

### Chạy tests:
```bash
npm run test:dashboard           # Chạy dashboard tests
npm run test:dashboard --headed  # Với browser hiển thị
```

## Phương pháp 2: Storage State (Nhanh hơn, recommended)

### Bước 1: Tạo auth state
File: `tests/auth.setup.ts` tạo file `.auth/user.json` chứa cookies và localStorage

### Bước 2: Sử dụng auth state
File: `tests/fixtures/login-storage.fixture.ts` load auth state thay vì login lại

### Chạy tests:
```bash
# Setup auth state (chạy 1 lần)
npx playwright test tests/auth.setup.ts

# Chạy tests với storage state
npm run test:storage           # Chạy storage tests
npm run test:storage --headed  # Với browser hiển thị

# Hoặc chạy tất cả (setup + tests)
npx playwright test
```

## ⚡ So sánh 2 phương pháp

| Tiêu chí | Login Manual | Storage State |
|----------|-------------|---------------|
| **Tốc độ** | Chậm (login mỗi test) | Nhanh (reuse auth) |
| **Setup** | Đơn giản | Cần setup project |
| **Phù hợp** | Tests ít | Tests nhiều, CI/CD |
| **Isolation** | Tốt | Tốt (mỗi test có context riêng) |

## Tests được implement

**Test 1**: Kiểm tra dashboard hiển thị đúng
**Test 2**: Verify tất cả 6 sản phẩm
**Test 3**: Thêm 1 sản phẩm vào giỏ hàng
**Test 4**: Hiển thị giỏ hàng với sản phẩm vừa thêm
**Test 5**: Thêm nhiều sản phẩm (3 items)
**Test 6**: Remove sản phẩm khỏi giỏ hàng

## Khi nào tạo lại auth state?

Cần chạy lại setup khi:
- Cookies hết hạn
- User credentials thay đổi
- Test domain thay đổi

```bash
npx playwright test tests/auth.setup.ts --project=setup
```

## Ưu điểm của Fixtures

1. **Code reuse**: Không lặp lại login logic
2. **Maintainability**: Thay đổi 1 chỗ, áp dụng cho tất cả
3. **Isolation**: Mỗi test có state riêng
4. **Performance**: Storage state nhanh hơn nhiều
5. **Teardown**: Tự động cleanup sau test

## Tips

- Sử dụng **Storage State** cho CI/CD và large test suites
- Sử dụng **Manual Login** cho tests cần verify login flow
- Fixtures có thể depend on nhau
- Có thể tạo multiple auth states cho different users
