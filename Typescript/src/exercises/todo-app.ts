// exercises/todo-app.ts - Bài tập lớn: Xây dựng ứng dụng Todo

/**
 * 🎯 BÀI TẬP LỚN: TODO APP
 * 
 * Mục tiêu: Xây dựng một ứng dụng quản lý công việc đơn giản
 * sử dụng TypeScript với đầy đủ type safety.
 */

// TODO 1: Định nghĩa interfaces và types

// Priority levels cho todo items
export type Priority = 'low' | 'medium' | 'high';

// Status của todo item
export type TodoStatus = 'pending' | 'in-progress' | 'completed';

// Interface cho todo item
export interface TodoItem {
    id: string;
    title: string;
    description?: string;
    priority: Priority;
    status: TodoStatus;
    createdAt: Date;
    updatedAt: Date;
    dueDate?: Date;
    tags: string[];
}

// Interface cho việc tạo todo mới (không cần id, dates sẽ tự động)
export interface CreateTodoItem {
    title: string;
    description?: string;
    priority: Priority;
    dueDate?: Date;
    tags?: string[];
}

// Interface cho việc update todo
export interface UpdateTodoItem {
    title?: string;
    description?: string;
    priority?: Priority;
    status?: TodoStatus;
    dueDate?: Date;
    tags?: string[];
}

// Filter options cho việc tìm kiếm
export interface TodoFilter {
    status?: TodoStatus;
    priority?: Priority;
    tag?: string;
    dueDateBefore?: Date;
    dueDateAfter?: Date;
}

// TODO 2: Implement TodoManager class

export class TodoManager {
    private todos: Map<string, TodoItem> = new Map();
    private nextId: number = 1;

    /**
     * Tạo todo mới
     */
    createTodo(todoData: CreateTodoItem): TodoItem {
        const now = new Date();
        const todo: TodoItem = {
            id: this.generateId(),
            title: todoData.title,
            description: todoData.description,
            priority: todoData.priority,
            status: 'pending',
            createdAt: now,
            updatedAt: now,
            dueDate: todoData.dueDate,
            tags: todoData.tags || []
        };

        this.todos.set(todo.id, todo);
        console.log(`✅ Created todo: "${todo.title}"`);
        return todo;
    }

    /**
     * Lấy todo theo ID
     */
    getTodo(id: string): TodoItem | undefined {
        return this.todos.get(id);
    }

    /**
     * Lấy tất cả todos
     */
    getAllTodos(): TodoItem[] {
        return Array.from(this.todos.values());
    }

    /**
     * Update todo
     */
    updateTodo(id: string, updates: UpdateTodoItem): TodoItem | null {
        const todo = this.todos.get(id);
        if (!todo) {
            console.log(`❌ Todo with id "${id}" not found`);
            return null;
        }

        const updatedTodo: TodoItem = {
            ...todo,
            ...updates,
            updatedAt: new Date()
        };

        this.todos.set(id, updatedTodo);
        console.log(`📝 Updated todo: "${updatedTodo.title}"`);
        return updatedTodo;
    }

    /**
     * Xóa todo
     */
    deleteTodo(id: string): boolean {
        const todo = this.todos.get(id);
        if (!todo) {
            console.log(`❌ Todo with id "${id}" not found`);
            return false;
        }

        this.todos.delete(id);
        console.log(`🗑️ Deleted todo: "${todo.title}"`);
        return true;
    }

    /**
     * Tìm kiếm todos theo filter
     */
    findTodos(filter: TodoFilter): TodoItem[] {
        return this.getAllTodos().filter(todo => {
            // Filter by status
            if (filter.status && todo.status !== filter.status) {
                return false;
            }

            // Filter by priority
            if (filter.priority && todo.priority !== filter.priority) {
                return false;
            }

            // Filter by tag
            if (filter.tag && !todo.tags.includes(filter.tag)) {
                return false;
            }

            // Filter by due date
            if (filter.dueDateBefore && todo.dueDate) {
                if (todo.dueDate > filter.dueDateBefore) {
                    return false;
                }
            }

            if (filter.dueDateAfter && todo.dueDate) {
                if (todo.dueDate < filter.dueDateAfter) {
                    return false;
                }
            }

            return true;
        });
    }

    /**
     * Lấy thống kê
     */
    getStatistics(): {
        total: number;
        pending: number;
        inProgress: number;
        completed: number;
        overdue: number;
    } {
        const todos = this.getAllTodos();
        const now = new Date();

        return {
            total: todos.length,
            pending: todos.filter(t => t.status === 'pending').length,
            inProgress: todos.filter(t => t.status === 'in-progress').length,
            completed: todos.filter(t => t.status === 'completed').length,
            overdue: todos.filter(t => 
                t.dueDate && t.dueDate < now && t.status !== 'completed'
            ).length
        };
    }

    /**
     * Đánh dấu todo hoàn thành
     */
    completeTodo(id: string): TodoItem | null {
        return this.updateTodo(id, { status: 'completed' });
    }

