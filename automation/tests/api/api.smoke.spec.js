// @ts-check
const { test, expect } = require('@playwright/test');
const { ApiClient } = require('../../api/ApiClient');
const {
  VALID_CUSTOMER_EMAIL,
  VALID_CUSTOMER_PASSWORD,
  buildRegistrationPayload,
  buildInvoicePayload,
} = require('../../test-data/api.data');

test.describe('API Smoke Tests', () => {
  test.describe.configure({ mode: 'serial' });

  test('register new user @api @smoke', async ({ request }) => {
    const api = new ApiClient(request);
    const user = buildRegistrationPayload();

    const { response, body } = await api.register(user);

    expect(response.status()).toBe(201);
    expect(body).toMatchObject({
      first_name: user.first_name,
      last_name: user.last_name,
      email: user.email,
    });
    expect(body.id).toBeTruthy();
  });

  test('login returns access token @api @smoke', async ({ request }) => {
    const api = new ApiClient(request);

    const { response, body } = await api.login(
      VALID_CUSTOMER_EMAIL,
      VALID_CUSTOMER_PASSWORD,
    );

    expect(response.status()).toBe(200);
    expect(body.access_token).toBeTruthy();
    expect(body.token_type).toMatch(/bearer/i);
    expect(body.expires_in).toBeGreaterThan(0);
    expect(api.getToken()).toBe(body.access_token);
  });

  test('get token grants access to user profile @api @smoke', async ({ request }) => {
    const api = new ApiClient(request);

    await api.login(VALID_CUSTOMER_EMAIL, VALID_CUSTOMER_PASSWORD);
    expect(api.getToken()).toBeTruthy();

    const { response, body } = await api.getProfile();

    expect(response.status()).toBe(200);
    expect(body.email).toBe(VALID_CUSTOMER_EMAIL);
    expect(body.first_name).toBeTruthy();
    expect(body.last_name).toBeTruthy();
  });

  test('get products returns paginated list @api @smoke', async ({ request }) => {
    const api = new ApiClient(request);

    const { response, body } = await api.getProducts({ page: 1 });

    expect(response.status()).toBe(200);
    expect(Array.isArray(body.data)).toBeTruthy();
    expect(body.data.length).toBeGreaterThan(0);
    expect(body.data[0]).toMatchObject({
      id: expect.any(String),
      name: expect.any(String),
      price: expect.any(Number),
    });
    expect(body).toHaveProperty('current_page', 1);
  });

  test('create cart and add product @api @smoke', async ({ request }) => {
    const api = new ApiClient(request);

    await api.login(VALID_CUSTOMER_EMAIL, VALID_CUSTOMER_PASSWORD);
    const product = await api.findInStockProduct();

    const { response: cartResponse, body: cart } = await api.createCart();
    expect(cartResponse.status()).toBe(201);
    expect(cart.id).toBeTruthy();

    const { response: addResponse, body: addBody } = await api.addProductToCart(
      cart.id,
      product.id,
      1,
    );

    expect(addResponse.status()).toBe(200);
    expect(addBody.result).toMatch(/item added or updated/i);
  });

  test('generate invoice for cart @api @smoke', async ({ request }) => {
    const api = new ApiClient(request);

    await api.login(VALID_CUSTOMER_EMAIL, VALID_CUSTOMER_PASSWORD);
    const product = await api.findInStockProduct();

    const { body: cart } = await api.createCart();
    await api.addProductToCart(cart.id, product.id, 1);

    const { response, body } = await api.generateInvoice(
      buildInvoicePayload(cart.id),
    );

    expect(response.status()).toBe(201);
    expect(body.id).toBeTruthy();
    expect(body.invoice_number).toMatch(/^INV-/);
    expect(body.billing_city).toBeTruthy();
    expect(body.billing_country).toBeTruthy();
  });
});
