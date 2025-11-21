// 03-objects/objects.ts - Objects và Interfaces trong TypeScript

// 1. Interface cơ bản
interface User {
    id: number;
    name: string;
    email: string;
    age?: number; // Optional property
}

// 2. Interface với methods
interface Calculator {
    add(a: number, b: number): number;
    subtract(a: number, b: number): number;
}

// 3. Interface inheritance (Kế thừa)
interface Student extends User {
    studentId: string;
    courses: string[];
}

// 4. Type vs Interface
type Point = {
    x: number;
    y: number;
};

type Circle = Point & {
    radius: number;
};

export function runObjectExamples() {
    console.log("🏗️ Học về Objects và Interfaces:");
    
    // Sử dụng Interface
    const user: User = {
        id: 1,
        name: "Nguyễn Văn A",
        email: "nguyenvana@email.com",
        age: 25
    };
    
    console.log(`User: ${user.name} (${user.email})`);
    
    // Object với methods
    const calculator: Calculator = {
        add: (a, b) => a + b,
        subtract: (a, b) => a - b
    };
    
    console.log(`Calculator: 10 + 5 = ${calculator.add(10, 5)}`);
    
    // Kế thừa Interface
    const student: Student = {
        id: 2,
        name: "Trần Thị B",
        email: "tranthib@email.com",
        age: 20,
        studentId: "SV001",
        courses: ["TypeScript", "React", "Node.js"]
    };
    
    console.log(`Student: ${student.name}, Courses: ${student.courses.join(", ")}`);
    
    // Type intersection
    const circle: Circle = {
        x: 10,
        y: 20,
        radius: 5
    };
    
    console.log(`Circle at (${circle.x}, ${circle.y}) with radius ${circle.radius}`);
    
    // Object destructuring với types
    function displayUser({ name, email, age = 0 }: User): void {
        console.log(`Display: ${name} (${email}) - Age: ${age}`);
    }
    
    displayUser(user);
    
    // Index Signatures
    interface Dictionary {
        [key: string]: string;
    }
    
    const translations: Dictionary = {
        "hello": "xin chào",
        "goodbye": "tạm biệt",
        "thank you": "cảm ơn"
    };
    
    console.log(`Translation: hello = ${translations["hello"]}`);
    
    // Readonly properties
    interface Config {
        readonly apiUrl: string;
        readonly timeout: number;
    }
    
    const config: Config = {
        apiUrl: "https://api.example.com",
        timeout: 5000
    };
    
    console.log(`Config: ${config.apiUrl} (timeout: ${config.timeout}ms)`);
    
    // Generic interfaces
    interface Repository<T> {
        items: T[];
        add(item: T): void;
        findById(id: number): T | undefined;
    }
    
    class UserRepository implements Repository<User> {
        items: User[] = [];
        
        add(user: User): void {
            this.items.push(user);
        }
        
        findById(id: number): User | undefined {
            return this.items.find(user => user.id === id);
        }
    }
    
    const userRepo = new UserRepository();
    userRepo.add(user);
    userRepo.add(student);
    
    const foundUser = userRepo.findById(1);
    console.log(`Found user: ${foundUser?.name}`);
    
    // Utility Types
    type PartialUser = Partial<User>; // Tất cả properties thành optional
    // type RequiredUser = Required<User>; // Tất cả properties thành required
    type UserEmail = Pick<User, 'email'>; // Chỉ lấy property email
    // type UserWithoutId = Omit<User, 'id'>; // Loại bỏ property id
    
    const partialUser: PartialUser = {
        name: "Partial User"
    };
    
    const userEmail: UserEmail = {
        email: "user@email.com"
    };
    
    console.log(`Partial user: ${partialUser.name || "No name"}`);
    console.log(`User email: ${userEmail.email}`);
}

// Classes trong TypeScript
export class Product {
    private _id: number;
    protected name: string;
    public price: number;
    
    constructor(id: number, name: string, price: number) {
        this._id = id;
        this.name = name;
        this.price = price;
    }
    
    // Getter
    get id(): number {
        return this._id;
    }
    
    // Method
    getDisplayName(): string {
        return `Product: ${this.name}`;
    }
    
