import { test, expect } from '@playwright/test';

interface UserData {
  username: string;
  email: string;
  gender: 'male' | 'female';
  hobbies: string[];
  interests: string;
  country: string;
  dateOfBirth: string;
}

test.describe('User Registration Form Tests', () => {

  test('TC001: Complete user registration with all required fields', async ({ page }) => {
    console.log('Starting complete user registration test...');

    // Test data
    const userData: UserData = {
      username: 'john_doe_123',
      email: 'john.doe@example.com',
      gender: 'male',
      hobbies: ['reading', 'traveling'],
      interests: 'Technology',
      country: 'Vietnam',
      dateOfBirth: '1990-05-15'
    };

    // Step 1: Navigate to registration page
    await page.goto('https://material.playwrightvn.com/01-xpath-register-page.html');
    await page.waitForLoadState('domcontentloaded');

    // Take initial screenshot
    await page.screenshot({ path: 'test-results/01-registration-page-loaded.png' });
    console.log(' Navigated to registration page');

    // Step 2: Fill username
    await page.locator('#username').fill(userData.username);
    console.log(`Filled username: ${userData.username}`);

    // Step 3: Fill email
    await page.locator('#email').fill(userData.email);
    console.log(`Filled email: ${userData.email}`);

    // Step 4: Select gender
    if (userData.gender === 'male') {
      await page.locator('#male').check();
    } else {
      await page.locator('#female').check();
    }
    console.log(`Selected gender: ${userData.gender}`);

    // Step 5: Verify gender selection
    if (userData.gender === 'male') {
      expect(await page.locator('#male').isChecked()).toBeTruthy();
      expect(await page.locator('#female').isChecked()).toBeFalsy();
    } else {
      expect(await page.locator('#female').isChecked()).toBeTruthy();
      expect(await page.locator('#male').isChecked()).toBeFalsy();
    }
    console.log('Verified gender radio button state');

    // Step 6: Select hobbies
    // First uncheck all hobbies
    await page.locator('#reading').uncheck();
    await page.locator('#traveling').uncheck();
    await page.locator('#cooking').uncheck();

    // Then check selected hobbies
    for (const hobby of userData.hobbies) {
      await page.locator(`#${hobby}`).check();
    }
    console.log(`Selected hobbies: ${userData.hobbies.join(', ')}`);

    // Step 7: Verify hobbies selection
    expect(await page.locator('#reading').isChecked()).toBe(userData.hobbies.includes('reading'));
    expect(await page.locator('#traveling').isChecked()).toBe(userData.hobbies.includes('traveling'));
    expect(await page.locator('#cooking').isChecked()).toBe(userData.hobbies.includes('cooking'));
    console.log('Verified hobbies checkbox states');

    // Step 8: Select interests
    await page.locator('#interests').selectOption(userData.interests);
    console.log(` Selected interests: ${userData.interests}`);

    // Step 9: Select country
    await page.locator('#country').selectOption(userData.country);
    console.log(`Selected country: ${userData.country}`);

    // Step 10: Fill date of birth
    await page.locator('#dob').fill(userData.dateOfBirth);
    console.log(`Filled date of birth: ${userData.dateOfBirth}`);

    // Step 11: Take screenshot before submitting
    await page.screenshot({ path: 'test-results/02-form-completed.png' });

    // Step 12: Submit form by clicking Register button
    await page.locator('button:has-text("Register")').click();
    console.log('Clicked Register button');

    // Step 13: Wait a moment for the form to be processed
    await page.waitForTimeout(1000);

    // Step 14: Verify user appears in the table
    const userTable = page.locator('#userTable tbody');
    const tableRows = userTable.locator('tr');

    // Check if table has at least one row
    expect(await tableRows.count()).toBeGreaterThan(0);

    // Get the last row (newly added user)
    const lastRow = tableRows.last();
    const cells = lastRow.locator('td');

    // Verify the user data in the table
    await expect(cells.nth(0)).toContainText(userData.username);
    await expect(cells.nth(1)).toContainText(userData.email);

    console.log('Verified user appears in the results table');

    // Step 15: Take final screenshot
    await page.screenshot({ path: 'test-results/03-registration-successful.png' });

    console.log(' Registration test completed successfully!');
    console.log('Test Summary:');
    console.log(` Username: ${userData.username}`);
    console.log(`Email: ${userData.email}`);
    console.log(` Gender: ${userData.gender} (verified radio state)`);
    console.log(` Hobbies: ${userData.hobbies.join(', ')} (verified checkbox states)`);
    console.log(` Interests: ${userData.interests}`);
    console.log(` Country: ${userData.country}`);
    console.log(` Date of Birth: ${userData.dateOfBirth}`);
    console.log(` User successfully registered and appears in table`);
  });

  test('TC002: Register female user with different hobbies', async ({ page }) => {
    console.log(' Testing female user registration...');

    const userData: UserData = {
      username: 'jane_smith',
      email: 'jane.smith@test.com',
      gender: 'female',
      hobbies: ['cooking', 'traveling'],
      interests: 'Arts',
      country: 'USA',
      dateOfBirth: '1995-08-20'
    };

    await page.goto('https://material.playwrightvn.com/01-xpath-register-page.html');

    // Fill form
    await page.locator('#username').fill(userData.username);
    await page.locator('#email').fill(userData.email);

    // Select female gender
    await page.locator('#female').check();

    // Verify gender selection
    expect(await page.locator('#female').isChecked()).toBeTruthy();
    expect(await page.locator('#male').isChecked()).toBeFalsy();

    // Select hobbies
    await page.locator('#reading').uncheck();
    await page.locator('#traveling').uncheck();
    await page.locator('#cooking').uncheck();

    for (const hobby of userData.hobbies) {
      await page.locator(`#${hobby}`).check();
    }

    // Verify hobbies
    expect(await page.locator('#cooking').isChecked()).toBeTruthy();
    expect(await page.locator('#traveling').isChecked()).toBeTruthy();
    expect(await page.locator('#reading').isChecked()).toBeFalsy();

    await page.locator('#interests').selectOption(userData.interests);
    await page.locator('#country').selectOption(userData.country);
    await page.locator('#dob').fill(userData.dateOfBirth);

    await page.screenshot({ path: 'test-results/female-user-form.png' });

    // Submit
    await page.locator('button:has-text("Register")').click();
    await page.waitForTimeout(1000);

    // Verify in table
    const userTable = page.locator('#userTable tbody');
    const tableRows = userTable.locator('tr');
    const lastRow = tableRows.last();
    const cells = lastRow.locator('td');

    await expect(cells.nth(0)).toContainText(userData.username);
    await expect(cells.nth(1)).toContainText(userData.email);

    await page.screenshot({ path: 'test-results/female-user-success.png' });

    console.log(' Female user registration completed successfully!');
  });

  test('TC003: Verify radio button and checkbox behavior', async ({ page }) => {
    console.log(' Testing radio button and checkbox behavior...');

    await page.goto('https://material.playwrightvn.com/01-xpath-register-page.html');

    // Test radio buttons (gender) - only one should be selectable
    console.log('Testing gender radio buttons...');

    // Initially, no gender should be selected
    expect(await page.locator('#male').isChecked()).toBeFalsy();
    expect(await page.locator('#female').isChecked()).toBeFalsy();

    // Select male
    await page.locator('#male').check();
    expect(await page.locator('#male').isChecked()).toBeTruthy();
    expect(await page.locator('#female').isChecked()).toBeFalsy();

    // Select female (should uncheck male)
    await page.locator('#female').check();
    expect(await page.locator('#female').isChecked()).toBeTruthy();
    expect(await page.locator('#male').isChecked()).toBeFalsy();

    console.log('Radio button behavior verified');

    // Test checkboxes (hobbies) - multiple can be selected
    console.log('Testing hobbies checkboxes...');

    // Initially, hobbies might have default states
    const initialReadingState = await page.locator('#reading').isChecked();
    const initialTravelingState = await page.locator('#traveling').isChecked();
    const initialCookingState = await page.locator('#cooking').isChecked();

    console.log(`Initial states - Reading: ${initialReadingState}, Traveling: ${initialTravelingState}, Cooking: ${initialCookingState}`);

    // Uncheck all first
    if (initialReadingState) await page.locator('#reading').uncheck();
    if (initialTravelingState) await page.locator('#traveling').uncheck();
    if (initialCookingState) await page.locator('#cooking').uncheck();

    // Verify all unchecked
    expect(await page.locator('#reading').isChecked()).toBeFalsy();
    expect(await page.locator('#traveling').isChecked()).toBeFalsy();
    expect(await page.locator('#cooking').isChecked()).toBeFalsy();

    // Check reading
    await page.locator('#reading').check();
    expect(await page.locator('#reading').isChecked()).toBeTruthy();
    expect(await page.locator('#traveling').isChecked()).toBeFalsy();
    expect(await page.locator('#cooking').isChecked()).toBeFalsy();

    // Check traveling (both reading and traveling should be checked)
    await page.locator('#traveling').check();
    expect(await page.locator('#reading').isChecked()).toBeTruthy();
    expect(await page.locator('#traveling').isChecked()).toBeTruthy();
    expect(await page.locator('#cooking').isChecked()).toBeFalsy();

    // Check cooking (all three should be checked)
    await page.locator('#cooking').check();
    expect(await page.locator('#reading').isChecked()).toBeTruthy();
    expect(await page.locator('#traveling').isChecked()).toBeTruthy();
    expect(await page.locator('#cooking').isChecked()).toBeTruthy();

    // Uncheck reading (only traveling and cooking should remain)
    await page.locator('#reading').uncheck();
    expect(await page.locator('#reading').isChecked()).toBeFalsy();
    expect(await page.locator('#traveling').isChecked()).toBeTruthy();
    expect(await page.locator('#cooking').isChecked()).toBeTruthy();

    await page.screenshot({ path: 'test-results/checkbox-radio-testing.png' });

    console.log(' Checkbox behavior verified - multiple selections work correctly');
    console.log(' Radio button and checkbox behavior test completed!');
  });

  test('TC004: Test all form fields with comprehensive data', async ({ page }) => {
    console.log(' Testing comprehensive form validation...');

    const userData: UserData = {
      username: 'comprehensive_user',
      email: 'comprehensive@test.com',
      gender: 'female',
      hobbies: ['reading', 'traveling', 'cooking'], // All hobbies
      interests: 'Sports',
      country: 'Canada',
      dateOfBirth: '1988-12-25'
    };

    await page.goto('https://material.playwrightvn.com/01-xpath-register-page.html');

    // Fill all fields
    await page.locator('#username').fill(userData.username);
    await page.locator('#email').fill(userData.email);
    await page.locator('#female').check();

    // Select all hobbies
    for (const hobby of userData.hobbies) {
      await page.locator(`#${hobby}`).check();
    }

    await page.locator('#interests').selectOption(userData.interests);
    await page.locator('#country').selectOption(userData.country);
    await page.locator('#dob').fill(userData.dateOfBirth);

    // Verify all selections before submitting
    expect(await page.locator('#female').isChecked()).toBeTruthy();
    expect(await page.locator('#reading').isChecked()).toBeTruthy();
    expect(await page.locator('#traveling').isChecked()).toBeTruthy();
    expect(await page.locator('#cooking').isChecked()).toBeTruthy();

    await page.screenshot({ path: 'test-results/comprehensive-form.png' });

    // Submit and verify
    await page.locator('button:has-text("Register")').click();
    await page.waitForTimeout(1000);

    const userTable = page.locator('#userTable tbody');
    const tableRows = userTable.locator('tr');
    const lastRow = tableRows.last();
    const cells = lastRow.locator('td');

    await expect(cells.nth(0)).toContainText(userData.username);
    await expect(cells.nth(1)).toContainText(userData.email);

    await page.screenshot({ path: 'test-results/comprehensive-success.png' });

    console.log('Comprehensive form test completed successfully!');
  });

});