    /**
     * Thêm tag vào todo
     */
    addTag(id: string, tag: string): TodoItem | null {
        const todo = this.getTodo(id);
        if (!todo) {
            return null;
        }

        if (!todo.tags.includes(tag)) {
            const updatedTags = [...todo.tags, tag];
            return this.updateTodo(id, { tags: updatedTags });
        }

        return todo;
    }

    /**
     * Xóa tag khỏi todo
     */
    removeTag(id: string, tag: string): TodoItem | null {
        const todo = this.getTodo(id);
        if (!todo) {
            return null;
        }

        const updatedTags = todo.tags.filter(t => t !== tag);
        return this.updateTodo(id, { tags: updatedTags });
    }

    private generateId(): string {
        return `todo-${this.nextId++}`;
    }
}

// TODO 3: Demo và test functions

export function runTodoAppDemo() {
    console.log("\n🎯 === TODO APP DEMO ===");
    
    const todoManager = new TodoManager();

    // Tạo một số todos mẫu
    console.log("\n📝 Tạo todos mẫu:");
    
    const todo1 = todoManager.createTodo({
        title: "Học TypeScript",
        description: "Hoàn thành khóa học TypeScript cơ bản",
        priority: "high",
        dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 ngày nữa
        tags: ["learning", "programming"]
    });

    const todo2 = todoManager.createTodo({
        title: "Viết báo cáo",
        description: "Báo cáo tiến độ dự án tháng này",
        priority: "medium",
        dueDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000), // 3 ngày nữa
        tags: ["work", "report"]
    });

    const todo3 = todoManager.createTodo({
        title: "Đi chợ",
        priority: "low",
        tags: ["personal", "shopping"]
    });

    // Update trạng thái
    console.log("\n📝 Update trạng thái:");
    todoManager.updateTodo(todo2.id, { status: "in-progress" });
    todoManager.completeTodo(todo3.id);

    // Thêm tags
    console.log("\n🏷️ Thêm tags:");
    todoManager.addTag(todo1.id, "important");

    // Tìm kiếm todos
    console.log("\n🔍 Tìm kiếm todos:");
    const highPriorityTodos = todoManager.findTodos({ priority: "high" });
    console.log(`Found ${highPriorityTodos.length} high priority todos`);

    const workTodos = todoManager.findTodos({ tag: "work" });
    console.log(`Found ${workTodos.length} work-related todos`);

    // Hiển thị thống kê
    console.log("\n📊 Thống kê:");
    const stats = todoManager.getStatistics();
    console.log(`Total: ${stats.total}`);
    console.log(`Pending: ${stats.pending}`);
    console.log(`In Progress: ${stats.inProgress}`);
    console.log(`Completed: ${stats.completed}`);
    console.log(`Overdue: ${stats.overdue}`);

    // Hiển thị tất cả todos
    console.log("\n📋 Danh sách todos:");
    todoManager.getAllTodos().forEach(todo => {
        const dueInfo = todo.dueDate ? ` (Due: ${todo.dueDate.toLocaleDateString()})` : '';
        const tagsInfo = todo.tags.length > 0 ? ` [${todo.tags.join(', ')}]` : '';
        console.log(`${getStatusIcon(todo.status)} ${todo.title} - ${todo.priority}${dueInfo}${tagsInfo}`);
    });

    console.log("\n✅ Todo App Demo hoàn thành!");
}

// Helper function để hiển thị icon status
function getStatusIcon(status: TodoStatus): string {
    switch (status) {
        case 'pending': return '⏳';
        case 'in-progress': return '🔄';
        case 'completed': return '✅';
        default: return '❓';
    }
}

// TODO 4: Bài tập thực hành cho học viên

export function practiceExercises() {
    console.log("\n🏋️ === BÀI TẬP THỰC HÀNH ===");
    console.log("Hãy thực hiện các bài tập sau:");
    console.log("1. Thêm method để bulk update nhiều todos cùng lúc");
    console.log("2. Thêm method để sort todos theo priority hoặc due date");
    console.log("3. Thêm method để export todos ra JSON");
    console.log("4. Thêm method để import todos từ JSON");
    console.log("5. Thêm validation cho dữ liệu đầu vào");
    console.log("6. Thêm method để tìm todos duplicated (cùng title)");
    console.log("7. Thêm method để archive các todos đã completed > 30 ngày");
    
    // Khởi tạo TodoManager để học viên thực hành
    // const todoManager = new TodoManager();
    
    // TODO: Học viên thực hiện các bài tập ở đây
    console.log("💡 Tạo instance TodoManager và thực hành các methods!");
    
    console.log("\n📚 Hướng dẫn:");
    console.log("- Mở file này trong VS Code");
    console.log("- Implement các methods được đề xuất");
    console.log("- Sử dụng TypeScript type safety");
    console.log("- Test các methods với dữ liệu mẫu");
}
