# API Test Cases

API test scenarios for [Practice Software Testing API](https://api.practicesoftwaretesting.com/api/documentation).

## Test Case Files

| File | Description |
|------|-------------|
| [api-test-scenarios.md](./api-test-scenarios.md) | 23 API scenarios across 8 categories |
| [API-TestCases.csv](./API-TestCases.csv) | CSV export of all API scenarios |
| [api-test-cases.md](./api-test-cases.md) | Core API test cases (7) for smoke/regression execution |

## API Base URL

`https://api.practicesoftwaretesting.com`

## Scenario Categories

| Category | Description |
|----------|-------------|
| Positive | Valid requests with expected successful responses |
| Negative | Invalid inputs and rejected requests |
| Boundary | Edge values — empty search, out-of-range pagination |
| Authentication | Login, token issuance, and token validation |
| Authorization | Role-based access (user vs admin) |
| Validation | Input field and business rule validation |
| Status Codes | HTTP status code verification (200, 401, 403, 404, 422) |
| Error Handling | Error response structure and messages |

## Naming Convention

`API-<category>-<number>` — e.g. `API-POS-001`, `API-NEG-002`, `API-AUZ-001`
