// @ts-check
const { ApiClient } = require('../api/ApiClient');
const { API_BASE_URL, ENDPOINTS } = require('../api/endpoints');

/**
 * Create a reusable API client backed by Playwright request context.
 * @param {import('@playwright/test').APIRequestContext} request
 * @param {{ baseURL?: string, token?: string }} [options]
 */
function createApiClient(request, options = {}) {
  return new ApiClient(request, options);
}

module.exports = {
  ApiClient,
  createApiClient,
  API_BASE_URL,
  ENDPOINTS,
};
