// TypeScript Learning Project - Entry Point
// Chào mừng đến với dự án học TypeScript!

console.log("🎉 Chào mừng bạn đến với TypeScript Learning Project!");
console.log("📚 Hãy khám phá các file trong thư mục src/ để học TypeScript");

// Import và chạy các ví dụ
import './basics'; // Import basics.ts để chạy ngay
import './functions'; // Import functions.ts để chạy ngay
import './classes'; // Import classes.ts để chạy ngay
import './thisPractice'; // Import thisPractice.ts để chạy ngay
import { runBasicExamples } from './01-basics/types';
import { runFunctionExamples } from './02-functions/functions';
import { runObjectExamples } from './03-objects/objects';
import { runTodoAppDemo } from './exercises/todo-app';

async function main() {
    console.log("\n=== 1. TypeScript Cơ Bản ===");
    runBasicExamples();
    
    console.log("\n=== 2. Functions ===");
    runFunctionExamples();
    
    console.log("\n=== 3. Objects & Interfaces ===");
    runObjectExamples();
    
    console.log("\n=== 4. Bài Tập Lớn: Todo App ===");
    runTodoAppDemo();
    
    console.log("\n✅ Hoàn thành tất cả ví dụ!");
}

main().catch(console.error);
