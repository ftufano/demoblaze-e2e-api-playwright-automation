import { test as base } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { ProductPage } from '../pages/ProductPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutModal } from '../pages/CheckoutModal';
import { CheckoutData } from '../data/types';
import checkoutJson from '../data/checkout.json';

type Fixtures = {
  homePage: HomePage;
  productPage: ProductPage;
  cartPage: CartPage;
  checkoutModal: CheckoutModal;
  checkoutData: CheckoutData;
};

export const test = base.extend<Fixtures>({
  homePage: async ({ page }, use) => use(new HomePage(page)),
  productPage: async ({ page }, use) => use(new ProductPage(page)),
  cartPage: async ({ page }, use) => use(new CartPage(page)),
  checkoutModal: async ({ page }, use) => use(new CheckoutModal(page)),
  checkoutData: async ({}, use) => use(checkoutJson as CheckoutData),
});

export { expect } from '@playwright/test';
