import { type Locator, type Page } from '@playwright/test';

export class InventoryPage {
  readonly heading: Locator;
  readonly cartButton: Locator;

  constructor(page: Page) {
    this.heading = page.getByText('Products', { exact: true });
    this.cartButton = page.getByRole('button', { name: /^Cart/ });
  }
}
