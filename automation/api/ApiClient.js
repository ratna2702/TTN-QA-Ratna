// @ts-check
const { API_BASE_URL, ENDPOINTS } = require('./endpoints');

class ApiClient {
  /**
   * @param {import('@playwright/test').APIRequestContext} request
   * @param {{ baseURL?: string, token?: string }} [options]
   */
  constructor(request, options = {}) {
    this.request = request;
    this.baseURL = options.baseURL || API_BASE_URL;
    this.token = options.token || null;
  }

  /**
   * @param {Record<string, string>} [extra]
   */
  headers(extra = {}) {
    /** @type {Record<string, string>} */
    const headers = {
      Accept: 'application/json',
      'Content-Type': 'application/json',
      ...extra,
    };

    if (this.token) {
      headers.Authorization = `Bearer ${this.token}`;
    }

    return headers;
  }

  /**
   * @param {string} path
   * @param {import('@playwright/test').APIRequestContext['get'] extends (...args: infer A) => any ? A[1] : never} [options]
   */
  get(path, options = {}) {
    return this.request.get(`${this.baseURL}${path}`, {
      ...options,
      headers: this.headers(options.headers),
    });
  }

  /**
   * @param {string} path
   * @param {object} [options]
   */
  post(path, options = {}) {
    return this.request.post(`${this.baseURL}${path}`, {
      ...options,
      headers: this.headers(options.headers),
    });
  }

  /**
   * @param {string} path
   * @param {object} [options]
   */
  put(path, options = {}) {
    return this.request.put(`${this.baseURL}${path}`, {
      ...options,
      headers: this.headers(options.headers),
    });
  }

  /**
   * @param {object} user
   */
  async register(user) {
    const response = await this.post(ENDPOINTS.register, { data: user });
    return { response, body: await response.json() };
  }

  /**
   * @param {string} email
   * @param {string} password
   */
  async login(email, password) {
    const response = await this.post(ENDPOINTS.login, {
      data: { email, password },
    });
    const body = await response.json();

    if (response.ok() && body.access_token) {
      this.token = body.access_token;
    }

    return { response, body };
  }

  /**
   * Return the current bearer token (from login or manual set).
   */
  getToken() {
    return this.token;
  }

  /**
   * Clone client with the same token.
   */
  withToken(token) {
    return new ApiClient(this.request, { baseURL: this.baseURL, token });
  }

  async getProfile() {
    const response = await this.get(ENDPOINTS.me);
    return { response, body: await response.json() };
  }

  /**
   * @param {Record<string, string | number | boolean>} [params]
   */
  async getProducts(params = {}) {
    const query = new URLSearchParams(
      Object.entries(params).map(([key, value]) => [key, String(value)]),
    ).toString();
    const path = query ? `${ENDPOINTS.products}?${query}` : ENDPOINTS.products;
    const response = await this.get(path);
    return { response, body: await response.json() };
  }

  async getProductById(productId) {
    const response = await this.get(`${ENDPOINTS.products}/${productId}`);
    return { response, body: await response.json() };
  }

  async createCart() {
    const response = await this.post(ENDPOINTS.carts);
    return { response, body: await response.json() };
  }

  async getCart(cartId) {
    const response = await this.get(ENDPOINTS.cart(cartId));
    return { response, body: await response.json() };
  }

  /**
   * @param {string} cartId
   * @param {string} productId
   * @param {number} [quantity]
   */
  async addProductToCart(cartId, productId, quantity = 1) {
    const response = await this.put(ENDPOINTS.cartQuantity(cartId), {
      data: { product_id: productId, quantity },
    });
    return { response, body: await response.json() };
  }

  /**
   * @param {object} invoiceData
   */
  async generateInvoice(invoiceData) {
    const response = await this.post(ENDPOINTS.invoices, { data: invoiceData });
    const text = await response.text();
    let body;

    try {
      body = JSON.parse(text);
    } catch {
      body = { raw: text };
    }

    return { response, body };
  }

  async getInvoices(page = 1) {
    const response = await this.get(`${ENDPOINTS.invoices}?page=${page}`);
    return { response, body: await response.json() };
  }

  /**
   * @param {boolean} [inStockOnly]
   */
  async findInStockProduct(inStockOnly = true) {
    const { response, body } = await this.getProducts(
      inStockOnly ? { in_stock: true } : {},
    );

    if (!response.ok()) {
      throw new Error(`Failed to load products: ${response.status()}`);
    }

    const product =
      body.data?.find((item) => item.in_stock) || body.data?.[0];

    if (!product?.id) {
      throw new Error('No product available for cart tests');
    }

    return product;
  }
}

module.exports = { ApiClient };
