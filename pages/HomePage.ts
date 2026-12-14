import { Page, Locator } from '@playwright/test';

export class HomePage {
  readonly page: Page;
  readonly cartLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.cartLink = page.locator('#cartur');
  }

  async goto(): Promise<void> {
    await this.page.goto('/');
    await this.page.locator('#tbodyid .card-title').first().waitFor();
  }

  async selectCategory(category: string): Promise<void> {
    const loaded = this.page.waitForResponse((r) => r.url().includes('/bycat'));
    await this.page.getByRole('link', { name: category, exact: true }).click();
    await loaded;
  }

  async openProduct(name: string): Promise<void> {
    await this.page.locator('#tbodyid .card-title a', { hasText: new RegExp(`^${name}$`) }).click();
  }

  async openCart(): Promise<void> {
    await this.cartLink.click();
  }
}
