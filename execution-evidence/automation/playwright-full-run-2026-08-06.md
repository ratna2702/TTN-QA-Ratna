# Playwright Full Suite — Execution Evidence

| Field | Value |
|-------|-------|
| **Date** | 2026-08-06 |
| **Command** | `npx playwright test` |
| **Environment** | Local — Practice Software Testing (production) |
| **Browsers** | Chromium, Firefox, WebKit |
| **Duration** | ~26 minutes |
| **Report** | `automation/reports/playwright-report/index.html` |

---

## Summary

| Status | Count |
|--------|-------|
| Passed | 135 |
| Failed | 4 |
| Did not run | 2 |
| **Total** | **141** |
| **Exit code** | 1 |

---

## Passed by browser

| Browser | Tests | Result |
|---------|-------|--------|
| Chromium | 47 | All passed |
| Firefox | 46 | 1 failed |
| WebKit | 45 | 3 failed (+ 2 skipped in serial block) |

---

## Failures

| ID | Browser | Test | Evidence |
|----|---------|------|----------|
| UI-SEARCH-REG-003 | Firefox | `product-search.regression` — sort by price low to high | [screenshot](./failures/UI-SEARCH-REG-003_2026-08-06_firefox-sort-price_fail.png) |
| UI-SEARCH-REG-003 | WebKit | `product-search.regression` — sort by price low to high | [screenshot](./failures/UI-SEARCH-REG-003_2026-08-06_webkit-sort-price_fail.png) |
| UI-CHECKOUT-REG-003 | WebKit | `checkout.regression` — continue shopping link | [screenshot](./failures/UI-CHECKOUT-REG-003_2026-08-06_webkit-continue-shopping_fail.png) |
| UI-CHECKOUT-SMK-002 | WebKit | `checkout.smoke` — billing address fields | [screenshot](./failures/UI-CHECKOUT-SMK-002_2026-08-06_webkit-billing-fields_fail.png) |

---

## Notes

- Chromium-only runs pass consistently; failures are **browser-specific** (Firefox/WebKit).
- Sort test may fail when product order does not strictly match ascending price after sort (shared DB / timing).
- WebKit checkout failures often relate to login timeout in serial suites (`waitForURL('**/account**')`).

---

## Reproduce

```bash
cd automation
npx playwright test                          # full suite (all browsers)
npm run test:chromium                        # Chromium only (recommended)
npm run report                               # open HTML report
```
