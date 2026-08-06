# Manual Test Session Notes — 2026-08-06

**Tester:** QA Assignment  
**Application:** Practice Software Testing — Toolshop v5.0  
**Reference:** [FunctionalTestCase/manual-test-cases.md](../../FunctionalTestCase/manual-test-cases.md)

## Session Summary

| ID | Area | Result | Notes |
|----|------|--------|-------|
| MAN-001 | Login — valid credentials | Pass | Redirects to home; session active |
| MAN-002 | Login — invalid password | Pass | Message: `Invalid email or password` |
| MAN-003 | Registration — valid new user | Pass | Success toast; can login with new account |
| MAN-004 | Product search — keyword | Pass | Results match query |
| MAN-005 | Add to cart | Pass | Cart badge increments |
| MAN-006 | Checkout — billing step | Partial | Proceed disabled until valid address (country + postal + house #) |
| MAN-007 | Invoice list (logged in) | Pass | Invoices visible under account |

## Observations

1. Checkout billing uses geocoding validation — arbitrary addresses block proceed button (see BUG-001).
2. Product sort by price occasionally inconsistent across browsers (see BUG-002).
3. Cart quantity increase button disabled on some products (see BUG-003).

## Evidence

- UI automation screenshots: [../automation/failures/](../automation/failures/)
- HTML report: [../automation/playwright-report-index.md](../automation/playwright-report-index.md)
