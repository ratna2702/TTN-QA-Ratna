# Tool Workflow

QA assessment workflow for **Practice Software Testing — Toolshop v5.0**, documenting tools used, process phases, and how AI assisted each stage.

| Layer | URL |
|-------|-----|
| **UI** | https://practicesoftwaretesting.com |
| **API** | https://api.practicesoftwaretesting.com |

---

## Tools Used

| Tool | Purpose |
|------|---------|
| **Cursor (AI Agent)** | Requirements analysis, test design, framework scaffolding, Playwright automation, API tests, debugging |
| **Playwright** | UI and API test automation (`automation/`) |
| **Manual testing** | Exploratory sessions, live app validation, AI output review |
| **Postman / curl / Node fetch** | API exploration and contract verification |
| **Git / GitHub** | Version control and deliverable repository |
| **Markdown / CSV** | Test case documentation (`FunctionalTestCase/`, `API-TestCases/`) |

---

## Workflow Phases

### 1. Test Planning

- Review application scope (UI + API, Swagger docs, GitHub repo).
- Identify business flows, risks, smoke vs regression candidates.
- Document in [ai-prompts/requirements-and-planning.md](./ai-prompts/requirements-and-planning.md).

### 2. Test Design

- Manual test cases → `FunctionalTestCase/` (7 cases)
- UI test cases → `FunctionalTestCase/ui-test-cases.md` (7 cases)
- API test cases → `API-TestCases/` (7 core + 23 scenario variants)
- Exploratory charters → `exploratory-testing/exploratory-charters.md` (6 charters)

### 3. Automation

- Page Object Model for UI flows (`automation/pages/`)
- Reusable API client (`automation/api/ApiClient.js`)
- Tagged tests: `@smoke`, `@regression`, `@api`
- Run guide: [automation/README.md](./automation/README.md)

### 4. Test Execution

- Execute manual and automated tests against the live practice environment.
- Capture evidence in `execution-evidence/`.
- Log defects in `defects/`.

### 5. Reporting

- HTML reports: `automation/reports/playwright-report/`
- Failure artifacts: `automation/reports/test-results/`
- Summarize results in README and workflow docs.

---

## How AI Was Used

AI (Cursor Agent) was used as a **productivity accelerator**, not a replacement for QA judgment. Primary uses:

| Phase | AI contribution | Human role |
|-------|-----------------|------------|
| **Planning** | Business flows, risk register, traceability matrix | Verified against live app and official docs |
| **Test design** | Drafted manual, UI, API, and exploratory test cases | Reviewed scope, removed duplicates, capped at 5–8 per type |
| **Framework** | Playwright POM structure, folder layout, config | Accepted/modified structure; ran tests to validate |
| **UI automation** | Page objects, smoke/regression specs for 7 areas | Fixed locators and assertions after live-app failures |
| **API automation** | `ApiClient`, endpoints, 6 API smoke tests | Probed OpenAPI spec; corrected cart/invoice payloads |
| **Documentation** | README, framework design, this workflow doc | Edited for accuracy and assessment requirements |
| **Debugging** | Failure analysis, root-cause hypotheses | Confirmed with Playwright reports, screenshots, API responses |

**Prompt log:** All major prompts are recorded in [ai-prompts/requirements-and-planning.md](./ai-prompts/requirements-and-planning.md).

---

## Prompt Refinement

Early prompts were broad; later prompts were **specific and constrained** for better output.

| Iteration | Example prompt | Improvement |
|-----------|----------------|-------------|
| 1 | `Setup Playwright project` | Good for scaffolding; too vague for conventions |
| 2 | `JavaScript`, `tests/`, `No GitHub Actions`, `Install browsers` | Locked language, folder, and CI preferences |
| 3 | `Design scalable POM framework. Do not generate test cases.` | Separated design from implementation |
| 4 | `Generate only Smoke Test Cases` with column format | Enforced structure; avoided regression duplication |
| 5 | `Limit 5–8 test cases per type (Manual, UI, API)` | Controlled scope for assessment deliverables |
| 6 | `Generate Login Page Object. No assertions.` | Clear separation: POM vs tests |
| 7 | `Repeat for Registration, Product Search… split smoke/regression` | Reusable pattern across features |
| 8 | `Use request context. Create reusable API helper.` | Directed API layer design |
| 9 | `Analyze this Playwright failure` (not “fix this”) | Structured debugging before code changes |

**Refinement principles applied:**

- State **what to include** and **what to exclude** (e.g. no assertions in page objects).
- Specify **output format** (table columns, tags, file paths).
- Give **constraints** (5–8 cases, smoke vs regression, no duplicate smoke cases).
- Request **one concern per prompt** (design vs code vs docs).

---

## Validation

AI output was validated before acceptance:

| Artefact | Validation method |
|----------|-------------------|
| Playwright setup | `npx playwright test` — browsers installed, config verified |
| Page objects | Inspected live app for `data-test` attributes (not `data-testid`) |
| UI tests | Ran specs on Chromium; fixed assertions against real error messages |
| API tests | Probed OpenAPI JSON (`/docs?api-docs.json`); verified status codes and payloads |
| Test cases | Cross-checked against requirements matrix; deduplicated smoke/regression |
| Credentials | Confirmed public practice accounts; stored in `.env.example`, not committed |
| Framework structure | Matched [FRAMEWORK-DESIGN.md](./automation/FRAMEWORK-DESIGN.md) to actual folders |

