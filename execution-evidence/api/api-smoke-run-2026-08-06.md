# API Smoke Tests — Execution Evidence

| Field | Value |
|-------|-------|
| **Date** | 2026-08-06 |
| **Command** | `npm run test:api` / `npx playwright test tests/api --project=chromium` |
| **API Base URL** | https://api.practicesoftwaretesting.com |
| **Duration** | ~9 seconds |
| **Exit code** | 0 |

---

## Summary

| Status | Count |
|--------|-------|
| Passed | 6 |
| Failed | 0 |

---

## Test results

| Test | Endpoint(s) | Status |
|------|-------------|--------|
| Register new user | `POST /users/register` | Pass (201) |
| Login returns access token | `POST /users/login` | Pass (200) |
| Get token grants profile access | `GET /users/me` | Pass (200) |
| Get products paginated list | `GET /products?page=1` | Pass (200) |
| Create cart and add product | `POST /carts`, `PUT /carts/{id}/product/quantity` | Pass (201, 200) |
| Generate invoice for cart | `POST /invoices` | Pass (201) |

---

## Sample API responses (validated during run)

**Login (`POST /users/login`)**

```json
{
  "access_token": "<JWT>",
  "token_type": "bearer",
  "expires_in": 300
}
```

**Products (`GET /products`)**

```json
{
  "current_page": 1,
  "data": [{ "id": "...", "name": "...", "price": 14.15, "in_stock": true }]
}
```

**Cart add (`PUT /carts/{cartId}/product/quantity`)**

```json
{ "result": "item added or updated" }
```

**Invoice (`POST /invoices`)**

```json
{
  "id": "...",
  "invoice_number": "INV-20260000XX",
  "billing_city": "Hesselbury",
  "billing_country": "TG"
}
```

---

## Reproduce

```bash
cd automation
npm run test:api
```
