// 02-functions/functions.ts - Functions trong TypeScript

export function runFunctionExamples() {
    console.log("🔧 Học về Functions trong TypeScript:");
    
    // 1. Function cơ bản với type annotations
    function greet(name: string): string {
        return `Xin chào, ${name}!`;
    }
    
    console.log(greet("TypeScript"));
    
    // 2. Optional Parameters (Tham số tùy chọn)
    function createUser(name: string, age?: number): string {
        if (age) {
            return `User: ${name}, Age: ${age}`;
        }
        return `User: ${name}`;
    }
    
    console.log(createUser("Alice"));
    console.log(createUser("Bob", 25));
    
    // 3. Default Parameters (Tham số mặc định)
    function calculatePrice(price: number, tax: number = 0.1): number {
        return price * (1 + tax);
    }
    
    console.log(`Giá với thuế mặc định: ${calculatePrice(100)}`);
    console.log(`Giá với thuế tùy chỉnh: ${calculatePrice(100, 0.15)}`);
    
    // 4. Rest Parameters (Tham số còn lại)
    function sum(...numbers: number[]): number {
        return numbers.reduce((total, num) => total + num, 0);
    }
    
    console.log(`Tổng: ${sum(1, 2, 3, 4, 5)}`);
    
    // 5. Function Overloads (Nạp chồng hàm)
    function format(value: string): string;
    function format(value: number): string;
    function format(value: boolean): string;
    function format(value: string | number | boolean): string {
        if (typeof value === "string") {
            return `Text: ${value}`;
        } else if (typeof value === "number") {
            return `Number: ${value.toFixed(2)}`;
        } else {
            return `Boolean: ${value ? "Yes" : "No"}`;
        }
    }
    
    console.log(format("Hello"));
    console.log(format(123.456));
    console.log(format(true));
    
    // 6. Arrow Functions (Hàm mũi tên)
    const multiply = (a: number, b: number): number => a * b;
    const isEven = (n: number): boolean => n % 2 === 0;
    
    console.log(`5 * 3 = ${multiply(5, 3)}`);
    console.log(`4 is even: ${isEven(4)}`);
    
    // 7. Higher-order Functions (Hàm bậc cao)
    function processArray<T>(
        arr: T[], 
        callback: (item: T, index: number) => T
    ): T[] {
        return arr.map(callback);
    }
    
    const numbers = [1, 2, 3, 4, 5];
    const doubled = processArray(numbers, (num) => num * 2);
    console.log(`Numbers doubled: ${doubled.join(", ")}`);
    
    // 8. Function Types (Kiểu hàm)
    type MathOperation = (a: number, b: number) => number;
    
    const add: MathOperation = (a, b) => a + b;
    const subtract: MathOperation = (a, b) => a - b;
    
    function calculate(op: MathOperation, x: number, y: number): number {
        return op(x, y);
    }
    
    console.log(`Add: ${calculate(add, 10, 5)}`);
    console.log(`Subtract: ${calculate(subtract, 10, 5)}`);
    
    // 9. Async Functions (Hàm bất đồng bộ)
    async function fetchData(url: string): Promise<string> {
        // Mô phỏng API call
        return new Promise((resolve) => {
            setTimeout(() => {
                resolve(`Data từ ${url}`);
            }, 1000);
        });
    }
    
    // Sử dụng async function
    fetchData("https://api.example.com/users")
        .then(data => console.log(`Async result: ${data}`));
}

// Bài tập thực hành
export function practiceExercise2() {
    console.log("\n🏋️ Bài tập 2: Tạo functions với TypeScript");
    
    // TODO: Viết các functions sau:
    
    // 1. Function tính diện tích hình chữ nhật
    function calculateRectangleArea(width: number, height: number): number {
        return width * height;
    }
    
    // 2. Function kiểm tra số nguyên tố (optional parameter cho giới hạn kiểm tra)
    function isPrime(num: number, limit?: number): boolean {
        if (num < 2) return false;
        const checkLimit = limit || Math.sqrt(num);
        for (let i = 2; i <= checkLimit; i++) {
            if (num % i === 0) return false;
        }
        return true;
    }
    
    // 3. Function format chuỗi với nhiều tùy chọn
    function formatString(
        text: string,
        options: {
            uppercase?: boolean;
            addPrefix?: string;
            addSuffix?: string;
        } = {}
    ): string {
        let result = text;
        
        if (options.uppercase) {
            result = result.toUpperCase();
        }
        
        if (options.addPrefix) {
            result = options.addPrefix + result;
        }
        
        if (options.addSuffix) {
            result = result + options.addSuffix;
        }
        
        return result;
    }
    
    // 4. Generic function để filter mảng
    function filterArray<T>(
        array: T[], 
        predicate: (item: T) => boolean
    ): T[] {
        return array.filter(predicate);
    }
    
    // Test các functions
    console.log(`Diện tích HCN (5x3): ${calculateRectangleArea(5, 3)}`);
    console.log(`17 là số nguyên tố: ${isPrime(17)}`);
    console.log(`Format string: ${formatString("hello", { 
        uppercase: true, 
        addPrefix: ">>> ", 
        addSuffix: " <<<" 
    })}`);
    
    const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
    const evenNumbers = filterArray(numbers, n => n % 2 === 0);
    console.log(`Even numbers: ${evenNumbers.join(", ")}`);
}
