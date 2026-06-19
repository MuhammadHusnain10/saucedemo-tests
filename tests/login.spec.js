const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');

// Positive test
test('POM: Valid login lands on inventory page', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.login('standard_user', 'secret_sauce');
  await expect(page).toHaveURL(/inventory/);
});

// Negative test
test('POM: Invalid login shows error message', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.login('standard_user', 'wrong_password');
  await expect(loginPage.errorMessage).toBeVisible();
});