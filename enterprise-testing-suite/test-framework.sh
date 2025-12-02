#!/bin/bash

echo "🧪 Testing Enterprise Multi-Site Framework"
echo "=========================================="
echo ""

cd /Users/vu.thi.yen/Documents/Tutorial_PlaywrightForQA/enterprise-testing-suite

# Check if dependencies are installed
echo "📦 Checking Dependencies:"
if [ -d "node_modules" ]; then
    echo "   ✅ Dependencies installed"
else
    echo "   ❌ Dependencies missing - run 'npm install' or 'yarn install'"
    exit 1
fi

# Check Playwright
echo "🎭 Checking Playwright:"
playwright_version=$(npx playwright --version 2>/dev/null || echo "not installed")
echo "   Version: $playwright_version"

# List available tests
echo ""
echo "🧪 Available Tests:"
echo "   Running: npx playwright test --list"
echo ""
npx playwright test --list | head -10
echo "   ... (showing first 10 tests)"

echo ""
echo "🚀 Ready to test! Available commands:"
echo ""
echo "   Multi-Site Testing:"
echo "   npm run test:ui            # Interactive UI mode"
echo "   npm run test:main-app      # Test main application"  
echo "   npm run test:admin-portal  # Test admin portal"
echo "   npm run test:cross-site    # Test cross-site interactions"
echo ""
echo "   Development:"
echo "   npm run test:headed        # Run with browser visible"
echo "   npm run test:debug         # Debug mode"
echo "   npm run report             # View test results"
echo ""

echo "✅ Multi-site framework ready for testing!"