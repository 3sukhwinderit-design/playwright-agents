import { test, expect } from '@playwright/test';
import { InventoryPage } from './pages/InventoryPage';
import { LoginPage } from './pages/LoginPage';

// spec: specs/sauce-demo-core-operations.plan.md

test.describe('Sign in with invalid credentials', () => {
  test('Keeps the user on login and displays an error', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);

    // 1. Open the Sauce Demo login screen
    await loginPage.goto();

    // 2. Enter invalid credentials and submit the login form
    await loginPage.signIn('invalid_user', 'wrong_password');

    // 3. Verify the login is rejected and inventory remains unavailable
    await expect(page).toHaveURL(/\/$/);
    await expect(loginPage.errorMessage).toContainText(
      'Epic sadface: Username and password do not match any user in this service',
    );
    await expect(inventoryPage.heading).not.toBeVisible();
    await expect(inventoryPage.cartButton).not.toBeVisible();
  });
});
