# Enterprise Testing Suite - Multi-Site Testing Framework

A comprehensive end-to-end testing framework built with Playwright and TypeScript, designed for testing enterprise applications across multiple sites and domains.

## 🚀 Features

- **Multi-Site Architecture**: Test multiple applications (main-app, admin-portal) in a unified framework
- **Site-Specific Authentication**: Different auth flows for each site (email/password vs username/password)
- **Cross-Site Testing**: Navigate and test interactions between different sites
- **Page Object Model**: Organized and maintainable test structure with shared base classes
- **Type Safety**: Full TypeScript support with comprehensive type definitions
- **Authentication State Management**: Persistent login states for faster test execution
- **Cross-Browser Testing**: Chrome, Firefox, Safari, and Mobile support
- **Parallel Execution**: Optimized for fast test runs across multiple sites
- **Rich Reporting**: HTML reports with screenshots and traces
- **Code Quality**: ESLint, Prettier, and Husky pre-commit hooks

## 🏗️ Architecture

### Multi-Site Structure
```
enterprise-testing-suite/
├── src/
│   ├── config/           # Multi-site configuration management
│   ├── fixtures/         # Multi-site test fixtures
│   ├── pages/           # Page Object Model
│   │   ├── main-app/    # Main application pages
│   │   ├── admin-portal/ # Admin portal pages
│   │   └── shared/      # Shared page components
│   ├── types/           # TypeScript definitions
│   └── utils/           # Utility functions
├── tests/
│   ├── main-app/        # Main app specific tests
│   ├── admin-portal/    # Admin portal specific tests
│   ├── cross-site/      # Cross-site interaction tests
│   ├── shared/          # Shared test utilities
│   └── setup/           # Global setup and teardown
└── .auth/              # Authentication state files
```

### Site Configuration
The framework supports multiple sites with different configurations:

- **Main App** (`https://app.example.com`)
  - Email/password authentication
  - Standard user workflows
  
- **Admin Portal** (`https://admin.example.com`)
  - Username/password authentication  
  - Administrative functions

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
   # Edit .env.local with your actual site URLs and credentials
   ```

4. **Setup authentication states:**
   ```bash
   npm run auth:setup
   ```

## 🚦 Running Tests

### Multi-Site Test Commands

```bash
# Run all tests across all sites
npm test

# Site-specific testing
npm run test:main-app      # Main application tests
npm run test:admin-portal  # Admin portal tests  
npm run test:cross-site    # Cross-site interaction tests
npm run test:all-sites     # All site-specific tests

# Authentication setup
npm run auth:setup         # Setup auth for all sites
npm run auth:main-app      # Setup main app auth only
npm run auth:admin-portal  # Setup admin portal auth only

# Development & debugging
npm run test:ui            # Playwright UI mode
npm run test:debug         # Debug mode with breakpoints
npm run test:headed        # Run with browser UI visible
```

### Environment Configuration

Key environment variables in `.env.local`:

```bash
# Main App Configuration
MAIN_APP_EMAIL=user@example.com
MAIN_APP_PASSWORD=password123
MAIN_APP_BASE_URL=https://app.example.com
MAIN_APP_LOGIN_URL=https://app.example.com/login

# Admin Portal Configuration
ADMIN_USERNAME=admin
ADMIN_PASSWORD=adminpass
ADMIN_PORTAL_BASE_URL=https://admin.example.com
ADMIN_PORTAL_LOGIN_URL=https://admin.example.com/signin

# Test Configuration
WORKERS=2
HEADLESS=true
CROSS_SITE_TIMEOUT=45000
```

## 🧪 Writing Tests

### Multi-Site Test Structure

```typescript
import { test, expect } from '../../src/fixtures/multi-site.fixtures';

