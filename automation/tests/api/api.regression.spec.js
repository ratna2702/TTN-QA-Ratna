// @ts-check
const { test, expect } = require('@playwright/test');
const { ApiClient } = require('../../api/ApiClient');
const {
  VALID_CUSTOMER_EMAIL,
  VALID_CUSTOMER_PASSWORD,
} = require('../../test-data/api.data');

test.describe('API Regression Tests', () => {
  test('API-001 health check returns application status @api @regression', async ({
    request,
  }) => {
    const api = new ApiClient(request);
    const { response, body } = await api.get('/status').then(async (response) => ({
      response,
      body: await response.json(),
    }));

    expect(response.status()).toBe(200);
    expect(body.app_name).toBeTruthy();
    expect(body.version).toBeTruthy();
    expect(body.environment).toBeTruthy();
  });

  test('API-005 invalid login is rejected @api @regression', async ({ request }) => {
    const api = new ApiClient(request);
    const { response, body } = await api.login(
      'invalid@example.com',
      'wrongpassword',
    );

    expect(response.status()).toBe(401);
    expect(body.access_token).toBeFalsy();
  });

  test('API-NEG-003 access profile without token returns 401 @api @regression', async ({
    request,
  }) => {
    const api = new ApiClient(request);
    const response = await api.get('/users/me');

    expect(response.status()).toBe(401);
  });

  test('API-007 customer denied access to user list @api @regression', async ({
    request,
  }) => {
    const api = new ApiClient(request);
    await api.login(VALID_CUSTOMER_EMAIL, VALID_CUSTOMER_PASSWORD);

    const response = await api.get('/users');

    expect([401, 403]).toContain(response.status());
  });

  test('API-NEG-002 non-existent product returns 404 @api @regression', async ({
    request,
  }) => {
    const api = new ApiClient(request);
    const { response } = await api.getProductById('invalid-product-id');

    expect(response.status()).toBe(404);
  });
});