**Validation rule:** AI suggestions were **accepted, modified, or rejected** — never merged without a check against the live application or official documentation.

---

## Debugging

Common failure patterns encountered and how they were resolved:

| Issue | Root cause | Resolution |
|-------|------------|------------|
| `getByTestId` not finding elements | App uses `data-test`, not `data-testid` | Set `testIdAttribute: 'data-test'` in `playwright.config.js` |
| Login heading strict-mode violation | Submit button also labeled “Login” | Assert `getByRole('heading', { name: 'Login' })` |
| Invalid login error text mismatch | App shows `Invalid email or password` | Updated assertion; fixed `login-error` locator |
| Hardcoded product IDs failing | Shared public DB — IDs change | Dynamic product discovery in `product.helper.js` |
| Checkout billing fields hidden | Multi-step wizard (Cart → Sign in → Billing → Payment) | Click `proceed-1` before `proceed-2`; use role-based locators |
| Cart empty on checkout | Add-to-cart not awaited | Wait for cart API response + `cart-quantity` update |
| API cart add returns 200 but empty items | `POST /carts` only creates cart; items via `PUT /carts/{id}/product/quantity` | Corrected API flow from OpenAPI spec |
| Invoice 422 billing validation | Geocoding rules reject arbitrary addresses | Used API-validated billing data from OpenAPI / known-good invoice |
| Serial test flakiness | Shared DB + login page load timeouts | `workers: 1`, serial describes, 60s timeout |

**Debugging approach (Cursor rule):** On failure, analyze root cause → why it happened → possible fixes → best fix → confidence level — before rewriting code. See `.cursor/rules/playwright-failure-analysis.mdc`.

---

## Manual Review

Items requiring human verification beyond AI output:

- [ ] Checkout payment flow steps on live UI (wizard order, field requirements)
- [ ] Google SSO scope (out of core automation scope)
- [ ] API auth requirements per endpoint (Swagger cross-check)
- [ ] Exploratory charter findings documented in session notes
- [ ] Execution evidence attached for manual runs
- [ ] Defects logged with reproduction steps
- [ ] Automation-to-manual traceability matrix completed in README

**Review checklist for AI-generated tests:**

1. Does the test match a real user journey?
2. Are locators stable (`data-test` preferred)?
3. Are assertions based on observed app behaviour, not assumptions?
4. Is shared-state risk mitigated (serial mode, dynamic data)?
5. Are negative paths covered in regression, not smoke?

---

## Lessons Learned

1. **Probe the live app early** — AI assumed `data-testid`, wrong error messages, and static product IDs; all failed on first run.
2. **Shared public databases need defensive automation** — dynamic product lookup, serial execution, and unique registration emails reduce flakiness.
3. **Separate prompts for design vs implementation** — “design framework, no tests” produced cleaner architecture than one-shot generation.
4. **API contracts beat guesses** — cart and invoice flows required OpenAPI exploration; AI’s initial `POST /carts` with `product_id` body was incomplete.
5. **Smoke should stay thin** — login + get-token overlap taught us to avoid duplicating assertions across serial tests.
6. **Analyze before fixing** — jumping to code changes wasted time; structured failure analysis surfaced wizard-step and geocoding issues faster.
7. **Document prompts** — the assessment value is showing *how* AI was used and *what was verified*, not just the final code.

---

## Best Practices

### AI-assisted QA

- Treat AI output as a **first draft**; always validate against the application under test.
- Log prompts and review decisions in `ai-prompts/`.
- Use **constrained prompts** (format, scope, exclusions).
- Ask for **analysis before fixes** on test failures.
- Never commit credentials — use `.env` locally.

### Test design

- Cap smoke suites for fast feedback; push edge cases to regression.
- Avoid duplicating smoke scenarios in regression.
- Map automated tests to manual/API case IDs for traceability.
- Tag tests (`@smoke`, `@regression`, `@api`) for selective execution.

### Automation

- **Page Object Model** — locators and actions in `pages/`; no assertions in page objects.
- **Reusable helpers** — `auth.helper.js`, `product.helper.js`, `api.helper.js`.
- **Dynamic test data** — avoid hardcoded IDs on shared environments.
- **Failure artifacts** — screenshots, video, HTML report on failure (`reports/`).
- **Run commands** — `npm run test:smoke`, `npm run test:regression`, `npm run test:api`.

### API testing

- Use Playwright **request context** via `ApiClient`.
- Validate payloads against **OpenAPI spec**, not assumptions.
- Cover happy path in smoke; negatives and authz in regression (planned).

---

## Quick Reference

| Action | Command / Location |
|--------|-------------------|
| Install | `cd automation && npm install && npx playwright install` |
| Smoke tests | `npm run test:smoke` |
| Regression tests | `npm run test:regression` |
| API tests | `npm run test:api` |
| HTML report | `npm run report` → `automation/reports/playwright-report/` |
| AI prompt log | `ai-prompts/requirements-and-planning.md` |
| Automation README | `automation/README.md` |
