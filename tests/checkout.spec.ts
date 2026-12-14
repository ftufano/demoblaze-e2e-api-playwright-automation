import { test, expect } from '../fixtures/test-fixtures';

test.describe('Demoblaze checkout', () => {
  test('purchase two products and place the order successfully', async ({
    homePage, productPage, cartPage, checkoutModal, checkoutData,
  }) => {
    const { products, client } = checkoutData;
    const expectedTotal = products.reduce((sum, p) => sum + p.price, 0);

    await test.step('Add products to the cart', async () => {
      await homePage.goto();
      for (const product of products) {
        await homePage.selectCategory(product.category);
        await homePage.openProduct(product.name);
        await expect(productPage.title).toHaveText(product.name);
        await productPage.addToCart();
        await productPage.goHome();
      }
    });

    await test.step('Verify the cart', async () => {
      await homePage.openCart();
      await expect(cartPage.rows).toHaveCount(products.length);
      for (const product of products) {
        await expect(cartPage.rowFor(product.name)).toBeVisible();
      }
      await expect(cartPage.totalPrice).toHaveText(String(expectedTotal));
    });

    await test.step('Fill client info and purchase', async () => {
      await cartPage.placeOrder();
      await checkoutModal.fillClientInfo(client);
      await checkoutModal.purchase();
    });

    await test.step('Assert the order was placed', async () => {
      await expect(checkoutModal.confirmation).toContainText('Thank you for your purchase!');
      await expect(checkoutModal.confirmationDetails).toContainText(`Amount: ${expectedTotal} USD`);
      await expect(checkoutModal.confirmationDetails).toContainText(`Name: ${client.name}`);
      await expect(checkoutModal.confirmationDetails).toContainText(`Card Number: ${client.card}`);
      await checkoutModal.okButton.click();
      await expect(checkoutModal.confirmation).toBeHidden();
    });
  });
});
