// @ts-check

class InvoicePage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
    this.path = '/account/invoices';

    this.pageTitle = page.getByTestId('page-title');
    this.paginationNext = page.getByTestId('pagination-next');
    this.paginationPrev = page.getByTestId('pagination-prev');
    this.invoiceTable = page.locator('table');
    this.invoiceRows = page.locator('table tbody tr');
  }

  async goto() {
    await this.page.goto(this.path);
    await this.pageTitle.waitFor({ state: 'visible' });
  }

  async getPageTitleText() {
    return this.pageTitle.innerText();
  }

  async getInvoiceRowCount() {
    return this.invoiceRows.count();
  }

  async isPaginationVisible() {
    return this.paginationNext.isVisible();
  }
}

module.exports = { InvoicePage };
