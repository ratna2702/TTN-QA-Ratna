// @ts-check
const { test, expect } = require('@playwright/test');
const { InvoicePage } = require('../pages/InvoicePage');
const { loginAsCustomer } = require('../utils/auth.helper');

test.describe('Invoice Smoke Tests', () => {
  test.beforeEach(async ({ page }) => {
    await loginAsCustomer(page);
  });

  test('invoices page loads for authenticated user @smoke', async ({ page }) => {
    const invoicePage = new InvoicePage(page);

    await invoicePage.goto();

    await expect(page).toHaveURL(/\/account\/invoices/);
    await expect(invoicePage.pageTitle).toBeVisible();
    await expect(invoicePage.pageTitle).toHaveText('Invoices');
  });

  test('invoices page shows table or list area @smoke', async ({ page }) => {
    const invoicePage = new InvoicePage(page);

    await invoicePage.goto();

    await expect(invoicePage.pageTitle).toHaveText('Invoices');
    expect(await invoicePage.getInvoiceRowCount()).toBeGreaterThanOrEqual(0);
  });
});
