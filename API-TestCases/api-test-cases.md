# API Test Cases — Practice Software Testing (Toolshop v5.0)

| Field | Value |
|-------|-------|
| **API Base URL** | https://api.practicesoftwaretesting.com |
| **Documentation** | https://api.practicesoftwaretesting.com/api/documentation |
| **Type** | API |
| **Count** | 7 |

---

| ID | Title | Precondition | Steps | Expected Result | Priority | Type |
|----|-------|--------------|-------|-----------------|----------|------|
| API-001 | API health check | API is reachable | 1. Send `GET /status` | Status `200`. Body contains `version`, `environment`, and `app_name` (`Toolshop`, `5.0`). | High | API |
| API-002 | Retrieve paginated product list | API is reachable | 1. Send `GET /products` | Status `200`. Paginated response with `data` array. Each product has `id`, `name`, `price`, `in_stock`. | High | API |
| API-003 | Search products by keyword | API is reachable | 1. Send `GET /products?search=pliers` | Status `200`. Returned products match search keyword. | High | API |
| API-004 | Valid user login returns access token | Valid user credentials available | 1. Send `POST /users/login` with `email` and `password` in JSON body | Status `200`. Body contains `access_token`, `token_type` (`bearer`), `expires_in`. | High | API |
| API-005 | Invalid login is rejected | API is reachable | 1. Send `POST /users/login` with invalid credentials | Status `401`. Error returned. No `access_token` in response. | High | API |
| API-006 | Authenticated user profile retrieval | Valid user access token | 1. Send `GET /users/me` with `Authorization: Bearer {token}` | Status `200`. Returns authenticated user `email`, `first_name`, `last_name`. | High | API |
| API-007 | Admin-only endpoint denied for customer role | Customer and admin tokens available | 1. Send `GET /users` with customer Bearer token<br>2. Send `GET /users` with admin Bearer token | Customer request returns `403` (or access denied). Admin request returns `200` with user list. | High | API |

---

## Test Data Reference

| Role | Email | Password |
|------|-------|----------|
| User | `customer@practicesoftwaretesting.com` | `welcome01` |
| Admin | `admin@practicesoftwaretesting.com` | `welcome01` |

> Do not commit credentials to the repository.

## Automation Mapping

| API ID | Automation Tag |
|--------|----------------|
| API-001, API-002, API-004, API-006 | `@smoke` |
| API-003, API-005, API-007 | `@regression` |
