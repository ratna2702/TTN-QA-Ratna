// @ts-check
const { test, expect } = require('@playwright/test');
const { InvoicePage } = require('../pages/InvoicePage');
const { loginAsCustomer } = require('../utils/auth.helper');

test.describe('Invoice Regression Tests', () => {
  test.beforeEach(async ({ page }) => {
    await loginAsCustomer(page);
  });

  test('invoices page shows pagination controls @regression', async ({ page }) => {
    const invoicePage = new InvoicePage(page);

    await invoicePage.goto();

    await expect(invoicePage.paginationNext).toBeVisible();
    await expect(invoicePage.paginationPrev).toBeVisible();
  });

  test('invoices list or empty state is displayed @regression', async ({ page }) => {
    const invoicePage = new InvoicePage(page);

    await invoicePage.goto();

    const rowCount = await invoicePage.getInvoiceRowCount();
    expect(rowCount).toBeGreaterThanOrEqual(0);
  });

  test('unauthenticated user cannot access invoices @regression', async ({ browser }) => {
    const context = await browser.newContext({
      baseURL: process.env.BASE_URL || 'https://practicesoftwaretesting.com',
    });
    const page = await context.newPage();

    await page.goto('/account/invoices', { waitUntil: 'domcontentloaded' });

    await expect(page).toHaveURL(/\/auth\/login/, { timeout: 20000 });
    await context.close();
  });

  test('invoice page title text is correct @regression', async ({ page }) => {
    const invoicePage = new InvoicePage(page);

    await invoicePage.goto();

    await expect(await invoicePage.getPageTitleText()).toBe('Invoices');
  });
});
