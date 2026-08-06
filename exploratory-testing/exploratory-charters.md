# Exploratory Testing Charters — Practice Software Testing (Toolshop v5.0)

| Field | Value |
|-------|-------|
| **Application** | https://practicesoftwaretesting.com |
| **API** | https://api.practicesoftwaretesting.com |
| **Tester** | Ratna |
| **Suggested session length** | 45–60 minutes per charter |

---

## Charter 1: Registration

| Field | Value |
|-------|-------|
| **Area** | Customer Registration |
| **URL** | `/auth/register` |
| **Mission** | Explore the registration flow to discover usability issues, validation gaps, and data integrity problems when creating new accounts. |

### Scope

- Registration form fields (name, DOB, address, phone, email, password)
- Password strength indicator and policy enforcement
- Country/postal code auto-fill behaviour
- Successful registration and redirect flow
- Duplicate email handling
- API registration endpoint (`POST /users/register`) via network tab

### Risks to Target

- Weak or bypassed password validation
- Email enumeration (revealing if email already exists)
- Incomplete address data accepted
- Unicode/special characters breaking UI or API
- Shared public DB — PII entered by mistake
- Client-side validation only (server accepts invalid data)

### Explore Using

| Heuristic | Ideas |
|-----------|-------|
| **CRUD** | Create account with minimum vs maximum field lengths |
| **Boundaries** | Password at 7 vs 8 chars; empty optional fields |
| **Error guessing** | Duplicate email, invalid DOB, future DOB, invalid postal code |
| **Interruptions** | Refresh mid-registration; back button after submit |
| **Consistency** | UI error messages vs API validation response |

### Oracles (Pass/Fail Signals)

- Password policy enforced on UI and API
- Clear, non-leaking error for duplicate email
- Successful registration leads to login or confirmation
- No sensitive data in URL or console logs

### Notes

| Observation | Severity | Defect ID |
|-------------|----------|-----------|
| | | |

### Debrief

_Summary and follow-up test ideas after session._

---

## Charter 2: Login

| Field | Value |
|-------|-------|
| **Area** | User Authentication |
| **URL** | `/auth/login` |
| **Mission** | Explore login mechanisms to uncover authentication weaknesses, session handling issues, and error message inconsistencies. |

### Scope

- Email/password login
- Google SSO (Sign in with Google)
- Invalid credential handling
- Session persistence (refresh, new tab, logout)
- Forgot password link
- API login (`POST /users/login`) and token behaviour
- Redirect after login (checkout deep-link, account page)

### Risks to Target

- Credential exposure in logs or network
- Account lockout / brute-force behaviour
- Session not cleared on logout
- JWT/token expiry (5 min) mid-session
- Error messages revealing valid vs invalid email
- SSO failure or partial authentication state

### Explore Using

| Heuristic | Ideas |
|-----------|-------|
| **Error guessing** | Wrong password, blank fields, SQL injection strings in email |
| **State** | Login → logout → back button; login in two tabs |
| **Roles** | Customer vs admin login — different landing pages/access |
| **Interruptions** | Close browser mid-login; expired session on protected page |
| **Consistency** | UI error vs API `401` response body |

### Oracles

- Invalid login fails without revealing unnecessary info
- Valid login creates authenticated session
- Protected pages redirect unauthenticated users
- Logout invalidates session

### Notes

| Observation | Severity | Defect ID |
|-------------|----------|-----------|
| Invalid login shows `Invalid email or password` via `data-test="login-error"` | — | — |
| Google SSO button visible; not in automation scope | Low | — |
| Unauthenticated `/account/invoices` redirects to login | — | — |

### Debrief

Email/password login is stable for automation. Error message text required live-app validation (not generic "Login failed"). Protected routes redirect correctly when session absent.

| Field | Value |
|-------|-------|
| **Area** | Product Search & Discovery |
| **URL** | `/` (home page search) |
| **Mission** | Explore search and filtering to find incorrect results, performance issues, injection risks, and UI inconsistencies. |

### Scope

- Keyword search (UI and `GET /products?search=`)
- Combined search + category/brand/price/eco-friendly filters
- Sort options (name, price, CO₂ rating)
- Empty results and no-match queries
- Search with special characters and wildcards (`%`, `_`, unicode)
- Pagination of search results

### Risks to Target

- SQL/wildcard injection via search parameter
- Incorrect or empty results for valid queries
- Filters not combining correctly (AND vs OR logic)
- Performance degradation on broad searches
- UI not reflecting API results (desync)
- XSS via search term displayed on page

### Explore Using

| Heuristic | Ideas |
|-----------|-------|
| **Boundaries** | Empty search, single char, very long string (500+ chars) |
| **Equivalence** | Search "pliers" vs "Pliers" vs "PLIERS" |
| **Combinations** | Search + category + price range + eco filter together |
| **Error guessing** | `%`, `'`, `"`, `<script>`, emoji, non-Latin characters |
| **Consistency** | Compare UI results count vs API response in network tab |

### Oracles

- Relevant products returned for known keywords
- No results message shown for nonsense queries
- No server error (`500`) on special characters
- Sort order matches selected option

### Notes

| Observation | Severity | Defect ID |
|-------------|----------|-----------|
| Sort by price low-to-high occasionally shows non-ascending order in listing | Minor | BUG-002 |
| Eco-friendly filter applies without error | — | — |
| Search "Hammer" returns relevant products | — | — |

### Debrief

Search and filters work for smoke paths. Sort order assertion failed intermittently on Firefox/WebKit — added to regression automation and defect log.

| Field | Value |
|-------|-------|
| **Area** | Checkout Wizard |
| **URL** | `/checkout` |
| **Mission** | Explore the multi-step checkout flow to uncover blockers, state loss, and validation gaps between cart, billing, and payment steps. |

