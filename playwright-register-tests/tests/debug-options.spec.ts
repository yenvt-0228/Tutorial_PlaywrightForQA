import { test } from '@playwright/test';

test('Debug: Check select options', async ({ page }) => {
  console.log('Debugging select options...');

  await page.goto('https://material.playwrightvn.com/01-xpath-register-page.html');
  await page.waitForLoadState('domcontentloaded');

  // Check interests select options
  console.log('\n Interests Select Options:');
  const interestsSelect = page.locator('#interests');
  const interestsOptions = interestsSelect.locator('option');
  const interestsCount = await interestsOptions.count();

  for (let i = 0; i < interestsCount; i++) {
    const option = interestsOptions.nth(i);
    const value = await option.getAttribute('value');
    const text = await option.textContent();
    console.log(`  Option ${i}: value="${value}", text="${text}"`);
  }

  // Check country select options
  console.log('\n Country Select Options:');
  const countrySelect = page.locator('#country');
  const countryOptions = countrySelect.locator('option');
  const countryCount = await countryOptions.count();

  for (let i = 0; i < countryCount; i++) {
    const option = countryOptions.nth(i);
    const value = await option.getAttribute('value');
    const text = await option.textContent();
    console.log(`  Option ${i}: value="${value}", text="${text}"`);
  }

  // Check table structure
  console.log('\n  Table Structure:');
  const table = page.locator('#userTable');
  const headers = table.locator('thead th');
  const headerCount = await headers.count();

  console.log(`Table has ${headerCount} columns:`);
  for (let i = 0; i < headerCount; i++) {
    const headerText = await headers.nth(i).textContent();
    console.log(`  Column ${i}: "${headerText}"`);
  }
});
