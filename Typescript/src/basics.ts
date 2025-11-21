// basics.ts - Bài tập cơ bản về TypeScript

// Khai báo các biến với kiểu TypeScript
let username: string = "Nguyễn Văn An";
let age: number = 25;
let isActive: boolean = true;
let roles: string[] = ["user", "editor", "viewer"];

// Khai báo object user với type annotation
let user: {
    name: string;
    email: string;
    isAdmin: boolean;
} = {
    name: "Nguyễn Văn An",
    email: "nguyenvanan@example.com",
    isAdmin: false
};

// Function kiểm tra tuổi
function checkAge(userAge: number): string {
    if (userAge >= 18) {
        return "Adult";
    } else {
        return "Under 18";
    }
}

// In ra thông tin user theo format yêu cầu
function displayUserInfo(): void {
    const ageStatus = checkAge(age);
    console.log(`User: ${user.name} (email: ${user.email}), Roles: [${roles.join(", ")}], Active: ${isActive}`);
    console.log(`Age Status: ${ageStatus}`);
}

// Chạy function để hiển thị thông tin
console.log("=== THÔNG TIN USER ===");
displayUserInfo();

// === PHẦN NÂNG CAO ===

// Interface để định nghĩa cấu trúc User rõ ràng hơn
interface User {
    name: string;
    email: string;
    isAdmin: boolean;
    age?: number; // Optional property
}

// Sử dụng interface
let userWithInterface: User = {
    name: "Trần Thị Mai",
    email: "tranthimai@example.com",
    isAdmin: true,
    age: 30
};

// Union type cho role levels
type RoleLevel = "user" | "editor" | "admin" | "super-admin";

// Function với multiple parameters và return type
function createUserProfile(
    name: string, 
    email: string, 
    userAge: number, 
    adminStatus: boolean = false
): User {
    return {
        name,
        email,
        isAdmin: adminStatus,
        age: userAge
    };
}

// Function với conditional logic nâng cao
function getUserPermissions(user: User, roles: string[]): string[] {
    const basePermissions = ["read"];
    
    if (user.isAdmin) {
        return [...basePermissions, "write", "delete", "manage-users"];
    }
    
    if (roles.includes("editor")) {
        return [...basePermissions, "write"];
    }
    
    return basePermissions;
}

// Demonstraton nâng cao
console.log("\n=== PHẦN NÂNG CAO ===");

const newUser = createUserProfile("Lê Văn Hùng", "levanhung@example.com", 22, false);
console.log(`Created user: ${newUser.name} (${newUser.email})`);
console.log(`Age check: ${checkAge(newUser.age || 0)}`);

const permissions = getUserPermissions(newUser, ["editor"]);
console.log(`Permissions: [${permissions.join(", ")}]`);

const adminPermissions = getUserPermissions(userWithInterface, roles);
console.log(`Admin permissions: [${adminPermissions.join(", ")}]`);

// Thử nghiệm với different ages
console.log("\n=== KIỂM TRA TUỔI ===");
const ages = [15, 18, 25, 17];
ages.forEach(testAge => {
    console.log(`Age ${testAge}: ${checkAge(testAge)}`);
});

// Export để có thể sử dụng từ file khác
export { 
    username, 
    age, 
    isActive, 
    roles, 
    user, 
    checkAge, 
    displayUserInfo,
    User,
    RoleLevel,
    createUserProfile,
    getUserPermissions
};
