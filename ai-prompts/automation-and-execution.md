# AI Prompts: Automation & Execution

Continuation of [requirements-and-planning.md](./requirements-and-planning.md) — automation, API, documentation, and submission phases.

| Field | Value |
|-------|-------|
| **Phase** | Automation & Execution |
| **Tool** | Cursor (AI Agent) |

---

## Prompt 011: Login Page Object

### Prompt

```
Generate Login Page Object.
Requirements: Reusable locators, reusable methods, no assertions, JavaScript, Playwright.
```

### Validation

- Inspected live app for `data-test` attributes
- **Modified:** `errorAlert` locator → `login-error`; `goto()` waits for email field

---

## Prompt 012: Login Smoke Tests

### Prompt

```
Generate Login Smoke Test using the Login Page Object.
Include assertions. Use Playwright test().
```

### Validation

- Fixed heading strict-mode (submit also labeled "Login")
- Fixed error text: `Invalid email or password`
- Serial execution for stability

---

## Prompt 013: Multi-area UI Automation

### Prompt

```
Repeat for Registration, Product Search, Cart, Checkout, Invoice.
Only 5–8 test cases per type, split into smoke and regression.
```

### Validation

- Dynamic product IDs via `product.helper.js`
- Checkout wizard steps (proceed-1 → proceed-2 → billing)
- 41 UI tests + 7 areas covered

---

## Prompt 014: API Automation

### Prompt

```
Generate Playwright API tests for Register, Login, Get Token, Get Products, Create Cart, Generate Invoice.
Use request context. Create reusable API helper.
```

### Validation

- Probed OpenAPI (`/docs?api-docs.json`)
- Corrected cart flow: `POST /carts` + `PUT /carts/{id}/product/quantity`
- Invoice billing validated against geocoding rules

---

## Prompt 015: Failure Analysis Rule

### Prompt

```
Whenever a test fails, do NOT ask "Fix this."
Instead ask "Analyze this Playwright failure."
Explain: Root Cause, Why it happened, Possible fixes, Best fix, Confidence level.
```

### Validation

- Saved as `.cursor/rules/playwright-failure-analysis.mdc`

---

## Prompt 016: Documentation & README

### Prompt

```
Generate README — Installation, Setup, Execution, Smoke command, Regression command, Report location, Folder structure.
Generate tool-workflow.md — AI usage, prompt refinement, validation, debugging, lessons learned.
```

### Validation

- Added `npm run test:smoke` and `test:regression` scripts
- Cross-referenced execution evidence paths

---

## Prompt 017: Execution Evidence

### Prompt

```
execution-evidence/
```

### Validation

- Created folder structure, run summaries, failure screenshots
- Documented API smoke 6/6 pass

---

## Prompt 018: Submission Readiness (Assessment Follow-up)

### Prompt

```
yes (to implement assessor recommendations)
```

### Actions taken

- Fixed flaky UI tests (cart quantity, checkout billing, invoice auth)
- Added `api.regression.spec.js`, `TRACEABILITY.md`, defect reports
- Appended this prompt log; updated README with accurate run stats
