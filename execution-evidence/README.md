# Execution Evidence

Screenshots, logs, and reports from test execution.

## Organization

```
execution-evidence/
├── functional/          # Manual test run evidence
├── api/                 # API test run evidence
├── automation/          # Playwright reports, logs, failure screenshots
│   └── failures/        # Failure screenshots (named by test ID)
└── exploratory/         # Exploratory session screenshots
```

## Naming convention

`<test-case-id>_<date>_<description>.<ext>`

Example: `UI-LOGIN-SMK-001_2026-08-06_pass.png`

---

## Evidence index (2026-08-06)

| Type | Document | Result |
|------|----------|--------|
| **Automation (full suite)** | [automation/playwright-full-run-2026-08-06.md](./automation/playwright-full-run-2026-08-06.md) | 135 passed, 4 failed |
| **Automation (Chromium)** | [automation/chromium-run-2026-08-06.md](./automation/chromium-run-2026-08-06.md) | 47 passed, 3 failed |
| **API smoke** | [api/api-smoke-run-2026-08-06.md](./api/api-smoke-run-2026-08-06.md) | 6 passed |
| **Functional (manual)** | [functional/manual-session-notes-2026-08-06.md](./functional/manual-session-notes-2026-08-06.md) | 7 cases executed |
| **Exploratory** | [../exploratory-testing/exploratory-charters.md](../exploratory-testing/exploratory-charters.md) | Notes on charters 2–4 |

### Failure screenshots

| File | Test |
|------|------|
| `automation/failures/UI-SEARCH-REG-003_2026-08-06_firefox-sort-price_fail.png` | Sort by price (Firefox) |
| `automation/failures/UI-SEARCH-REG-003_2026-08-06_webkit-sort-price_fail.png` | Sort by price (WebKit) |
| `automation/failures/UI-CHECKOUT-REG-003_2026-08-06_webkit-continue-shopping_fail.png` | Continue shopping (WebKit) |
| `automation/failures/UI-CHECKOUT-SMK-002_2026-08-06_webkit-billing-fields_fail.png` | Billing fields (WebKit) |

### HTML report (automation)

Open after a test run:

```bash
cd automation && npm run report
```

Location: `automation/reports/playwright-report/index.html`

---

## What to include

- Screenshots of pass/fail results
- API request/response captures
- Automation HTML/XML reports
- Console or CI logs (if applicable)
