# BUG-002: Product sort by price does not always return ascending order

| Field | Value |
|-------|-------|
| **ID** | BUG-002 |
| **Severity** | Minor |
| **Priority** | Medium |
| **Status** | Open |
| **Found In** | Toolshop v5.0 — automation run 2026-08-06 |
| **Related Test Case** | MAN-003, `product-search.regression.spec.js` |

## Description

After applying "Price (Low to High)" sort on the product listing, displayed prices are not always in strict ascending order. Observed on Firefox and WebKit automation runs.

## Steps to Reproduce

1. Navigate to home page
2. Select sort option price ascending
3. Read visible product prices from listing
4. Compare order to sorted copy

## Expected Result

Products display in ascending price order.

## Actual Result

Price array does not match sorted order (e.g. `14.15` before `12.01` in listing).

## Environment

- Browser: Firefox, WebKit
- URL: https://practicesoftwaretesting.com

## Evidence

- `execution-evidence/automation/failures/UI-SEARCH-REG-003_2026-08-06_firefox-sort-price_fail.png`
- `execution-evidence/automation/failures/UI-SEARCH-REG-003_2026-08-06_webkit-sort-price_fail.png`

## Notes

Could be app bug, shared DB product set changing during sort, or test reading prices before DOM update completes.
