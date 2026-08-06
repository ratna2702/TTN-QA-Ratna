// @ts-check

const API_BASE_URL =
  process.env.API_BASE_URL || 'https://api.practicesoftwaretesting.com';

const ENDPOINTS = {
  status: '/status',
  register: '/users/register',
  login: '/users/login',
  me: '/users/me',
  products: '/products',
  carts: '/carts',
  cart: (cartId) => `/carts/${cartId}`,
  cartQuantity: (cartId) => `/carts/${cartId}/product/quantity`,
  invoices: '/invoices',
};

module.exports = { API_BASE_URL, ENDPOINTS };
