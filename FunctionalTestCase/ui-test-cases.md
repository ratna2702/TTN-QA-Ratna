# UI Test Cases — Practice Software Testing (Toolshop v5.0)

| Field | Value |
|-------|-------|
| **Application** | https://practicesoftwaretesting.com |
| **Type** | UI |
| **Count** | 7 |

---

| ID | Title | Precondition | Steps | Expected Result | Priority | Type |
|----|-------|--------------|-------|-----------------|----------|------|
| UI-001 | Home page loads with product listing | Browser available | 1. Navigate to `https://practicesoftwaretesting.com` | Home page loads. Product cards show name, price, and image. Page title contains "Practice Software Testing". | High | UI |
| UI-002 | Search and filter products | On home page | 1. Search for `pliers`<br>2. Apply a category filter<br>3. Enable eco-friendly filter if available | Results match search term and active filters. Product count updates accordingly. | High | UI |
| UI-003 | Product detail page displays correct information | Product visible on home page | 1. Click a product from the listing | Detail page shows name, price, description, image, and stock status. URL contains product identifier. | High | UI |
| UI-004 | Valid user login | On login page; valid credentials available | 1. Enter valid email and password<br>2. Click Sign In | User is authenticated. Redirected to account or home. Logged-in indicator visible. | High | UI |
| UI-005 | Invalid login shows error | On login page | 1. Enter invalid email or password<br>2. Click Sign In | Login fails. Error message displayed. User remains on login page. | High | UI |
| UI-006 | Add in-stock product to cart | User logged in; in-stock product available | 1. Open in-stock product detail<br>2. Click Add to Cart | Product added. Cart count or confirmation shown. Cart total updates. | High | UI |
| UI-007 | Checkout flow reaches payment step | User logged in; cart has items | 1. Open cart and proceed to checkout<br>2. Complete billing address step<br>3. Proceed to payment step | Checkout wizard advances through steps. Billing accepted. Payment form/step is displayed. | High | UI |

---

## Test Data Reference

| Role | Email | Password |
|------|-------|----------|
| User | `customer@practicesoftwaretesting.com` | `welcome01` |

> Do not commit credentials to the repository.

## Automation Mapping

| UI ID | Automation Tag |
|-------|----------------|
| UI-001, UI-004, UI-006 | `@smoke` |
| UI-002, UI-003, UI-005, UI-007 | `@regression` |
