# API Test Scenarios — Practice Software Testing (Toolshop v5.0)

| Field | Value |
|-------|-------|
| **API Base URL** | https://api.practicesoftwaretesting.com |
| **Documentation** | https://api.practicesoftwaretesting.com/api/documentation |
| **Application** | Toolshop v5.0 |

---

## Scenario Index by Category

| Category | IDs | Count |
|----------|-----|-------|
| Positive | API-POS-001 to API-POS-003 | 3 |
| Negative | API-NEG-001 to API-NEG-003 | 3 |
| Boundary | API-BND-001 to API-BND-002 | 2 |
| Authentication | API-AUT-001 to API-AUT-003 | 3 |
| Authorization | API-AUZ-001 to API-AUZ-003 | 3 |
| Validation | API-VAL-001 to API-VAL-003 | 3 |
| Status Codes | API-STC-001 to API-STC-003 | 3 |
| Error Handling | API-ERR-001 to API-ERR-003 | 3 |

**Total: 23 scenarios**

---

## Positive

| ID | Title | Endpoint | Method | Precondition | Steps | Expected Result | Status Code | Priority |
|----|-------|----------|--------|--------------|-------|-----------------|-------------|----------|
| API-POS-001 | Retrieve API status | `/status` | GET | API is reachable | Send `GET /status` | Response contains `version`, `environment`, and `app_name` | 200 | High |
| API-POS-002 | Retrieve paginated products | `/products` | GET | API is reachable | Send `GET /products` | Paginated `data` array returned with product `id`, `name`, `price`, `in_stock` | 200 | High |
| API-POS-003 | Retrieve categories and brands | `/categories`, `/brands` | GET | API is reachable | Send `GET /categories` and `GET /brands` | Both return lists with `id`, `name`, `slug` | 200 | High |

---

## Negative

| ID | Title | Endpoint | Method | Precondition | Steps | Expected Result | Status Code | Priority |
|----|-------|----------|--------|--------------|-------|-----------------|-------------|----------|
| API-NEG-001 | Login with invalid credentials | `/users/login` | POST | API is reachable | Send `POST /users/login` with wrong email/password | Login rejected. No `access_token` returned | 401 | High |
| API-NEG-002 | Retrieve non-existent product | `/products/{id}` | GET | API is reachable | Send `GET /products/invalid-product-id` | Product not found error returned | 404 | High |
| API-NEG-003 | Access protected endpoint without token | `/users/me` | GET | No auth token | Send `GET /users/me` without Authorization header | Access denied | 401 | High |

---

## Boundary

| ID | Title | Endpoint | Method | Precondition | Steps | Expected Result | Status Code | Priority |
|----|-------|----------|--------|--------------|-------|-----------------|-------------|----------|
| API-BND-001 | Request page beyond last page | `/products?page=999` | GET | API is reachable | Send `GET /products?page=999` | Empty `data` array returned. `current_page` reflects requested page. No server error | 200 | Medium |
| API-BND-002 | Search with empty keyword | `/products?search=` | GET | API is reachable | Send `GET /products?search=` (empty value) | Returns product list (default/unfiltered behaviour). No error | 200 | Medium |

---

## Authentication

| ID | Title | Endpoint | Method | Precondition | Steps | Expected Result | Status Code | Priority |
|----|-------|----------|--------|--------------|-------|-----------------|-------------|----------|
| API-AUT-001 | Valid login returns Bearer token | `/users/login` | POST | Valid user credentials | Send `POST /users/login` with valid `email` and `password` | `access_token`, `token_type` (`bearer`), `expires_in` returned | 200 | High |
| API-AUT-002 | Invalid Bearer token rejected | `/users/me` | GET | Invalid token available | Send `GET /users/me` with `Authorization: Bearer invalidtoken` | Token rejected. No user data returned | 401 | High |
| API-AUT-003 | Login with empty request body | `/users/login` | POST | API is reachable | Send `POST /users/login` with `{}` | Invalid login request error returned | 422 or 400 | Medium |

