# Manual Test Cases — Practice Software Testing (Toolshop v5.0)

| Field | Value |
|-------|-------|
| **Application** | https://practicesoftwaretesting.com |
| **API** | https://api.practicesoftwaretesting.com |
| **Type** | Manual |
| **Count** | 7 |

---

| ID | Title | Precondition | Steps | Expected Result | Priority | Type |
|----|-------|--------------|-------|-----------------|----------|------|
| MAN-001 | End-to-end guest-to-purchase journey | Browser available; valid user credentials available | 1. Browse home page and search for a product<br>2. Open product detail and add to cart<br>3. Log in at checkout<br>4. Complete billing and payment<br>5. Verify order confirmation and invoice | Full purchase flow completes without error. Order confirmation and invoice details are correct. | High | Manual |
| MAN-002 | New user registration and first login | Unique email available for registration | 1. Register a new account with valid data<br>2. Log in with new credentials<br>3. Access account page | Account created. Login succeeds. Account details match registration input. | High | Manual |
| MAN-003 | Product discovery using filters and sort | On home page | 1. Apply category and brand filters<br>2. Set price range<br>3. Sort by price (Low–High)<br>4. Verify result set | Filtered and sorted products match selected criteria. No UI errors. | High | Manual |
| MAN-004 | Cart management across session | User logged in | 1. Add two different products to cart<br>2. Update quantity on one item<br>3. Remove one item<br>4. Log out and log back in<br>5. Verify cart state | Cart totals update correctly. Cart persists after re-login (per app behaviour). | High | Manual |
| MAN-005 | Account profile and address update | User logged in | 1. Navigate to account/profile<br>2. Update phone or address fields<br>3. Save and reload page | Changes are saved and displayed after reload. | Medium | Manual |
| MAN-006 | Role-based access — user vs admin | User and admin credentials available | 1. Log in as customer and note accessible menus/features<br>2. Log out<br>3. Log in as admin and note accessible menus/features | Customer cannot access admin-only features. Admin has extended access (e.g. user management). | High | Manual |
| MAN-007 | Forgot password recovery flow | Registered user email known | 1. Click Forgot Password on login page<br>2. Submit registered email<br>3. Follow recovery steps if email/link available | Reset request accepted. No password exposed. User can regain access per app flow. | Medium | Manual |

---

## Test Data Reference

| Role | Email | Password |
|------|-------|----------|
| User | `customer@practicesoftwaretesting.com` | `welcome01` |
| Admin | `admin@practicesoftwaretesting.com` | `welcome01` |

> Do not commit credentials to the repository.
