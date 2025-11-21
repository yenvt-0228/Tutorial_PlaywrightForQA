// 01-basics/types.ts - Các kiểu dữ liệu cơ bản trong TypeScript

export function runBasicExamples() {
    console.log("📝 Học các kiểu dữ liệu cơ bản:");
    
    // 1. Primitive Types (Kiểu nguyên thủy)
    let message: string = "Xin chào TypeScript!";
    let count: number = 42;
    let isActive: boolean = true;
    
    console.log(`String: ${message}`);
    console.log(`Number: ${count}`);
    console.log(`Boolean: ${isActive}`);
    
    // 2. Arrays (Mảng)
    let numbers: number[] = [1, 2, 3, 4, 5];
    let fruits: Array<string> = ["táo", "cam", "chuối"];
    
    console.log(`Numbers: ${numbers.join(", ")}`);
    console.log(`Fruits: ${fruits.join(", ")}`);
    
    // 3. Tuple (Bộ giá trị)
    let person: [string, number] = ["Nguyễn Văn A", 25];
    console.log(`Person: ${person[0]}, Age: ${person[1]}`);
    
    // 4. Enum (Liệt kê)
    enum Color {
        Red = "đỏ",
        Green = "xanh lá",
        Blue = "xanh dương"
    }
    
    let favoriteColor: Color = Color.Blue;
    console.log(`Màu yêu thích: ${favoriteColor}`);
    
    // 5. Union Types (Kiểu kết hợp)
    function printId(id: string | number) {
        console.log(`ID: ${id}`);
    }
    
    printId(101);
    printId("ABC123");
    
    // 6. Type Aliases (Đặt bí danh cho kiểu)
    type Status = "pending" | "completed" | "failed";
    
    let taskStatus: Status = "completed";
    console.log(`Task status: ${taskStatus}`);
    
    // 7. Literal Types (Kiểu chữ)
    type Direction = "up" | "down" | "left" | "right";
    
    function move(direction: Direction) {
        console.log(`Moving ${direction}`);
    }
    
    move("up");
    
    // 8. Any và Unknown
    let anything: any = "có thể là gì cũng được";
    let mystery: unknown = "không biết kiểu gì";
    
    console.log(`Any: ${anything}`);
    // Với unknown, cần kiểm tra kiểu trước khi sử dụng
    if (typeof mystery === "string") {
        console.log(`Unknown (string): ${mystery}`);
    }
}

// Bài tập thực hành
export function practiceExercise1() {
    console.log("\n🏋️ Bài tập 1: Định nghĩa các biến với kiểu phù hợp");
    
    // TODO: Định nghĩa các biến sau với kiểu TypeScript phù hợp:
    // 1. Tên của bạn
    // 2. Tuổi của bạn  
    // 3. Danh sách sở thích (mảng chuỗi)
    // 4. Trạng thái học tập: "learning" | "practicing" | "mastered"
    // 5. Thông tin liên hệ: có thể là email (string) hoặc số điện thoại (number)
    
    // Giải pháp mẫu:
    let myName: string = "Học viên TypeScript";
    let myAge: number = 20;
    let hobbies: string[] = ["đọc sách", "lập trình", "âm nhạc"];
    let studyStatus: "learning" | "practicing" | "mastered" = "learning";
    let contact: string | number = "email@example.com";
    
    console.log(`Tên: ${myName}`);
    console.log(`Tuổi: ${myAge}`);
    console.log(`Sở thích: ${hobbies.join(", ")}`);
    console.log(`Trạng thái học: ${studyStatus}`);
    console.log(`Liên hệ: ${contact}`);
}
