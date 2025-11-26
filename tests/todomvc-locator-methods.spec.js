const { test, expect } = require('@playwright/test');

test.describe('Todo MVC - Áp dụng page.locator() nâng cao', () => {
  const todoURL = 'https://demo.playwright.dev/todomvc';

  test.beforeEach(async ({ page }) => {
    await page.goto(todoURL);
  });

  test('Thêm, tick, kiểm tra và xóa tasks sử dụng locator methods', async ({ page }) => {
    const newTodoInput = page.locator('.new-todo');
    
    // Thêm 3 công việc: Task A, Task B, Task C
    await newTodoInput.fill('Task A');
    await newTodoInput.press('Enter');
    
    await newTodoInput.fill('Task B');
    await newTodoInput.press('Enter');
    
    await newTodoInput.fill('Task C');
    await newTodoInput.press('Enter');

    // Kiểm tra đã thêm 3 tasks
    const todoItems = page.locator('.todo-list li');
    await expect(todoItems).toHaveCount(3);

    // Tick chọn công việc thứ 2 (Task B) - dùng .nth(1)
    await todoItems.nth(1).locator('.toggle').check();
    
    // Kiểm tra task thứ 2 đã được completed
    await expect(todoItems.nth(1)).toHaveClass(/completed/);

    // Kiểm tra task đầu tiên là Task A - dùng .first()
    const firstTask = todoItems.first();
    await expect(firstTask.locator('label')).toHaveText('Task A');
    
    // Kiểm tra task đầu tiên chưa completed
    await expect(firstTask).not.toHaveClass(/completed/);

    // Dùng .filter() để chọn task có nội dung "Task C" và xóa nó
    const taskCItem = todoItems.filter({ hasText: 'Task C' });
    
    // Hover vào task C để hiển thị nút delete
    await taskCItem.hover();
    
    // Click nút delete (destroy button)
    await taskCItem.locator('.destroy').click();

    // Kiểm tra còn lại 2 tasks
    await expect(todoItems).toHaveCount(2);
    
    // Kiểm tra Task C đã bị xóa
    await expect(page.locator('.todo-list li').filter({ hasText: 'Task C' })).toHaveCount(0);
  });

  test('Sử dụng .first() để kiểm tra task đầu tiên', async ({ page }) => {
    const newTodoInput = page.locator('.new-todo');
    
    // Thêm tasks
    await newTodoInput.fill('First Task');
    await newTodoInput.press('Enter');
    await newTodoInput.fill('Second Task');
    await newTodoInput.press('Enter');

    const todoItems = page.locator('.todo-list li');
    
    // Sử dụng .first() để lấy task đầu tiên
    const firstTask = todoItems.first();
    await expect(firstTask.locator('label')).toHaveText('First Task');
    
    // Tick task đầu tiên
    await firstTask.locator('.toggle').check();
    await expect(firstTask).toHaveClass(/completed/);
  });

  test('Sử dụng .nth() để chọn task theo index', async ({ page }) => {
    const newTodoInput = page.locator('.new-todo');
    const tasks = ['Task 1', 'Task 2', 'Task 3', 'Task 4', 'Task 5'];
    
    // Thêm 5 tasks
    for (const task of tasks) {
      await newTodoInput.fill(task);
      await newTodoInput.press('Enter');
    }

    const todoItems = page.locator('.todo-list li');
    
    // Kiểm tra task thứ 1 (index 0)
    await expect(todoItems.nth(0).locator('label')).toHaveText('Task 1');
    
    // Kiểm tra task thứ 3 (index 2)
    await expect(todoItems.nth(2).locator('label')).toHaveText('Task 3');
    
    // Kiểm tra task cuối cùng (index 4)
    await expect(todoItems.nth(4).locator('label')).toHaveText('Task 5');
    
    // Tick task thứ 2 và 4
    await todoItems.nth(1).locator('.toggle').check();
    await todoItems.nth(3).locator('.toggle').check();
    
    // Kiểm tra
    await expect(todoItems.nth(1)).toHaveClass(/completed/);
    await expect(todoItems.nth(3)).toHaveClass(/completed/);
  });

  test('Sử dụng .filter() để tìm và thao tác với tasks cụ thể', async ({ page }) => {
    const newTodoInput = page.locator('.new-todo');
    
    // Thêm tasks
    await newTodoInput.fill('Buy groceries');
    await newTodoInput.press('Enter');
    await newTodoInput.fill('Walk the dog');
    await newTodoInput.press('Enter');
    await newTodoInput.fill('Read a book');
    await newTodoInput.press('Enter');

    const todoItems = page.locator('.todo-list li');
    
    // Sử dụng .filter() để tìm task chứa "dog"
    const dogTask = todoItems.filter({ hasText: 'dog' });
    await expect(dogTask).toHaveCount(1);
    await expect(dogTask.locator('label')).toHaveText('Walk the dog');
    
    // Tick task có chứa "dog"
    await dogTask.locator('.toggle').check();
    await expect(dogTask).toHaveClass(/completed/);
    
    // Tìm và xóa task có chứa "groceries"
    const groceriesTask = todoItems.filter({ hasText: 'groceries' });
    await groceriesTask.hover();
    await groceriesTask.locator('.destroy').click();
    
    // Kiểm tra còn lại 2 tasks
    await expect(todoItems).toHaveCount(2);
  });

  test('Kết hợp các methods: .first(), .nth(), .filter()', async ({ page }) => {
    const newTodoInput = page.locator('.new-todo');
    
    // Thêm tasks
    const tasks = ['Morning Exercise', 'Breakfast', 'Work', 'Lunch', 'Meeting'];
    for (const task of tasks) {
      await newTodoInput.fill(task);
      await newTodoInput.press('Enter');
    }

    const todoItems = page.locator('.todo-list li');
    
    // Sử dụng .first() - kiểm tra task đầu tiên
    await expect(todoItems.first().locator('label')).toHaveText('Morning Exercise');
    
    // Sử dụng .nth() - tick task thứ 3 (index 2)
    await todoItems.nth(2).locator('.toggle').check();
    await expect(todoItems.nth(2)).toHaveClass(/completed/);
    
    // Sử dụng .filter() - tìm task có chứa "Lunch"
    const lunchTask = todoItems.filter({ hasText: 'Lunch' });
    await lunchTask.locator('.toggle').check();
    
    // Kiểm tra số lượng completed tasks
    const completedTasks = todoItems.filter({ hasText: /.*/ }).filter({ has: page.locator('.toggle:checked') });
    await expect(completedTasks).toHaveCount(2);
    
    // Xóa task đầu tiên
    await todoItems.first().hover();
    await todoItems.first().locator('.destroy').click();
    
    // Kiểm tra còn 4 tasks
    await expect(todoItems).toHaveCount(4);
    
    // Kiểm tra task đầu tiên bây giờ là "Breakfast"
    await expect(todoItems.first().locator('label')).toHaveText('Breakfast');
  });

  test('Filter tasks theo trạng thái completed', async ({ page }) => {
    const newTodoInput = page.locator('.new-todo');
    
    // Thêm 4 tasks
    await newTodoInput.fill('Task 1');
    await newTodoInput.press('Enter');
    await newTodoInput.fill('Task 2');
    await newTodoInput.press('Enter');
    await newTodoInput.fill('Task 3');
    await newTodoInput.press('Enter');
    await newTodoInput.fill('Task 4');
    await newTodoInput.press('Enter');

    const todoItems = page.locator('.todo-list li');
    
    // Tick task 2 và task 4
    await todoItems.nth(1).locator('.toggle').check();
    await todoItems.nth(3).locator('.toggle').check();
    
    // Filter các completed tasks
    const completedTasks = todoItems.filter({ hasClass: 'completed' });
    await expect(completedTasks).toHaveCount(2);
    
    // Filter các active tasks (chưa completed)
    const activeTasks = todoItems.filter({ hasNotClass: 'completed' });
    await expect(activeTasks).toHaveCount(2);
    
    // Kiểm tra active tasks
    await expect(activeTasks.first().locator('label')).toHaveText('Task 1');
    await expect(activeTasks.nth(1).locator('label')).toHaveText('Task 3');
  });

  test('Xóa nhiều tasks sử dụng filter', async ({ page }) => {
    const newTodoInput = page.locator('.new-todo');
    
    // Thêm tasks
    await newTodoInput.fill('Important: Meeting');
    await newTodoInput.press('Enter');
    await newTodoInput.fill('Buy coffee');
    await newTodoInput.press('Enter');
    await newTodoInput.fill('Important: Review code');
    await newTodoInput.press('Enter');
    await newTodoInput.fill('Lunch break');
    await newTodoInput.press('Enter');

    const todoItems = page.locator('.todo-list li');
    await expect(todoItems).toHaveCount(4);
    
    // Tìm tất cả tasks có chứa "Important"
    const importantTasks = todoItems.filter({ hasText: 'Important' });
    await expect(importantTasks).toHaveCount(2);
    
    // Xóa task Important đầu tiên
    await importantTasks.first().hover();
    await importantTasks.first().locator('.destroy').click();
    
    // Kiểm tra còn 3 tasks
    await expect(todoItems).toHaveCount(3);
    
    // Xóa task Important còn lại
    const remainingImportant = todoItems.filter({ hasText: 'Important' });
    await remainingImportant.hover();
    await remainingImportant.locator('.destroy').click();
    
    // Kiểm tra còn 2 tasks và không còn task nào có "Important"
    await expect(todoItems).toHaveCount(2);
    await expect(todoItems.filter({ hasText: 'Important' })).toHaveCount(0);
  });
});
