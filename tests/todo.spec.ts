import { test, expect } from '@playwright/test';

test.describe('TodoMVC - Quản lý Tasks', () => {
  
  test.beforeEach(async ({ page }) => {
    // Truy cập trang TodoMVC
    await page.goto('https://demo.playwright.dev/todomvc');
  });

  test('Todo App - thêm, hoàn thành và xóa task', async ({ page }) => {
    console.log('Test: Thêm, hoàn thành và xóa task');
    
    // 1. Thêm task mới
    console.log('Bước 1: Thêm task "Học Playwright"');
    const newTodoInput = page.locator('.new-todo');
    await newTodoInput.fill('Học Playwright');
    await newTodoInput.press('Enter');
    
    // Kiểm tra: Task được thêm thành công
    const todoItems = page.locator('.todo-list li');
    await expect(todoItems).toHaveCount(1);
    await expect(todoItems).toContainText('Học Playwright');
    console.log('Task đã được thêm thành công!');
    
    // 2. Đánh dấu task hoàn thành
    console.log('Bước 2: Đánh dấu task hoàn thành');
    const toggleButton = page.locator('.toggle');
    await toggleButton.check();
    
    // Kiểm tra: Task được đánh dấu completed
    await expect(todoItems).toHaveClass(/completed/);
    console.log('Task đã được đánh dấu hoàn thành!');
    
    // 3. Xóa task (cần hover để hiện nút delete)
    console.log('Bước 3: Xóa task');
    await todoItems.hover();
    const destroyButton = page.locator('.destroy');
    await destroyButton.click();
    
    // Kiểm tra: Task được xóa thành công
    await expect(todoItems).toHaveCount(0);
    console.log('Task đã được xóa thành công!');
    
    console.log('Test hoàn tất!');
  });

  test('Thêm nhiều tasks và kiểm tra số lượng', async ({ page }) => {
    console.log('Test: Thêm nhiều tasks');
    
    const newTodoInput = page.locator('.new-todo');
    const tasks = ['Task 1', 'Task 2', 'Task 3'];
    
    // Thêm 3 tasks
    for (const task of tasks) {
      await newTodoInput.fill(task);
      await newTodoInput.press('Enter');
      console.log(`✓ Đã thêm: ${task}`);
    }
    
    // Kiểm tra có đúng 3 tasks
    const todoItems = page.locator('.todo-list li');
    await expect(todoItems).toHaveCount(3);
    console.log('Có đúng 3 tasks trong danh sách');
    
    // Kiểm tra counter
    const todoCount = page.locator('.todo-count');
    await expect(todoCount).toContainText('3 items left');
    console.log('Counter hiển thị đúng "3 items left"');
  });

  test('Hoàn thành task và kiểm tra filter', async ({ page }) => {
    console.log('Test: Filter Active/Completed');
    
    const newTodoInput = page.locator('.new-todo');
    
    // Thêm 2 tasks
    await newTodoInput.fill('Task Active');
    await newTodoInput.press('Enter');
    await newTodoInput.fill('Task To Complete');
    await newTodoInput.press('Enter');
    
    // Đánh dấu task thứ 2 hoàn thành
    await page.locator('.todo-list li').nth(1).locator('.toggle').check();
    
    // Click filter "Active"
    await page.getByRole('link', { name: 'Active' }).click();
    await expect(page.locator('.todo-list li')).toHaveCount(1);
    await expect(page.locator('.todo-list li')).toContainText('Task Active');
    console.log('Filter "Active" hoạt động đúng');
    
    // Click filter "Completed"
    await page.getByRole('link', { name: 'Completed' }).click();
    await expect(page.locator('.todo-list li')).toHaveCount(1);
    await expect(page.locator('.todo-list li')).toContainText('Task To Complete');
    console.log('Filter "Completed" hoạt động đúng');
    
    // Click filter "All"
    await page.getByRole('link', { name: 'All' }).click();
    await expect(page.locator('.todo-list li')).toHaveCount(2);
    console.log('Filter "All" hoạt động đúng');
  });

  test('Clear completed tasks', async ({ page }) => {
    console.log('Test: Clear completed tasks');
    
    const newTodoInput = page.locator('.new-todo');
    
    // Thêm 3 tasks
    await newTodoInput.fill('Task 1');
    await newTodoInput.press('Enter');
    await newTodoInput.fill('Task 2');
    await newTodoInput.press('Enter');
    await newTodoInput.fill('Task 3');
    await newTodoInput.press('Enter');
    
    // Hoàn thành 2 tasks đầu
    await page.locator('.todo-list li').first().locator('.toggle').check();
    await page.locator('.todo-list li').nth(1).locator('.toggle').check();
    
    // Kiểm tra có 2 completed tasks
    const completedTasks = page.locator('.todo-list li.completed');
    await expect(completedTasks).toHaveCount(2);
    
    // Click "Clear completed"
    await page.getByRole('button', { name: 'Clear completed' }).click();
    
    // Kiểm tra chỉ còn 1 task (task chưa hoàn thành)
    await expect(page.locator('.todo-list li')).toHaveCount(1);
    await expect(page.locator('.todo-list li')).toContainText('Task 3');
    console.log('Clear completed hoạt động đúng');
  });

  test('Edit task name', async ({ page }) => {
    console.log('Test: Edit task name');
    
    // Thêm task
    const newTodoInput = page.locator('.new-todo');
    await newTodoInput.fill('Task cũ');
    await newTodoInput.press('Enter');
    
    // Double click để edit
    const todoItem = page.locator('.todo-list li');
    await todoItem.dblclick();
    
    // Edit task
    const editInput = page.locator('.todo-list li.editing .edit');
    await editInput.fill('Task mới');
    await editInput.press('Enter');
    
    // Kiểm tra task đã được update
    await expect(todoItem).toContainText('Task mới');
    await expect(todoItem).not.toContainText('Task cũ');
    console.log('Edit task thành công');
  });

  test('Toggle all tasks', async ({ page }) => {
    console.log('Test: Toggle all tasks');
    
    const newTodoInput = page.locator('.new-todo');
    
    // Thêm 3 tasks
    for (let i = 1; i <= 3; i++) {
      await newTodoInput.fill(`Task ${i}`);
      await newTodoInput.press('Enter');
    }
    
    // Click toggle all
    await page.locator('.toggle-all').check();
    
    // Kiểm tra tất cả tasks đã completed
    const completedTasks = page.locator('.todo-list li.completed');
    await expect(completedTasks).toHaveCount(3);
    console.log('Toggle all -> completed thành công');
    
    // Uncheck toggle all
    await page.locator('.toggle-all').uncheck();
    
    // Kiểm tra không còn completed tasks
    await expect(completedTasks).toHaveCount(0);
    console.log('Toggle all -> uncompleted thành công');
  });
});