### Scope

- Checkout steps: Sign in → Billing Address → Payment
- Guest vs logged-in checkout paths
- Cart contents carried into checkout
- Billing address form (new vs saved address)
- Navigation between steps (back/forward)
- Empty cart access to checkout URL
- Out-of-stock items in cart at checkout

### Risks to Target

- Cart cleared or duplicated between steps
- Billing validation bypassed
- Unauthenticated user reaching payment step
- Session timeout during checkout
- Price/total mismatch between cart and checkout
- Step indicator incorrect after back navigation

### Explore Using

| Heuristic | Ideas |
|-----------|-------|
| **State** | Add items → login → checkout; modify cart mid-checkout |
| **Interruptions** | Refresh on billing step; browser back from payment |
| **Boundaries** | Empty cart; single item; maximum quantity |
| **Roles** | Checkout as new user vs returning user with saved address |
| **Consistency** | Cart total on UI vs API cart endpoint (network tab) |

### Oracles

- Cannot checkout with empty cart
- Each step validates required fields before advancing
- Order total matches cart total at checkout entry
- Out-of-stock items blocked or flagged

### Notes

| Observation | Severity | Defect ID |
|-------------|----------|-----------|
| Checkout is 4-step wizard: Cart → Sign in → Billing → Payment | — | — |
| Billing requires country + postal code + house number; proceed button may stay disabled until geocoding validates | Major | BUG-001 |
| `data-test` proceed buttons: proceed-1, proceed-2, proceed-3 | — | — |

### Debrief

Multi-step flow required automation updates (click proceed-1 before billing). Billing geocoding is strict — arbitrary addresses fail API invoice creation. Payment step reachable when valid billing data entered.

| Field | Value |
|-------|-------|
| **Area** | Invoices & Order History |
| **URL** | Account / invoices section; API `GET /invoices` |
| **Mission** | Explore invoice generation and display to find data accuracy issues, access control gaps, and missing order details. |

### Scope

- Invoice list in user account (UI)
- Invoice detail view (line items, totals, status, date)
- API `GET /invoices` with user token
- Admin `GET /invoices` (all users) vs customer (own only)
- Invoice status values (e.g. `AWAITING_FULFILLMENT`)
- Invoice after completed checkout

### Risks to Target

- User accessing another user's invoice (IDOR)
- Incorrect line items, quantities, or totals
- Missing tax/discount calculations
- Invoice not created after successful order
- Stale status not updated
- Admin sees less data than expected; user sees too much

### Explore Using

| Heuristic | Ideas |
|-----------|-------|
| **CRUD** | Place order → verify invoice created with correct data |
| **Authorization** | Customer token on admin invoice list; manipulate invoice ID in URL |
| **Consistency** | Invoice totals vs cart/checkout totals; UI vs API response |
| **State** | Multiple orders — correct invoice ordering and numbering |
| **Boundaries** | Invoice with single item vs multiple items |

### Oracles

- Invoice created for every successful order
- Line items match purchased products and quantities
- Customer sees only own invoices
- Admin can retrieve broader invoice set

### Notes

| Observation | Severity | Defect ID |
|-------------|----------|-----------|
| | | |

### Debrief

_Summary and follow-up test ideas after session._

---

## Charter 6: Payment

| Field | Value |
|-------|-------|
| **Area** | Payment Processing |
| **URL** | Checkout payment step; API `/payment` |
| **Mission** | Explore payment submission to discover validation bypasses, failed payment handling, and order state inconsistencies. |

### Scope

- Payment form fields on checkout step 3
- Valid payment submission and order confirmation
- Invalid card/payment details
- Payment API endpoint behaviour (network tab)
- Order state after successful vs failed payment
- Double-submit / rapid click on Pay button

### Risks to Target

- Payment accepted with invalid card data
- Duplicate charges on double-click
- Order created without successful payment
- No user feedback on payment failure
- Sensitive card data logged or stored insecurely
- Payment step reachable without billing address

### Explore Using

| Heuristic | Ideas |
|-----------|-------|
| **Error guessing** | Expired card, invalid CVV, empty fields, letters in card number |
| **Interruptions** | Submit payment → refresh; slow network simulation |
| **State** | Fail payment → retry; verify cart/invoice state |
| **Boundaries** | Zero-amount order (if possible); very large total |
| **Consistency** | Payment success → invoice created → confirmation page |

### Oracles

- Valid payment completes order and shows confirmation
- Invalid payment shows clear error without creating order
- No duplicate orders on double submission
- Card details not persisted in browser storage or URL

### Notes

| Observation | Severity | Defect ID |
|-------------|----------|-----------|
| | | |

### Debrief

_Summary and follow-up test ideas after session._

---

## Session Planning

| Charter | Priority | Depends On | Suggested Order |
|---------|----------|------------|-----------------|
| Registration | High | None | 1 |
| Login | High | None | 2 |
| Search | High | None | 3 |
| Checkout | High | Login, cart with items | 4 |
| Payment | High | Checkout billing complete | 5 |
| Invoice | Medium | Completed payment/order | 6 |

## Test Data

| Role | Email | Password |
|------|-------|----------|
| User | `customer@practicesoftwaretesting.com` | `welcome01` |
| Admin | `admin@practicesoftwaretesting.com` | `welcome01` |

> Use unique emails for registration exploration. Do not enter real PII.

## References

- UI: https://practicesoftwaretesting.com
- API Swagger: https://api.practicesoftwaretesting.com/api/documentation
- Manual test cases: `FunctionalTestCase/manual-test-cases.md`
- API scenarios: `API-TestCases/api-test-scenarios.md`
