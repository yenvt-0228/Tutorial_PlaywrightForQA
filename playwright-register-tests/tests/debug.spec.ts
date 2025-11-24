import { test, expect } from '@playwright/test';

test('Debug: Check registration page structure', async ({ page }) => {
  console.log(' Debugging registration page...');

  await page.goto('https://material.playwrightvn.com/01-xpath-register-page.html');
  await page.waitForLoadState('domcontentloaded');

  // Take screenshot
  await page.screenshot({ path: 'test-results/debug-page.png' });

  console.log(' Page title:', await page.title());
  console.log(' Page URL:', page.url());

  // List all input elements
  const inputs = await page.locator('input').all();
  console.log(`\n Found ${inputs.length} input elements:`);

  for (let i = 0; i < inputs.length; i++) {
    const input = inputs[i];
    const id = await input.getAttribute('id');
    const name = await input.getAttribute('name');
    const type = await input.getAttribute('type');
    const value = await input.getAttribute('value');
    console.log(`  ${i + 1}. ID: "${id}", Name: "${name}", Type: "${type}", Value: "${value}"`);
  }

  // List all select elements
  const selects = await page.locator('select').all();
  console.log(`\n Found ${selects.length} select elements:`);

  for (let i = 0; i < selects.length; i++) {
    const select = selects[i];
    const id = await select.getAttribute('id');
    const name = await select.getAttribute('name');
    console.log(`  ${i + 1}. ID: "${id}", Name: "${name}"`);
  }

  // List all buttons
  const buttons = await page.locator('button').all();
  console.log(`\n Found ${buttons.length} button elements:`);

  for (let i = 0; i < buttons.length; i++) {
    const button = buttons[i];
    const id = await button.getAttribute('id');
    const text = await button.textContent();
    console.log(`  ${i + 1}. ID: "${id}", Text: "${text}"`);
  }

  // Check for table
  const tables = await page.locator('table').all();
  console.log(`\n Found ${tables.length} table elements:`);

  for (let i = 0; i < tables.length; i++) {
    const table = tables[i];
    const id = await table.getAttribute('id');
    console.log(`  ${i + 1}. ID: "${id}"`);
  }
});
