// @ts-check

/**
 * Return href of the first in-stock product (no out-of-stock label in card).
 * @param {import('@playwright/test').Page} page
 */
async function getInStockProductHref(page) {
  await page.goto('/');
  await page.getByTestId('search-query').waitFor({ state: 'visible', timeout: 30000 });
  await page.getByTestId('product-name').first().waitFor({ state: 'visible', timeout: 30000 });

  const productLinks = page.locator('a[data-test^="product-"]');
  await productLinks.first().waitFor({ state: 'visible', timeout: 30000 });
  const count = await productLinks.count();

  for (let i = 0; i < count; i++) {
    const card = productLinks.nth(i);
    const text = await card.innerText();
    if (!/out of stock/i.test(text)) {
      const href = await card.getAttribute('href');
      if (href) return href;
    }
  }

  // Fallback: search for a common in-stock product
  const { ProductSearchPage } = require('../pages/ProductSearchPage');
  const searchPage = new ProductSearchPage(page);
  await searchPage.search('Hammer');
  await page.getByTestId('product-name').first().waitFor({ state: 'visible', timeout: 15000 });
  const searchProduct = page.locator('a[data-test^="product-"]').first();
  const href = await searchProduct.getAttribute('href');
  if (href && !/out of stock/i.test(await searchProduct.innerText())) {
    return href;
  }

  throw new Error('No in-stock product found on home page');
}

/**
 * Return href of the first out-of-stock product on the home page.
 * @param {import('@playwright/test').Page} page
 */
async function getOutOfStockProductHref(page) {
  await page.goto('/');
  await page.getByTestId('search-query').waitFor({ state: 'visible', timeout: 30000 });
  await page.getByTestId('product-name').first().waitFor({ state: 'visible', timeout: 30000 });

  const productLinks = page.locator('a[data-test^="product-"]');
  await productLinks.first().waitFor({ state: 'visible', timeout: 30000 });
  const count = await productLinks.count();

  for (let i = 0; i < count; i++) {
    const card = productLinks.nth(i);
    const text = await card.innerText();
    if (/out of stock/i.test(text)) {
      const href = await card.getAttribute('href');
      if (href) return href;
    }
  }

  throw new Error('No out-of-stock product found on home page');
}

/**
 * Add first available in-stock product to cart.
 * @param {import('@playwright/test').Page} page
 */
async function addInStockProductToCart(page) {
  const { ProductPage } = require('../pages/ProductPage');
  const href = await getInStockProductHref(page);
  const productId = href.split('/').pop();
  const productPage = new ProductPage(page);

  await productPage.goto(productId);
  await productPage.addToCartButton.waitFor({ state: 'visible', timeout: 15000 });
  if (await productPage.isAddToCartDisabled()) {
    throw new Error(`Product ${productId} is not available to add to cart`);
  }
  await productPage.addToCart();
  await page
    .waitForResponse(
      (response) =>
        response.url().includes('/cart') &&
        ['POST', 'PUT', 'PATCH'].includes(response.request().method()) &&
        response.status() < 400,
      { timeout: 20000 },
    )
    .catch(() => {});

  const cartQuantity = page.getByTestId('cart-quantity');
  await cartQuantity.waitFor({ state: 'visible', timeout: 20000 });
  const quantity = (await cartQuantity.innerText()).trim();
  if (!quantity || quantity === '0') {
    throw new Error('Cart quantity did not update after add to cart');
  }
}

module.exports = { getInStockProductHref, getOutOfStockProductHref, addInStockProductToCart };
