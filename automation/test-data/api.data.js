// @ts-check

const VALID_CUSTOMER_EMAIL =
  process.env.TEST_USER_EMAIL || 'customer@practicesoftwaretesting.com';
const VALID_CUSTOMER_PASSWORD =
  process.env.TEST_USER_PASSWORD || 'welcome01';

/** Billing address validated by the Toolshop API geocoding rules. */
const VALID_BILLING = {
  billing_street: 'Zoey Shore',
  billing_city: 'Hesselbury',
  billing_state: 'Florida',
  billing_country: 'TG',
  billing_postal_code: '1234AA',
};

/** UI checkout billing — geocoding-validated (matches API billing). */
const VALID_UI_BILLING = {
  country: 'Togo',
  postalCode: '1234AA',
  houseNumber: '10',
  street: 'Zoey Shore',
  city: 'Hesselbury',
  state: 'Florida',
};

/**
 * @returns {object}
 */
function buildRegistrationPayload() {
  const unique = Date.now();
  return {
    first_name: 'Api',
    last_name: 'Tester',
    email: `api.user.${unique}@example.com`,
    password: `Zx9!mK${unique}aQw7`,
    dob: '1980-02-02',
    phone: '1234567890',
    address: {
      street: 'Test Street 1',
      city: 'Vienna',
      state: 'Vienna',
      country: 'Austria',
      postal_code: '1010',
    },
  };
}

/**
 * @param {string} cartId
 * @returns {object}
 */
function buildInvoicePayload(cartId) {
  return {
    cart_id: cartId,
    payment_method: 'cash-on-delivery',
    payment_details: {},
    ...VALID_BILLING,
  };
}

module.exports = {
  VALID_CUSTOMER_EMAIL,
  VALID_CUSTOMER_PASSWORD,
  VALID_BILLING,
  VALID_UI_BILLING,
  buildRegistrationPayload,
  buildInvoicePayload,
};
