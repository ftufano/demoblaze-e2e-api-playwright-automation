import { Page, Locator } from '@playwright/test';
import { Client } from '../data/types';

export class CheckoutModal {
  readonly page: Page;
  readonly modal: Locator;
  readonly purchaseButton: Locator;
  readonly confirmation: Locator;
  readonly confirmationDetails: Locator;
  readonly okButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.modal = page.locator('#orderModal');
    this.purchaseButton = this.modal.getByRole('button', { name: 'Purchase' });
    this.confirmation = page.locator('.sweet-alert');
    this.confirmationDetails = this.confirmation.locator('p.lead');
    this.okButton = this.confirmation.getByRole('button', { name: 'OK' });
  }

  async fillClientInfo(client: Client): Promise<void> {
    await this.modal.locator('#name').fill(client.name);
    await this.modal.locator('#country').fill(client.country);
    await this.modal.locator('#city').fill(client.city);
    await this.modal.locator('#card').fill(client.card);
    await this.modal.locator('#month').fill(client.month);
    await this.modal.locator('#year').fill(client.year);
  }

  async purchase(): Promise<void> {
    await this.purchaseButton.click();
  }
}
