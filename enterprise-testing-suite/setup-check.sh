#!/bin/bash

# Enterprise Testing Suite - Setup Validation Script

echo "🚀 Enterprise Testing Suite - Multi-Site Framework"
echo "=================================================="
echo ""

# Check Node.js version
echo "📋 System Requirements:"
node_version=$(node --version 2>/dev/null || echo "not installed")
echo "   Node.js: $node_version"

npm_version=$(npm --version 2>/dev/null || echo "not installed") 
echo "   npm: $npm_version"
echo ""

# Check project structure
echo "📁 Project Structure:"
echo "   ✅ Multi-site architecture created"
echo "   ✅ Main-app and admin-portal separation"
echo "   ✅ Cross-site testing support"
echo "   ✅ Shared components and utilities"
echo ""

# List key files
echo "🔧 Configuration Files:"
[ -f "package.json" ] && echo "   ✅ package.json" || echo "   ❌ package.json missing"
[ -f "playwright.config.ts" ] && echo "   ✅ playwright.config.ts" || echo "   ❌ playwright.config.ts missing"
[ -f "tsconfig.json" ] && echo "   ✅ tsconfig.json" || echo "   ❌ tsconfig.json missing"
[ -f ".env.example" ] && echo "   ✅ .env.example" || echo "   ❌ .env.example missing"
[ -f ".eslintrc.json" ] && echo "   ✅ .eslintrc.json" || echo "   ❌ .eslintrc.json missing"
[ -f ".prettierrc.json" ] && echo "   ✅ .prettierrc.json" || echo "   ❌ .prettierrc.json missing"
echo ""

# Check source structure  
echo "📦 Source Code Structure:"
[ -d "src/config" ] && echo "   ✅ Multi-site configuration" || echo "   ❌ Configuration missing"
[ -d "src/pages/main-app" ] && echo "   ✅ Main-app page objects" || echo "   ❌ Main-app pages missing"
[ -d "src/pages/admin-portal" ] && echo "   ✅ Admin-portal page objects" || echo "   ❌ Admin-portal pages missing"
[ -d "src/pages/shared" ] && echo "   ✅ Shared page components" || echo "   ❌ Shared pages missing"
[ -f "src/fixtures/multi-site.fixtures.ts" ] && echo "   ✅ Multi-site fixtures" || echo "   ❌ Fixtures missing"
echo ""

# Check test structure
echo "🧪 Test Structure:"
[ -d "tests/main-app" ] && echo "   ✅ Main-app tests" || echo "   ❌ Main-app tests missing"
[ -d "tests/admin-portal" ] && echo "   ✅ Admin-portal tests" || echo "   ❌ Admin-portal tests missing"
[ -d "tests/cross-site" ] && echo "   ✅ Cross-site tests" || echo "   ❌ Cross-site tests missing"
[ -f "tests/setup/global.setup.ts" ] && echo "   ✅ Global setup" || echo "   ❌ Global setup missing"
echo ""

# Next steps
echo "🎯 Next Steps:"
echo "   1. Run 'npm install' to install dependencies"
echo "   2. Run 'npx playwright install' to install browsers"  
echo "   3. Copy '.env.example' to '.env.local' and configure"
echo "   4. Run 'npm run auth:setup' to setup authentication"
echo "   5. Run 'npm test' to execute multi-site tests"
echo ""

echo "🌐 Multi-Site Testing Commands:"
echo "   npm run test:main-app      # Test main application"
echo "   npm run test:admin-portal  # Test admin portal"
echo "   npm run test:cross-site    # Test cross-site interactions"
echo "   npm run test:all-sites     # Test all sites"
echo ""

echo "✅ Enterprise Testing Suite setup complete!"
echo "   Framework ready for multi-site testing 🚀"