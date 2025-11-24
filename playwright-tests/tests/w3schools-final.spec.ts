import { test, expect } from '@playwright/test';

test.describe('W3Schools Search Tests', () => {

  test('TC001: Tìm kiếm JavaScript trên W3Schools', async ({ page }) => {
    // Bước 1: Truy cập trang W3Schools
    console.log('🌐 Đang truy cập W3Schools...');
    await page.goto('https://www.w3schools.com/', { 
      waitUntil: 'domcontentloaded',
      timeout: 30000 
    });
    
    // Bước 2: Chụp screenshot trang chủ
    await page.screenshot({ path: 'test-results/homepage.png' });
    console.log('📸 Đã chụp screenshot trang chủ');
    
    // Bước 3: Tìm ô search với ID được chỉ định
    console.log('🔍 Đang tìm ô search với ID: tnb-google-search-input');
    const searchInput = page.locator('#tnb-google-search-input');
    
    // Bước 4: Đợi và kiểm tra ô search hiển thị
    await expect(searchInput).toBeVisible({ timeout: 15000 });
    console.log('✅ Đã tìm thấy ô search');
    
    // Bước 5: Xóa nội dung cũ và nhập từ khóa mới
    const searchTerm = 'JavaScript';
    await searchInput.clear();
    await searchInput.fill(searchTerm);
    console.log(`⌨️ Đã nhập từ khóa: "${searchTerm}"`);
    
    // Bước 6: Chụp screenshot sau khi nhập
    await page.screenshot({ path: 'test-results/search-typed.png' });
    
    // Bước 7: Nhấn Enter để tìm kiếm
    await searchInput.press('Enter');
    console.log('⏎ Đã nhấn Enter để tìm kiếm');
    
    // Bước 8: Đợi trang chuyển hướng (không dùng networkidle)
    await page.waitForTimeout(5000); // Đợi 5 giây
    await page.screenshot({ path: 'test-results/search-results.png' });
    
    // Bước 9: Lấy thông tin trang hiện tại
    const currentUrl = page.url();
    const pageTitle = await page.title();
    
    console.log(`📍 URL hiện tại: ${currentUrl}`);
    console.log(`📄 Tiêu đề trang: ${pageTitle}`);
    
    // Bước 10: Kiểm tra kết quả
    // Verify 1: URL đã thay đổi từ trang chủ
    expect(currentUrl).not.toBe('https://www.w3schools.com/');
    console.log('✅ URL đã thay đổi sau khi tìm kiếm');
    
    // Verify 2: Kết quả có liên quan đến JavaScript
    const isRelevant = currentUrl.toLowerCase().includes('javascript') || 
                      pageTitle.toLowerCase().includes('javascript');
    expect(isRelevant).toBeTruthy();
    console.log('✅ Kết quả tìm kiếm có liên quan đến JavaScript');
    
    console.log('🎉 Test hoàn thành thành công!');
  });

  test('TC002: Kiểm tra thuộc tính của ô search', async ({ page }) => {
    console.log('🔍 Đang kiểm tra thuộc tính ô search...');
    
    await page.goto('https://www.w3schools.com/');
    
    const searchInput = page.locator('#tnb-google-search-input');
    await expect(searchInput).toBeVisible({ timeout: 10000 });
    
    // Lấy các thuộc tính của input
    const inputId = await searchInput.getAttribute('id');
    const inputType = await searchInput.getAttribute('type') || 'text';
    const placeholder = await searchInput.getAttribute('placeholder') || '';
    const inputName = await searchInput.getAttribute('name') || '';
    
    console.log(`🏷️ ID: "${inputId}"`);
    console.log(`🔤 Type: "${inputType}"`);
    console.log(`💬 Placeholder: "${placeholder}"`);
    console.log(`📝 Name: "${inputName}"`);
    
    // Verify ID chính xác như yêu cầu
    expect(inputId).toBe('tnb-google-search-input');
    console.log('✅ ID của ô search đúng như yêu cầu');
    
    // Chụp screenshot để document
    await page.screenshot({ path: 'test-results/search-input-verified.png' });
  });

  test('TC003: Test với nhiều từ khóa khác nhau', async ({ page }) => {
    const testCases = [
      { keyword: 'HTML', description: 'HTML Tutorial' },
      { keyword: 'CSS', description: 'CSS Styling' },
      { keyword: 'Python', description: 'Python Programming' }
    ];
    
    for (const testCase of testCases) {
      console.log(`🧪 Đang test với từ khóa: ${testCase.keyword}`);
      
      // Truy cập trang chủ
      await page.goto('https://www.w3schools.com/');
      
      // Tìm và sử dụng ô search
      const searchInput = page.locator('#tnb-google-search-input');
      await expect(searchInput).toBeVisible();
      
      // Nhập từ khóa và tìm kiếm
      await searchInput.clear();
      await searchInput.fill(testCase.keyword);
      await searchInput.press('Enter');
      
      // Đợi kết quả
      await page.waitForTimeout(3000);
      
      // Verify URL đã thay đổi
      const currentUrl = page.url();
      expect(currentUrl).not.toBe('https://www.w3schools.com/');
      
      console.log(`✅ ${testCase.keyword} - URL: ${currentUrl}`);
      
      // Chụp screenshot cho mỗi test case
      await page.screenshot({ 
        path: `test-results/${testCase.keyword.toLowerCase()}-search.png` 
      });
    }
    
    console.log('✅ Tất cả test cases đã hoàn thành!');
  });

  test('TC004: Test chức năng search hoàn chỉnh', async ({ page }) => {
    console.log('🧪 Test tổng thể chức năng search...');
    
    // Step 1: Truy cập trang
    await page.goto('https://www.w3schools.com/');
    console.log('1️⃣ Đã truy cập W3Schools');
    
    // Step 2: Verify ô search tồn tại
    const searchInput = page.locator('#tnb-google-search-input');
    await expect(searchInput).toBeVisible();
    console.log('2️⃣ Ô search hiển thị bình thường');
    
    // Step 3: Verify có thể nhập text
    await searchInput.fill('Test Input');
    const inputValue = await searchInput.inputValue();
    expect(inputValue).toBe('Test Input');
    console.log('3️⃣ Có thể nhập text vào ô search');
    
    // Step 4: Test search thực tế
    await searchInput.clear();
    await searchInput.fill('JavaScript Tutorial');
    await searchInput.press('Enter');
    console.log('4️⃣ Đã thực hiện tìm kiếm');
    
    // Step 5: Đợi và verify kết quả
    await page.waitForTimeout(4000);
    const finalUrl = page.url();
    
    expect(finalUrl).not.toBe('https://www.w3schools.com/');
    console.log('5️⃣ Đã chuyển hướng đến trang kết quả');
    
    // Final screenshot
    await page.screenshot({ path: 'test-results/final-test-result.png' });
    
    console.log('🎯 Test tổng thể hoàn thành thành công!');
    console.log(`📊 Kết quả cuối: ${finalUrl}`);
  });

});