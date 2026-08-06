# Traceability Matrix

Maps requirements and documented test cases to automated Playwright specs.

| Req ID | Manual / UI / API ID | Area | Automation file | Tag |
|--------|----------------------|------|-----------------|-----|
| REQ-01 | API-001 | API health | `tests/api/api.regression.spec.js` | @regression |
| REQ-02 | UI-001, API-002 | Product listing | `tests/product-search.smoke.spec.js`, `tests/api/api.smoke.spec.js` | @smoke |
| REQ-03 | UI-002, API-003 | Search / filter | `tests/product-search.regression.spec.js` | @regression |
| REQ-07 | UI-004, API-004 | Login | `tests/login.smoke.spec.js`, `tests/api/api.smoke.spec.js` | @smoke |
| REQ-07 | UI-005, API-005 | Invalid login | `tests/login.smoke.spec.js`, `tests/api/api.regression.spec.js` | @smoke / @regression |
| REQ-08 | MAN-002 | Registration | `tests/registration.smoke.spec.js`, `tests/api/api.smoke.spec.js` | @smoke |
| REQ-09 | API-006 | User profile / token | `tests/api/api.smoke.spec.js` | @smoke |
| REQ-10 | UI-006, MAN-004 | Cart | `tests/cart.smoke.spec.js`, `tests/cart.regression.spec.js` | @smoke / @regression |
| REQ-11 | UI-007, MAN-001 | Checkout | `tests/checkout.smoke.spec.js`, `tests/checkout.regression.spec.js` | @smoke / @regression |
| REQ-12 | — | Invoices (UI) | `tests/invoice.smoke.spec.js`, `tests/invoice.regression.spec.js` | @smoke / @regression |
| REQ-13 | API-007 | Admin authz | `tests/api/api.regression.spec.js` | @regression |
| REQ-14 | — | API cart | `tests/api/api.smoke.spec.js` | @smoke |
| REQ-15 | — | API invoice | `tests/api/api.smoke.spec.js` | @smoke |
| REQ-16 | MAN-006 | Role-based access | `tests/login.regression.spec.js` (partial) | @regression |
| REQ-17 | MAN-007 | Forgot password | `tests/login.regression.spec.js` | @regression |

## Manual-only (not automated)

| ID | Title | Reason |
|----|-------|--------|
| MAN-005 | Account profile update | Not yet automated |
| MAN-006 | Role-based access (full) | Admin UI not in automation scope |
| MAN-001 | Full E2E purchase + payment | Partially covered by checkout smoke |

## API documented but not automated

| ID | Title | Priority for follow-up |
|----|-------|------------------------|
| API-BND-001 | Page beyond last page | Medium |
| API-VAL-001 | Weak password register | Medium |
| API-AUZ-002 | Admin user list (200) | Low (needs admin token) |
