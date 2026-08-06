# AI Prompts: Requirements & Planning

Documentation of AI-assisted prompts used during project setup, framework planning, and requirements gathering for this QA assessment.

| Field | Value |
|-------|-------|
| **Phase** | Requirements & Planning |
| **Tool** | Cursor (AI Agent) |
| **Application Under Test** | [Practice Software Testing](https://practicesoftwaretesting.com) |
| **API Documentation** | https://api.practicesoftwaretesting.com/api/documentation |

---

## Prompt 001: Repository Setup

### Goal

Clone the assessment repository to begin work.

### Prompt

```
git clone https://github.com/ratna2702/TTN-QA-Ratna.git
```

### Output Summary

- Cloned empty repository into `TTN-QA-Ratna/` within the workspace
- Confirmed remote origin and noted existing assignment files in parent folder

### Review & Validation

- Verified clone succeeded (`git remote -v`)
- Confirmed repository was empty (no commits yet)
- Accepted as-is; no changes required

---

## Prompt 002: Playwright Initialization

### Goal

Initialize Playwright as the test automation framework.

### Prompt

```
npm init playwright@latest
```

### Output Summary

- Initialized Playwright in `automation/` with TypeScript defaults
- Created `playwright.config.ts`, `e2e/example.spec.ts`, `package.json`
- Installed Chromium, Firefox, and WebKit browsers

### Review & Validation

- Verified `npx playwright test` passed (2 example tests on Chromium)
- **Modified:** Reconfigured per Prompt 003 (switched to JavaScript and `tests/` folder)

---

## Prompt 003: Playwright Configuration Preferences

### Goal

Align Playwright init options with assessment requirements.

### Prompt

```
JavaScript

tests

GitHub Actions → No

Install browsers → Yes
```

### Output Summary

- Reinitialized Playwright with JavaScript (`playwright.config.js`)
- Test directory set to `tests/` (moved from default `e2e/`)
- Browsers installed; no GitHub Actions workflow added

### Review & Validation

- Confirmed `playwright.config.js` uses `testDir: './tests'`
- Confirmed no `.github/workflows/` directory created
- Re-ran `npm run test:chromium` — 2 tests passed
- Accepted configuration; removed leftover TypeScript artifacts (`playwright.config.ts`, `e2e/`)

---

## Prompt 004: Complete Playwright Project Setup

### Goal

Finalize a production-ready project structure with scripts, config, and documentation.

### Prompt

```
Setup Playwright project
```

### Output Summary

- Added npm scripts (`test`, `test:chromium`, `test:ui`, `test:headed`, `test:debug`, `report`, `codegen`)
- Configured HTML reports under `reports/playwright-report`
- Enabled screenshots and video on failure
- Created `fixtures/test-data.js`, `utils/helpers.js`, `.env.example`
- Updated `automation/README.md` with setup and run instructions

### Review & Validation

- Verified tests pass after setup changes
- **Modified:** `BASE_URL` still defaulted to `playwright.dev` — to be updated when targeting Practice Software Testing (Prompt 005)
- Folder structure aligned with assessment README

---

## Prompt 005: Framework Requirements & Understanding

### Goal

Establish framework design requirements before writing automation code.

### Prompt

```
You are an experienced QA Automation Engineer.

We are building a Playwright JavaScript automation framework for an AI-assisted QA assessment.

System Under Test:

UI
https://practicesoftwaretesting.com

API
https://api.practicesoftwaretesting.com/api/documentation

Framework Requirements

- Playwright
- JavaScript
- Page Object Model
- Reusable utilities
- Smoke and Regression tags
- HTML reports
- Screenshots on failure
- Clean folder structure
- Easy maintenance

Do not generate code yet.

Only understand the project.
Reply with your understanding.
```

### Output Summary

AI produced a structured understanding covering:

| Area | Key Points |
|------|------------|
| **Purpose** | Maintainable framework supporting full QA workflow (manual, API, automation, evidence) |
| **System Under Test** | UI at practicesoftwaretesting.com; API at api.practicesoftwaretesting.com |
| **Architecture** | POM (`pages/`), separated UI/API tests, fixtures, utils, config, reports |
| **Test strategy** | `@smoke` for critical paths; `@regression` for broader coverage |
| **Current vs. target** | Basic Playwright setup exists; POM, tags, and real-app tests still needed |

### Review & Validation

- **Accepted:** Architecture proposal (pages, tests/ui, tests/api, utils, fixtures, config)
- **Accepted:** Smoke vs. regression tagging strategy via Playwright `--grep`
- **Accepted:** Dual UI + API testing scope
- **To verify manually:** Explore practicesoftwaretesting.com and API docs to confirm feature scope before test design
- **To verify manually:** Identify in-scope flows (products, cart, auth, checkout) against assignment brief
- **Rejected (for now):** Premature code generation — explicitly deferred per prompt instruction

---

### Next Steps

1. ~~Explore UI and API documentation manually~~ ✅ Completed (Prompt 010)
2. Fill in `project-info.md` with application scope
3. Write functional and API test cases
4. ~~Scaffold framework folder structure~~ ✅ Completed (Prompts 007–008)
5. Implement page objects, API clients, and tagged tests
6. Map automated tests to manual/API test case IDs

---

## Prompt 006: Framework Design (POM)

### Goal

Design a scalable Playwright framework using Page Object Model with defined layers.

### Prompt

```
Design a scalable Playwright framework using Page Object Model.

Include

pages
tests
fixtures
utils
test-data
api
config

Explain why each folder exists.

Do not generate test cases.
```

### Output Summary

AI produced `automation/FRAMEWORK-DESIGN.md` with:

| Folder | Purpose |
|--------|---------|
| `config/` | Environment URLs, constants, API endpoints |
| `pages/` | POM — locators and UI actions |
| `api/` | API client layer — HTTP requests |
| `tests/` | Thin test specs (ui/ and api/ subfolders proposed) |
| `fixtures/` | Playwright custom fixtures and setup hooks |
| `test-data/` | Static inputs and expected payloads |
| `utils/` | Shared stateless helpers |
| `reports/` | HTML reports and artifacts |

Also documented data flow diagram, tag strategy (`@smoke`, `@regression`), and maintenance guidelines.

### Review & Validation

- **Accepted:** Separation of concerns across layers
- **Accepted:** Fixtures vs test-data distinction
- **Modified:** Final folder structure simplified per Prompt 008 (removed `config/`, flattened `tests/`)
- **Rejected:** Test case generation — explicitly deferred

---

## Prompt 007: Folder Structure Only

### Goal

Create empty framework folders following Playwright best practices — no code files.

### Prompt

```
Generate folder structure only.

No code.

Only folders.

Use Playwright best practices.
```

### Output Summary

Created folder scaffolding including `pages/components/`, `tests/ui/`, `tests/api/`, `test-data/expected-responses/`, `.auth/`, and `reports/` subfolders.

### Review & Validation

- **Modified:** Structure simplified in Prompt 008 to match assessment specification
- Removed README files and code files from framework folders per "folders only" instruction

---

## Prompt 008: Final Folder Structure

### Goal

Align automation directory to the specified flat structure.

### Prompt

```
automation

pages/

tests/

api/

fixtures/

utils/

test-data/

reports/

playwright.config.js

package.json
```

### Output Summary

Final structure established:

```
automation/
├── pages/
├── tests/
├── api/
├── fixtures/
├── utils/
├── test-data/
├── reports/
├── playwright.config.js
└── package.json
```

Removed extra subfolders (`config/`, `tests/ui/`, `tests/api/`, `pages/components/`, `.auth/`).

### Review & Validation

- **Accepted:** Matches assessment specification exactly
- All seven folders empty and ready for implementation
- `playwright.config.js` and `package.json` retained at root

---

## Prompt 009: Framework Structure Confirmation

### Goal

Confirm Playwright framework structure is complete.

### Prompt

```
Created Playwright framework structure
```

### Output Summary

Confirmed framework scaffolding is in place with Playwright installed, browsers configured, npm scripts available, and HTML reports/screenshots on failure enabled.

### Review & Validation

- **Accepted:** Structure ready for page objects, API clients, and tagged tests
- **Pending:** Set `BASE_URL` in `.env` to Practice Software Testing URLs

---

## Prompt 010: Application Requirements Analysis

### Goal

Analyse Practice Software Testing application requirements and produce test planning artefacts.

### Prompt

```
Read these application requirements.

Identify

Business flows

Risks

Functional areas

Smoke candidates

Regression candidates

Edge cases

Provide a traceability matrix.
```

### Output Summary

AI analysed UI (`practicesoftwaretesting.com`) and API (`api.practicesoftwaretesting.com`) and produced:

| Artefact | Count |
|----------|-------|
| Business flows | 15 (BF-01 to BF-15) |
| Functional areas | 13 |
| Risks | 12 (R-01 to R-12) |
| Smoke candidates | 10 (SM-01 to SM-10) |
| Regression candidates | 20 (RG-01 to RG-20) |
| Edge cases | 18 (EC-01 to EC-18) |
| Requirements (traceability) | 18 (REQ-01 to REQ-18) |

**Key business flows identified:**
- BF-01 Guest product discovery
- BF-04 User login (email + Google SSO)
- BF-05 Cart management
- BF-06 Checkout & payment
- BF-11 Admin user management

**Key risks identified:**
- R-01 Shared public database (data pollution)
- R-02 Unauthenticated write access on some API endpoints
- R-04 JWT expiry (5 minutes)
- R-07 Wildcard/unicode input in search
- R-10 UI–API desync

**Smoke priority:** API health, home page load, product list, login, cart add  
**Regression priority:** Auth, cart, checkout, admin role checks, error handling

### Review & Validation

- **Accepted:** Business flows and functional area breakdown
- **Accepted:** Risk register — aligns with known Toolshop API behaviour (per Evil Tester guide and GitHub docs)
- **Accepted:** Smoke/regression split and traceability matrix structure
- **To verify manually:** Confirm checkout/payment flow steps on live UI
- **To verify manually:** Validate Google SSO scope for assessment
- **To verify manually:** Cross-check API endpoint auth requirements in Swagger UI
- **Modified:** Default test accounts confirmed from official repo (`customer@`, `admin@`, password `welcome01`)

### Traceability Matrix Summary

| Req ID | Area | Smoke | Regression |
|--------|------|-------|------------|
| REQ-01 | API health | SM-01 | — |
| REQ-02 | Product catalog | SM-02, SM-03 | RG-14 |
| REQ-07 | User login | SM-06, SM-07 | RG-13, RG-18 |
| REQ-10 | Cart | SM-09 | RG-06 |
| REQ-11 | Checkout | — | RG-07, RG-08 |
| REQ-15 | Admin users | — | RG-12, RG-13 |

Full matrix maps REQ-01 to REQ-18 across business flows, risks, smoke, regression, edge cases, and automation layers.

---

## Planning Decisions (Updated)

### Framework Structure (Final)

```
automation/
├── pages/              # Page Object Model
├── tests/              # Test specs (@smoke, @regression)
├── api/                # API client layer
├── fixtures/           # Playwright custom fixtures
├── test-data/          # Test inputs and expected data
├── utils/              # Shared helpers
├── reports/            # HTML reports & artifacts
├── playwright.config.js
└── package.json
```

### Application Scope (Confirmed)

| Item | Value |
|------|-------|
| Application | Practice Software Testing — Toolshop v5.0 |
| UI URL | `https://practicesoftwaretesting.com` |
| API URL | `https://api.practicesoftwaretesting.com` |
| API endpoints | `/products`, `/users`, `/carts`, `/brands`, `/categories`, `/invoices`, `/payment`, `/messages`, `/images`, `/reports` |
| Auth | Bearer token via `POST /users/login` (5-min expiry) |
| Roles | `user`, `admin` |

### Test Accounts (Reference Only)

| Role | Email | Password |
|------|-------|----------|
| Admin | `admin@practicesoftwaretesting.com` | `welcome01` |
| User | `customer@practicesoftwaretesting.com` | `welcome01` |
| User | `customer2@practicesoftwaretesting.com` | `welcome01` |

> Do not commit credentials. Use `.env` for local execution.

### Test Tagging

| Tag | Scope | Example IDs |
|-----|-------|-------------|
| `@smoke` | Critical path, fast feedback | SM-01 to SM-10 |
| `@regression` | Full coverage, edge cases | RG-01 to RG-20 |

### Next Steps

1. Fill in `project-info.md` with confirmed application scope
2. Write functional test cases in `FunctionalTestCase/`
3. Write API test cases in `API-TestCases/`
4. Implement framework code: page objects, API clients, fixtures, utils
5. Implement tagged smoke and regression tests in `tests/`
6. Map automation to manual/API test case IDs
7. Capture execution evidence in `execution-evidence/`

---

## AI Usage Notes

- AI was used for **scaffolding, planning, and requirements analysis** — not as a substitute for manual verification
- All Playwright setup was validated by running tests locally
- Application requirements were cross-referenced against live API responses and official documentation (GitHub repo, Evil Tester guide)
- Framework architecture and requirements analysis reviewed before implementation
- Prompts and outputs are logged here per assessment requirements in `tool-workflow.md`

