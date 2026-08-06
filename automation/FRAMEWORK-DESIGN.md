# Playwright Framework Design

Scalable Page Object Model (POM) framework for [Practice Software Testing](https://practicesoftwaretesting.com).

| Layer | URL |
|-------|-----|
| **UI** | `https://practicesoftwaretesting.com` |
| **API** | `https://api.practicesoftwaretesting.com` |

---

## Design Principles

1. **Separation of concerns** — tests orchestrate; pages interact; utils/api handle logic; config holds environment values.
2. **Single source of truth** — locators live in page objects; endpoints in API clients; data in `test-data/`.
3. **DRY** — shared behaviour in `BasePage`, base API client, and utilities.
4. **Tag-driven execution** — `@smoke` and `@regression` tags filter suites without duplicating files.
5. **Environment-agnostic** — URLs and credentials come from config/env, not hardcoded in tests.

---

## Folder Structure

```
automation/
├── config/                 # Environment and framework configuration
├── pages/                  # Page Object Model — UI interaction layer
├── api/                    # API client layer — request/response handling
├── tests/
│   ├── ui/                 # UI test specifications
│   └── api/                # API test specifications
├── fixtures/               # Playwright custom fixtures and setup hooks
├── test-data/              # Static and dynamic test data
├── utils/                  # Shared helper functions
├── reports/                # Generated HTML reports and artifacts
├── playwright.config.js
└── package.json
```

---

## Folder Purposes

### `config/`

**Why it exists:** Centralises all environment-specific and framework-wide settings so tests, pages, and API clients never hardcode URLs, timeouts, or credentials.

**Contains:**
- `environment.js` — reads `BASE_URL`, `API_BASE_URL` from env vars
- `constants.js` — timeouts, default headers, tag names
- `endpoints.js` — API route paths (e.g. `/users/login`, `/products`)

**Benefit:** Switching environments (staging → production) requires changing only `.env`, not every file.

---

### `pages/`

**Why it exists:** Implements the Page Object Model. Each page/section of the UI gets its own class that owns locators and user actions. When the UI changes, you update one file — not every test.

**Contains:**
- `BasePage.js` — shared methods (navigation, waits, common assertions)
- `HomePage.js`, `LoginPage.js`, `ProductPage.js`, etc.

**Rules:**
- Page objects expose **actions** (`login()`, `addToCart()`) and **queries** (`getProductTitle()`)
- Page objects do **not** contain assertions or test logic
- Locators are private to the page class

**Benefit:** Tests read like user stories; maintenance is localised to the page that changed.

---

### `api/`

**Why it exists:** Mirrors the `pages/` pattern for the API layer. Encapsulates HTTP methods, headers, auth tokens, and endpoint paths so API tests stay clean and consistent.

**Contains:**
- `BaseApiClient.js` — shared request setup, auth header injection, error handling
- `AuthApi.js`, `ProductsApi.js`, `UsersApi.js`, etc.

**Rules:**
- API clients return parsed response objects (status, body, headers)
- No assertions inside API clients
- Endpoint paths reference `config/endpoints.js`

**Benefit:** UI and API layers are independently maintainable; API tests don't repeat boilerplate request code.

---

### `tests/`

**Why it exists:** The execution layer. Tests are intentionally thin — they describe *what* to verify, not *how* to interact with the system.

**Structure:**
```
tests/
├── ui/          # Browser-based tests using page objects
└── api/         # HTTP tests using API clients
```

**Rules:**
- One test file per feature or user flow
- Use tags: `@smoke` for critical paths, `@regression` for full coverage
- Import page objects or API clients; never raw locators or fetch calls
- Assertions live here only

**Run by tag:**
```bash
npx playwright test --grep @smoke
npx playwright test --grep @regression
npx playwright test tests/ui/
npx playwright test tests/api/
```

**Benefit:** Clear ownership — UI testers work in `tests/ui/`, API testers in `tests/api/` — with shared infrastructure below.

---

### `fixtures/`

**Why it exists:** Playwright fixtures extend the test lifecycle — providing pre-configured page objects, authenticated sessions, or API clients to every test without setup boilerplate.

**Contains:**
- `base.fixture.js` — registers custom fixtures (e.g. `loginPage`, `productsApi`)
- `auth.fixture.js` — authenticated browser context or API token setup

**Difference from `test-data/`:** Fixtures handle **setup and dependency injection**; test-data holds **values**.

**Benefit:** Tests start in a ready state (`test('...', async ({ loggedInPage }) => { ... })`) without repeating login in every file.

---

### `test-data/`

**Why it exists:** Separates data from logic. Test inputs, expected outputs, and reference payloads live here — making data easy to find, update, and reuse across UI and API tests.

**Contains:**
- `users.js` — valid/invalid user credentials (values from env vars, not hardcoded secrets)
- `products.js` — product IDs, search terms, expected fields
- `expected-responses/` — sample API response shapes for validation

**Rules:**
- No functions or test logic — data only
- Sensitive values (passwords) always sourced from environment variables
- JSON files for large or complex payloads

**Benefit:** QA engineers and developers can update test inputs without touching test code or page objects.

---

### `utils/`

**Why it exists:** Houses cross-cutting helper functions used by pages, API clients, fixtures, and tests — anything that doesn't belong to a single page or endpoint.

**Contains:**
- `dateHelper.js` — date formatting, timestamp generation
- `stringHelper.js` — random string/email generators
- `assertionHelper.js` — custom assertion wrappers
- `fileHelper.js` — read/write test artifacts

**Rules:**
- Pure, stateless functions where possible
- No UI locators or API endpoint knowledge
- Well-named and unit-testable

**Benefit:** Prevents duplication of generic logic across page objects and test files.

---

### `reports/`

**Why it exists:** Stores generated execution artifacts — HTML reports, screenshots, videos, and traces — in one predictable location for debugging and assessment evidence.

**Configured in `playwright.config.js`:**
- HTML report → `reports/playwright-report/`
- Test artifacts → `reports/test-results/`
- Screenshots on failure, video on failure

**Benefit:** Clean separation of source code from generated output; easy to gitignore and attach to `execution-evidence/`.

---

## Data Flow

```
┌─────────────┐     uses      ┌─────────────┐
│   tests/    │──────────────▶│   pages/    │──▶ Browser (UI)
│  ui / api   │               └─────────────┘
└──────┬──────┘
       │ uses
       ▼
┌─────────────┐     uses      ┌─────────────┐
│  fixtures/  │──────────────▶│    api/     │──▶ HTTP (API)
└──────┬──────┘               └─────────────┘
       │ reads
       ▼
┌─────────────┐     reads     ┌─────────────┐
│ test-data/  │◀──────────────│   config/   │
└─────────────┘               └─────────────┘
       ▲
       │ uses
┌─────────────┐
│   utils/    │
└─────────────┘
```

---

## Tag Strategy

| Tag | Purpose | Example Scope |
|-----|---------|---------------|
| `@smoke` | Fast critical-path validation | Home page loads, login works, products API returns 200 |
| `@regression` | Full feature and edge-case coverage | Invalid login, empty cart, pagination, API error codes |

Tags are applied in test descriptions:
```js
test('home page loads @smoke', async ({ page }) => { ... });
test('invalid login shows error @regression', async ({ page }) => { ... });
```

---

## Configuration & Environment

| Variable | Purpose |
|----------|---------|
| `BASE_URL` | UI base URL |
| `API_BASE_URL` | API base URL |
| `TEST_USER_EMAIL` | Valid test user email |
| `TEST_USER_PASSWORD` | Valid test user password |
| `CI` | Enables retries and single-worker mode in CI |

---

## Maintenance Guidelines

| Change | Update |
|--------|--------|
| UI element moved/renamed | Relevant file in `pages/` only |
| API endpoint changed | `config/endpoints.js` + relevant `api/` client |
| New test user role needed | `test-data/users.js` |
| New environment | `.env` + `config/environment.js` |
| Shared wait/retry logic | `utils/` or `pages/BasePage.js` |
| Authenticated test setup | `fixtures/auth.fixture.js` |

---

## What This Framework Does Not Include (Yet)

- Test case implementations (`tests/ui/`, `tests/api/` are scaffolded only)
- CI/CD pipeline (GitHub Actions explicitly excluded)
- Page object or API client implementations (to be built per feature scope)
