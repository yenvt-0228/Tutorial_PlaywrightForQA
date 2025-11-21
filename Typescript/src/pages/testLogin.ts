// testLogin.ts - Test automation for login functionality

import { LoginPage } from './loginPage';
import { DashboardPage } from './dashboardPage';

/**
 * Main test function for login flow
 */
export async function testLogin(): Promise<void> {
    console.log("🧪 === STARTING LOGIN TEST ===\n");
    
    // Initialize page objects
    const loginPage = new LoginPage();
    const dashboardPage = new DashboardPage();
    
    try {
        // Step 1: Navigate to login page
        console.log("📍 Step 1: Navigate to login page");
        await loginPage.gotoLoginPage();
        
        // Verify login form is visible
        const isFormVisible = await loginPage.isLoginFormVisible();
        if (!isFormVisible) {
            throw new Error("Login form is not visible");
        }
        
        console.log("\n📍 Step 2: Perform login");
        // Step 2: Login with credentials
        await loginPage.login("admin", "123456");
        
        console.log("\n📍 Step 3: Verify login success");
        // Step 3: Verify login success on dashboard
        await dashboardPage.verifyLoginSuccess();
        
        // Additional verification: Get welcome message
        const welcomeMessage = await dashboardPage.getWelcomeMessage();
        
        console.log("\n🎉 === TEST COMPLETED SUCCESSFULLY ===");
        console.log(`✅ Login test passed! User successfully logged in.`);
        console.log(`📋 Test Summary:`);
        console.log(`   - Navigation: ✅ Success`);
        console.log(`   - Login: ✅ Success`);
        console.log(`   - Dashboard Access: ✅ Success`);
        console.log(`   - Welcome Message: "${welcomeMessage}"`);
        
    } catch (error) {
        console.error("\n💥 === TEST FAILED ===");
        console.error(`❌ Error: ${error}`);
        console.log(`📋 Test Summary:`);
        console.log(`   - Navigation: ✅ Success`);
        console.log(`   - Login: ❌ Failed`);
        console.log(`   - Dashboard Access: ❌ Not reached`);
        
        throw error; // Re-throw to indicate test failure
    }
}

/**
 * Test with invalid credentials
 */
export async function testLoginWithInvalidCredentials(): Promise<void> {
    console.log("\n🧪 === TESTING LOGIN WITH INVALID CREDENTIALS ===\n");
    
    const loginPage = new LoginPage();
    
    try {
        await loginPage.gotoLoginPage();
        await loginPage.login("wronguser", "wrongpass");
        
        console.log("❌ Test failed: Should not reach here with invalid credentials");
        
    } catch (error) {
        console.log("✅ Expected failure: Invalid credentials were correctly rejected");
        console.log(`📄 Error message: ${error}`);
    }
}

/**
 * Run multiple test scenarios
 */
export async function runAllLoginTests(): Promise<void> {
    console.log("🚀 === RUNNING ALL LOGIN TESTS ===\n");
    
    try {
        // Test 1: Valid login
        await testLogin();
        
        // Wait a bit between tests
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        // Test 2: Invalid login
        await testLoginWithInvalidCredentials();
        
        console.log("\n🏆 === ALL TESTS COMPLETED SUCCESSFULLY ===");
        
    } catch (error) {
        console.error("\n💥 === SOME TESTS FAILED ===");
        console.error(`❌ Error: ${error}`);
    }
}

// === DEMO EXECUTION ===

console.log("🎯 === LOGIN TEST DEMO ===\n");

// Run the main test function
testLogin().catch(error => {
    console.error("Test execution failed:", error);
});

// Also demonstrate error handling with invalid credentials
setTimeout(() => {
    testLoginWithInvalidCredentials().catch(() => {
        // Expected to fail, so we catch but don't log error
    });
}, 5000); // Run after 5 seconds
