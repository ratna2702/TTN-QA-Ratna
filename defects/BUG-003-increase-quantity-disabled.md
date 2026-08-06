# BUG-003: Increase quantity button disabled on some in-stock products

| Field | Value |
|-------|-------|
| **ID** | BUG-003 |
| **Severity** | Minor |
| **Priority** | Medium |
| **Status** | Open |
| **Found In** | Toolshop v5.0 — automation run 2026-08-06 |
| **Related Test Case** | MAN-004, `cart.regression.spec.js` |

## Description

On certain product detail pages returned by dynamic in-stock discovery, the `increase-quantity` button is disabled even when the product appears in stock and add-to-cart is available.

## Steps to Reproduce

1. Log in as customer
2. Open first in-stock product from home listing
3. Attempt to click increase quantity button

## Expected Result

Quantity can be increased before adding to cart (or quantity input accepts value > 1).

## Actual Result

`increase-quantity` button is `disabled`; test timeout on click.

## Environment

- Browser: Chromium
- URL: https://practicesoftwaretesting.com/product/{id}

## Evidence

- `automation/reports/test-results/cart.regression-*`

## Notes

Automation workaround: fall back to `quantity` input fill when increase button disabled.
