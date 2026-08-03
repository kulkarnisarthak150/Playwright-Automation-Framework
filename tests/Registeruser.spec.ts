import { test, expect } from '@playwright/test';

test('User Register', async ({ page }) => {
  // Generate unique email for every execution
  const uniqueEmail = `john.doe${Date.now()}@test.com`;

  await page.goto('https://demowebshop.tricentis.com/');

  // Open Registration Page
  await page.getByRole('link', { name: 'Register' }).click();

  // Select Gender
  await page.locator('#gender-male').check();

  // Fill Personal Details
  await page.locator('#FirstName').fill('John');
  await page.locator('#LastName').fill('Doe');
  await page.locator('#Email').fill(uniqueEmail);

  // Fill Password Details
  await page.locator('#Password').fill('Password@123');
  await page.locator('#ConfirmPassword').fill('Password@123');

  // Click Register
  await page.locator('#register-button').click();

  // Verify Registration Success
  await expect(page.locator('.result')).toHaveText(
    'Your registration completed'
  );

  // Click Continue button
  await page.locator('.register-continue-button').click();

  // Verify redirect to Home Page
  await expect(page).toHaveURL('https://demowebshop.tricentis.com/');

  // Verify logged-in user email is displayed
  await expect(page.locator('.account').first()).toContainText(uniqueEmail);
});