# Project Information

## Application Under Test

| Field | Details |
|-------|---------|
| **Application Name** | Practice Software Testing — Toolshop v5.0 |
| **URL / Base URL** | https://practicesoftwaretesting.com |
| **Version** | 5.0 |
| **Environment** | Production (public practice app) |

## Scope

### In Scope

- User registration and login (email/password)
- Product catalog — browse, search, filter, sort
- Product detail and add-to-cart
- Cart management and checkout (multi-step wizard)
- Billing address and payment method selection
- Invoices (authenticated user)
- REST API — users, products, carts, invoices
- Smoke and regression test coverage (manual, UI, API, automation)

### Out of Scope

- Google SSO end-to-end automation
- Admin panel full regression
- Performance / load testing
- Payment gateway integration (real transactions)
- Mobile-specific testing

## Test Environment

| Field | Details |
|-------|---------|
| **Browser(s)** | Chromium, Firefox, WebKit (Playwright) |
| **OS** | macOS (local execution) |
| **API Base URL** | https://api.practicesoftwaretesting.com |
| **API Documentation** | https://api.practicesoftwaretesting.com/api/documentation |
| **Test Accounts** | Public practice accounts — use `.env` locally; do not commit credentials |

| Role | Email (reference) |
|------|-------------------|
| Customer | `customer@practicesoftwaretesting.com` |
| Admin | `admin@practicesoftwaretesting.com` |

## Key Features to Test

1. Authentication — register, login, session, profile
2. Product discovery — listing, search, filters, sort
3. Cart and checkout — add to cart, wizard steps, billing, payment
4. Invoices — list and display for authenticated users
5. API — health, CRUD flows, auth token, role-based access

## References

- Application: https://practicesoftwaretesting.com
- API: https://api.practicesoftwaretesting.com
- GitHub: https://github.com/testsmith-io/practice-software-testing
- Framework design: [automation/FRAMEWORK-DESIGN.md](./automation/FRAMEWORK-DESIGN.md)
