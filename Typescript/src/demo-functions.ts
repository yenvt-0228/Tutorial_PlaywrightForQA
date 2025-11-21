// demo-functions.ts - Demo riêng cho các functions cơ bản

import { sum, multiply, greet, delayPrint } from './functions';

export async function runFunctionsDemo(): Promise<void> {
    console.log("\n🎯 === DEMO FUNCTIONS CƠ BẢN ===");
    
    // Test function sum
    console.log("\n➕ Function sum:");
    console.log(`sum(10, 5) = ${sum(10, 5)}`);
    console.log(`sum(-3, 7) = ${sum(-3, 7)}`);
    console.log(`sum(0, 0) = ${sum(0, 0)}`);
    
    // Test arrow function multiply
    console.log("\n✖️ Arrow function multiply:");
    console.log(`multiply(6, 4) = ${multiply(6, 4)}`);
    console.log(`multiply(-2, 5) = ${multiply(-2, 5)}`);
    console.log(`multiply(0, 100) = ${multiply(0, 100)}`);
    
    // Test function greet với default parameter
    console.log("\n👋 Function greet (với default parameter):");
    greet("Anna"); // Sử dụng default role = "Guest"
    greet("John", "Admin"); // Custom role
    greet("Sarah", "Manager"); // Custom role
    greet("Mike"); // Lại dùng default role
    
    // Test async function delayPrint
    console.log("\n⏰ Async function delayPrint:");
    console.log("Bắt đầu gửi messages với delay...");
    
    try {
        // Chạy sequential (tuần tự)
        await delayPrint("✅ Message 1: Chào mừng!", 800);
        await delayPrint("✅ Message 2: Đang học TypeScript", 600);
        await delayPrint("✅ Message 3: Functions rất thú vị!", 400);
        
        console.log("🎉 Tất cả messages đã được gửi!");
        
        // Demo parallel execution
        console.log("\n🚀 Chạy parallel (đồng thời):");
        const promises = [
            delayPrint("🔵 Task A hoàn thành", 1000),
            delayPrint("🟢 Task B hoàn thành", 1200), 
            delayPrint("🟡 Task C hoàn thành", 800)
        ];
        
        await Promise.all(promises);
        console.log("✨ Tất cả tasks parallel đã hoàn thành!");
        
    } catch (error) {
        console.error("❌ Lỗi khi chạy async functions:", error);
    }
    
    // Bài tập thực hành
    console.log("\n💪 === BÀI TẬP THỰC HÀNH ===");
    console.log("🎯 Hãy thử:");
    console.log("1. Tạo function subtract(a, b) trả về hiệu");
    console.log("2. Tạo function divide(a, b) với kiểm tra chia cho 0");
    console.log("3. Tạo function formatMessage(name, message, timestamp?)");
    console.log("4. Tạo async function countdown(seconds) đếm ngược");
    
    // Ví dụ implement bài tập 1 và 2
    function subtract(a: number, b: number): number {
        return a - b;
    }
    
    function divide(a: number, b: number): number | string {
        if (b === 0) {
            return "Error: Cannot divide by zero!";
        }
        return a / b;
    }
    
    console.log("\n📝 Giải mẫu bài tập 1 & 2:");
    console.log(`subtract(15, 7) = ${subtract(15, 7)}`);
    console.log(`divide(20, 4) = ${divide(20, 4)}`);
    console.log(`divide(10, 0) = ${divide(10, 0)}`);
}
