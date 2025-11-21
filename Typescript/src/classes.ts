// classes.ts - Bài tập về Classes và Interfaces trong TypeScript

// Interface IUser định nghĩa cấu trúc
interface IUser {
    name: string;
    email: string;
    isAdmin: boolean;
}

// Class User implements interface IUser
class User implements IUser {
    name: string;
    email: string;
    isAdmin: boolean;

    // Constructor nhận các giá trị
    constructor(name: string, email: string, isAdmin: boolean = false) {
        this.name = name;
        this.email = email;
        this.isAdmin = isAdmin;
    }

    // Method getInfo trả về thông tin user
    getInfo(): string {
        return `User: ${this.name}, Email: ${this.email}, Admin: ${this.isAdmin}`;
    }
}

// === PHẦN NÂNG CAO ===

// Class AdminUser kế thừa từ User
class AdminUser extends User {
    private deletedUsers: User[] = [];

    // Constructor gọi constructor của class cha
    constructor(name: string, email: string) {
        super(name, email, true); // Admin luôn có isAdmin = true
    }

    // Method deleteUser 
    deleteUser(user: User): void {
        if (user === this) {
            console.log("❌ Cannot delete yourself!");
            return;
        }

        if (user.isAdmin) {
            console.log(`❌ Cannot delete admin user: ${user.name}`);
            return;
        }

        this.deletedUsers.push(user);
        console.log(`🗑️ Admin ${this.name} deleted user: ${user.name}`);
    }

    // Override getInfo để thêm thông tin admin
    getInfo(): string {
        return `${super.getInfo()} [ADMIN] - Deleted users: ${this.deletedUsers.length}`;
    }

    // Method để xem danh sách users đã xóa
    getDeletedUsers(): User[] {
        return [...this.deletedUsers]; // Return copy để protect internal array
    }
}

// === DEMO VÀ TEST ===

console.log("\n🏗️ === CLASSES & INTERFACES DEMO ===");

// Tạo instance User thường
const user1 = new User("Nguyễn Văn A", "nguyenvana@email.com", false);
const user2 = new User("Trần Thị B", "tranthib@email.com", false);

// Tạo instance AdminUser
const admin1 = new AdminUser("Lê Quản Trị", "admin@email.com");
const admin2 = new AdminUser("Phạm Super Admin", "superadmin@email.com");

console.log("\n👥 Thông tin các users:");
console.log(user1.getInfo());
console.log(user2.getInfo());
console.log(admin1.getInfo());
console.log(admin2.getInfo());

// Test method deleteUser
console.log("\n🗑️ Test delete users:");
admin1.deleteUser(user1); // Should work
admin1.deleteUser(user2); // Should work  
admin1.deleteUser(admin2); // Should fail - cannot delete admin
admin1.deleteUser(admin1); // Should fail - cannot delete self

// Tạo mảng users gồm User và AdminUser
const users: User[] = [user1, user2, admin1, admin2];

console.log("\n📋 Duyệt mảng users:");
users.forEach((user, index) => {
    console.log(`${index + 1}. ${user.getInfo()}`);
});

// === TÍNH NĂNG NÂNG CAO THÊM ===

// Abstract class để demo inheritance nâng cao
abstract class BaseUser {
    protected id: string;
    protected createdAt: Date;

    constructor(public name: string, public email: string) {
        this.id = this.generateId();
        this.createdAt = new Date();
    }

    private generateId(): string {
        return `user_${Math.random().toString(36).substr(2, 9)}`;
    }

    // Abstract method - phải được implement bởi class con
    abstract getRole(): string;

    // Concrete method có thể được sử dụng bởi class con
    getBasicInfo(): string {
        return `ID: ${this.id}, Name: ${this.name}, Created: ${this.createdAt.toLocaleDateString()}`;
    }
}

// Class kế thừa từ abstract class
class RegularUser extends BaseUser {
    private permissions: string[] = ['read'];

    constructor(name: string, email: string) {
        super(name, email);
    }

    getRole(): string {
        return "Regular User";
    }

    getPermissions(): string[] {
        return [...this.permissions];
    }

    addPermission(permission: string): void {
        if (!this.permissions.includes(permission)) {
            this.permissions.push(permission);
            console.log(`✅ Added permission '${permission}' to ${this.name}`);
        }
    }
}

class SuperAdmin extends BaseUser {
    private readonly maxUsers: number = 1000;

    constructor(name: string, email: string) {
        super(name, email);
    }

    getRole(): string {
        return "Super Administrator";
    }

    getMaxUsers(): number {
        return this.maxUsers;
    }
}

// Generic class để làm việc với repository pattern
class Repository<T extends BaseUser> {
    private items: T[] = [];

    add(item: T): void {
        this.items.push(item);
        console.log(`📝 Added ${item.getRole()}: ${item.name}`);
    }

    findByName(name: string): T | undefined {
        return this.items.find(item => item.name === name);
    }

    getAll(): T[] {
        return [...this.items];
    }

    count(): number {
        return this.items.length;
    }
}

console.log("\n🚀 === ADVANCED CLASSES DEMO ===");

// Test abstract classes
const regularUser = new RegularUser("Người Dùng Thường", "regular@email.com");
const superAdmin = new SuperAdmin("Siêu Quản Trị", "super@email.com");

console.log("\n📊 Abstract class demo:");
console.log(`${regularUser.getRole()}: ${regularUser.getBasicInfo()}`);
console.log(`${superAdmin.getRole()}: ${superAdmin.getBasicInfo()}`);

// Test permissions
regularUser.addPermission("write");
regularUser.addPermission("delete");
console.log(`Permissions: [${regularUser.getPermissions().join(", ")}]`);

// Test generic repository
const userRepo = new Repository<BaseUser>();
userRepo.add(regularUser);
userRepo.add(superAdmin);

console.log(`\n📚 Repository contains ${userRepo.count()} users`);
const foundUser = userRepo.findByName("Người Dùng Thường");
console.log(`Found user: ${foundUser?.getRole()} - ${foundUser?.name}`);

// === BÀI TẬP THỰC HÀNH ===

console.log("\n💪 === BÀI TẬP THỰC HÀNH ===");
console.log("🎯 Hãy thử tạo:");
console.log("1. Class Employee extends User với salary property");
console.log("2. Class Manager extends Employee với team: Employee[]");
console.log("3. Method calculateTotalSalary() trong Manager");
console.log("4. Class Company quản lý tất cả employees và managers");

// Ví dụ implement Employee
class Employee extends User {
    constructor(
        name: string, 
        email: string, 
        public salary: number,
        public department: string = "General"
    ) {
        super(name, email, false);
    }

    getInfo(): string {
        return `${super.getInfo()}, Salary: $${this.salary}, Dept: ${this.department}`;
    }

    getSalaryInfo(): string {
        return `${this.name}: $${this.salary.toLocaleString()}`;
    }
}

// Test Employee
const employee1 = new Employee("Nhân Viên A", "nhanviena@company.com", 50000, "IT");
const employee2 = new Employee("Nhân Viên B", "nhanvienb@company.com", 45000, "Marketing");

console.log("\n👔 Employee demo:");
console.log(employee1.getInfo());
console.log(employee1.getSalaryInfo());
console.log(employee2.getSalaryInfo());

// Export các classes và interfaces
export { 
    IUser, 
    User, 
    AdminUser, 
    BaseUser, 
    RegularUser, 
    SuperAdmin, 
    Repository,
    Employee
};