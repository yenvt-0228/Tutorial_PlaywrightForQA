# My App Tests - Multi-Role Playwright Testing Framework

This is a comprehensive end-to-end testing framework built with Playwright and TypeScript, designed for testing web applications with multiple user roles (Admin, User, Public).

## 🚀 Features

- **Multi-Role Authentication**: Separate test suites for Admin, User, and Public access
- **Page Object Model**: Organized and maintainable test structure
- **Type Safety**: Full TypeScript support with custom types
- **Authentication State**: Persistent login states for faster test execution
- **Cross-Browser Testing**: Chrome, Firefox, Safari, and Mobile support
- **Parallel Execution**: Optimized for fast test runs
- **Rich Reporting**: HTML reports with screenshots and traces
- **Code Quality**: ESLint, Prettier, and Husky pre-commit hooks

## 📁 Project Structure

```
my-app-tests/
├── src/
│   ├── config/           # Application configuration
│   ├── fixtures/         # Test fixtures and setup
│   ├── pages/           # Page Object Model classes
│   ├── types/           # TypeScript type definitions
│   └── utils/           # Utility functions
├── tests/
│   ├── auth/           # Authentication tests (admin, user)
│   ├── admin/          # Admin-specific tests
│   ├── user/           # User-specific tests
│   ├── public/         # Public access tests
│   └── shared/         # Shared test utilities
├── .auth/              # Authentication state files
├── screenshots/        # Test screenshots
└── playwright-report/  # Test reports
```

## 🛠️ Setup

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Install Playwright browsers:**
   ```bash
   npx playwright install
   ```

3. **Setup environment:**
   ```bash
   cp .env.example .env.local
   # Edit .env.local with your actual values
   ```

4. **Setup authentication states:**
   ```bash
   npm run auth:setup
   ```

## 🏃‍♂️ Running Tests

### Quick Start

```bash
# Run all tests
npm test

# Run specific role tests
npm run test:admin
npm run test:user
npm run test:public

# Run in UI mode
npm run test:ui

# Run in debug mode
npm run test:debug
```

### Test Commands

| Command | Description |
|---------|-------------|
| `npm test` | Run all tests in headless mode |
| `npm run test:headed` | Run tests with browser UI |
| `npm run test:ui` | Run tests in Playwright UI mode |
| `npm run test:debug` | Run tests in debug mode |
| `npm run test:admin` | Run admin-specific tests |
| `npm run test:user` | Run user-specific tests |
| `npm run test:public` | Run public access tests |
| `npm run auth:setup` | Setup authentication states |
| `npm run auth:admin` | Setup admin authentication only |
| `npm run auth:user` | Setup user authentication only |

### Code Quality

```bash
# Lint code
npm run lint

# Fix linting issues
npm run lint:fix

# Format code
npm run format

# Type check
npm run type-check
```

## 🔧 Configuration

### Environment Variables

Key environment variables in `.env.local`:

```bash
# Application URLs
BASE_URL=http://localhost:3000
LOGIN_URL=http://localhost:3000/login

# Test Credentials
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=admin123
USER_EMAIL=user@example.com
USER_PASSWORD=password123

# Test Configuration
HEADLESS=true
WORKERS=2
TIMEOUT=30000
```

### Playwright Configuration

The `playwright.config.ts` file includes:

- **Multi-project setup** for different roles and browsers
- **Authentication dependencies** for role-based testing
- **Global setup** for authentication state creation
- **Retry logic** and **timeout configurations**
- **Reporter configurations** for HTML reports and traces

## 📝 Writing Tests

### Basic Test Structure

```typescript
import { test, expect } from '../../src/fixtures/auth.fixtures';

test.describe('Feature Tests', () => {
  test('should perform action as admin', async ({ authenticatedAdmin, dashboardPage }) => {
    await dashboardPage.goto();
    await dashboardPage.verifyUserRole('admin');
    // Test admin-specific functionality
  });

  test('should perform action as user', async ({ authenticatedUser, dashboardPage }) => {
    await dashboardPage.goto();
    // Test user-specific functionality
  });
});
```

### Page Objects

```typescript
import { BasePage } from './base.page';

export class MyPage extends BasePage {
  constructor(page: Page) {
    super(page, '/my-page');
  }

  async performAction(): Promise<void> {
    // Page-specific methods
  }
}
```

### Using Fixtures

The framework provides several fixtures:

- `loginPage` - Login page object
- `dashboardPage` - Dashboard page object  
- `authenticatedAdmin` - Pre-authenticated admin page
- `authenticatedUser` - Pre-authenticated user page
- `testData` - Test data and credentials
- `appConfig` - Application configuration

## 🎯 Test Categories

### 1. Authentication Tests (`tests/auth/`)
- Login/logout functionality
- Role-specific access validation
- Invalid credential handling

### 2. Admin Tests (`tests/admin/`)
- Admin dashboard access
- User management features
- System configuration tests

### 3. User Tests (`tests/user/`)
- User dashboard functionality
- Profile management
- Limited permission validation

### 4. Public Tests (`tests/public/`)
- Public page access
- Login page validation
- Security boundary testing

## 📊 Reporting

After running tests, reports are available:

- **HTML Report**: `playwright-report/index.html`
- **Screenshots**: `screenshots/` directory
- **Traces**: Available in HTML report for failed tests

Open the HTML report:
```bash
npx playwright show-report
```

## 🔍 Debugging

### Debug Mode
```bash
npm run test:debug
```

### UI Mode
```bash
npm run test:ui
```

### VSCode Integration
1. Install Playwright Test for VSCode extension
2. Use built-in test runner and debugger
3. Set breakpoints directly in test files

## 🚦 CI/CD Integration

### GitHub Actions

Basic workflow example:

```yaml
name: Playwright Tests
on: [push, pull_request]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
      - run: npm ci
      - run: npx playwright install --with-deps
      - run: npm run auth:setup
      - run: npm test
      - uses: actions/upload-artifact@v3
        with:
          name: playwright-report
          path: playwright-report/
```

## 🤝 Contributing

1. **Code Style**: Follow ESLint and Prettier configurations
2. **Testing**: Ensure all tests pass before submitting
3. **Documentation**: Update README for significant changes
4. **Type Safety**: Maintain TypeScript strict mode compliance

## 📚 Best Practices

1. **Use Page Objects** for reusable page interactions
2. **Leverage Fixtures** for common setup and teardown
3. **Keep Tests Independent** - no dependencies between tests
4. **Use Meaningful Names** for tests and variables
5. **Handle Async Operations** properly with awaits
6. **Add Screenshots** for visual validation
7. **Use Data-Driven Tests** for multiple scenarios

## 🐛 Troubleshooting

### Common Issues

1. **Authentication Failures**: Re-run `npm run auth:setup`
2. **Timeout Issues**: Increase timeout in `playwright.config.ts`
3. **Browser Issues**: Update browsers with `npx playwright install`
4. **Port Conflicts**: Update `BASE_URL` in `.env.local`

### Debug Commands

```bash
# Check Playwright installation
npx playwright --version

# List available browsers
npx playwright install --dry-run

# Clear authentication states
rm -rf .auth/

# Verbose test output
npm test -- --reporter=verbose
```

## 📄 License

MIT License - see LICENSE file for details.

---

**Happy Testing!** 🎉

For questions or issues, please check the documentation or create an issue in the repository.