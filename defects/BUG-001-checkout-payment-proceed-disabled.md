# BUG-001: Checkout proceed-to-payment button remains disabled after billing fill

| Field | Value |
|-------|-------|
| **ID** | BUG-001 |
| **Severity** | Major |
| **Priority** | High |
| **Status** | Open |
| **Found In** | Toolshop v5.0 — automation run 2026-08-06 |
| **Related Test Case** | UI-007, `checkout.smoke.spec.js` |

## Description

During automated checkout smoke testing, the `proceed-3` (proceed to payment) button remains disabled after filling country, postal code, and house number on the billing step. Test times out waiting for the button to enable.

## Steps to Reproduce

1. Log in as customer
2. Add in-stock product to cart
3. Navigate to `/checkout`
4. Proceed through cart and sign-in steps to billing
5. Fill Austria, postal code `1010`, house number `10`
6. Observe proceed button state

## Expected Result

Proceed button enables when required billing fields are valid. User advances to payment step.

## Actual Result

`proceed-3` stays disabled in some runs; automation throws *"Proceed to payment button remained disabled"*.

## Environment

- Browser: Chromium / WebKit
- OS: macOS
- URL: https://practicesoftwaretesting.com/checkout

## Evidence

- `execution-evidence/automation/failures/UI-CHECKOUT-SMK-002_2026-08-06_webkit-billing-fields_fail.png`
- `automation/reports/test-results/checkout.smoke-*`

## Notes

May be test timing issue or geocoding validation on billing fields. Intermittent on Chromium.
