// @ts-check
const { test, expect } = require('@playwright/test');
const { ProductSearchPage } = require('../pages/ProductSearchPage');

test.describe('Product Search Smoke Tests', () => {
  test('home page displays product listing @smoke', async ({ page }) => {
    const searchPage = new ProductSearchPage(page);

    await searchPage.goto();

    await expect(page).toHaveURL(/practicesoftwaretesting\.com\/?$/);
    await expect(searchPage.searchInput).toBeVisible();
    await expect(searchPage.productNames.first()).toBeVisible();
  });

  test('search returns matching products @smoke', async ({ page }) => {
    const searchPage = new ProductSearchPage(page);

    await searchPage.goto();
    await searchPage.search('Hammer');
    await expect(searchPage.productNames.first()).toBeVisible({ timeout: 15000 });

    const names = await searchPage.getVisibleProductNames();
    expect(names.length).toBeGreaterThan(0);
    expect(names.some((name) => /hammer/i.test(name))).toBeTruthy();
  });

  test('product detail opens from search results @smoke', async ({ page }) => {
    const searchPage = new ProductSearchPage(page);

    await searchPage.goto();
    await searchPage.search('Pliers');
    await searchPage.openProductByName('Pliers');

    await expect(page).toHaveURL(/\/product\//);
    await expect(page.getByTestId('product-name')).toBeVisible();
    await expect(page.getByTestId('add-to-cart')).toBeVisible();
  });
});
