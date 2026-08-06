# Test Automation

Playwright JavaScript framework using Page Object Model (UI) and a reusable API client for [Practice Software Testing — Toolshop v5.0](https://practicesoftwaretesting.com).

| Layer | URL |
|-------|-----|
| **UI** | `https://practicesoftwaretesting.com` |
| **API** | `https://api.practicesoftwaretesting.com` |

**Framework design:** [FRAMEWORK-DESIGN.md](./FRAMEWORK-DESIGN.md)

---

## Installation

**Prerequisites**

- [Node.js](https://nodejs.org/) 18 or later
- npm

**Install dependencies and browsers**

```bash
cd automation
npm install
npx playwright install
```

---

## Setup

1. Copy the environment template:

```bash
cp .env.example .env
```

2. Set values in `.env` (optional — defaults target the public practice app):

| Variable | Description | Default |
|----------|-------------|---------|
| `BASE_URL` | UI base URL | `https://practicesoftwaretesting.com` |
| `API_BASE_URL` | API base URL | `https://api.practicesoftwaretesting.com` |
| `TEST_USER_EMAIL` | Test customer email | `customer@practicesoftwaretesting.com` |
| `TEST_USER_PASSWORD` | Test customer password | *(set locally; do not commit)* |

> Use the public practice credentials only in local `.env`. Never commit secrets to the repository.

---

## Execution

### Run all tests

```bash
npm test                  # All browsers (Chromium, Firefox, WebKit)
npm run test:chromium     # Chromium only (recommended for local runs)
```

### Smoke command

Critical-path tests tagged `@smoke`:

```bash
npm run test:smoke
```

Equivalent:

```bash
npx playwright test --grep @smoke --project=chromium
```

### Regression command

Broader coverage tagged `@regression`:

```bash
npm run test:regression
```

Equivalent:

```bash
npx playwright test --grep @regression --project=chromium
```

### Other useful commands

```bash
npm run test:api          # API tests only
npm run test:ui           # Playwright UI mode
npm run test:headed       # Run with browser visible
npm run test:debug        # Debug mode
npm run report            # Open HTML report
npm run codegen           # Record tests with Codegen
```

**Run a specific file**

```bash
npx playwright test tests/login.smoke.spec.js --project=chromium
```

**Run by area**

```bash
npx playwright test tests/cart --project=chromium
npx playwright test tests/api --project=chromium
```

---

## Report location

After a test run, artifacts are written under `automation/reports/`:

| Path | Contents |
|------|----------|
| `reports/playwright-report/` | HTML report (open with `npm run report`) |
| `reports/test-results/` | Screenshots, videos, traces on failure |

---

## Folder structure

```
automation/
├── api/                        # API client layer
│   ├── ApiClient.js            # Reusable request-context client
│   └── endpoints.js            # API route constants
├── pages/                      # Page Object Model (UI)
│   ├── LoginPage.js
│   ├── RegistrationPage.js
│   ├── ProductSearchPage.js
│   ├── ProductPage.js
│   ├── CartPage.js
│   ├── CheckoutPage.js
│   └── InvoicePage.js
├── tests/                      # Test specifications
│   ├── api/
│   │   └── api.smoke.spec.js   # API smoke tests (@api @smoke)
│   ├── login.smoke.spec.js
│   ├── login.regression.spec.js
│   ├── registration.smoke.spec.js
│   ├── registration.regression.spec.js
│   ├── product-search.smoke.spec.js
│   ├── product-search.regression.spec.js
│   ├── cart.smoke.spec.js
│   ├── cart.regression.spec.js
│   ├── checkout.smoke.spec.js
│   ├── checkout.regression.spec.js
│   ├── invoice.smoke.spec.js
│   └── invoice.regression.spec.js
├── utils/                      # Shared helpers
│   ├── auth.helper.js          # UI login helper
│   ├── api.helper.js           # API client factory
│   └── product.helper.js       # Dynamic product discovery
├── test-data/                  # Test inputs and payloads
│   └── api.data.js
├── fixtures/                   # Playwright custom fixtures (reserved)
├── reports/                    # HTML reports & artifacts (gitignored)
├── FRAMEWORK-DESIGN.md
├── playwright.config.js
├── package.json
└── .env.example
```

---

## Test tagging

Tests use title tags for suite selection:

| Tag | Purpose |
|-----|---------|
| `@smoke` | Fast critical-path checks |
| `@regression` | Extended functional coverage |
| `@api` | API tests (request context) |

---

## Coverage areas

| Area | Smoke | Regression |
|------|-------|------------|
| Login | ✓ | ✓ |
| Registration | ✓ | ✓ |
| Product Search | ✓ | ✓ |
| Cart | ✓ | ✓ |
| Checkout | ✓ | ✓ |
| Invoice | ✓ | ✓ |
| API (register, login, token, products, cart, invoice) | ✓ | — |

---

## Notes

- UI tests use `data-test` attributes (`testIdAttribute` in `playwright.config.js`).
- Tests run with `workers: 1` to reduce flakiness on the shared public database.
- Default timeout is 60 seconds per test.