test.describe('Main App Tests', () => {
  test('should login and perform actions', async ({ 
    mainAppLoginPage, 
    testData,
    authenticatedMainApp 
  }) => {
    // Use site-specific page objects and fixtures
    await mainAppLoginPage.goto();
    await mainAppLoginPage.loginWithCredentials(testData.sites['main-app']);
    
    // Test site-specific functionality
  });
});
```

### Cross-Site Testing

```typescript
test.describe('Cross-Site Navigation', () => {
  test('should navigate between sites', async ({ 
    crossSiteNavigator,
    mainAppLoginPage,
    adminPortalLoginPage 
  }) => {
    // Navigate to main app
    await crossSiteNavigator.navigateToMainApp();
    
    // Switch to admin portal
    await crossSiteNavigator.navigateToAdminPortal();
    
    // Verify site switch
    expect(await crossSiteNavigator.verifySiteSwitch('admin-portal')).toBe(true);
  });
});
```

### Available Fixtures

The framework provides comprehensive fixtures for multi-site testing:

- **Site-Specific Pages**:
  - `mainAppLoginPage` - Main app login functionality
  - `adminPortalLoginPage` - Admin portal signin functionality
  
- **Authentication Fixtures**:
  - `authenticatedMainApp` - Pre-authenticated main app page
  - `authenticatedAdminPortal` - Pre-authenticated admin portal page
  
- **Cross-Site Navigation**:
  - `crossSiteNavigator` - Navigate between sites
  
- **Configuration & Data**:
  - `siteConfig` - Multi-site configuration
  - `testData` - Site-specific test data and credentials

## 🔐 Authentication System

### Site-Specific Authentication

Each site has its own authentication system:

**Main App Authentication:**
```typescript
// Email/password based
await mainAppLoginPage.login('user@example.com', 'password123');
await mainAppLoginPage.loginWithCredentials(testData.sites['main-app']);
```

**Admin Portal Authentication:**
```typescript
// Username/password based  
await adminPortalLoginPage.signin('admin', 'adminpass');
await adminPortalLoginPage.signinWithCredentials(testData.sites['admin-portal']);
```

### Authentication State Management

Authentication states are automatically managed:
- `.auth/main-app.json` - Main app authentication state
- `.auth/admin-portal.json` - Admin portal authentication state

## 🎯 Test Categories

### 1. Site-Specific Tests
- **Main App Tests** (`tests/main-app/`)
  - Authentication and user workflows
  - Feature-specific functionality
  
- **Admin Portal Tests** (`tests/admin-portal/`)
  - Admin authentication flows
  - Administrative functionality

### 2. Cross-Site Tests (`tests/cross-site/`)
- Navigation between sites
- Cross-site security validation
- Multi-site workflow testing
- SSO and authentication boundary testing

### 3. Shared Tests (`tests/shared/`)
- API testing across sites
- Common utility testing
- Shared component validation

## 📊 Reporting & Debugging

### Multi-Site Reports
```bash
# Generate and view reports
npm run report

# Site-specific reporting
npx playwright show-report --project=main-app-chrome
npx playwright show-report --project=admin-portal-chrome
```

### Cross-Site Debugging
```bash
# Debug cross-site interactions
npm run test:debug tests/cross-site/

# Debug specific site
npm run test:debug tests/main-app/
npm run test:debug tests/admin-portal/
```

## 🌐 Cross-Site Features

### Site Navigation
- Programmatic navigation between sites
- New tab/window management
- Cross-site link detection and validation

### Security Testing
- Authentication boundary validation
- Cross-site request validation
- Redirect loop detection

### Multi-Site Workflows
- Test workflows that span multiple sites
- Validate data consistency across sites
- Test cross-site integrations

## 🚀 CI/CD Integration

### GitHub Actions Example

```yaml
name: Multi-Site E2E Tests
on: [push, pull_request]
jobs:
  test:
    runs-on: ubuntu-latest
    strategy:
      matrix:
        site: [main-app, admin-portal, cross-site]
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
      - run: npm ci
      - run: npx playwright install --with-deps
      - run: npm run auth:setup
      - run: npm run test:${{ matrix.site }}
```

## 📈 Best Practices

### Multi-Site Testing
1. **Use Site-Specific Page Objects** for different authentication flows
2. **Leverage Cross-Site Navigator** for site transitions
3. **Isolate Site Authentication** - don't assume shared sessions
4. **Test Security Boundaries** between sites
5. **Use Fixtures** for consistent multi-site setup
6. **Handle Site-Specific Timeouts** appropriately

### Configuration Management
1. **Environment-Specific Configs** for different deployment environments
2. **Site-Specific Credentials** management
3. **Cross-Site URL** validation and management

## 🔧 Configuration Files

### Multi-Site Playwright Config
The `playwright.config.ts` includes:
- Site-specific projects and authentication dependencies
- Cross-browser testing for each site
- Mobile testing support
- API testing configuration

### TypeScript Configuration
Optimized for multi-site development with:
- Path aliases for easy imports (`@pages/main-app/*`, `@pages/admin-portal/*`)
- Strict type checking
- Site-specific type definitions

## 🤝 Contributing

1. **Follow Multi-Site Architecture** - maintain separation between sites
2. **Add Cross-Site Tests** for new integrations
3. **Update Site Configurations** when adding new sites
4. **Maintain Type Safety** across all site interactions
5. **Document Site-Specific Features** in tests

## 📚 Advanced Usage

### Adding New Sites
1. Add site configuration to `src/config/sites.config.ts`
2. Create site-specific page objects in `src/pages/[site-name]/`
3. Add authentication setup in `tests/setup/`
4. Create site-specific tests in `tests/[site-name]/`

### Custom Cross-Site Scenarios
1. Use `CrossSiteNavigator` for complex navigation patterns
2. Implement custom site-switching logic
3. Add cross-site validation methods

---

**Multi-Site Testing Made Simple!** 🌐

For questions or issues with multi-site setup, please check the documentation or create an issue in the repository.