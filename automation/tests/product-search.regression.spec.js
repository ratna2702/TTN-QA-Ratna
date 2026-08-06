// @ts-check
const { test, expect } = require('@playwright/test');
const { ProductSearchPage } = require('../pages/ProductSearchPage');

test.describe('Product Search Regression Tests', () => {
  test('search with no matches returns no matching product names @regression', async ({ page }) => {
    const searchPage = new ProductSearchPage(page);

    await searchPage.goto();
    await searchPage.search('xyznonexistent999');

    const names = await searchPage.getVisibleProductNames();
    const hasMatch = names.some((name) => /xyznonexistent999/i.test(name));
    expect(hasMatch).toBeFalsy();
  });

  test('eco-friendly filter can be applied @regression', async ({ page }) => {
    const searchPage = new ProductSearchPage(page);

    await searchPage.goto();
    await searchPage.toggleEcoFriendly();

    await expect(searchPage.ecoFriendlyFilter).toBeChecked();
    expect(await searchPage.getProductCount()).toBeGreaterThanOrEqual(0);
  });

  test('sort by price low to high updates product order @regression', async ({ page }) => {
    const searchPage = new ProductSearchPage(page);

    await searchPage.goto();
    await searchPage.sortBy('price,asc');

    const prices = await searchPage.productPrices.allTextContents();
    const numericPrices = prices.map((p) => Number(p.replace(/[^0-9.]/g, '')));
    const sorted = [...numericPrices].sort((a, b) => a - b);
    expect(numericPrices).toEqual(sorted);
  });

  test('search reset clears query @regression', async ({ page }) => {
    const searchPage = new ProductSearchPage(page);

    await searchPage.goto();
    await searchPage.search('Hammer');
    await searchPage.resetSearch();

    await expect(searchPage.searchInput).toHaveValue('');
  });
});
