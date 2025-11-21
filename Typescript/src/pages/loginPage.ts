// loginPage.ts - Page Object Pattern for Login Page

export class LoginPage {
    private url: string = "https://example.com/login";
    private usernameSelector: string = "#username";
    private passwordSelector: string = "#password";
    private loginButtonSelector: string = "#loginButton";

    /**
     * Navigate to login page
     */
    async gotoLoginPage(): Promise<void> {
        console.log(`🌐 Navigating to login page: ${this.url}`);
        
        // Simulate page navigation delay
        return new Promise((resolve) => {
            setTimeout(() => {
                console.log("✅ Login page loaded successfully");
                resolve();
            }, 1000);
        });
    }

    /**
     * Perform login with username and password
     */
    async login(username: string, password: string): Promise<void> {
        console.log(`🔐 Attempting to login with username: ${username}`);
        
        // Simulate filling username
        await this.fillField(this.usernameSelector, username);
        
        // Simulate filling password  
        await this.fillField(this.passwordSelector, password, true);
        
        // Simulate clicking login button
        await this.clickElement(this.loginButtonSelector);
        
        // Simulate login processing time
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                if (username === "admin" && password === "123456") {
                    console.log("✅ Login successful! Redirecting to dashboard...");
                    resolve();
                } else {
                    console.log("❌ Login failed: Invalid credentials");
                    reject(new Error("Invalid username or password"));
                }
            }, 1500);
        });
    }

    /**
     * Helper method to simulate filling a form field
     */
    private async fillField(selector: string, value: string, isPassword: boolean = false): Promise<void> {
        const displayValue = isPassword ? "*".repeat(value.length) : value;
        console.log(`📝 Filling field ${selector} with: ${displayValue}`);
        
        return new Promise((resolve) => {
            setTimeout(() => {
                resolve();
            }, 300);
        });
    }

    /**
     * Helper method to simulate clicking an element
     */
    private async clickElement(selector: string): Promise<void> {
        console.log(`👆 Clicking element: ${selector}`);
        
        return new Promise((resolve) => {
            setTimeout(() => {
                resolve();
            }, 500);
        });
    }

    /**
     * Get current page URL (for verification)
     */
    getCurrentUrl(): string {
        return this.url;
    }

    /**
     * Check if login form is visible
     */
    async isLoginFormVisible(): Promise<boolean> {
        console.log("👀 Checking if login form is visible...");
        
        return new Promise((resolve) => {
            setTimeout(() => {
                console.log("✅ Login form is visible");
                resolve(true);
            }, 500);
        });
    }
}
