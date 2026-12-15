import { test, expect } from '../fixtures/test-fixtures';

test.describe('Demoblaze checkout', () => {
  test('purchase two products and place the order successfully', async ({
    homePage, productPage, cartPage, checkoutModal, checkoutData,
  }) => {
    const { products, client } = checkoutData;
    const items = [
      { name: products.phone, category: homePage.phonesCategory },
      { name: products.laptop, category: homePage.laptopsCategory },
    ];

    await test.step('Add products to the cart', async () => {
      await homePage.goto();
      for (const product of items) {
        await homePage.selectCategory(product.category);
        await homePage.openProduct(product.name);
        await expect(productPage.title).toHaveText(product.name);
        await productPage.addToCart();
        await productPage.goHome();
      }
    });

    await test.step('Verify the cart', async () => {
      await homePage.openCart();
      await expect(cartPage.rows).toHaveCount(items.length);
      for (const product of items) {
        await expect(cartPage.rowFor(product.name)).toBeVisible();
      }
    });

    await test.step('Fill client info and purchase', async () => {
      await cartPage.placeOrder();
      await checkoutModal.fillClientInfo(client);
      await checkoutModal.purchase();
    });

    await test.step('Assert the order was placed', async () => {
      await expect(checkoutModal.confirmation).toContainText('Thank you for your purchase!');
      await expect(checkoutModal.confirmationDetails).toContainText(`Name: ${client.name}`);
      await expect(checkoutModal.confirmationDetails).toContainText(`Card Number: ${client.card}`);
      await checkoutModal.okButton.click();
      await expect(checkoutModal.confirmation).toBeHidden();
    });
  });
});