    // Static method
    static compareByPrice(a: Product, b: Product): number {
        return a.price - b.price;
    }
}

// Abstract class
export abstract class Animal {
    abstract makeSound(): string;
    
    move(): string {
        return "Moving...";
    }
}

export class Dog extends Animal {
    makeSound(): string {
        return "Woof! Woof!";
    }
}

// Bài tập thực hành
export function practiceExercise3() {
    console.log("\n🏋️ Bài tập 3: Objects, Interfaces và Classes");
    
    // TODO: Tạo interface và class cho một ứng dụng quản lý thư viện
    
    // Interface cho sách
    interface Book {
        isbn: string;
        title: string;
        author: string;
        publishYear: number;
        pages?: number;
        isAvailable?: boolean;
    }
    
    // Interface cho thành viên thư viện
    interface Member {
        id: string;
        name: string;
        email: string;
        joinDate: Date;
        borrowedBooks: string[]; // ISBNs
    }
    
    // Class quản lý thư viện
    class Library {
        private books: Map<string, Book> = new Map();
        private members: Map<string, Member> = new Map();
        
        addBook(book: Book): void {
            this.books.set(book.isbn, { ...book, isAvailable: true });
            console.log(`Added book: ${book.title}`);
        }
        
        addMember(member: Omit<Member, 'borrowedBooks'>): void {
            const newMember: Member = {
                ...member,
                borrowedBooks: []
            };
            this.members.set(member.id, newMember);
            console.log(`Added member: ${member.name}`);
        }
        
        borrowBook(memberId: string, isbn: string): boolean {
            const member = this.members.get(memberId);
            const book = this.books.get(isbn);
            
            if (!member) {
                console.log("Member not found!");
                return false;
            }
            
            if (!book || !book.isAvailable) {
                console.log("Book not available!");
                return false;
            }
            
            book.isAvailable = false;
            member.borrowedBooks.push(isbn);
            console.log(`${member.name} borrowed "${book.title}"`);
            return true;
        }
        
        returnBook(memberId: string, isbn: string): boolean {
            const member = this.members.get(memberId);
            const book = this.books.get(isbn);
            
            if (!member || !book) {
                console.log("Member or book not found!");
                return false;
            }
            
            const bookIndex = member.borrowedBooks.indexOf(isbn);
            if (bookIndex === -1) {
                console.log("Member hasn't borrowed this book!");
                return false;
            }
            
            book.isAvailable = true;
            member.borrowedBooks.splice(bookIndex, 1);
            console.log(`${member.name} returned "${book.title}"`);
            return true;
        }
        
        getAvailableBooks(): Book[] {
            return Array.from(this.books.values()).filter(book => book.isAvailable);
        }
    }
    
    // Test thư viện
    const library = new Library();
    
    // Thêm sách
    library.addBook({
        isbn: "978-0123456789",
        title: "TypeScript Handbook",
        author: "Microsoft",
        publishYear: 2023,
        pages: 300
    });
    
    library.addBook({
        isbn: "978-0987654321",
        title: "JavaScript: The Good Parts",
        author: "Douglas Crockford",
        publishYear: 2008,
        pages: 176
    });
    
    // Thêm thành viên
    library.addMember({
        id: "M001",
        name: "Nguyễn Văn A",
        email: "nguyenvana@email.com",
        joinDate: new Date("2023-01-15")
    });
    
    // Mượn và trả sách
    library.borrowBook("M001", "978-0123456789");
    console.log(`Available books: ${library.getAvailableBooks().length}`);
    
    library.returnBook("M001", "978-0123456789");
    console.log(`Available books after return: ${library.getAvailableBooks().length}`);
    
    // Test Product class
    const product1 = new Product(1, "Laptop", 1000);
    const product2 = new Product(2, "Mouse", 25);
    
    console.log(`${product1.getDisplayName()} - $${product1.price}`);
    console.log(`Price comparison: ${Product.compareByPrice(product1, product2)}`);
    
    // Test Animal classes
    const dog = new Dog();
    console.log(`Dog says: ${dog.makeSound()}`);
    console.log(`Dog action: ${dog.move()}`);
}
