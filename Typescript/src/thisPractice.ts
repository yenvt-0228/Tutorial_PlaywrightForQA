// thisPractice.ts - Thực hành sử dụng 'this' trong Class

/**
 * Class Counter để thực hành việc sử dụng 'this'
 */
class Counter {
    // Thuộc tính count với giá trị mặc định = 0
    private count: number = 0;

    /**
     * Method increment - tăng count lên 1
     */
    increment(): void {
        this.count = this.count + 1; // Sử dụng 'this' để truy cập thuộc tính count
        console.log(`Count is now: ${this.count}`);
    }

    /**
     * Method reset - đưa count về 0
     */
    reset(): void {
        this.count = 0; // Sử dụng 'this' để reset thuộc tính count
        console.log("Counter reset");
    }

    /**
     * Method để lấy giá trị count hiện tại
     */
    getCurrentCount(): number {
        return this.count; // Sử dụng 'this' để truy cập thuộc tính
    }

    /**
     * Method để hiển thị trạng thái hiện tại
     */
    showStatus(): void {
        console.log(`📊 Current counter status: ${this.count}`);
    }
}

// === DEMO VÀ TEST ===

console.log("🔢 === THIS PRACTICE - COUNTER CLASS ===\n");

// Tạo instance của Counter
const counter = new Counter();

console.log("📱 Tạo counter instance mới:");
counter.showStatus();

console.log("\n🔄 Thực hiện các operations:");

// Gọi increment() liên tiếp
console.log("\n1. Gọi counter.increment():");
counter.increment();

console.log("\n2. Gọi counter.increment() lần thứ 2:");
counter.increment();

console.log("\n3. Gọi counter.reset():");
counter.reset();

// Kiểm tra lại trạng thái
console.log("\n📊 Trạng thái cuối cùng:");
counter.showStatus();
console.log(`Giá trị count thông qua getCurrentCount(): ${counter.getCurrentCount()}`);

// === DEMO NÂNG CAO - MULTIPLE INSTANCES ===

console.log("\n\n🚀 === DEMO NÂNG CAO - MULTIPLE COUNTERS ===");

// Tạo nhiều instance để thấy rõ 'this' hoạt động độc lập
const counter1 = new Counter();
const counter2 = new Counter();

console.log("\n🔢 Tạo 2 counter riêng biệt:");
console.log("Counter 1:");
counter1.showStatus();
console.log("Counter 2:");
counter2.showStatus();

console.log("\n🔄 Thao tác trên Counter 1:");
counter1.increment();
counter1.increment();
counter1.increment();

console.log("\n🔄 Thao tác trên Counter 2:");
counter2.increment();

console.log("\n📊 So sánh trạng thái 2 counters:");
console.log("Counter 1:");
counter1.showStatus();
console.log("Counter 2:");
counter2.showStatus();

console.log("\n🔄 Reset Counter 1:");
counter1.reset();

console.log("\n📊 Trạng thái cuối cùng:");
console.log("Counter 1:");
counter1.showStatus();
console.log("Counter 2:");
counter2.showStatus();

// === ADVANCED THIS EXAMPLES ===

/**
 * Class AdvancedCounter với nhiều method sử dụng 'this'
 */
class AdvancedCounter {
    private count: number;
    private name: string;
    private step: number;

    constructor(name: string = "Counter", initialValue: number = 0, step: number = 1) {
        this.count = initialValue;
        this.name = name;
        this.step = step;
        console.log(`🏗️ Created ${this.name} with initial value: ${this.count}, step: ${this.step}`);
    }

    /**
     * Increment by step value
     */
    increment(): this {  // Return 'this' để có thể chain methods
        this.count += this.step;
        console.log(`⬆️ ${this.name}: Count is now: ${this.count} (+${this.step})`);
        return this; // Return 'this' cho method chaining
    }

    /**
     * Decrement by step value
     */
    decrement(): this {
        this.count -= this.step;
        console.log(`⬇️ ${this.name}: Count is now: ${this.count} (-${this.step})`);
        return this; // Return 'this' cho method chaining
    }

    /**
     * Reset counter
     */
    reset(): this {
        this.count = 0;
        console.log(`🔄 ${this.name}: Counter reset`);
        return this; // Return 'this' cho method chaining
    }

    /**
     * Set custom step
     */
    setStep(newStep: number): this {
        this.step = newStep;
        console.log(`⚙️ ${this.name}: Step changed to: ${this.step}`);
        return this; // Return 'this' cho method chaining
    }

    /**
     * Show detailed status
     */
    showDetailedStatus(): this {
        console.log(`📋 ${this.name} Status - Count: ${this.count}, Step: ${this.step}`);
        return this; // Return 'this' cho method chaining
    }
}

console.log("\n\n🎯 === ADVANCED THIS - METHOD CHAINING ===");

// Demo method chaining với 'this'
const advancedCounter = new AdvancedCounter("MyAdvancedCounter", 10, 2);

console.log("\n⛓️ Method chaining với 'this':");
advancedCounter
    .showDetailedStatus()
    .increment()
    .increment()
    .setStep(5)
    .increment()
    .decrement()
    .showDetailedStatus()
    .reset()
    .showDetailedStatus();

// === THIS CONTEXT DEMO ===

console.log("\n\n🎭 === THIS CONTEXT DEMO ===");

class ContextDemo {
    private message: string = "Hello from ContextDemo";

    // Regular method - 'this' points to instance
    regularMethod(): void {
        console.log(`Regular method - this.message: ${this.message}`);
    }

    // Arrow function - 'this' is lexically bound
    arrowMethod = (): void => {
        console.log(`Arrow method - this.message: ${this.message}`);
    }

    // Method that uses callback
    useCallback(callback: () => void): void {
        console.log("Calling callback:");
        callback();
    }
}

const contextDemo = new ContextDemo();

console.log("\n🔍 Testing 'this' context:");
contextDemo.regularMethod();
contextDemo.arrowMethod();

console.log("\n🔗 Testing 'this' with callbacks:");
// Regular method loses 'this' context when used as callback
// contextDemo.useCallback(contextDemo.regularMethod); // This would cause error

// Arrow function maintains 'this' context
contextDemo.useCallback(contextDemo.arrowMethod);

console.log("\n✅ THIS Practice completed!");

// Export classes để có thể sử dụng từ file khác
export { Counter, AdvancedCounter, ContextDemo };