---

## Authorization

| ID | Title | Endpoint | Method | Precondition | Steps | Expected Result | Status Code | Priority |
|----|-------|----------|--------|--------------|-------|-----------------|-------------|----------|
| API-AUZ-001 | Customer denied access to user list | `/users` | GET | Customer Bearer token | Send `GET /users` with customer token | Access denied for non-admin role | 403 | High |
| API-AUZ-002 | Admin can access user list | `/users` | GET | Admin Bearer token | Send `GET /users` with admin token | Paginated user list returned | 200 | High |
| API-AUZ-003 | Customer can access own profile | `/users/me` | GET | Customer Bearer token | Send `GET /users/me` with customer token | Authenticated user profile returned | 200 | High |

---

## Validation

| ID | Title | Endpoint | Method | Precondition | Steps | Expected Result | Status Code | Priority |
|----|-------|----------|--------|--------------|-------|-----------------|-------------|----------|
| API-VAL-001 | Register with weak password | `/users/register` | POST | Unique email available | Send `POST /users/register` with password `weak` | Validation errors for password policy (length, uppercase, number, symbol) | 422 | High |
| API-VAL-002 | Register with duplicate email | `/users/register` | POST | Existing email known | Send `POST /users/register` with `customer@practicesoftwaretesting.com` | Email already exists validation error | 422 | High |
| API-VAL-003 | Login with missing password field | `/users/login` | POST | API is reachable | Send `POST /users/login` with email only (no password) | Request rejected with validation/auth error | 401 | Medium |

---

## Status Codes

| ID | Title | Endpoint | Method | Precondition | Steps | Expected Result | Status Code | Priority |
|----|-------|----------|--------|--------------|-------|-----------------|-------------|----------|
| API-STC-001 | 200 OK for valid resource read | `/products` | GET | API is reachable | Send valid `GET /products` | Successful response with product data | 200 | High |
| API-STC-002 | 401 Unauthorized for missing auth | `/users/me` | GET | No token provided | Send `GET /users/me` without header | Unauthorized response | 401 | High |
| API-STC-003 | 404 Not Found for invalid resource | `/products/{id}` | GET | API is reachable | Send `GET /products/invalid-id` | Not found message returned | 404 | High |

---

## Error Handling

| ID | Title | Endpoint | Method | Precondition | Steps | Expected Result | Status Code | Priority |
|----|-------|----------|--------|--------------|-------|-----------------|-------------|----------|
| API-ERR-001 | Invalid login returns error object | `/users/login` | POST | API is reachable | Send invalid credentials | Response body contains `error` key (e.g. `"Unauthorized"`) | 401 | High |
| API-ERR-002 | Validation errors return field-level messages | `/users/register` | POST | API is reachable | Send invalid registration payload | Response contains field-specific error arrays (e.g. `password`, `email`) | 422 | High |
| API-ERR-003 | Empty login body returns descriptive error | `/users/login` | POST | API is reachable | Send `{}` as body | Response contains `error: "Invalid login request"` | 422 | Medium |

---

## Sample Requests

### Valid Login
```http
POST /users/login
Content-Type: application/json

{
  "email": "customer@practicesoftwaretesting.com",
  "password": "welcome01"
}
```

### Authenticated Request
```http
GET /users/me
Authorization: Bearer {access_token}
```

### Product Search
```http
GET /products?search=pliers
```

---

## Test Data Reference

| Role | Email | Password |
|------|-------|----------|
| User | `customer@practicesoftwaretesting.com` | `welcome01` |
| Admin | `admin@practicesoftwaretesting.com` | `welcome01` |

> Do not commit credentials to the repository.

## Automation Mapping

| Category | Tag |
|----------|-----|
| Positive, Authentication (valid) | `@smoke` |
| Negative, Authorization, Validation, Error Handling | `@regression` |
