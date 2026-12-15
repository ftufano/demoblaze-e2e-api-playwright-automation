import { Page, Locator } from '@playwright/test';

export class HomePage {
  readonly page: Page;
  readonly cartLink: Locator;
  readonly phonesCategory: Locator;
  readonly laptopsCategory: Locator;

  constructor(page: Page) {
    this.page = page;
    this.cartLink = page.locator('#cartur');
    this.phonesCategory = page.getByRole('link', { name: 'Phones', exact: true });
    this.laptopsCategory = page.getByRole('link', { name: 'Laptops', exact: true });
  }

  async goto(): Promise<void> {
    await this.page.goto('/');
    await this.page.locator('#tbodyid .card-title').first().waitFor();
  }

  async selectCategory(category: Locator): Promise<void> {
    const loaded = this.page.waitForResponse((r) => r.url().includes('/bycat'));
    await category.click();
    await loaded;
  }

  async openProduct(name: string): Promise<void> {
    await this.page.locator('#tbodyid .card-title a', { hasText: new RegExp(`^${name}$`) }).click();
  }

  async openCart(): Promise<void> {
    await this.cartLink.click();
  }
}
