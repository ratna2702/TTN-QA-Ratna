// @ts-check

class ProductSearchPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
    this.path = '/';

    this.searchInput = page.getByTestId('search-query');
    this.searchSubmit = page.getByTestId('search-submit');
    this.searchReset = page.getByTestId('search-reset');
    this.sortSelect = page.getByTestId('sort');
    this.ecoFriendlyFilter = page.getByTestId('eco-friendly-filter');
    this.productCards = page.locator('[data-test^="product-"]');
    this.productNames = page.getByTestId('product-name');
    this.productPrices = page.getByTestId('product-price');
    this.paginationNext = page.getByTestId('pagination-next');
    this.paginationPrev = page.getByTestId('pagination-prev');
  }

  async goto() {
    await this.page.goto(this.path);
    await this.searchInput.waitFor({ state: 'visible' });
  }

  async search(keyword) {
    await this.searchInput.fill(keyword);
    await this.searchSubmit.click();
  }

  async resetSearch() {
    await this.searchReset.click();
  }

  /**
   * @param {string} value
   */
  async sortBy(value) {
    await this.sortSelect.selectOption(value);
  }

  async toggleEcoFriendly() {
    await this.ecoFriendlyFilter.check();
  }

  async openProductByName(name) {
    await this.page.getByTestId('product-name').filter({ hasText: name }).first().click();
  }

  async getProductCount() {
    return this.productNames.count();
  }

  async getVisibleProductNames() {
    return this.productNames.allTextContents();
  }
}

module.exports = { ProductSearchPage };
