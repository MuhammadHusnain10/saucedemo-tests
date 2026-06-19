const { test, expect } = require('@playwright/test');

// Helper function to login (reused across tests)
async function login(page) {
  await page.goto('https://www.saucedemo.com');
  await page.fill('#user-name', 'standard_user');
  await page.fill('#password', 'secret_sauce');
  await page.click('#login-button');
}

// Test 1: Valid login
test('Login with valid credentials lands on inventory page', async ({ page }) => {
  await login(page);
  await expect(page).toHaveURL(/inventory/);
});

// Test 2: Invalid login
test('Login with invalid password shows error message', async ({ page }) => {
  await page.goto('https://www.saucedemo.com');
  await page.fill('#user-name', 'standard_user');
  await page.fill('#password', 'wrong_password');
  await page.click('#login-button');
  await expect(page.locator('[data-test="error"]')).toBeVisible();
});

// Test 3: Add 2 items to cart
test('Add 2 items shows cart badge count of 2', async ({ page }) => {
  await login(page);
  await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
  await page.locator('[data-test="add-to-cart-sauce-labs-bike-light"]').click();
  await expect(page.locator('.shopping_cart_badge')).toHaveText('2');
});

// Test 4: Complete checkout
test('Complete checkout shows Thank you message', async ({ page }) => {
  await login(page);
  await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
  await page.locator('.shopping_cart_link').click();
  await page.locator('[data-test="checkout"]').click();
  await page.fill('[data-test="firstName"]', 'Wasif');
  await page.fill('[data-test="lastName"]', 'Khan');
  await page.fill('[data-test="postalCode"]', '75500');
  await page.locator('[data-test="continue"]').click();
  await page.locator('[data-test="finish"]').click();
  await expect(page.locator('.complete-header')).toHaveText('Thank you for your order!');
});

// Test 5: Logout
test('Logout redirects to login page', async ({ page }) => {
  await login(page);
  await page.locator('#react-burger-menu-btn').click();
  await page.locator('#logout_sidebar_link').click();
  await expect(page).toHaveURL('https://www.saucedemo.com/');
});

// Test 6: Sort by Price Low to High
test('Sort by Price Low to High shows correct order', async ({ page }) => {
  await login(page);
  await page.locator('[data-test="product-sort-container"]').selectOption('lohi');
  const prices = await page.locator('.inventory_item_price').allTextContents();
  const first = parseFloat(prices[0].replace('$', ''));
  const last = parseFloat(prices[prices.length - 1].replace('$', ''));
  expect(first).toBeLessThanOrEqual(last);
});