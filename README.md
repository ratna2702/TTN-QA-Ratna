# QA Assessment — Ratna

Technical QA assessment deliverables for **Practice Software Testing — Toolshop v5.0**, covering functional testing, API testing, automation, exploratory testing, and execution evidence.

| Layer | URL |
|-------|-----|
| **UI** | https://practicesoftwaretesting.com |
| **API** | https://api.practicesoftwaretesting.com |

---

## Project Structure

```
├── README.md                 # This file — overview and deliverables
├── project-info.md           # Application scope and environment
├── tool-workflow.md          # Tools, AI workflow, lessons learned
├── FunctionalTestCase/       # Manual and UI test cases
├── API-TestCases/            # API test scenarios and cases
├── automation/               # Playwright UI + API automation
├── exploratory-testing/      # Exploratory session charters
├── execution-evidence/       # Run reports, screenshots, logs
├── defects/                  # Bug reports (BUG-001 to BUG-003)
└── ai-prompts/               # AI prompt log and planning artefacts
```

---

## Milestones Completed

| Milestone | Status | Location |
|-----------|--------|----------|
| Initial repository setup | Done | Root structure, `TTN-QA-Ratna` remote |
| Playwright framework | Done | [automation/](./automation/) |
| Project documentation | Done | [project-info.md](./project-info.md), [tool-workflow.md](./tool-workflow.md), [FRAMEWORK-DESIGN.md](./automation/FRAMEWORK-DESIGN.md) |
| Smoke manual test cases | Done | [FunctionalTestCase/manual-test-cases.md](./FunctionalTestCase/manual-test-cases.md), [ui-test-cases.md](./FunctionalTestCase/ui-test-cases.md) |
| Regression manual test cases | Done | Covered in UI cases + [API-TestCases/api-test-scenarios.md](./API-TestCases/api-test-scenarios.md) (23 scenarios) |
| API scenarios | Done | [API-TestCases/](./API-TestCases/) |
| Login automation | Done | [login.smoke/regression.spec.js](./automation/tests/) |
| Checkout automation | Done | [checkout.smoke/regression.spec.js](./automation/tests/) + cart, registration, product search, invoice |
| API automation | Done | [tests/api/api.smoke.spec.js](./automation/tests/api/), [api/ApiClient.js](./automation/api/ApiClient.js) |
| Reports & evidence | Done | [execution-evidence/](./execution-evidence/), `automation/reports/` |
| README updated | Done | This file, [automation/README.md](./automation/README.md) |

---

## Deliverables Checklist

- [x] Functional test cases (7 manual + 7 UI)
- [x] API test cases (7 core + 23 scenario variants)
- [x] Test automation (47 specs — UI + API, smoke + regression)
- [x] Exploratory testing charters (6 charters)
- [x] Execution evidence (automation + API runs; manual/exploratory placeholders)
- [x] Defect reports (3 logged — BUG-001 to BUG-003)
- [x] AI prompts documentation ([requirements-and-planning.md](./ai-prompts/requirements-and-planning.md), [automation-and-execution.md](./ai-prompts/automation-and-execution.md))

---

## Quick Start — Automation

```bash
cd automation
npm install
npx playwright install
cp .env.example .env          # optional — set credentials locally

npm run test:smoke            # @smoke (Chromium)
npm run test:regression       # @regression (Chromium)
npm run test:api              # API smoke tests
npm run test:chromium         # Full UI + API suite (Chromium)
npm run report                # Open HTML report
```

**Reports:** `automation/reports/playwright-report/`  
**Evidence:** [execution-evidence/](./execution-evidence/)

---

## Automation Coverage

| Area | Smoke | Regression | Page Object |
|------|-------|------------|-------------|
| Login | 3 | 4 | `LoginPage.js` |
| Registration | 3 | 4 | `RegistrationPage.js` |
| Product Search | 3 | 4 | `ProductSearchPage.js` |
| Cart | 3 | 4 | `CartPage.js`, `ProductPage.js` |
| Checkout | 3 | 4 | `CheckoutPage.js` |
| Invoice | 2 | 4 | `InvoicePage.js` |
| API | 6 | 5 | `ApiClient.js` |

**Tags:** `@smoke`, `@regression`, `@api`

---

## Latest Execution Summary (2026-08-06)

| Run | Command | Result |
|-----|---------|--------|
| Full suite (3 browsers) | `npx playwright test` | 135 passed, 4 failed |
| Chromium (verified) | `npm run test:chromium` | **47 passed**, 3 failed (pre-billing fix) |
| API smoke | `npm run test:api` | 6/6 pass |
| API regression | `tests/api/api.regression.spec.js` | 5 tests |

Cross-browser failures: sort order (Firefox/WebKit), checkout timing (WebKit). Re-run Chromium after fixes — see [chromium-run-2026-08-06.md](./execution-evidence/automation/chromium-run-2026-08-06.md).

---

## Documentation Index

| Document | Purpose |
|----------|---------|
| [project-info.md](./project-info.md) | Application scope and environment |
| [tool-workflow.md](./tool-workflow.md) | Tools, AI usage, validation, lessons learned |
| [automation/README.md](./automation/README.md) | Install, setup, run commands |
| [automation/FRAMEWORK-DESIGN.md](./automation/FRAMEWORK-DESIGN.md) | POM architecture |
| [ai-prompts/requirements-and-planning.md](./ai-prompts/requirements-and-planning.md) | AI prompt log |
| [execution-evidence/README.md](./execution-evidence/README.md) | Test run evidence index |
| [TRACEABILITY.md](./TRACEABILITY.md) | Req / manual / API → automation mapping |

---

## Known Gaps (Post-Review)

1. ~~**Defects**~~ — 3 defects logged in [defects/](./defects/)
2. **Manual execution evidence** — session notes added; optional screenshots still welcome
3. ~~**API regression automation**~~ — [api.regression.spec.js](./automation/tests/api/api.regression.spec.js) (5 tests)
4. **Cross-browser stability** — use `npm run test:chromium` for demo; document Firefox/WebKit variance
