// functions.ts - Bài tập về Functions trong TypeScript

// Function cơ bản: tính tổng
function sum(a: number, b: number): number {
    return a + b;
}

// Arrow function: tính tích
const multiply = (a: number, b: number): number => {
    return a * b;
};

// Function với default parameter
function greet(name: string, role: string = "Guest"): void {
    console.log(`Hello ${name}, your role is ${role}`);
}

// === PHẦN NÂNG CAO ===

// Async function với delay
async function delayPrint(msg: string, time: number): Promise<void> {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log(msg);
            resolve();
        }, time);
    });
}

// === DEMO VÀ TEST ===

console.log("\n=== FUNCTIONS DEMO ===");

// Test basic functions
console.log("🧮 Basic Functions:");
console.log(`sum(5, 3) = ${sum(5, 3)}`);
console.log(`multiply(4, 6) = ${multiply(4, 6)}`);

console.log("\n👋 Greet Functions:");
greet("Alice");
greet("Bob", "Admin");
greet("Charlie", "Editor");

// Test async function
console.log("\n⏰ Async Function Demo:");
console.log("Starting delayed messages...");

async function runAsyncDemo() {
    await delayPrint("Message 1: Hello after 1 second!", 1000);
    await delayPrint("Message 2: Hello after 2 seconds!", 2000);
    await delayPrint("Message 3: Hello after 0.5 seconds!", 500);
    console.log("✅ All async messages completed!");
}

// Chạy async demo
runAsyncDemo();

// === FUNCTIONS NÂNG CAO THÊM ===

// Function overloading
function calculate(operation: "add", a: number, b: number): number;
function calculate(operation: "multiply", a: number, b: number): number;
function calculate(operation: "add" | "multiply", a: number, b: number): number {
    switch (operation) {
        case "add":
            return sum(a, b);
        case "multiply":
            return multiply(a, b);
        default:
            return 0;
    }
}

// Higher-order function
function createCalculator(operation: string): (a: number, b: number) => number {
    switch (operation) {
        case "add":
            return sum;
        case "multiply":
            return multiply;
        default:
            return (_a, _b) => 0;
    }
}

// Generic function
function processArray<T>(arr: T[], processor: (item: T) => T): T[] {
    return arr.map(processor);
}

// Function với optional callback
function processNumbers(
    numbers: number[], 
    callback?: (result: number[]) => void
): number[] {
    const processed = numbers.map(n => n * 2);
    
    if (callback) {
        callback(processed);
    }
    
    return processed;
}

console.log("\n🚀 Advanced Functions:");

// Test function overloading
console.log(`calculate("add", 10, 5) = ${calculate("add", 10, 5)}`);
console.log(`calculate("multiply", 10, 5) = ${calculate("multiply", 10, 5)}`);

// Test higher-order function
const adder = createCalculator("add");
const multiplier = createCalculator("multiply");
console.log(`adder(7, 3) = ${adder(7, 3)}`);
console.log(`multiplier(7, 3) = ${multiplier(7, 3)}`);

// Test generic function
const numbers = [1, 2, 3, 4, 5];
const doubled = processArray(numbers, (n) => n * 2);
console.log(`Original: [${numbers.join(", ")}]`);
console.log(`Doubled: [${doubled.join(", ")}]`);

// Test function với callback
const testNumbers = [1, 2, 3];
const result = processNumbers(testNumbers, (processed) => {
    console.log(`Callback received: [${processed.join(", ")}]`);
});
console.log(`Final result: [${result.join(", ")}]`);

// === REST PARAMETERS VÀ SPREAD ===

// Function với rest parameters
function sumAll(...numbers: number[]): number {
    return numbers.reduce((total, num) => total + num, 0);
}

// Function với destructuring parameters
function printUserInfo({ name, age, role }: { name: string; age: number; role: string }): void {
    console.log(`User Info - Name: ${name}, Age: ${age}, Role: ${role}`);
}

console.log("\n📊 Rest Parameters & Destructuring:");
console.log(`sumAll(1, 2, 3, 4, 5) = ${sumAll(1, 2, 3, 4, 5)}`);
console.log(`sumAll(10, 20) = ${sumAll(10, 20)}`);

printUserInfo({ name: "David", age: 28, role: "Developer" });

// Export tất cả functions
export {
    sum,
    multiply,
    greet,
    delayPrint,
    calculate,
    createCalculator,
    processArray,
    processNumbers,
    sumAll,
    printUserInfo
};
