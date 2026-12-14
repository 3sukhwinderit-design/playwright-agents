import { test, expect } from '@playwright/test';
import { InventoryPage } from './pages/InventoryPage';
import { LoginPage } from './pages/LoginPage';

// spec: specs/sauce-demo-core-operations.plan.md

test.describe('Sign in with valid credentials', () => {
  test('Opens the Products page with an empty cart', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);

    // 1. Open the Sauce Demo login screen
    await loginPage.goto();

    // 2. Enter the standard demo credentials and submit the login form
    await loginPage.signIn('standard_user', 'secret_sauce');

    // 3. Verify the Products page is displayed with an empty cart
    await expect(page).toHaveURL(/\/inventory\.html$/);
    await expect(inventoryPage.heading).toBeVisible();
    await expect(inventoryPage.cartButton).toHaveAccessibleName('Cart, empty');
  });
});
